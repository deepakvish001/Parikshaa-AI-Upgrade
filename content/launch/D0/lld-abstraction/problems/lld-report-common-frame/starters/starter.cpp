#include <bits/stdc++.h>
using namespace std;

class Report {
public:
    virtual ~Report() = default;
    virtual string title() = 0;
    virtual vector<string> body() = 0;
    vector<string> render() { return {}; } // TODO
};

class SalesReport : public Report {
public:
    string title() override { return ""; }
    vector<string> body() override { return {}; }
    void addSale(const string& item, long long amount) {}
};

class AbsentReport : public Report {
public:
    explicit AbsentReport(const vector<string>& names) {}
    string title() override { return ""; }
    vector<string> body() override { return {}; }
    void present(const string& name) {}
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
