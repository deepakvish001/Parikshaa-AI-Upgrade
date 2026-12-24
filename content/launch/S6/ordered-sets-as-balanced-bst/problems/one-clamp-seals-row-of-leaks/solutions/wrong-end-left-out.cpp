#include <bits/stdc++.h>
using namespace std;

struct Event {
    string kind;
    int x, w;
};

// Return {p, sealed} for every clamp.
vector<pair<int, int>> fixLeaks(const vector<Event>& events) {
    set<int> leaks;
    vector<pair<int, int>> answers;
    for (const Event& e : events) {
        if (e.kind == "leak") {
            leaks.insert(e.x);
            continue;
        }
        auto it = leaks.lower_bound(e.x);  // viz: find
        if (it == leaks.end()) {
            answers.push_back({-1, 0});
            continue;
        }
        int p = *it, sealed = 0;
        long long end = (long long)p + e.w;
        while (it != leaks.end() && (*it < end || *it == p)) {
            it = leaks.erase(it);
            sealed++;
        }
        answers.push_back({p, sealed});
    }
    return answers;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int q;
    cin >> q;
    vector<Event> events(q);
    for (Event& e : events) {
        cin >> e.kind >> e.x;
        e.w = 0;
        if (e.kind == "clamp") cin >> e.w;
    }
    for (const auto& [p, sealed] : fixLeaks(events)) cout << p << ' ' << sealed << '\n';
    return 0;
}
