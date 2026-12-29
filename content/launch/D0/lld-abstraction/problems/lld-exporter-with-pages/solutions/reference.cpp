#include <bits/stdc++.h>
using namespace std;

struct Row {
    string name;
    long long amount;
};

class Exporter {
    int perPage;

public:
    explicit Exporter(int perPage) : perPage(perPage) {}
    virtual ~Exporter() = default;
    virtual string header(int page) const = 0;
    virtual string row(int number, const string& name, long long amount) const = 0;
    virtual string footer(int count, long long sum) const = 0;
    virtual bool keeps(const string& name, long long amount) const { return true; }
    vector<string> exportRows(const vector<Row>& rows) const {
        vector<Row> kept;
        for (const Row& r : rows)
            if (keeps(r.name, r.amount)) kept.push_back(r);
        vector<string> lines;
        size_t at = 0;
        int page = 0;
        do {
            lines.push_back(header(++page));
            int count = 0;
            long long sum = 0;
            for (; at < kept.size() && count < perPage; count++) {
                const Row& r = kept[at++];
                lines.push_back(row(at, r.name, r.amount));
                sum += r.amount;
            }
            lines.push_back(footer(count, sum));
        } while (at < kept.size());
        return lines;
    }
};

class CsvExporter : public Exporter {
public:
    explicit CsvExporter(int perPage) : Exporter(perPage) {}
    string header(int page) const override { return "name,amount"; }
    string row(int number, const string& name, long long amount) const override { return name + "," + to_string(amount); }
    string footer(int count, long long sum) const override { return "#" + to_string(count) + "," + to_string(sum); }
};

class TextExporter : public Exporter {
    long long least;

public:
    TextExporter(int perPage, long long least) : Exporter(perPage), least(least) {}
    string header(int page) const override { return "Page " + to_string(page); }
    string row(int number, const string& name, long long amount) const override {
        return to_string(number) + ". " + name + " " + to_string(amount);
    }
    string footer(int count, long long sum) const override {
        return to_string(count) + " rows, " + to_string(sum) + " rupees";
    }
    bool keeps(const string& name, long long amount) const override { return amount >= least; }
};

// ---- The program around your classes. ----
class TagExporter : public Exporter {
public:
    explicit TagExporter(int perPage) : Exporter(perPage) {}
    string header(int page) const override { return "[h " + to_string(page) + "]"; }
    string row(int number, const string& name, long long amount) const override {
        return "[r " + to_string(number) + " " + name + " " + to_string(amount) + "]";
    }
    string footer(int count, long long sum) const override {
        return "[f " + to_string(count) + " " + to_string(sum) + "]";
    }
    bool keeps(const string& name, long long amount) const override { return amount % 2 == 0; }
};

int main() {
    int q;
    cin >> q;
    vector<Row> rows;
    unique_ptr<Exporter> exporter = make_unique<CsvExporter>(3);
    while (q--) {
        string name, who;
        long long a, b;
        cin >> name;
        if (name == "row") { cin >> who >> a; rows.push_back({who, a}); }
        else if (name == "clear") rows.clear();
        else if (name == "csv") { cin >> a; exporter = make_unique<CsvExporter>(a); }
        else if (name == "text") { cin >> a >> b; exporter = make_unique<TextExporter>(a, b); }
        else if (name == "tags") { cin >> a; exporter = make_unique<TagExporter>(a); }
        else for (const string& text : exporter->exportRows(rows)) cout << text << "\n";
    }
}
