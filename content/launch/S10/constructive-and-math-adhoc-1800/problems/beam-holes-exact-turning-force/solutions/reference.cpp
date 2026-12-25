#include <bits/stdc++.h>
using namespace std;

// Return the weights for holes 1..n with total pull t, or {-1}.
vector<int> placeStones(int n, long long t) {
    long long least = 1LL * n * (n + 1) * (n + 2) / 6;
    long long most = 1LL * n * (n + 1) * (2 * n + 1) / 6;
    if (t < least || t > most) return {-1};
    vector<int> res(n, 0);
    int low = 1, s = n;
    while (s > 4) {
        long long rest = t - 1LL * s * s;
        if (rest >= 1LL * (s - 1) * s * (s + 1) / 6) {
            res[s - 1] = low + s - 1;  // viz: heavy
            t = rest;
        } else {
            res[s - 1] = low;  // viz: light
            low++;
            t -= 1LL * s * (s + 1) / 2;
        }
        s--;
    }
    vector<int> pick(s);
    for (int i = 0; i < s; i++) pick[i] = i + 1;
    do {
        long long total = 0;
        for (int i = 0; i < s; i++) total += 1LL * (i + 1) * pick[i];
        if (total == t) {
            for (int i = 0; i < s; i++) res[i] = low + pick[i] - 1;
            return res;
        }
    } while (next_permutation(pick.begin(), pick.end()));
    return {-1};
}

int main() {
    int n;
    long long t;
    cin >> n >> t;
    vector<int> res = placeStones(n, t);
    for (size_t i = 0; i < res.size(); i++) printf(i ? " %d" : "%d", res[i]);
    printf("\n");
    return 0;
}
