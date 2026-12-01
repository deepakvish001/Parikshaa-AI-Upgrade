#include <bits/stdc++.h>
using namespace std;

// Sum of the minimum of every subarray, worked out one element at a time.
// a[i] is the minimum of left[i] * right[i] subarrays, where
//   left[i]  = how many starts we may pick: back to the previous value <  a[i]
//   right[i] = how many ends we may pick: up to the next value     <= a[i]
// The < on one side and <= on the other give each subarray to exactly one i.
int main() {
    vector<int> a = {3, 1, 2, 4, 1};
    int n = a.size();
    vector<int> left(n), right(n), st;
    for (int i = 0; i < n; i++) {
        while (!st.empty() && a[st.back()] >= a[i]) st.pop_back();
        left[i] = st.empty() ? i + 1 : i - st.back();
        st.push_back(i);
    }
    st.clear();
    for (int i = n - 1; i >= 0; i--) {
        while (!st.empty() && a[st.back()] > a[i]) st.pop_back();
        right[i] = st.empty() ? n - i : st.back() - i;
        st.push_back(i);
    }
    cout << "i  a  left  right  subarrays  contribution\n";
    long long total = 0;
    for (int i = 0; i < n; i++) {
        long long cnt = 1LL * left[i] * right[i];
        total += cnt * a[i];
        cout << i << "  " << a[i] << "  " << left[i] << "     " << right[i] << "      "
             << cnt << "          " << cnt * a[i] << "\n";
    }
    long long slow = 0, count = 0;
    for (int l = 0; l < n; l++) {
        int low = INT_MAX;
        for (int r = l; r < n; r++) { low = min(low, a[r]); slow += low; count++; }
    }
    cout << "total by contribution = " << total << "\n";
    cout << "total by all " << count << " subarrays = " << slow << "\n";
}
