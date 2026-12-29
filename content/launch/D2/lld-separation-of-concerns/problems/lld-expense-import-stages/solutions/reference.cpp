#include <bits/stdc++.h>
using namespace std;

struct Expense {
    int day = 0;
    string category;
    int amount = 0;
};

struct Parsed {
    Expense expense;
    string error; // "" when expense is there
    static Parsed good(const Expense& expense) { return {expense, ""}; }
    static Parsed bad(const string& error) { return {Expense(), error}; }
};

struct Check {
    virtual ~Check() = default;
    virtual string problem(const Expense& expense) const = 0;
};

struct ExpenseStore {
    virtual ~ExpenseStore() = default;
    virtual bool save(const Expense& expense) = 0;
};

struct Report {
    virtual ~Report() = default;
    virtual void saved(int row, const Expense& expense) = 0;
    virtual void failed(int row, const string& stage, const string& why) = 0;
};

class RowParser {
    static bool isNumber(const string& word) {
        return all_of(word.begin(), word.end(), [](char c) { return c >= '0' && c <= '9'; });
    }

public:
    Parsed parse(const string& row) const {
        istringstream in(row);
        vector<string> words;
        for (string word; in >> word;) words.push_back(word);
        if (words.size() != 3) return Parsed::bad("columns");
        if (!isNumber(words[0]) || !isNumber(words[2])) return Parsed::bad("number");
        return Parsed::good(Expense{stoi(words[0]), words[1], stoi(words[2])});
    }
};

class LimitCheck : public Check {
    int most;

public:
    explicit LimitCheck(int most) : most(most) {}
    string problem(const Expense& expense) const override {
        if (expense.day < 1 || expense.day > 31) return "day";
        return expense.amount < 1 || expense.amount > most ? "amount" : "";
    }
};

class LineReport : public Report {
    vector<string> texts;
    map<string, int> failures;
    int good = 0;

public:
    void saved(int, const Expense&) override { good++; }
    void failed(int row, const string& stage, const string& why) override {
        failures[stage]++;
        texts.push_back(to_string(row) + " " + stage + " " + why);
    }
    vector<string> lines() const { return texts; }
    string summary() const {
        string text = "saved " + to_string(good);
        for (const char* stage : {"parse", "check", "save"}) {
            auto it = failures.find(stage);
            text += string(" ") + stage + " " + to_string(it == failures.end() ? 0 : it->second);
        }
        return text;
    }
};

class Importer {
    shared_ptr<RowParser> parser;
    shared_ptr<Check> check;
    shared_ptr<ExpenseStore> store;
    shared_ptr<Report> report;

    bool refuse(int number, const string& stage, const string& why) {
        report->failed(number, stage, why);
        return false;
    }
    bool take(int number, const string& row) {
        Parsed parsed = parser->parse(row);
        if (!parsed.error.empty()) return refuse(number, "parse", parsed.error);
        string problem = check->problem(parsed.expense);
        if (!problem.empty()) return refuse(number, "check", problem);
        if (!store->save(parsed.expense)) return refuse(number, "save", "refused");
        report->saved(number, parsed.expense);
        return true;
    }

public:
    Importer(shared_ptr<RowParser> parser, shared_ptr<Check> check, shared_ptr<ExpenseStore> store,
             shared_ptr<Report> report)
        : parser(parser), check(check), store(store), report(report) {}

    int run(const vector<string>& rows) {
        int done = 0;
        for (size_t i = 0; i < rows.size(); i++) done += take((int)i + 1, rows[i]);
        return done;
    }
};

// ---- The program around your classes. ----
class BanCheck : public Check {
    string category;

public:
    explicit BanCheck(string category) : category(move(category)) {}
    string problem(const Expense& expense) const override { return expense.category == category ? "banned" : ""; }
};

class RoomStore : public ExpenseStore {
    int room;

public:
    explicit RoomStore(int room) : room(room) {}
    bool save(const Expense&) override {
        if (room == 0) return false;
        room--;
        return true;
    }
};

struct SumReport : Report {
    long long rupees = 0;
    int bad = 0;
    void saved(int, const Expense& expense) override { rupees += expense.amount; }
    void failed(int, const string&, const string&) override { bad++; }
};

int main() {
    shared_ptr<Check> check = make_shared<LimitCheck>(1000);
    shared_ptr<ExpenseStore> store = make_shared<RoomStore>(100);
    vector<string> rows;
    int q;
    cin >> q;
    while (q--) {
        string name, rest;
        cin >> name;
        if (name == "run") {
            auto report = make_shared<LineReport>();
            Importer(make_shared<RowParser>(), check, store, report).run(rows);
            for (const string& text : report->lines()) cout << text << "\n";
            cout << report->summary() << "\n";
            rows.clear();
        } else if (name == "sum") {
            auto report = make_shared<SumReport>();
            int done = Importer(make_shared<RowParser>(), check, store, report).run(rows);
            cout << done << " " << report->rupees << " " << report->bad << "\n";
            rows.clear();
        } else {
            getline(cin >> ws, rest);
            if (name == "row") rows.push_back(rest);
            else if (name == "most") check = make_shared<LimitCheck>(stoi(rest));
            else if (name == "ban") check = make_shared<BanCheck>(rest);
            else store = make_shared<RoomStore>(stoi(rest));
        }
    }
}
