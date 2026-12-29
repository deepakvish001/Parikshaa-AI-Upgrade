#include <bits/stdc++.h>
using namespace std;

class QueryBuilder;

struct QueryParts {
    string table;
    vector<string> columns;
    vector<pair<string, string>> conditions;
    optional<string> order;
    optional<int> limit;
};

class ReportQuery {
    QueryParts parts;

public:
    explicit ReportQuery(QueryParts parts) : parts(move(parts)) {}
    string text() const {
        string names;
        for (const auto& c : parts.columns) names += (names.empty() ? "" : ", ") + c;
        string words = "select " + (names.empty() ? string("*") : names) + " from " + parts.table;
        string link = " where ";
        for (const auto& [column, value] : parts.conditions) {
            words += link + column + " = " + value;
            link = " and ";
        }
        if (parts.order) words += " order by " + *parts.order;
        if (parts.limit) words += " limit " + to_string(*parts.limit);
        return words;
    }
    vector<string> columns() const { return parts.columns; }
    QueryBuilder toBuilder() const;
};

class QueryBuilder {
    QueryParts parts;

public:
    explicit QueryBuilder(const string& table) { parts.table = table; }
    explicit QueryBuilder(QueryParts start) : parts(move(start)) {}
    QueryBuilder& column(const string& name) {
        auto& all = parts.columns;
        if (find(all.begin(), all.end(), name) == all.end()) all.push_back(name);
        return *this;
    }
    QueryBuilder& where(const string& column, const string& value) {
        parts.conditions.push_back({column, value});
        return *this;
    }
    QueryBuilder& orderBy(const string& column) {
        parts.order = column;
        return *this;
    }
    QueryBuilder& limit(int count) {
        parts.limit = count;
        return *this;
    }
    ReportQuery build() const {
        if (parts.limit && !parts.order) throw invalid_argument("a limit needs an order");
        return ReportQuery(parts);
    }
};

QueryBuilder ReportQuery::toBuilder() const { return QueryBuilder(parts); }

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
