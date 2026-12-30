#include <bits/stdc++.h>
using namespace std;

class RetryBudget {
    int percent, spare, window;
    deque<int> calls, used;

    void forget(deque<int>& times, int now) {
        while (!times.empty() && now - times.front() >= window) times.pop_front();
    }

public:
    RetryBudget(int percent, int spare, int window) : percent(percent), spare(spare), window(window) {}

    void first(int now) {
        calls.push_back(now);
    }

    bool mayRetry(int now) {
        forget(calls, now);
        forget(used, now);
        int allowed = max(spare, (int)calls.size() * percent / 100);
        if ((int)used.size() >= allowed) return false;
        used.push_back(now);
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
