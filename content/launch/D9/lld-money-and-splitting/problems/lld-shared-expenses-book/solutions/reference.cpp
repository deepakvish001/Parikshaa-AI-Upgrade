#include <bits/stdc++.h>
using namespace std;

struct Split {
    virtual ~Split() = default;
    virtual vector<long long> shares(long long total, int count) const = 0;
};

long long sumOf(const vector<long long>& parts) { return accumulate(parts.begin(), parts.end(), 0LL); }

// The rupees that rounding left over go to the first people.
vector<long long> withRest(vector<long long> parts, long long total) {
    long long rest = total - sumOf(parts);
    for (int i = 0; i < rest; i++) parts[i]++;
    return parts;
}

class EqualSplit : public Split {
public:
    vector<long long> shares(long long total, int count) const override {
        return withRest(vector<long long>(count, total / count), total);
    }
};

class ExactSplit : public Split {
    vector<long long> amounts;

public:
    explicit ExactSplit(const vector<long long>& amounts) : amounts(amounts) {}
    vector<long long> shares(long long total, int count) const override {
        if ((int)amounts.size() != count || sumOf(amounts) != total) return {};
        return amounts;
    }
};

class PercentSplit : public Split {
    vector<long long> percents;

public:
    explicit PercentSplit(const vector<long long>& percents) : percents(percents) {}
    vector<long long> shares(long long total, int count) const override {
        if ((int)percents.size() != count || sumOf(percents) != 100) return {};
        vector<long long> parts;
        for (long long p : percents) parts.push_back(total * p / 100);
        return withRest(parts, total);
    }
};

class ExpenseBook {
    map<string, long long> balances;
    map<pair<string, string>, long long> debts;

    long long debt(const string& from, const string& to) const {
        auto it = debts.find({from, to});
        return it == debts.end() ? 0 : it->second;
    }

public:
    bool addMember(const string& name) { return balances.emplace(name, 0).second; }

    bool addExpense(const string& payer, long long amount, const vector<string>& names, const Split& split) {
        if (!balances.count(payer)) return false;
        for (const string& name : names)
            if (!balances.count(name)) return false;
        vector<long long> parts = split.shares(amount, names.size());
        if (parts.size() != names.size() || sumOf(parts) != amount) return false;
        balances[payer] += amount;
        for (size_t i = 0; i < parts.size(); i++) {
            balances[names[i]] -= parts[i];
            debts[{names[i], payer}] += parts[i];
        }
        return true;
    }

    long long balance(const string& name) const {
        auto it = balances.find(name);
        return it == balances.end() ? 0 : it->second;
    }

    long long owes(const string& from, const string& to) const { return max(0LL, debt(from, to) - debt(to, from)); }
};

// ---- The program around your classes. ----
class FixedSplit : public Split {
    long long each;

public:
    explicit FixedSplit(long long each) : each(each) {}
    vector<long long> shares(long long total, int count) const override { return vector<long long>(count, each); }
};

int main() {
    int q, k;
    cin >> q;
    ExpenseBook book;
    map<string, shared_ptr<Split>> splits;
    vector<long long> given;
    vector<string> names;
    while (q--) {
        string name, a, b;
        long long n;
        cin >> name;
        if (name == "new") {
            book = ExpenseBook();
            continue;
        }
        cin >> a;
        if (name == "member") cout << (book.addMember(a) ? "yes" : "no") << "\n";
        else if (name == "equal") splits[a] = make_shared<EqualSplit>();
        else if (name == "fixed") { cin >> n; splits[a] = make_shared<FixedSplit>(n); }
        else if (name == "exact" || name == "percent") {
            cin >> k;
            given.assign(k, 0);
            for (auto& x : given) cin >> x;
            if (name == "exact") splits[a] = make_shared<ExactSplit>(given);
            else splits[a] = make_shared<PercentSplit>(given);
        } else if (name == "spend") {
            cin >> n >> b >> k;
            names.assign(k, "");
            for (auto& x : names) cin >> x;
            cout << (book.addExpense(a, n, names, *splits[b]) ? "yes" : "no") << "\n";
        } else if (name == "balance") cout << book.balance(a) << "\n";
        else { cin >> b; cout << book.owes(a, b) << "\n"; }
    }
}
