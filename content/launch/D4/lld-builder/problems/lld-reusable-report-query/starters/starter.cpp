#include <bits/stdc++.h>
using namespace std;

class QueryBuilder;

class ReportQuery {
public:
    string text() const { return ""; } // TODO
    vector<string> columns() const { return {}; }
    QueryBuilder toBuilder() const;
};

class QueryBuilder {
public:
    explicit QueryBuilder(const string& table) {}
    QueryBuilder& column(const string& name) { return *this; }
    QueryBuilder& where(const string& column, const string& value) { return *this; }
    QueryBuilder& orderBy(const string& column) { return *this; }
    QueryBuilder& limit(int count) { return *this; }
    ReportQuery build() const { return ReportQuery(); }
};

QueryBuilder ReportQuery::toBuilder() const { return QueryBuilder(""); }

// ---- The program around your classes. ----
int main() {
    int q;
    cin >> q;
    map<string, QueryBuilder> builders;
    map<string, ReportQuery> reports;
    for (string b : {"a", "b", "c"}) builders.emplace(b, QueryBuilder("exam"));
    while (q--) {
        string name, x, y, z;
        int n;
        cin >> name >> x;
        auto report = reports.find(x);
        if (name == "table") { cin >> y; builders.at(x) = QueryBuilder(y); }
        else if (name == "column") { cin >> y; builders.at(x).column(y); }
        else if (name == "where") { cin >> y >> z; builders.at(x).where(y, z); }
        else if (name == "order") { cin >> y; builders.at(x).orderBy(y); }
        else if (name == "limit") { cin >> n; builders.at(x).limit(n); }
        else if (name == "top") builders.at(x).column("marks").orderBy("marks").limit(3);
        else if (name == "build") {
            cin >> y;
            try {
                reports.insert_or_assign(y, builders.at(x).build());
            } catch (const invalid_argument&) {
                cout << "refused\n";
            }
        } else {
            if (name == "edit") cin >> y;
            if (report == reports.end()) cout << "none\n";
            else if (name == "show") cout << report->second.text() << "\n";
            else if (name == "edit") builders.at(y) = report->second.toBuilder();
            else {
                vector<string> got = report->second.columns();
                got.push_back("scribble");
                for (size_t i = 0; i < got.size(); i++) cout << (i ? " " : "") << got[i];
                cout << "\n";
            }
        }
    }
}
