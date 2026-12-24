#include <bits/stdc++.h>
using namespace std;

class OpenApps {
    int limit;
    list<int> apps;  // newest at the front
    unordered_map<int, list<int>::iterator> where;

public:
    OpenApps(int limit) : limit(limit) {}
    int openApp(int app) {
        auto it = where.find(app);
        int closed = -1;
        if (it != where.end()) {
            apps.splice(apps.begin(), apps, it->second);
        } else {
            apps.push_front(app);
            where[app] = apps.begin();
            if ((int)apps.size() > limit) {
                closed = apps.back();
                where.erase(closed);
                apps.pop_back();
            }
        }
        return closed;  // viz: open
    }
    int closeApp(int app) {
        auto it = where.find(app);
        if (it == where.end()) return 0;
        apps.erase(it->second);
        where.erase(it);
        return 1;  // viz: close
    }
    int previousApp() {
        if (apps.size() < 2) return -1;
        return *std::next(apps.begin());  // viz: prev
    }
};

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int limit, q;
    cin >> limit >> q;
    OpenApps phone(limit);
    while (q--) {
        char op;
        int app;
        cin >> op;
        if (op == 'P') cout << phone.previousApp() << '\n';
        else {
            cin >> app;
            cout << (op == 'O' ? phone.openApp(app) : phone.closeApp(app)) << '\n';
        }
    }
    return 0;
}
