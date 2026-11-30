#include <bits/stdc++.h>
using namespace std;

// Bug: refuses when x >= balance, so taking out exactly the whole balance is rejected too.
class Account {
    long long balance = 0;

public:
    void deposit(long long x) { balance += x; }
    bool withdraw(long long x) {
        if (x >= balance) return false;
        balance -= x;
        return true;
    }
    long long getBalance() const { return balance; }
};

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, q;
    cin >> n >> q;
    vector<Account> accounts(n + 1);
    long long rejected = 0;
    while (q--) {
        string op;
        int i;
        long long x;
        cin >> op >> i >> x;
        if (op == "dep") accounts[i].deposit(x);
        else if (!accounts[i].withdraw(x)) rejected++;
    }
    for (int i = 1; i <= n; i++) cout << accounts[i].getBalance() << (i < n ? ' ' : '\n');
    cout << rejected << '\n';
    return 0;
}
