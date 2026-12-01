#include <bits/stdc++.h>
using namespace std;

// Wrong on purpose: correct rules, but every time the station is free it scans ALL parcels of
// both belts to find the earliest unpacked one. That is n scans of n parcels, about 10^10 steps
// for 10^5 parcels.
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n1, n2;
    cin >> n1 >> n2;
    int n = n1 + n2;
    vector<long long> arr(n), sz(n), fin(n, -1);
    long long t = 0;
    for (int i = 0; i < n1; i++) { long long d; cin >> d >> sz[i]; t += d; arr[i] = t; }
    t = 0;
    for (int j = n1; j < n; j++) { long long d; cin >> d >> sz[j]; t += d; arr[j] = t; }
    long long cur = 0, longest = 0;
    for (int done = 0; done < n; done++) {
        int best = -1;
        for (int p = 0; p < n; p++) {
            if (fin[p] != -1) continue;
            if (best == -1 || arr[p] < arr[best]) best = p;
        }
        long long start = max(cur, arr[best]);
        longest = max(longest, start - cur);
        cur = start + sz[best];
        fin[best] = cur;
    }
    string out;
    for (int p = 0; p < n; p++) out += to_string(fin[p]) + '\n';
    out += to_string(longest) + '\n';
    cout << out;
    return 0;
}
