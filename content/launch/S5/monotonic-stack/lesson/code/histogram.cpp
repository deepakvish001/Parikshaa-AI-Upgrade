#include <bits/stdc++.h>
using namespace std;

// Largest rectangle in a histogram of bars with width 1.
// When bar j is popped, it is the shortest bar of its best rectangle:
//   the right edge is i (the first shorter bar on the right),
//   the left edge is just after the new top (the first shorter bar on the left).
// i == n acts as a bar of height 0, so every bar is popped at the end.
long long largest(const vector<long long>& h, bool show) {
    int n = h.size();
    vector<int> st;  // indices; heights rise from bottom to top
    long long best = 0;
    for (int i = 0; i <= n; i++) {
        long long cur = (i == n) ? 0 : h[i];
        while (!st.empty() && h[st.back()] >= cur) {
            int j = st.back();
            st.pop_back();
            int left = st.empty() ? 0 : st.back() + 1;
            long long width = i - left;
            long long area = h[j] * width;  // long long: 10^9 * 10^5 does not fit in int
            if (show) cout << "  pop bar " << j << " (height " << h[j] << "): bars " << left << ".." << i - 1
                           << ", width " << width << ", area " << area << "\n";
            best = max(best, area);
        }
        st.push_back(i);
    }
    return best;
}

// O(n^2) check: fix the left edge, walk right, keep the lowest height so far.
long long slowLargest(const vector<long long>& h) {
    long long best = 0;
    for (int l = 0; l < (int)h.size(); l++) {
        long long low = LLONG_MAX;
        for (int r = l; r < (int)h.size(); r++) {
            low = min(low, h[r]);
            best = max(best, low * (r - l + 1));
        }
    }
    return best;
}

unsigned long long seed = 77;
int nextRand(int m) {
    seed = seed * 6364136223846793005ULL + 1442695040888963407ULL;
    return (int)((seed >> 33) % m);
}

int main() {
    vector<long long> h = {2, 5, 4, 6, 3, 1, 4};
    cout << "bars: 2 5 4 6 3 1 4\n";
    long long best = largest(h, true);  // prints each pop first
    cout << "largest = " << best << "\n";

    int bad = 0;
    for (int t = 0; t < 300; t++) {
        vector<long long> r(1 + nextRand(60));
        for (auto& x : r) x = nextRand(8);  // small heights, so many ties
        if (largest(r, false) != slowLargest(r)) bad++;
    }
    cout << "300 random checks against O(n^2): mismatches = " << bad << "\n";

    vector<long long> tall(100000, 1000000000LL);
    cout << "100000 bars of height 1000000000: largest = " << largest(tall, false) << "\n";
}
