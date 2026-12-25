#include <bits/stdc++.h>
using namespace std;

// size is in recording order; at most L videos a night, d nights. Return the cap or -1.
long long smallestCap(int n, int d, int L, const vector<int>& size) {
    if (n > (long long)d * L) return -1;
    long long low = 0, high = 0;
    int sum = 0;
    for (int s : size) {
        low = std::max<long long>(low, s);
        sum = (int)((unsigned)sum + (unsigned)s);
    }
    high = sum;
    while (low < high) {
        long long cap = (low + high) / 2, used = 0;
        int nights = 1, files = 0;
        for (int s : size) {
            if (used + s > cap || files == L) {
                nights++;
                used = 0;
                files = 0;
            }
            used += s;
            files++;
        }
        if (nights <= d) {
            high = cap;  // viz: fits
        } else {
            low = cap + 1;  // viz: short
        }
    }
    return low;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, d, L;
    cin >> n >> d >> L;
    vector<int> size(n);
    for (int& s : size) cin >> s;
    cout << smallestCap(n, d, L, size) << '\n';
    return 0;
}
