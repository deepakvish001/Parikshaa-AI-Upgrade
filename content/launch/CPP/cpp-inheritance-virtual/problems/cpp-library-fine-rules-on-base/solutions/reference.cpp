#include <iostream>
#include <memory>
#include <vector>
using namespace std;

class LoanRule {
protected:
    int rate;

public:
    LoanRule(int rate) : rate(rate) {}
    virtual ~LoanRule() = default;
    virtual long long fine(int days) const { return 1LL * rate * days; }
    long long bill(int days) const {
        long long f = fine(days);
        return f > 0 ? f + 5 : 0;
    }
};

class ChildRule : public LoanRule {
public:
    using LoanRule::LoanRule;
    long long fine(int days) const override { return LoanRule::fine(days) / 2; }
};

class RareRule : public LoanRule {
public:
    using LoanRule::LoanRule;
    long long fine(int days) const override {
        if (days == 0) return 0;
        return LoanRule::fine(days) + 40;
    }
};

class AtlasRule : public RareRule {
public:
    using RareRule::RareRule;
    long long fine(int days) const override { return 2 * RareRule::fine(days); }
};

int main() {
    int n, q;
    cin >> n >> q;
    vector<unique_ptr<LoanRule>> books;
    for (int i = 0; i < n; i++) {
        int type, rate;
        cin >> type >> rate;
        if (type == 1) books.push_back(make_unique<LoanRule>(rate));
        else if (type == 2) books.push_back(make_unique<ChildRule>(rate));
        else if (type == 3) books.push_back(make_unique<RareRule>(rate));
        else books.push_back(make_unique<AtlasRule>(rate));
    }
    long long total = 0;
    while (q--) {
        int b, days;
        cin >> b >> days;
        const LoanRule* rule = books[b - 1].get();
        long long got = rule->bill(days);
        total += got;
        cout << rule->fine(days) << ' ' << got << '\n';
    }
    cout << "total " << total << '\n';
}
