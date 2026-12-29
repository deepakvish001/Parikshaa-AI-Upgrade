#include <bits/stdc++.h>
using namespace std;

struct Split {
    virtual ~Split() = default;
    virtual vector<long long> shares(long long total, int count) const = 0;
};

class EqualSplit : public Split {
public:
    vector<long long> shares(long long total, int count) const override { return {}; } // TODO
};

class ExactSplit : public Split {
public:
    explicit ExactSplit(const vector<long long>& amounts) {}
    vector<long long> shares(long long total, int count) const override { return {}; }
};

class PercentSplit : public Split {
public:
    explicit PercentSplit(const vector<long long>& percents) {}
    vector<long long> shares(long long total, int count) const override { return {}; }
};

class ExpenseBook {
public:
    bool addMember(const string& name) { return false; }
    bool addExpense(const string& payer, long long amount, const vector<string>& names, const Split& split) { return false; }
    long long balance(const string& name) const { return 0; }
    long long owes(const string& from, const string& to) const { return 0; }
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
