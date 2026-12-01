#include <bits/stdc++.h>
using namespace std;

// The first box is always box 0.
int firstMark(const vector<int>& a) {
    return a[0];  // viz: first
}

// An array of size n has boxes 0..n - 1, so the last box is n - 1.
int lastMark(const vector<int>& a) {
    int n = a.size();
    return a[n - 1];  // viz: last
}

// (n - 1) / 2: the exact middle for odd n, the left one of the two middle boxes for even n.
int middleMark(const vector<int>& a) {
    int n = a.size();
    int mid = (n - 1) / 2;
    return a[mid];  // viz: middle
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int t;
    cin >> t;
    string out;
    while (t--) {
        int n;
        cin >> n;
        vector<int> a(n);
        for (int i = 0; i < n; i++) cin >> a[i];
        out += to_string(firstMark(a)) + ' ' + to_string(lastMark(a)) + ' ' + to_string(middleMark(a)) + '\n';
    }
    cout << out;
    return 0;
}
