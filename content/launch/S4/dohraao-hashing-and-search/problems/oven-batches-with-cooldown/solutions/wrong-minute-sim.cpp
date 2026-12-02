#include <bits/stdc++.h>
using namespace std;

// Correct but slow: simulates the oven minute by minute, idle minutes included, and each minute
// scans every type for the allowed one with the most batches left. The answer can be 2 * 10^14 minutes.
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    long long c;
    cin >> n >> c;
    map<long long, long long> freq;
    for (int i = 0; i < n; i++) {
        long long t;
        cin >> t;
        freq[t]++;
    }
    vector<long long> left, ready;
    for (auto& [t, f] : freq) {
        left.push_back(f);
        ready.push_back(1);
    }
    int types = left.size();
    long long minute = 0, done = 0;
    while (done < n) {
        minute++;
        int best = -1;
        for (int i = 0; i < types; i++)
            if (left[i] > 0 && ready[i] <= minute && (best < 0 || left[i] > left[best])) best = i;
        if (best < 0) continue;   // an idle minute
        left[best]--;
        ready[best] = minute + c + 1;
        done++;
    }
    cout << minute << "\n";
    return 0;
}
