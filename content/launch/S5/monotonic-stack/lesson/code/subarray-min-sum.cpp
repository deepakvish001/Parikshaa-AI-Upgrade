#include <bits/stdc++.h>
using namespace std;

const long long MOD = 1000000007LL;

// Sum of min(subarray) over all subarrays, modulo MOD, in O(n).
// leftEq:  true means the left walk also stops at an EQUAL value (prev <= a[i]).
// rightEq: true means the right walk also stops at an EQUAL value (next <= a[i]).
// The right rule is leftEq = false, rightEq = true: equal values are counted once.
long long sumMins(const vector<long long>& a, bool leftEq, bool rightEq) {
    int n = a.size();
    vector<long long> left(n), right(n);
    vector<int> st;
    for (int i = 0; i < n; i++) {
        while (!st.empty() && (leftEq ? a[st.back()] > a[i] : a[st.back()] >= a[i])) st.pop_back();
        left[i] = st.empty() ? i + 1 : i - st.back();
        st.push_back(i);
    }
    st.clear();
    for (int i = n - 1; i >= 0; i--) {
        while (!st.empty() && (rightEq ? a[st.back()] > a[i] : a[st.back()] >= a[i])) st.pop_back();
        right[i] = st.empty() ? n - i : st.back() - i;
        st.push_back(i);
    }
    long long total = 0;
    for (int i = 0; i < n; i++) {
        long long ways = left[i] * right[i] % MOD;  // up to about 2.25 * 10^10: fits in long long
        total = (total + a[i] % MOD * ways) % MOD;   // reduce before multiplying: 10^9 * 10^10 would overflow
    }
    return total;
}

long long slowSum(const vector<long long>& a) {
    long long total = 0;
    for (int l = 0; l < (int)a.size(); l++) {
        long long low = LLONG_MAX;
        for (int r = l; r < (int)a.size(); r++) { low = min(low, a[r]); total = (total + low) % MOD; }
    }
    return total;
}

unsigned long long seed = 99;
int nextRand(int m) {
    seed = seed * 6364136223846793005ULL + 1442695040888963407ULL;
    return (int)((seed >> 33) % m);
}

int main() {
    vector<long long> a = {3, 1, 2, 4, 1};
    cout << "3 1 2 4 1 -> " << sumMins(a, false, true) << "\n";

    vector<long long> same = {2, 2, 2, 2};
    cout << "2 2 2 2, < left and <= right: " << sumMins(same, false, true) << "\n";
    cout << "2 2 2 2, < on both sides:     " << sumMins(same, false, false) << " (counted twice)\n";
    cout << "2 2 2 2, <= on both sides:    " << sumMins(same, true, true) << " (some missed)\n";
    cout << "2 2 2 2, all 10 subarrays:    " << slowSum(same) << "\n";

    int bad = 0;
    for (int t = 0; t < 300; t++) {
        vector<long long> r(1 + nextRand(50));
        for (auto& x : r) x = nextRand(5);  // values 0..4: many ties
        if (sumMins(r, false, true) != slowSum(r)) bad++;
    }
    cout << "300 random checks against O(n^2): mismatches = " << bad << "\n";

    int n = 300000;
    vector<long long> big(n);
    for (auto& x : big) x = 1 + nextRand(1000000000);
    cout << "n = " << n << ", random values up to 10^9: " << sumMins(big, false, true) << "\n";
    vector<long long> flat(n, 1000000000LL);
    cout << "n = " << n << ", every value 10^9: " << sumMins(flat, false, true) << "\n";
}
