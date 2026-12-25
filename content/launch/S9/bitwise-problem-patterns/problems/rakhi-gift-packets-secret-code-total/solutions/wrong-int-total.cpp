#include <bits/stdc++.h>
using namespace std;

// a[i] is the old number of packet i + 1. Return {count of codes, smallest code or -1}.
pair<long long, long long> secretCodes(int n, long long S, const vector<int>& a) {
    S = (unsigned int)S;
    int column[30] = {0};
    for (int v : a)
        for (int b = 0; b < 30; b++) column[b] += (v >> b) & 1;  // viz: col
    vector<long long> ways(n + 1, 0), smallest(n + 1, 0), nextWays(n + 1, 0), nextSmallest(n + 1, 0);
    vector<int> live = {0}, nextLive;
    ways[0] = 1;
    for (int b = 0; b < 30; b++) {
        int want = (S >> b) & 1;
        nextLive.clear();
        for (int carry : live) {
            for (int one = 0; one < 2; one++) {
                int total = carry + (one ? n - column[b] : column[b]);
                if ((total & 1) != want) continue;
                int key = total >> 1;  // viz: bit
                long long code = smallest[carry] | ((long long)one << b);
                if (nextWays[key] == 0) {
                    nextLive.push_back(key);
                    nextSmallest[key] = code;
                } else {
                    nextSmallest[key] = min(nextSmallest[key], code);
                }
                nextWays[key] += ways[carry];
            }
            ways[carry] = 0;
        }
        swap(ways, nextWays);
        swap(smallest, nextSmallest);
        swap(live, nextLive);
    }
    long long last = S >> 30;
    if (last > n || ways[last] == 0) return {0, -1};
    return {ways[last], smallest[last]};  // viz: done
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    long long S;
    cin >> n >> S;
    vector<int> a(n);
    for (int& v : a) cin >> v;
    auto [ways, smallest] = secretCodes(n, S, a);
    cout << ways << ' ' << smallest << '\n';
    return 0;
}
