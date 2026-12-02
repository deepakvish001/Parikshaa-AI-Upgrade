#include <bits/stdc++.h>
using namespace std;

// Mistake (edge case): prints all 5 categories, including those with 0 mistakes, as "typo 0".
// The statement prints only the categories that appear at least once.
const string CATS[5] = {"misread", "edge-case", "overflow", "algorithm", "typo"};

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    int cnt[5] = {0, 0, 0, 0, 0};
    int bestDay = 0;
    string latest;
    for (int k = 0; k < n; k++) {
        int day;
        string id, cat;
        cin >> day >> id >> cat;
        int c = 0;
        while (CATS[c] != cat) c++;
        if (day >= bestDay) { bestDay = day; latest = cat; }
        cnt[c]++;
    }
    int order[5] = {0, 1, 2, 3, 4};
    stable_sort(order, order + 5, [&](int a, int b) { return cnt[a] > cnt[b]; });
    for (int c : order) cout << CATS[c] << " " << cnt[c] << "\n";
    cout << latest << "\n";
    return 0;
}
