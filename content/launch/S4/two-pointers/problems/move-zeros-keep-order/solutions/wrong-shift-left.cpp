#include <bits/stdc++.h>
using namespace std;

// Mistake: O(n^2) shifting. Each time it meets an empty slot, it carries the 0 to the end by
// swapping it with its right neighbour again and again, so every later slot slides 1 step left.
// Correct, but with 10^5 empty slots in front of 10^5 boxes that is about 10^10 swaps.
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<int> a(n);
    for (int i = 0; i < n; i++) cin >> a[i];
    long long lifted = 0;
    bool seenGap = false;
    for (int i = 0; i < n; i++) {
        if (a[i] == 0) seenGap = true;
        else if (seenGap) lifted++;
    }
    int end = n, i = 0;
    while (i < end) {
        if (a[i] == 0) {
            for (int j = i; j + 1 < end; j++) swap(a[j], a[j + 1]);
            end--;
        } else {
            i++;
        }
    }
    for (int k = 0; k < n; k++) cout << a[k] << (k + 1 < n ? ' ' : '\n');
    cout << lifted << "\n";
    return 0;
}
