#include <bits/stdc++.h>
using namespace std;

// c[i] is the bit mask of crate i. Return the number of good runs.
long long countRuns(const vector<int>& c, int b, int k) {
    vector<int> have(b, 0), last(b, -1);
    int low = 0, n = c.size();
    long long good = 0;
    for (int r = 0; r < n; r++) {
        bool over = false;
        for (int j = 0; j < b; j++) {
            if (c[r] >> j & 1) {
                have[j]++;
                last[j] = r;
                if (have[j] > k) over = true;
            }
        }
        while (over) {
            int gone = c[low++];
            over = false;
            for (int j = 0; j < b; j++) {
                have[j] -= gone >> j & 1;
                if (have[j] > k) over = true;
            }
        }
        int high = *min_element(last.begin(), last.end());
        good += max(0, high - low + 1);  // viz: end
    }
    return good;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, b, k;
    cin >> n >> b >> k;
    vector<int> c(n);
    for (int& x : c) cin >> x;
    cout << countRuns(c, b, k) << '\n';
    return 0;
}
