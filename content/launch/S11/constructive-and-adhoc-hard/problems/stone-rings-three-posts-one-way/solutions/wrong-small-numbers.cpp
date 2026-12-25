#include <bits/stdc++.h>
using namespace std;

const long long MOD = 1000000007;

long long gather(const vector<int>& at, int rings, int post, const vector<long long>& one, const vector<long long>& two) {
    long long cost = 0;
    for (int i = rings - 1; i >= 0; i--) {
        int here = at[i];  // viz: ring
        if (here == post) continue;
        if ((post - here + 3) % 3 == 1) cost += 1 + two[i];
        else cost += 2 + one[i] + two[i];
        post = (here + 2) % 3;
    }
    return cost % MOD;
}

// Return the smallest number of moves from s to t, modulo 1000000007.
long long ringMoves(const string& s, const string& t) {
    int n = s.size();
    vector<long long> one(n + 1, 0), two(n + 1, 0);
    for (int m = 1; m <= n; m++) {
        int a = one[m - 1], b = two[m - 1];
        int x = 2 * (unsigned)b + 1, y = 2 * (unsigned)b + a + 2;
        one[m] = x % (int)MOD;
        two[m] = y % (int)MOD;
    }
    vector<int> now(n), goal(n), mirrored(n);
    for (int i = 0; i < n; i++) {
        now[i] = s[i] - 'A';
        goal[i] = t[i] - 'A';
        mirrored[i] = (3 - goal[i]) % 3;
    }
    int top = n - 1;
    while (top >= 0 && now[top] == goal[top]) top--;
    if (top < 0) return 0;
    int start = now[top];
    int steps = (goal[top] - start + 3) % 3, other = (start + 2) % 3;
    long long first = gather(now, top, other, one, two);
    if (steps == 1) return (first + 1 + gather(mirrored, top, (3 - other) % 3, one, two)) % MOD;
    return (first + 2 + one[top] + gather(mirrored, top, (3 - start) % 3, one, two)) % MOD;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int q;
    cin >> q;
    while (q--) {
        string s, t;
        cin >> s >> t;
        cout << ringMoves(s, t) << '\n';
    }
    return 0;
}
