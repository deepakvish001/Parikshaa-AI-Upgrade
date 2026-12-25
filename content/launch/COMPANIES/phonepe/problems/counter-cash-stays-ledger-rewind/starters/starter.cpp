#include <bits/stdc++.h>
using namespace std;

struct Ledger {

    Ledger(int n) {
    }

    string cash(int a, long long x) {
        // TODO: your code here
        return "";
    }

    string send(int a, int b, long long x) {
        // TODO: your code here
        return "";
    }

    string reverseTransfer(int id) {
        // TODO: your code here
        return "";
    }

    string mark(const string& name) {
        // TODO: your code here
        return "";
    }

    string back(const string& name) {
        // TODO: your code here
        return "";
    }

    string drop(const string& name) {
        // TODO: your code here
        return "";
    }

    string balance(int a) {
        // TODO: your code here
        return "";
    }

    string rich() {
        // TODO: your code here
        return "";
    }
};

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, q;
    cin >> n >> q;
    Ledger ledger(n);
    while (q--) {
        string command, name;
        int a, b;
        long long x;
        cin >> command;
        if (command == "CASH") {
            cin >> a >> x;
            cout << ledger.cash(a, x) << '\n';
        } else if (command == "SEND") {
            cin >> a >> b >> x;
            cout << ledger.send(a, b, x) << '\n';
        } else if (command == "REVERSE") {
            cin >> a;
            cout << ledger.reverseTransfer(a) << '\n';
        } else if (command == "MARK") {
            cin >> name;
            cout << ledger.mark(name) << '\n';
        } else if (command == "BACK") {
            cin >> name;
            cout << ledger.back(name) << '\n';
        } else if (command == "DROP") {
            cin >> name;
            cout << ledger.drop(name) << '\n';
        } else if (command == "BALANCE") {
            cin >> a;
            cout << ledger.balance(a) << '\n';
        } else {
            cout << ledger.rich() << '\n';
        }
    }
    return 0;
}
