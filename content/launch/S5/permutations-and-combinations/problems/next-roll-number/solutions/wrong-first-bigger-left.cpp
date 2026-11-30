#include <bits/stdc++.h>
using namespace std;

bool nextOrder(vector<long long>& a) {
    int n = a.size();
    int i = n - 2;
    while (i >= 0 && a[i] >= a[i + 1]) i--;
    if (i >= 0) {
        // Wrong: looks for the first bigger value from the LEFT of the tail. That is always
        // a[i + 1], the biggest one in a non-increasing tail, not the smallest bigger one.
        int j = i + 1;
        while (a[j] <= a[i]) j++;
        std::swap(a[i], a[j]);
    }
    int lo = i + 1, hi = n - 1;
    while (lo < hi) {
        std::swap(a[lo], a[hi]);
        lo++;
        hi--;
    }
    return i >= 0;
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
        vector<long long> a(n);
        for (auto& x : a) cin >> x;
        bool found = nextOrder(a);
        out += found ? "next" : "wrapped";
        for (long long x : a) out += " " + to_string(x);
        out += '\n';
    }
    cout << out;
    return 0;
}
