#include <bits/stdc++.h>
using namespace std;

struct MaxCount {
    int value;
    int count;
};

// Return the biggest value in a, and how many times it appears.
MaxCount maxAndItsCount(const vector<int>& a) {
    // TODO: your code here
    return {0, 0};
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
