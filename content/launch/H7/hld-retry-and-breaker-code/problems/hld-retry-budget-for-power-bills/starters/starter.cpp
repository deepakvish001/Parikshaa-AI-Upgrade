#include <bits/stdc++.h>
using namespace std;

class RetryBudget {
public:
    RetryBudget(int percent, int spare, int window) {
        // TODO: the settings, and what you must remember
    }

    void first(int now) {
    }

    bool mayRetry(int now) {
        return true;
    }
};

// ---- The program around your class. ----
int main() {
    int q, percent, spare, window;
    cin >> q >> percent >> spare >> window;
    RetryBudget budget(percent, spare, window);
    set<string> stopped;
    for (int i = 1; i < q; i++) {
        string kind, name;
        int now;
        cin >> kind >> now >> name;
        if (kind == "pay") {
            budget.first(now);
        } else if (!stopped.count(name)) {
            bool again = budget.mayRetry(now);
            if (!again) stopped.insert(name);
            cout << name << (again ? " retry\n" : " stop\n");
        }
    }
}
