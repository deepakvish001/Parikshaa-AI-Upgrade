#include <bits/stdc++.h>
using namespace std;

// open, pay, close and bal return the balance to print, or a negative code:
// -1 UNKNOWN, -2 EXISTS, -3 LOW. open returns 0 when it works.
class WalletBook {
    vector<long long> val; // balance minus the bonus total
    vector<char> on;
    long long extra = 0, money = 0, opened = 0;
    static constexpr long long OFF = LLONG_MAX / 2;

public:
    WalletBook() { val.reserve(200005); on.reserve(200005); }
    void grow(int id) {
        if (id >= (int)val.size()) {
            val.resize(id + 1, OFF);
            on.resize(id + 1, 0);
        }
    }
    long long open(int id, long long x) {
        grow(id);
        if (on[id]) return -2;
        on[id] = 1;
        val[id] = x - extra;
        money += x;
        opened++;
        return 0;
    }
    long long pay(int id, long long x) {
        grow(id);
        if (!on[id]) return -1;
        long long now = val[id] + extra + x;
        if (now < 0) return -3;
        val[id] += x;
        money += x;
        return now;
    }
    long long close(int id) {
        grow(id);
        if (!on[id]) return -1;
        long long now = val[id] + extra;
        on[id] = 0;
        val[id] = OFF; // a closed wallet is never below a floor
        money -= now;
        opened--;
        return now;
    }
    long long bal(int id) {
        grow(id);
        return on[id] ? val[id] + extra : -1;
    }
    long long bonus(long long v) {
        extra += v;
        money += v * opened;
        return opened;
    }
    pair<long long, long long> floorAll(long long f) {
        long long target = f - extra, raised = 0, added = 0;
        for (long long &v : val) {
            long long low = v < target;
            raised += low;
            added += low ? target - v : 0;
            v = low ? target : v;
        }
        money += added;
        return {raised, added};
    }
    long long total() {
        return money;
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
