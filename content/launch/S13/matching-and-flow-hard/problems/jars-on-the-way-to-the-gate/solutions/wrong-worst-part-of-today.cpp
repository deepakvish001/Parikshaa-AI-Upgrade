#include <bits/stdc++.h>
using namespace std;

int main() {
    int n, q;
    cin >> n >> q;
    vector<int> parent(n + 1, 0);
    vector<long long> lack(n + 1), rooms(n + 1, 1);
    for (int i = 2; i <= n; i++) cin >> parent[i];
    for (int i = 1; i <= n; i++) {
        cin >> lack[i];
        lack[i] = -lack[i];
    }
    for (int i = 1; i <= n; i++) {
        long long d;
        cin >> d;
        lack[i] += d;
    }
    for (int v = n; v >= 2; v--)
        if (lack[v] > 0) {
            lack[parent[v]] += lack[v];
            rooms[parent[v]] += rooms[v];
        }
    while (q--) {
        long long t;
        cin >> t;
        cout << max(0LL, lack[1] - t * rooms[1]) << '\n';
    }
}
