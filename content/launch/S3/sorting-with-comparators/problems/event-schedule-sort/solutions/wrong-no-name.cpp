#include <bits/stdc++.h>
using namespace std;

// Bug: the comparator stops after start and length. Events that tie on both stay in input order
// (stable_sort keeps it), not in name order.
struct Event {
    long long start, length;
    string name;
};

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<Event> ev(n);
    for (auto& e : ev) {
        long long s, t;
        cin >> s >> t >> e.name;
        e.start = s;
        e.length = t - s;
    }
    stable_sort(ev.begin(), ev.end(), [](const Event& a, const Event& b) {
        if (a.start != b.start) return a.start < b.start;
        return a.length < b.length;
    });
    string out;
    for (const auto& e : ev) out += e.name + '\n';
    cout << out;
    return 0;
}
