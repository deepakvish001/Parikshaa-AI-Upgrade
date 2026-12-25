#include <bits/stdc++.h>
using namespace std;

// Return the smallest OR of the k team codes.
int smallestBoard(int k, const vector<int>& a) {
    int answer = 0;
    for (int value : a) answer |= value;
    for (int bit = 29; bit >= 0; bit--) {
        if (!(answer >> bit & 1)) continue;
        int limit = answer & ~(1 << bit);  // viz: try
        int prefix = 0, places = 0;
        for (int value : a) {
            prefix ^= value;
            if ((prefix & ~limit) == 0) places++;
        }
        if (places >= k && (prefix & ~limit) == 0) answer = limit;
    }
    return answer;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, k;
    cin >> n >> k;
    vector<int> a(n);
    for (int& x : a) cin >> x;
    cout << smallestBoard(k, a) << '\n';
    return 0;
}
