#include <bits/stdc++.h>
using namespace std;

// Wrong: in the merge it places a left score first when it is <= the right score, so it also
// counts pairs with EQUAL science marks. "Higher in both" needs strictly higher science too.
long long countPairs(vector<int>& s, vector<int>& tmp, int lo, int hi) {
    if (hi - lo <= 1) return 0;
    int mid = (lo + hi) / 2;
    long long total = countPairs(s, tmp, lo, mid) + countPairs(s, tmp, mid, hi);
    int i = lo, j = mid, k = lo;
    while (i < mid && j < hi) {
        if (s[i] <= s[j]) tmp[k++] = s[i++];
        else {
            total += i - lo;
            tmp[k++] = s[j++];
        }
    }
    while (i < mid) tmp[k++] = s[i++];
    while (j < hi) {
        total += mid - lo;
        tmp[k++] = s[j++];
    }
    for (k = lo; k < hi; k++) s[k] = tmp[k];
    return total;
}

int main() {
    int n;
    cin >> n;
    vector<pair<int, int>> marks(n);
    for (auto& p : marks) cin >> p.first >> p.second;
    sort(marks.begin(), marks.end(), [](const pair<int, int>& a, const pair<int, int>& b) {
        if (a.first != b.first) return a.first < b.first;
        return a.second > b.second;
    });
    vector<int> s(n), tmp(n);
    for (int i = 0; i < n; i++) s[i] = marks[i].second;
    cout << countPairs(s, tmp, 0, n) << '\n';
    return 0;
}
