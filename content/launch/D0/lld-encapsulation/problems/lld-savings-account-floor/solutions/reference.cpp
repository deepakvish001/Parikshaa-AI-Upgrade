#include <bits/stdc++.h>
using namespace std;

class SavingsAccount {
    long long money, least;

public:
    SavingsAccount(long long opening, long long floor) : money(opening), least(floor) {}
    bool deposit(long long amount) {
        if (amount < 1) return false;
        money += amount;
        return true;
    }
    bool withdraw(long long amount) {
        if (amount < 1 || amount > available()) return false;
        money -= amount;
        return true;
    }
    bool setFloor(long long newFloor) {
        if (newFloor < 0 || newFloor > money) return false;
        least = newFloor;
        return true;
    }
    long long balance() const { return money; }
    long long available() const { return money - least; }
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
