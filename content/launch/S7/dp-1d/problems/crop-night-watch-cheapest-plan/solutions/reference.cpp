#include <bits/stdc++.h>
using namespace std;

long long cheapestWatch(const vector<int>& cost) {
    long long before = 0, last = 0;
    for (int price : cost) {
        long long now = price + min(before, last);  // viz: night
        before = last;
        last = now;
    }
    return min(before, last);
}

int main() {
    int n;
    cin >> n;
    vector<int> cost(n);
    for (int& x : cost) cin >> x;
    cout << cheapestWatch(cost) << '\n';
    return 0;
}
