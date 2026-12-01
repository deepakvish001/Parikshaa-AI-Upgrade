#include <bits/stdc++.h>
using namespace std;

// Simulates the PT teacher: bubble sort that really swaps neighbours and counts the swaps.
// Correct, but a line of 10^5 students needs about 5 * 10^9 comparisons per drill: far too slow.
long long bubbleSwaps(vector<int> h, bool tallestFirst) {
    long long swaps = 0;
    int n = h.size();
    for (int end = n - 1; end > 0; end--) {
        for (int k = 0; k < end; k++) {
            bool wrong = tallestFirst ? h[k] < h[k + 1] : h[k] > h[k + 1];
            if (wrong) {
                int keep = h[k];
                h[k] = h[k + 1];
                h[k + 1] = keep;
                swaps++;
            }
        }
    }
    return swaps;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int t;
    cin >> t;
    string out;
    while (t--) {
        int n;
        cin >> n;
        vector<int> h(n);
        for (int& x : h) cin >> x;
        out += to_string(bubbleSwaps(h, false)) + " " + to_string(bubbleSwaps(h, true)) + "\n";
    }
    cout << out;
    return 0;
}
