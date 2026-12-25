#include <bits/stdc++.h>
using namespace std;

// Fill side (n letters L or R) and return the difference.
long long splitStones(int n, long long s, string& side) {
    long long total = n * s + (long long)n * (n - 1) / 2;
    long long k = n / 2;
    long long low = k * s + k * (k - 1) / 2;
    long long goal = min(total / 2, low + k * (n - k));
    long long full = (goal - low) / (n - k), rest = (goal - low) % (n - k);
    side.assign(n, 'R');
    for (long long i = 0; i < k; i++) {
        long long move = 0;
        if (i >= k - full) move = n - k;
        else if (i == k - full - 1) move = rest;
        side[i + move] = 'L';  // viz: place
    }
    return total - 2 * goal;
}

int main() {
    int n;
    long long s;
    cin >> n >> s;
    string side;
    long long diff = splitStones(n, s, side);
    cout << diff << '\n' << side << '\n';
    return 0;
}
