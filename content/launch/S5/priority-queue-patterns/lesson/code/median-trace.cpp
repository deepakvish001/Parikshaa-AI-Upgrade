#include <bits/stdc++.h>
using namespace std;

// The dry run: the running median of 6 2 9 4 4 11 1 7 with two heaps.
// low is shown top first (largest first), high top first (smallest first).
priority_queue<int> low;
priority_queue<int, vector<int>, greater<int>> high;

template <class PQ> string show(PQ pq) {  // a copy, popped in heap order
    string s;
    while (!pq.empty()) { s += (s.empty() ? "" : " ") + to_string(pq.top()); pq.pop(); }
    return "[" + s + "]";
}

int main() {
    vector<int> stream = {6, 2, 9, 4, 4, 11, 1, 7};
    cout << "stream: 6 2 9 4 4 11 1 7\n";
    for (int x : stream) {
        string line = "add " + to_string(x) + ":";
        if (low.empty() || x <= low.top()) { low.push(x); line += " into low"; }
        else { high.push(x); line += " into high"; }
        if (low.size() > high.size() + 1) {
            line += ", move " + to_string(low.top()) + " to high";
            high.push(low.top()); low.pop();
        } else if (high.size() > low.size()) {
            line += ", move " + to_string(high.top()) + " to low";
            low.push(high.top()); high.pop();
        }
        string med;
        if (low.size() > high.size()) med = to_string(low.top());
        else {
            long long s = (long long)low.top() + high.top();
            med = to_string(s / 2) + (s % 2 ? ".5" : "");
        }
        cout << line << "; low " << show(low) << " high " << show(high) << " -> median " << med << "\n";
    }
}
