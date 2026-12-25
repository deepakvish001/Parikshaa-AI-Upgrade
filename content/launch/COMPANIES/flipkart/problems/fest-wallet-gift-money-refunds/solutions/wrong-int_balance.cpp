#include <bits/stdc++.h>
using namespace std;

class Wallet {
    struct Money { int cash = 0, gift = 0; };
    struct Paid { int user; long long cash, gift; };
    unordered_map<int, Money> money;
    unordered_map<int, Paid> paid;

public:
    string open(int u) {
        if (money.count(u)) return "ERR USER_EXISTS";
        money[u] = Money();
        return "OK";
    }
    string add(int u, long long a) {
        if (!money.count(u)) return "ERR NO_USER";
        money[u].cash += a;
        return "OK";
    }
    string gift(int u, long long a) {
        if (!money.count(u)) return "ERR NO_USER";
        money[u].gift += a;
        return "OK";
    }
    string pay(int p, int u, long long a) {
        if (paid.count(p)) return "ERR PAYMENT_EXISTS";
        if (!money.count(u)) return "ERR NO_USER";
        Money& have = money[u];
        if (have.cash + have.gift < a) return "ERR LOW_BALANCE";
        long long g = std::min<long long>(a, have.gift), c = a - g;
        have.cash -= c;
        have.gift -= g;
        paid[p] = {u, c, g};
        return "OK " + to_string(g) + " " + to_string(c);
    }
    string refund(int p, long long a) {
        if (!paid.count(p)) return "ERR NO_PAYMENT";
        Paid& row = paid[p];
        if (a > row.cash + row.gift) return "ERR TOO_MUCH";
        long long c = std::min(a, row.cash), g = a - c;
        row.cash -= c;
        row.gift -= g;
        money[row.user].cash += c;
        money[row.user].gift += g;
        return "OK " + to_string(g) + " " + to_string(c);
    }
    string send(int u, int v, long long a) {
        if (!money.count(u) || !money.count(v)) return "ERR NO_USER";
        if (u == v) return "ERR SAME_USER";
        if (money[u].cash < a) return "ERR LOW_BALANCE";
        money[u].cash -= a;
        money[v].cash += a;
        return "OK";
    }
    string balance(int u) {
        if (!money.count(u)) return "ERR NO_USER";
        return to_string(money[u].cash) + " " + to_string(money[u].gift);
    }
};

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    Wallet wallet;
    int q;
    cin >> q;
    while (q--) {
        string cmd, reply;
        int u, v, p;
        long long a;
        cin >> cmd;
        if (cmd == "OPEN") { cin >> u; reply = wallet.open(u); }
        else if (cmd == "ADD") { cin >> u >> a; reply = wallet.add(u, a); }
        else if (cmd == "GIFT") { cin >> u >> a; reply = wallet.gift(u, a); }
        else if (cmd == "PAY") { cin >> p >> u >> a; reply = wallet.pay(p, u, a); }
        else if (cmd == "REFUND") { cin >> p >> a; reply = wallet.refund(p, a); }
        else if (cmd == "SEND") { cin >> u >> v >> a; reply = wallet.send(u, v, a); }
        else { cin >> u; reply = wallet.balance(u); }
        cout << reply << '\n';  // viz: run
    }
    return 0;
}
