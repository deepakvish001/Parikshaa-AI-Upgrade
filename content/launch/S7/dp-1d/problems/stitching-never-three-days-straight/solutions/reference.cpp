#include <bits/stdc++.h>
using namespace std;

long long bestStitching(const vector<int>& earn) {
    long long rest = 0, one = 0, two = 0;
    for (int money : earn) {
        long long newRest = max({rest, one, two});
        two = one + money;
        one = rest + money;
        rest = newRest;  // viz: day
    }
    return max({rest, one, two});
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<int> earn(n);
    for (int& x : earn) cin >> x;
    cout << bestStitching(earn) << '\n';
    return 0;
}
