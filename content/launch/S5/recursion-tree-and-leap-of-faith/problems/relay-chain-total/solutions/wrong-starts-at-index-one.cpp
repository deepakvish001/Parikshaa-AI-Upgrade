#include <bits/stdc++.h>
using namespace std;

vector<long long> v;
vector<int> nx;

// Wrong: it stores the runners 0-based (runner r at index r - 1) and turns next into 0-based
// with -1 meaning "the race ends", but then starts the chain at index 1, thinking "runner 1".
// Index 1 is runner 2, so it adds the chain of runner 2 instead.
long long relayTotal(int i) {
    if (i < 0) return 0;
    return v[i] + relayTotal(nx[i]);
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    v.assign(n + 1, 0);    // one extra slot "to be safe"
    nx.assign(n + 1, -1);
    for (int i = 0; i < n; i++) cin >> v[i];
    for (int i = 0; i < n; i++) {
        int x;
        cin >> x;
        nx[i] = x - 1;
    }
    cout << relayTotal(1) << '\n';
    return 0;
}
