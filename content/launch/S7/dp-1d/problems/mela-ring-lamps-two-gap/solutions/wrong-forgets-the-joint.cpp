#include <bits/stdc++.h>
using namespace std;

// The best total on the straight stretch joy[left..right], both ends included.
long long lineBest(const vector<int>& joy, int left, int right) {
    long long three = 0, two = 0, one = 0;
    for (int i = left; i <= right; i++) {
        long long now = max(one, three + joy[i]);  // viz: stall
        three = two;
        two = one;
        one = now;
    }
    return one;
}

long long mostJoy(const vector<int>& joy) {
    int n = joy.size();
    long long best = lineBest(joy, 0, n - 1);
    best = max(best, joy[0] + lineBest(joy, 3, n - 3));
    if (n > 1) best = max(best, joy[1] + lineBest(joy, 4, n - 2));
    return best;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<int> joy(n);
    for (int& x : joy) cin >> x;
    cout << mostJoy(joy) << '\n';
    return 0;
}
