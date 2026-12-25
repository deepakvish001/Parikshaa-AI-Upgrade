#include <bits/stdc++.h>
using namespace std;

// val and after use dancers 1..n. Return the numbers of the new ring from start.
vector<int> joinRing(int n, const vector<int>& val, const vector<int>& after, int start, int x) {
    vector<int> ring;
    int node = start;
    for (int i = 0; i < n; i++) {
        ring.push_back(val[node]);
        node = after[node];
    }
    int place = 1;
    for (int i = 0; i < n; i++) {
        int a = ring[i], b = ring[(i + 1) % n];
        bool fits = (a <= x && x <= b) || (a > b && (x >= a || x <= b));  // viz: check
        if (fits) {
            place = i + 1;
            break;
        }
    }
    ring.insert(ring.begin() + place, x);
    return ring;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, start, x;
    cin >> n >> start >> x;
    vector<int> val(n + 1), after(n + 1);
    for (int i = 1; i <= n; i++) cin >> val[i];
    for (int i = 1; i <= n; i++) cin >> after[i];
    for (int v : joinRing(n, val, after, start, x)) cout << v << ' ';
    cout << '\n';
    return 0;
}
