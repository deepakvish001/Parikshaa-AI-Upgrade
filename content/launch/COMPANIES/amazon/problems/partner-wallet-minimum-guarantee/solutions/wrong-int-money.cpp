#include <bits/stdc++.h>
using namespace std;

// open, pay, close and bal return the balance to print, or a negative code:
// -1 UNKNOWN, -2 EXISTS, -3 LOW. open returns 0 when it works.
class WalletBook {
    unordered_map<int, int> where;
    vector<int> up;
    vector<long long> value, sz;
    priority_queue<pair<long long, int>, vector<pair<long long, int>>, greater<pair<long long, int>>> heap;
    long long extra = 0, money = 0;

    int make(long long v, long long s) {
        int g = up.size();
        up.push_back(g);
        value.push_back(v);
        sz.push_back(s);
        heap.push({v, g});
        return g;
    }

    int group(int id) {
        int g = where[id];
        while (up[g] != g) {
            up[g] = up[up[g]];
            g = up[g];
        }
        where[id] = g;
        return g;
    }

public:
    long long open(int id, long long x) {
        if (where.count(id)) return -2;
        where[id] = make(x - extra, 1); // viz: open
        money += x;
        return 0;
    }

    long long pay(int id, long long x) {
        if (!where.count(id)) return -1;
        int g = group(id);
        long long now = value[g] + extra + x;
        if (now < 0) return -3;
        sz[g]--;
        where[id] = make(now - extra, 1);
        money += x;
        return now;
    }

    long long close(int id) {
        if (!where.count(id)) return -1;
        int g = group(id);
        long long now = value[g] + extra;
        sz[g]--;
        where.erase(id);
        money -= now;
        return now;
    }

    long long bal(int id) {
        if (!where.count(id)) return -1;
        return value[group(id)] + extra; // viz: bal
    }

    // returns the number of open wallets
    long long bonus(long long v) {
        extra += v;
        money += v * (long long)where.size(); // viz: bonus
        return where.size();
    }

    // returns {wallets raised, money added}
    pair<long long, long long> floorAll(long long f) {
        long long target = f - extra, raised = 0;
        int added = 0;
        vector<int> low;
        while (!heap.empty() && heap.top().first < target) {
            auto [v, g] = heap.top();
            heap.pop();
            low.push_back(g);
            raised += sz[g];
            added += sz[g] * (target - v);
        }
        if (raised) {
            int fresh = make(target, raised); // viz: floor
            for (int g : low) up[g] = fresh;
        }
        money += added;
        return {raised, (long long)added};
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
