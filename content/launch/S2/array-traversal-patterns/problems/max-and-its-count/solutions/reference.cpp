#include <bits/stdc++.h>
using namespace std;

struct MaxCount {
    int value;
    int count;
};

// Start from box 0: it is the best so far and has been seen once.
// A new best starts its count again at 1; an equal value adds 1.
MaxCount maxAndItsCount(const vector<int>& a) {
    int n = a.size();
    int best = a[0];
    int count = 1;
    for (int i = 1; i < n; i++) {
        if (a[i] > best) {
            best = a[i];
            count = 1;  // viz: new-max
        } else if (a[i] == best) {
            count++;  // viz: same-max
        }
    }
    return {best, count};
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<int> a(n);
    for (int i = 0; i < n; i++) cin >> a[i];
    MaxCount r = maxAndItsCount(a);
    cout << r.value << ' ' << r.count << '\n';
    return 0;
}
