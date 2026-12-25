#include <bits/stdc++.h>
using namespace std;

// values holds the n numbers on the cards. Return the largest total.
long long bestTotal(int n, int k, vector<int> values) {
    sort(values.begin(), values.end());
    long long total = 0;
    int smallest = 1000000000;
    for (int i = 0; i < n; i++) {
        int value = values[i];
        if (value < 0 && k > 0) {
            value = -value;
            k--;
        }
        total += value;  // viz: card
        smallest = std::min(smallest, abs(value));
    }
    int first = values[0] < 0 ? -values[0] : values[0];
    if (k % 2 == 1) total -= 2LL * first;
    return total;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, k;
    cin >> n >> k;
    vector<int> values(n);
    for (int i = 0; i < n; i++) cin >> values[i];
    cout << bestTotal(n, k, values) << '\n';
    return 0;
}
