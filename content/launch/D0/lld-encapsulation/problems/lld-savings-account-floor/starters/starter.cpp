#include <bits/stdc++.h>
using namespace std;

class SavingsAccount {
public:
    SavingsAccount(long long opening, long long floor) {} // TODO
    bool deposit(long long amount) { return false; }
    bool withdraw(long long amount) { return false; }
    bool setFloor(long long newFloor) { return false; }
    long long balance() const { return 0; }
    long long available() const { return 0; }
};

// ---- The program around your classes. ----
int main() {
    int q;
    cin >> q;
    map<string, unique_ptr<SavingsAccount>> accounts;
    while (q--) {
        string name, who;
        long long a, b;
        cin >> name >> who;
        if (name == "open") {
            cin >> a >> b;
            accounts[who] = make_unique<SavingsAccount>(a, b);
            continue;
        }
        SavingsAccount& account = *accounts.at(who);
        if (name == "balance") cout << account.balance() << "\n";
        else if (name == "available") cout << account.available() << "\n";
        else {
            cin >> a;
            bool done = name == "deposit" ? account.deposit(a) : name == "withdraw" ? account.withdraw(a) : account.setFloor(a);
            cout << (done ? "yes" : "no") << "\n";
        }
    }
}
