#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<long long> odd(n + 1, 0), even(n + 1, 0);
    for (int i = 1; i <= n; i++) {
        long long x;
        cin >> x;
        odd[i] = odd[i - 1] + (i % 2 == 1 ? x : 0);
        even[i] = even[i - 1] + (i % 2 == 0 ? x : 0);
    }
    int count = 0;
    for (int i = 1; i <= n; i++) {
        // Mistake: the swapped part starts at box i instead of box i + 1, so the removed box is
        // still counted, on the wrong side.
        long long newOdd = odd[i - 1] + (even[n] - even[i - 1]);
        long long newEven = even[i - 1] + (odd[n] - odd[i - 1]);
        if (newOdd == newEven) count++;
    }
    cout << count << '\n';
    return 0;
}
