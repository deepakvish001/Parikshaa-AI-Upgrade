#include <iostream>
#include <vector>
using namespace std;

class Account {
    int number;
    long long money;

public:
    Account(int id, long long balance) : number(id), money(balance) {}
    int id() const { return number; }
    long long balance() const { return money; }
    Account& deposit(long long x) {
        money += x;
        return *this;
    }
    Account& withdraw(long long x) {
        if (money >= x) money -= x;
        return *this;
    }
    Account& transfer(Account& to, long long x) {
        if (&to != this && money >= x + 2) {
            money -= x + 2;
            to.money += x;
        }
        return *this;
    }
    Account& richer(Account& other) {
        return other.money >= money ? other : *this;
    }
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
