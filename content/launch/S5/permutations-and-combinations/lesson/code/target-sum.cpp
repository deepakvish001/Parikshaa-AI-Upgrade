#include <bits/stdc++.h>
using namespace std;

vector<int> cur;

string show(const vector<int>& v) {
    string s = "[";
    for (int j = 0; j < (int)v.size(); j++) s += (j ? ", " : "") + to_string(v[j]);
    return s + "]";
}

// Items may be reused: after taking a[i], the next call starts at i again.
void reuse(const vector<int>& a, int start, int left) {
    if (left == 0) { cout << show(cur) << "\n"; return; }
    for (int i = start; i < (int)a.size(); i++) {
        if (a[i] > left) break;            // sorted and positive: the rest are bigger too
        cur.push_back(a[i]);
        reuse(a, i, left - a[i]);          // i, not i + 1
        cur.pop_back();
    }
}

// Each position used at most once, and no group printed twice.
void once(const vector<int>& a, int start, int left) {
    if (left == 0) { cout << show(cur) << "\n"; return; }
    for (int i = start; i < (int)a.size(); i++) {
        if (i > start && a[i] == a[i - 1]) continue;   // same value at this level: skip
        if (a[i] > left) break;
        cur.push_back(a[i]);
        once(a, i + 1, left - a[i]);       // i + 1: this position is spent
        cur.pop_back();
    }
}

int main() {
    vector<int> coins = {5, 2, 3};
    sort(coins.begin(), coins.end());
    cout << "reuse, target 8:\n";
    reuse(coins, 0, 8);
    vector<int> cards = {2, 5, 2, 1, 2};
    sort(cards.begin(), cards.end());      // {1, 2, 2, 2, 5}
    cout << "once, target 5:\n";
    once(cards, 0, 5);
    return 0;
}
