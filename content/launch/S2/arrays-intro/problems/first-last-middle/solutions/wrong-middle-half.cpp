#include <bits/stdc++.h>
using namespace std;

int firstMark(const vector<int>& a) {
    return a[0];
}

int lastMark(const vector<int>& a) {
    int n = a.size();
    return a[n - 1];
}

// Wrong: uses n / 2 as the middle box. For odd n it is the same as (n - 1) / 2, but for even n
// it picks the right one of the two middle boxes (n = 4 gives box 2 instead of box 1).
int middleMark(const vector<int>& a) {
    int n = a.size();
    return a[n / 2];
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int t;
    cin >> t;
    while (t--) {
        int n;
        cin >> n;
        vector<int> a(n);
        for (int i = 0; i < n; i++) cin >> a[i];
        cout << firstMark(a) << ' ' << lastMark(a) << ' ' << middleMark(a) << '\n';
    }
    return 0;
}
