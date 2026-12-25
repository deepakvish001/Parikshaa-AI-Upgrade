#include <bits/stdc++.h>
using namespace std;

// corridor i joins a[i] and b[i]. Return how many rooms need a prefect.
int busyRooms(int n, const vector<int>& a, const vector<int>& b) {
    vector<long long> doors(n + 1, 0), total(n + 1, 0);
    for (size_t i = 0; i < a.size(); i++) {
        doors[a[i]]++;
        doors[b[i]]++;
    }
    for (size_t i = 0; i < a.size(); i++) {
        int u = a[i], v = b[i];
        total[u] += doors[v];
        total[v] += doors[u];  // viz: share
    }
    int answer = 0;
    for (int r = 1; r <= n; r++)
        if (doors[r] * doors[r] > total[r]) answer++;
    return answer;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, m;
    cin >> n >> m;
    vector<int> a(m), b(m);
    for (int i = 0; i < m; i++) cin >> a[i] >> b[i];
    cout << busyRooms(n, a, b) << '\n';
    return 0;
}
