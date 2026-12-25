#include <iostream>
#include <vector>
using namespace std;

// Write the class Account here; its four operations return Account&.
class Account {
public:
    Account(int id, long long balance) {}
    int id() const { return 0; }
    long long balance() const { return 0; }
    Account& deposit(long long x) { return *this; }
    Account& withdraw(long long x) { return *this; }
    Account& transfer(Account& to, long long x) { return *this; }
    Account& richer(Account& other) { return *this; }
};

int main() {
    int n, q;
    cin >> n >> q;
    vector<Account> bank;
    bank.reserve(n);
    for (int i = 1; i <= n; i++) {
        long long b;
        cin >> b;
        bank.emplace_back(i, b);
    }
    while (q--) {
        int i, k;
        cin >> i >> k;
        Account* at = &bank[i - 1];
        while (k--) {
            char op;
            int j;
            long long x;
            cin >> op;
            if (op == 'r') {
                cin >> j;
                at = &at->richer(bank[j - 1]);
            } else if (op == 't') {
                cin >> j >> x;
                at = &at->transfer(bank[j - 1], x);
            } else {
                cin >> x;
                at = op == 'd' ? &at->deposit(x) : &at->withdraw(x);
            }
        }
        cout << at->id() << ' ' << at->balance() << '\n';
    }
    for (const Account& a : bank) cout << a.balance() << ' ';
    cout << '\n';
    return 0;
}
