#include <bits/stdc++.h>
using namespace std;

long long totalTurns(const vector<int>& a) {
    long long n = a.size();
    int low = *min_element(a.begin(), a.end()), high = *max_element(a.begin(), a.end());
    long long lengths = n * (n + 1) * (n + 2) / 6;
    int far = 0;
    vector<int> seen(2 * n + 1);
    for (int t = low; t < high; t++) {
        fill(seen.begin(), seen.end(), 0);
        long long at = n, below = 0, above = 0, dist = 0;
        seen[at] = 1;
        for (int x : a) {
            int here = seen[at];
            if (x > t) {
                dist += below + here - above;
                below += here;
                at++;
                above -= seen[at];
            } else {
                dist += above + here - below;
                above += here;
                at--;
                below -= seen[at];
            }
            seen[at]++;
            far += dist;  // viz: walk
        }
    }
    return ((high - low) * lengths - far) / 2 % 1000000007;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<int> a(n);
    for (int& x : a) cin >> x;
    cout << totalTurns(a) << '\n';
    return 0;
}
