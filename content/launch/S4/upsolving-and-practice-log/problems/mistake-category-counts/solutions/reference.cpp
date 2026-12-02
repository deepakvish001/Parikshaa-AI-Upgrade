#include <bits/stdc++.h>
using namespace std;

// The fixed order of the categories: it breaks ties between equal counts.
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
        if (day >= bestDay) {  // >=: on the same day, the line written later is the more recent one
            bestDay = day;
            latest = cat;
        }
        cnt[c]++;  // viz: count
    }
    // Most frequent first; on equal counts the smaller position in CATS comes first.
    int order[5] = {0, 1, 2, 3, 4};
    sort(order, order + 5, [&](int a, int b) {
        if (cnt[a] != cnt[b]) return cnt[a] > cnt[b];
        return a < b;
    });
    for (int c : order) {
        if (cnt[c] > 0) {  // a category with no mistakes is not printed
            cout << CATS[c] << " " << cnt[c] << "\n";  // viz: line
        }
    }
    cout << latest << "\n";
    return 0;
}
