#include <bits/stdc++.h>
using namespace std;

const long long NO_PRICE = LLONG_MAX;  // bigger than every real price

// first: the lowest price so far. second: the lowest price strictly above first.
long long secondLowest(const vector<long long>& a) {
    long long first = NO_PRICE, second = NO_PRICE;
    for (int i = 0; i < (int)a.size(); i++) {
        long long x = a[i];
        if (x < first) {
            second = first;
            first = x;  // viz: new-first
        } else if (x > first && x < second) {
            second = x;  // viz: new-second
        }
    }
    if (second == NO_PRICE) {
        return -1;  // viz: none
    }
    return second;  // viz: answer
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<long long> a(n);
    for (int i = 0; i < n; i++) cin >> a[i];
    long long answer = secondLowest(a);
    if (answer == -1) cout << "NONE\n";
    else cout << answer << '\n';
    return 0;
}
