#include <bits/stdc++.h>
using namespace std;

struct RepeatedMissing {
    int repeated;
    int missing;
};

// The values of a are the numbers 1..n, except that one number appears twice
// and one number is missing. Return the repeated one and the missing one.
RepeatedMissing repeatedAndMissing(const vector<int>& a) {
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
    RepeatedMissing r = repeatedAndMissing(a);
    cout << r.repeated << ' ' << r.missing << '\n';
    return 0;
}
