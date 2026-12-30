#include <bits/stdc++.h>
using namespace std;

// How many points, and their sum.
struct Total {
    int count;
    long long sum;
};

class Store {
public:
    Store(int size, int most) {
        // TODO: the series, and up to where blocks are shrunk
    }

    bool add(const string& name, int at, int value) {
        return true;
    }

    int shrink(int before) {
        return 0;
    }

    Total total(const string& name, int start, int end) {
        return {0, 0};
    }

    bool alarm(const string& name, int limit, int minutes, int now) {
        return false;
    }
};

// ---- The program around your class. ----
int main() {
    int q, size, most;
    cin >> q >> size >> most;
    Store store(size, most);
    for (int i = 1; i < q; i++) {
        string what, name;
        int a, b, c;
        cin >> what;
        if (what == "add") {
            cin >> name >> a >> b;
            cout << (store.add(name, a, b) ? "stored\n" : "refused\n");
        } else if (what == "shrink") {
            cin >> a;
            cout << store.shrink(a) << "\n";
        } else if (what == "total") {
            cin >> name >> a >> b;
            auto [count, sum] = store.total(name, a, b);
            cout << count << " " << sum << "\n";
        } else {
            cin >> name >> a >> b >> c;
            cout << (store.alarm(name, a, b, c) ? "ring\n" : "quiet\n");
        }
    }
}
