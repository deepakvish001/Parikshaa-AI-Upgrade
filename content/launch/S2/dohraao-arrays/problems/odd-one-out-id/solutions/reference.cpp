#include <bits/stdc++.h>
using namespace std;

const int MAX_ID = 1000000;
int cnt[MAX_ID + 1];

// Count every badge, then return the one badge that was scanned an odd number of times.
int oddOneOut(const vector<int>& ids) {
    for (int k = 0; k < (int)ids.size(); k++) {
        int badge = ids[k];
        cnt[badge]++;
        int times = cnt[badge];  // viz: count
        (void)times;
    }
    for (int badge = 1; badge <= MAX_ID; badge++) {
        if (cnt[badge] % 2 == 1) {
            return badge;  // viz: found
        }
    }
    return -1;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<int> ids(n);
    for (int k = 0; k < n; k++) cin >> ids[k];
    cout << oddOneOut(ids) << '\n';
    return 0;
}
