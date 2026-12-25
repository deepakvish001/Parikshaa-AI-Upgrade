#include <bits/stdc++.h>
using namespace std;

class Wallet {
    // TODO: your state here

public:
    string open(int u) {
        return "";
    }
    string add(int u, long long a) {
        return "";
    }
    string gift(int u, long long a) {
        return "";
    }
    string pay(int p, int u, long long a) {
        return "";
    }
    string refund(int p, long long a) {
        return "";
    }
    string send(int u, int v, long long a) {
        return "";
    }
    string balance(int u) {
        return "";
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
