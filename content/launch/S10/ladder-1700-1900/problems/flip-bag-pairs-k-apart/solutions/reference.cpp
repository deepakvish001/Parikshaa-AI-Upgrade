#include <bits/stdc++.h>
using namespace std;

long long minCost(int n, int k, const string& belt, const vector<int>& c) {
    vector<char> seen(n, 0);
    long long total = 0;
    for (int start = 0; start < n; start++) {
        if (seen[start]) continue;
        int place = start, press = 0;
        long long on = 0, off = 0;
        while (!seen[place]) {
            seen[place] = 1;
            if (belt[place] == 'D') press ^= 1;
            if (press) on += c[place];  // viz: press
            else off += c[place];  // viz: leave
            place = (place + k) % n;
        }
        if (press) return -1;
        total += std::min(on, off);
    }
    return total;
}

int main() {
    int n, k;
    string belt;
    cin >> n >> k >> belt;
    vector<int> c(n);
    for (int& x : c) cin >> x;
    cout << minCost(n, k, belt, c) << '\n';
    return 0;
}
