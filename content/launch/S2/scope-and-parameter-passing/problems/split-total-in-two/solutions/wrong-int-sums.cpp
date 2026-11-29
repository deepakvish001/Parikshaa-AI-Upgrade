#include <bits/stdc++.h>
using namespace std;

// Wrong: keeps the sums in int. Three shops of 10^9 already pass 2^31 - 1, so total
// and left overflow (undefined behaviour) on big lanes.
void bestSplit(const vector<int>& a, int& bestK, int& bestDiff) {
    int n = a.size();
    int total = 0;
    for (int x : a) total += x;
    int left = 0;
    for (int k = 1; k < n; k++) {
        left += a[k - 1];
        int gap = abs(left - (total - left));
        if (k == 1 || gap < bestDiff) {
            bestK = k;
            bestDiff = gap;
        }
    }
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<int> a(n);
    for (int i = 0; i < n; i++) cin >> a[i];
    int bestK = 0, bestDiff = 0;
    bestSplit(a, bestK, bestDiff);
    cout << bestK << ' ' << bestDiff << '\n';
    return 0;
}
