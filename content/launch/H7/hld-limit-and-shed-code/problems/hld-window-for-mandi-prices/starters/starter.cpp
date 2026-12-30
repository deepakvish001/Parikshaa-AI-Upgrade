#include <bits/stdc++.h>
using namespace std;

class Limit {
public:
    Limit(int limit, int window) {
        // TODO: the settings, and what you keep for each shop
    }

    bool ask(const string& shop, int now) {
        return true;
    }

    int left(const string& shop, int now) {
        return 0;
    }
};

// ---- The program around your class. ----
int main() {
    int q, most, window;
    cin >> q >> most >> window;
    Limit limit(most, window);
    for (int i = 1; i < q; i++) {
        string kind, shop;
        int now;
        cin >> kind >> now >> shop;
        if (kind == "ask") cout << shop << (limit.ask(shop, now) ? " served\n" : " refused\n");
        else cout << shop << " left " << limit.left(shop, now) << "\n";
    }
}
