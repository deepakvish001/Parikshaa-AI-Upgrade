#include <bits/stdc++.h>
using namespace std;

// The balance is private: the only way to change it is deposit() or withdraw(),
// and withdraw() refuses an overdraft. long long, because 4 * 10^4 deposits of 10^9 reach 4 * 10^13.
class Account {
    long long balance = 0;

public:
    void deposit(long long x) { balance += x; }

    bool withdraw(long long x) {
        if (x > balance) return false;    // refuse, change nothing
        balance -= x;                     // x == balance is allowed and leaves 0
        return true;
    }

    long long getBalance() const { return balance; }
};

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, q;
    cin >> n >> q;
    vector<Account> accounts(n + 1);      // index 0 is unused
    long long rejected = 0;
    for (int j = 0; j < q; j++) {
        string op;
        int i;
        long long x;
        cin >> op >> i >> x;
        Account& a = accounts[i];         // a reference, not a copy: the change must stay in the vector
        if (op == "dep") {
            a.deposit(x);
            long long bal = a.getBalance();     // viz: dep
            (void)bal;
        } else if (a.withdraw(x)) {
            long long bal = a.getBalance();     // viz: paid
            (void)bal;
        } else {
            rejected++;                         // viz: reject
        }
    }
    string out;
    for (int i = 1; i <= n; i++) {
        if (i > 1) out += ' ';
        out += to_string(accounts[i].getBalance());
    }
    out += '\n' + to_string(rejected) + '\n';   // viz: answer
    cout << out;
    return 0;
}
