#include <bits/stdc++.h>
using namespace std;

struct Rates {
    virtual ~Rates() = default;
    virtual long long rateOn(const string& currency, int day) const = 0;
};

class RateTable : public Rates {
    map<string, map<int, long long>> rates;

public:
    void setRate(const string& currency, int day, long long rate) { rates[currency][day] = rate; }
    long long rateOn(const string& currency, int day) const override {
        if (currency == "inr") return 1;
        auto found = rates.find(currency);
        if (found == rates.end()) return 0;
        auto after = found->second.upper_bound(day);
        return after == found->second.begin() ? 0 : prev(after)->second;
    }
};

class Expense {
    int day_ = 0;
    string payer, currency_;
    vector<string> sharers;
    vector<long long> amounts_;
    bool removed = false;

public:
    Expense(int day, const string& payer, long long amount, const string& currency, const vector<string>& sharers)
        : payer(payer), currency_(currency) {
        change(day, amount, sharers);
    }
    void change(int day, long long amount, const vector<string>& newSharers) {
        day_ = day;
        amounts_.push_back(amount);
        sharers = newSharers;
    }
    void remove() {
        removed = true;
        amounts_.push_back(0);
    }
    bool isRemoved() const { return removed; }
    int day() const { return day_; }
    const string& currency() const { return currency_; }
    const vector<long long>& amounts() const { return amounts_; }
    void split(long long rate, map<string, long long>& balance) const {
        long long value = amounts_.back() * rate, n = sharers.size();
        balance[payer] += value;
        for (long long i = 0; i < n; i++) balance[sharers[i]] -= value / n + (i < value % n ? 1 : 0);
    }
};

class ExpenseBook {
    vector<string> people;
    shared_ptr<Rates> rates;
    map<string, Expense> expenses;

    Expense* open(const string& id) {
        auto found = expenses.find(id);
        return found == expenses.end() || found->second.isRemoved() ? nullptr : &found->second;
    }

public:
    ExpenseBook(const vector<string>& people, shared_ptr<Rates> rates) : people(people), rates(move(rates)) {}
    bool add(const string& id, int day, const string& payer, long long amount, const string& currency, const vector<string>& sharers) {
        if (expenses.count(id) || rates->rateOn(currency, day) == 0) return false;
        expenses.emplace(id, Expense(day, payer, amount, currency, sharers));
        return true;
    }
    bool edit(const string& id, int day, long long amount, const vector<string>& sharers) {
        Expense* expense = open(id);
        if (!expense || rates->rateOn(expense->currency(), day) == 0) return false;
        expense->change(day, amount, sharers);
        return true;
    }
    bool remove(const string& id) {
        Expense* expense = open(id);
        if (!expense) return false;
        expense->remove();
        return true;
    }
    vector<long long> balances(int day) const {
        map<string, long long> balance;
        for (const auto& entry : expenses) {
            const Expense& e = entry.second;
            if (!e.isRemoved() && e.day() <= day) e.split(rates->rateOn(e.currency(), e.day()), balance);
        }
        vector<long long> answer;
        for (const string& person : people) answer.push_back(balance[person]);
        return answer;
    }
    vector<long long> history(const string& id) const {
        auto found = expenses.find(id);
        return found == expenses.end() ? vector<long long>() : found->second.amounts();
    }
};

// ---- The program around your classes. ----
class FeeRates : public Rates {
    shared_ptr<Rates> inner;

public:
    explicit FeeRates(shared_ptr<Rates> inner) : inner(move(inner)) {}
    long long rateOn(const string& currency, int day) const override {
        long long rate = inner->rateOn(currency, day);
        return rate == 0 || currency == "inr" ? rate : rate + 1;
    }
};

vector<string> readNames() {
    int n;
    cin >> n;
    vector<string> names(n);
    for (string& name : names) cin >> name;
    return names;
}

void show(const vector<long long>& numbers) {
    if (numbers.empty()) cout << "-";
    for (size_t i = 0; i < numbers.size(); i++) cout << (i ? " " : "") << numbers[i];
    cout << "\n";
}

int main() {
    int q;
    cin >> q;
    shared_ptr<RateTable> table;
    unique_ptr<ExpenseBook> book;
    while (q--) {
        string name, id, payer, currency;
        int day;
        long long amount;
        cin >> name;
        if (name == "book") {
            string kind;
            cin >> kind;
            table = make_shared<RateTable>();
            shared_ptr<Rates> rates = table;
            if (kind == "fee") rates = make_shared<FeeRates>(table);
            book = make_unique<ExpenseBook>(readNames(), rates);
        } else if (name == "rate") {
            cin >> currency >> day >> amount;
            table->setRate(currency, day, amount);
        } else if (name == "balances") {
            cin >> day;
            show(book->balances(day));
        } else if (name == "history") {
            cin >> id;
            show(book->history(id));
        } else {
            bool done;
            cin >> id;
            if (name == "remove") {
                done = book->remove(id);
            } else {
                cin >> day;
                if (name == "add") cin >> payer;
                cin >> amount;
                if (name == "add") cin >> currency;
                vector<string> names = readNames();
                done = name == "add" ? book->add(id, day, payer, amount, currency, names) : book->edit(id, day, amount, names);
                reverse(names.begin(), names.end());
            }
            cout << (done ? "yes" : "no") << "\n";
        }
    }
}
