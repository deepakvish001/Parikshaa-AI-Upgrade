#include <bits/stdc++.h>
using namespace std;

// open, pay, close and bal return the balance to print, or a negative code:
// -1 UNKNOWN, -2 EXISTS, -3 LOW. open returns 0 when it works.
class WalletBook {
    // add the data you need

public:
    long long open(int id, long long x) {
        // TODO: your code here
        return 0;
    }

    long long pay(int id, long long x) {
        // TODO: your code here
        return 0;
    }

    long long close(int id) {
        // TODO: your code here
        return 0;
    }

    long long bal(int id) {
        // TODO: your code here
        return 0;
    }

    // returns the number of open wallets
    long long bonus(long long v) {
        // TODO: your code here
        return 0;
    }

    // returns {wallets raised, money added}
    pair<long long, long long> floorAll(long long f) {
        // TODO: your code here
        return {0, 0};
    }

    long long total() {
        // TODO: your code here
        return 0;
    }
};

void show(long long r) {
    if (r == -1) cout << "UNKNOWN\n";
    else if (r == -2) cout << "EXISTS\n";
    else if (r == -3) cout << "LOW\n";
    else cout << r << "\n";
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, q;
    cin >> n >> q;
    WalletBook book;
    for (int id = 1; id <= n; id++) { // the wallets that are already open
        long long x;
        cin >> x;
        book.open(id, x);
    }
    while (q--) {
        string op;
        cin >> op;
        if (op == "TOTAL") {
            cout << book.total() << "\n";
            continue;
        }
        long long a;
        cin >> a;
        if (op == "BONUS") {
            cout << book.bonus(a) << "\n";
        } else if (op == "FLOOR") {
            auto r = book.floorAll(a);
            cout << r.first << " " << r.second << "\n";
        } else if (op == "OPEN") {
            long long x;
            cin >> x;
            long long r = book.open(a, x);
            if (r == 0) cout << "OK\n";
            else show(r);
        } else if (op == "PAY") {
            long long x;
            cin >> x;
            show(book.pay(a, x));
        } else if (op == "CLOSE") {
            show(book.close(a));
        } else {
            show(book.bal(a));
        }
    }
}
