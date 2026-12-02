#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int m, q;
    cin >> m >> q;
    vector<long long> days;   // every review day, 4 per mistake
    days.reserve(4 * (size_t)m);
    for (int i = 0; i < m; i++) {
        long long d;
        cin >> d;
        days.push_back(d + 1); days.push_back(d + 3); days.push_back(d + 7); days.push_back(d + 21);   // viz: mistake
    }
    sort(days.begin(), days.end());
    int total = (int)days.size();   // viz: sorted
    string out;
    while (q--) {
        long long l, r;
        cin >> l >> r;
        // first index with days[i] >= l (total if there is none)
        int lo = 0, hi = total - 1, first = total;
        while (lo <= hi) {
            int mid = lo + (hi - lo) / 2;
            if (days[mid] >= l) { first = mid; hi = mid - 1; }
            else lo = mid + 1;
        }
        // last index with days[i] <= r (-1 if there is none)
        lo = 0; hi = total - 1;
        int last = -1;
        while (lo <= hi) {
            int mid = lo + (hi - lo) / 2;
            if (days[mid] <= r) { last = mid; lo = mid + 1; }
            else hi = mid - 1;
        }
        int ans = last - first + 1;
        out += to_string(ans);   // viz: query
        out += '\n';
    }
    cout << out;
    return 0;
}
