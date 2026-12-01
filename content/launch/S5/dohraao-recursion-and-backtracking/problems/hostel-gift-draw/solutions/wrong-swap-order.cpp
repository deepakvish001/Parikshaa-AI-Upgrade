#include <bits/stdc++.h>
using namespace std;

int n;
vector<int> room, p;
vector<string> ways;

// Wrong: makes the orders by swapping p[i] with each later place (the swap method).
// It finds every valid way, but not in dictionary order: after swapping, the tail
// is no longer sorted, so for n >= 4 some ways come out of order.
void build(int i) {
    if (i > n) {
        for (int k = 1; k <= n; k++)
            if (p[k] == k || p[k] == room[k]) return;
        string w;
        for (int k = 1; k <= n; k++) {
            if (k > 1) w += ' ';
            w += to_string(p[k]);
        }
        ways.push_back(w);
        return;
    }
    for (int j = i; j <= n; j++) {
        swap(p[i], p[j]);
        build(i + 1);
        swap(p[i], p[j]);
    }
}

int main() {
    cin >> n;
    room.assign(n + 1, 0);
    p.assign(n + 1, 0);
    for (int k = 1; k <= n; k++) cin >> room[k];
    for (int k = 1; k <= n; k++) p[k] = k;
    build(1);
    cout << ways.size() << '\n';
    for (auto& w : ways) cout << w << '\n';
    return 0;
}
