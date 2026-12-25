#include <bits/stdc++.h>
using namespace std;

// v holds the coupon values. Return how many bills exactly one set can pay.
int clearBills(const vector<int>& v) {
    int sum = 0;
    for (int c : v) sum += c;
    vector<int> ways(sum + 1, 0);
    ways[0] = 1;
    int top = 0;
    for (int c : v) {
        top += c;
        for (int s = top; s >= c; s--) ways[s] = min(2, ways[s] + ways[s - c]);  // viz: coupon
    }
    int clear = 0;
    for (int s = 1; s <= sum; s++)
        if (ways[s] == 1) clear++;
    return clear;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<int> v(n);
    for (int& c : v) cin >> c;
    cout << clearBills(v) << '\n';
    return 0;
}
