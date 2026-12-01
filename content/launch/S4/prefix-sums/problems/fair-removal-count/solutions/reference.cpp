#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    // odd[i] = weight on odd places among boxes 1..i, even[i] = the same for even places.
    vector<long long> odd(n + 1, 0), even(n + 1, 0);
    for (int i = 1; i <= n; i++) {
        long long x;
        cin >> x;
        odd[i] = odd[i - 1] + (i % 2 == 1 ? x : 0);
        even[i] = even[i - 1] + (i % 2 == 0 ? x : 0);   // viz: pre
    }
    int count = 0;
    for (int i = 1; i <= n; i++) {
        // Boxes before i keep their places. Boxes after i move 1 place left, so odd and even swap.
        long long newOdd = odd[i - 1] + (even[n] - even[i]);
        long long newEven = even[i - 1] + (odd[n] - odd[i]);   // viz: check
        if (newOdd == newEven) {
            count++;   // viz: fair
        }
    }
    cout << count << '\n';
    return 0;
}
