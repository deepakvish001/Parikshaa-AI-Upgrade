#include <bits/stdc++.h>
using namespace std;

// p[i] is the senior of member i, for i = 2..n. Return the smallest minute.
int alertTime(int n, const vector<int>& p, int k) {
    vector<int> head(n + 1, 0), link(n + 1, 0), latest(n + 1, 0), times;
    for (int v = 2; v <= n; v++) {
        link[v] = head[p[v]];
        head[p[v]] = v;
    }
    int low = 0, high = n - 1;
    while (low < high) {
        int mid = (low + high) / 2;  // viz: try
        int pagers = 0;
        for (int v = n; v >= 1; v--) {
            times.clear();
            for (int c = head[v]; c; c = link[c]) times.push_back(latest[c]);
            sort(times.begin(), times.end());
            int kept = 0;
            for (int t : times)
                if (t > kept) kept++;
            int first = times.size() - kept;
            pagers += first;
            latest[v] = mid;
            for (int j = 0; j < kept; j++) latest[v] = min(latest[v], times[first + j] - j - 1);
        }
        if (pagers <= k) {
            high = mid;  // viz: yes
        } else {
            low = mid + 1;  // viz: no
        }
    }
    return low;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, k;
    cin >> n >> k;
    vector<int> p(n + 1, 0);
    for (int i = 2; i <= n; i++) cin >> p[i];
    cout << alertTime(n, p, k) << '\n';
    return 0;
}
