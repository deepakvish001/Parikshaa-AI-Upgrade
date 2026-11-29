#include <bits/stdc++.h>
using namespace std;

const int MAXV = 1000000;
int cnt[MAXV + 1];   // big array: global, outside main

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int t;
    cin >> t;
    while (t--) {
        int n;
        cin >> n;
        vector<int> a(n);
        int distinct = 0;
        for (int i = 0; i < n; i++) {
            cin >> a[i];
            if (cnt[a[i]] == 0) distinct++;
            cnt[a[i]]++;
        }
        cout << distinct << '\n';
        for (int i = 0; i < n; i++) cnt[a[i]] = 0;   // reset only the boxes this test used
    }
    return 0;
}
