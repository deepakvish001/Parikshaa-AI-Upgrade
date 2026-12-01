#include <bits/stdc++.h>
using namespace std;

// Guest j does NOT meet guest i only if j left by the time i came (b_j <= a_i)
// or j came when i had already left (a_j >= b_i). Touching is not meeting.
// So met[i] = (n - 1) - (ends <= a_i) - (starts >= b_i), counted in sorted arrays.
// Returns {pairs, best guest, best count}; pairs can pass 2^31, so it is long long.
tuple<long long, int, int> meetings(const vector<int>& sa, const vector<int>& sb) {
    int n = sa.size();
    vector<int> starts(sa), ends(sb);
    sort(starts.begin(), starts.end());
    sort(ends.begin(), ends.end());
    long long total = 0;
    int bestGuest = 0, best = -1;
    for (int i = 0; i < n; i++) {
        int a = sa[i], b = sb[i];
        int gone = upper_bound(ends.begin(), ends.end(), a) - ends.begin();
        int later = n - (lower_bound(starts.begin(), starts.end(), b) - starts.begin());
        int met = n - 1 - gone - later;  // viz: guest
        total += met;
        if (met > best) {
            best = met; bestGuest = i + 1;  // viz: best
        }
    }
    return {total / 2, bestGuest, best};
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<int> a(n), b(n);
    for (int k = 0; k < n; k++) cin >> a[k] >> b[k];
    auto [pairs, who, cnt] = meetings(a, b);
    cout << pairs << '\n' << who << ' ' << cnt << '\n';
    return 0;
}
