#include <bits/stdc++.h>
using namespace std;

struct Row {
    string name;
    long long amount;
};

class Exporter {
public:
    explicit Exporter(int perPage) {} // TODO
    virtual ~Exporter() = default;
    virtual string header(int page) const = 0;
    virtual string row(int number, const string& name, long long amount) const = 0;
    virtual string footer(int count, long long sum) const = 0;
    virtual bool keeps(const string& name, long long amount) const { return true; }
    vector<string> exportRows(const vector<Row>& rows) const { return {}; }
};

class CsvExporter : public Exporter {
public:
    explicit CsvExporter(int perPage) : Exporter(perPage) {}
    string header(int page) const override { return ""; }
    string row(int number, const string& name, long long amount) const override { return ""; }
    string footer(int count, long long sum) const override { return ""; }
};

class TextExporter : public Exporter {
public:
    TextExporter(int perPage, long long least) : Exporter(perPage) {}
    string header(int page) const override { return ""; }
    string row(int number, const string& name, long long amount) const override { return ""; }
    string footer(int count, long long sum) const override { return ""; }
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
