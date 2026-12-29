#include <bits/stdc++.h>
using namespace std;

class Report {
public:
    virtual ~Report() = default;
    virtual string title() = 0;
    virtual vector<string> body() = 0;
    vector<string> render() {
        vector<string> lines{"== " + title() + " =="};
        const vector<string> inside = body();
        for (size_t i = 0; i < inside.size(); i++) lines.push_back(to_string(i + 1) + ". " + inside[i]);
        if (inside.empty()) lines.push_back("nothing to report");
        lines.push_back("-- " + to_string(inside.size()) + " lines --");
        return lines;
    }
};

class SalesReport : public Report {
    vector<string> order;
    map<string, long long> sums;

public:
    string title() override { return "sales"; }
    vector<string> body() override {
        vector<string> lines;
        for (const string& item : order) lines.push_back(item + " " + to_string(sums[item]));
        return lines;
    }
    void addSale(const string& item, long long amount) {
        if (!sums.count(item)) order.push_back(item);
        sums[item] += amount;
    }
};

class AbsentReport : public Report {
    vector<string> names;
    set<string> here;

public:
    explicit AbsentReport(const vector<string>& names) : names(names) {}
    string title() override { return "absent"; }
    vector<string> body() override {
        vector<string> lines;
        for (const string& name : names)
            if (!here.count(name)) lines.push_back(name);
        return lines;
    }
    void present(const string& name) { here.insert(name); }
};

// ---- The program around your classes. ----
class VisitsReport : public Report {
    int calls = 0;

public:
    string title() override { return "visits"; }
    vector<string> body() override { return {"asked " + to_string(++calls)}; }
};

int main() {
    int q;
    cin >> q;
    cin.ignore();
    vector<string> names;
    SalesReport sales;
    auto absent = make_unique<AbsentReport>(names);
    VisitsReport visits;
    while (q--) {
        string row, name, a;
        getline(cin, row);
        stringstream words(row);
        words >> name;
        if (name == "class") {
            names.clear();
            while (words >> a) names.push_back(a);
            absent = make_unique<AbsentReport>(names);
            continue;
        }
        words >> a;
        if (name == "sale") { long long amount; words >> amount; sales.addSale(a, amount); }
        else if (name == "present") absent->present(a);
        else if (name == "join") names.push_back(a);
        else {
            Report& report = a == "sales" ? static_cast<Report&>(sales) : a == "absent" ? *absent : static_cast<Report&>(visits);
            for (const string& text : report.render()) cout << text << "\n";
        }
    }
}
