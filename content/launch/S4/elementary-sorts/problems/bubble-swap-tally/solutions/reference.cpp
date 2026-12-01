#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<int> a(n);
    for (int& x : a) cin >> x;
    // At most n(n-1)/2 = 1999000 swaps for n = 2000: an int is enough.
    int swaps = 0;
    int p = 0;
    int end = n - 1;  // this pass compares the neighbour pairs (0, 1) .. (end - 1, end)
    while (true) {
        p++;
        bool swapped = false;
        for (int j = 0; j < end; j++) {
            if (a[j] > a[j + 1]) {  // strictly larger: equal neighbours stay where they are
                swap(a[j], a[j + 1]);
                swaps++;  // viz: swap
                swapped = true;
            }
        }
        if (!swapped) break;  // viz: pass
        end--;  // the largest of the rest is now at place end
    }
    cout << swaps << '\n';
    return 0;
}
