#include <bits/stdc++.h>
using namespace std;

struct Row {
    int day;
    string item;
    int amount;
};

struct Driver {
    virtual ~Driver() = default;
    virtual void save(const Row& row) = 0;
    virtual const vector<Row>& readAll() = 0;
    virtual bool can(const string& skill) const = 0;
    virtual vector<Row> readDays(int from, int to) = 0;
    virtual int sumDays(int from, int to) = 0;
};

class Report {
    shared_ptr<Driver> driver;

public:
    explicit Report(shared_ptr<Driver> driver) : driver(move(driver)) {}
    virtual ~Report() = default;
    void record(int day, const string& item, int amount) { driver->save({day, item, amount}); }
    vector<Row> rowsBetween(int from, int to) {
        if (driver->can("days")) return driver->readDays(from, to);
        vector<Row> found;
        for (const Row& row : driver->readAll()) {
            if (from <= row.day && row.day <= to) found.push_back(row);
        }
        return found;
    }
    int totalBetween(int from, int to) {
        if (driver->can("sum")) return driver->sumDays(from, to);
        int sum = 0;
        for (const Row& row : rowsBetween(from, to)) sum += row.amount;
        return sum;
    }
    virtual vector<string> lines(int from, int to) = 0;
};

class TotalReport : public Report {
    int before(int from, int to) {
        int start = from - (to - from + 1), end = from - 1;
        return end < 1 ? 0 : totalBetween(max(1, start), end);
    }

public:
    explicit TotalReport(shared_ptr<Driver> driver) : Report(move(driver)) {}
    vector<string> lines(int from, int to) override {
        int now = totalBetween(from, to);
        return {"now:" + to_string(now), "before:" + to_string(before(from, to))};
    }
};

class TopReport : public Report {
    int count;

public:
    TopReport(shared_ptr<Driver> driver, int count) : Report(move(driver)), count(count) {}
    vector<string> lines(int from, int to) override {
        map<string, int> sums;
        for (const Row& row : rowsBetween(from, to)) sums[row.item] += row.amount;
        vector<pair<int, string>> best;
        for (const auto& e : sums) best.push_back({-e.second, e.first});
        sort(best.begin(), best.end());
        vector<string> texts;
        for (const auto& b : best) {
            if ((int)texts.size() < count) texts.push_back(b.second + ":" + to_string(-b.first));
        }
        return texts;
    }
};

// ---- The program around your classes. ----
class Shelf : public Driver {
    string name;

    vector<Row> days(const string& skill, int from, int to) const {
        if (!can(skill)) throw invalid_argument("this driver cannot " + skill);
        vector<Row> found;
        for (const Row& row : rows) if (from <= row.day && row.day <= to) found.push_back(row);
        return found;
    }

public:
    set<string> skills;
    vector<Row> rows;

    explicit Shelf(string name) : name(move(name)) {}
    void save(const Row& row) override { rows.push_back(row); }
    bool can(const string& skill) const override { return skills.count(skill) > 0; }
    const vector<Row>& readAll() override {
        cout << name << " readAll " << rows.size() << "\n";
        return rows;
    }
    vector<Row> readDays(int from, int to) override {
        vector<Row> found = days("days", from, to);
        cout << name << " readDays " << found.size() << "\n";
        return found;
    }
    int sumDays(int from, int to) override {
        int sum = 0;
        for (const Row& row : days("sum", from, to)) sum += row.amount;
        cout << name << " sumDays\n";
        return sum;
    }
};

void show(const vector<string>& texts) {
    if (texts.empty()) cout << "-";
    for (size_t i = 0; i < texts.size(); i++) cout << (i ? " " : "") << texts[i];
    cout << "\n";
}

void show(const vector<Row>& rows) {
    vector<string> texts;
    for (const Row& r : rows) texts.push_back(to_string(r.day) + "/" + r.item + "/" + to_string(r.amount));
    show(texts);
}

int main() {
    int q;
    cin >> q;
    map<string, shared_ptr<Shelf>> drivers;
    map<string, shared_ptr<Report>> reports;
    while (q--) {
        string name, key, s;
        int a, b;
        cin >> name >> key;
        if (name == "driver") {
            cin >> s;
            drivers[key] = make_shared<Shelf>(key);
            if (s == "both") drivers[key]->skills = {"days", "sum"};
            else drivers[key]->skills.insert(s);
        }
        else if (name == "learn") { cin >> s; drivers[key]->skills.insert(s); }
        else if (name == "total") { cin >> s; reports[key] = make_shared<TotalReport>(drivers[s]); }
        else if (name == "top") { cin >> s >> a; reports[key] = make_shared<TopReport>(drivers[s], a); }
        else if (name == "sale") { cin >> a >> s >> b; reports[key]->record(a, s, b); }
        else if (name == "dump") show(drivers[key]->rows);
        else {
            cin >> a >> b;
            if (name == "lines") show(reports[key]->lines(a, b));
            else if (name == "rows") show(reports[key]->rowsBetween(a, b));
            else {
                int sum = reports[key]->totalBetween(a, b);
                cout << sum << "\n";
            }
        }
    }
}
