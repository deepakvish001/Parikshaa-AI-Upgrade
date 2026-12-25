#include <bits/stdc++.h>
using namespace std;

long long wantedStretches(const string& s, long long x, long long y, long long z) {
    long long w[3] = {x, y, z};
    int r = 0;
    while (w[r] == 0) r++;
    int g = r == 0 ? 1 : 0, h = r == 2 ? 1 : 2;
    long long count[3] = {0, 0, 0};
    map<pair<long long, long long>, long long> seen;
    seen[{0, 0}] = 1;
    long long total = 0;
    for (char letter : s) {
        count[letter == 'O' ? 0 : letter == 'A' ? 1 : 2]++;
        pair<long long, long long> key = {(int)(count[g] * w[r] - count[r] * w[g]), (int)(count[h] * w[r] - count[r] * w[h])};
        long long& times = seen[key];
        total += times;  // viz: match
        times++;
    }
    return total;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    long long x, y, z;
    string s;
    cin >> n >> x >> y >> z >> s;
    cout << wantedStretches(s, x, y, z) << '\n';
    return 0;
}
