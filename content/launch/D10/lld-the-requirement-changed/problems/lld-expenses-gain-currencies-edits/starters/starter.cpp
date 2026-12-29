#include <bits/stdc++.h>
using namespace std;

struct Rates {
    virtual ~Rates() = default;
    virtual long long rateOn(const string& currency, int day) const = 0;
};

class RateTable : public Rates {
public:
    void setRate(const string& currency, int day, long long rate) {} // TODO: new, the rates from a day on
    long long rateOn(const string& currency, int day) const override { return 1; }
};

// Today: every expense is in rupees, and nothing is ever corrected.
class ExpenseBook {
    vector<string> people;
    shared_ptr<Rates> rates; // new: not used yet
    map<string, long long> balance;
    set<string> ids;

public:
    ExpenseBook(const vector<string>& people, shared_ptr<Rates> rates) : people(people), rates(rates) {
        for (const string& person : people) balance[person] = 0;
    }

    bool add(const string& id, int day, const string& payer, long long amount, const string& currency, const vector<string>& sharers) {
        if (!ids.insert(id).second) return false;
        balance[payer] += amount;
        long long share = amount / (long long)sharers.size();
        long long extra = amount % (long long)sharers.size();
        for (size_t i = 0; i < sharers.size(); i++) {
            balance[sharers[i]] -= share;
            if ((long long)i < extra) balance[sharers[i]] -= 1;
        }
        return true;
    }

    vector<long long> balances(int day) const {
        vector<long long> answer;
        for (const string& person : people) answer.push_back(balance.at(person));
        return answer;
    }

    // new
    bool edit(const string& id, int day, long long amount, const vector<string>& sharers) { return false; }
    bool remove(const string& id) { return false; }
    vector<long long> history(const string& id) const { return {}; }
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
