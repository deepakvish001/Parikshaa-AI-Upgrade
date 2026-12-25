#include <bits/stdc++.h>
using namespace std;

int findBoss(vector<int>& boss, int x) {
    while (boss[x] != x) {
        boss[x] = boss[boss[x]];
        x = boss[x];
    }
    return x;
}

// Road j joins a[j] and b[j] with heat w[j]. Return the n totals for k = 1..n.
vector<long long> labDamage(int n, const vector<int>& a, const vector<int>& b, const vector<int>& w) {
    // TODO: your code here
    return vector<long long>(n, 0);
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    // read the input, solve, print
    return 0;
}
