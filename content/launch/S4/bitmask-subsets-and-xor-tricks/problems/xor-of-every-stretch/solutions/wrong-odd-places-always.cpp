#include <bits/stdc++.h>
using namespace std;

// Wrong: remembers "the answer is the XOR of the codes at odd places" but forgets that this
// holds only for odd n. For even n every count i * (n - i + 1) is even and seal 1 is 0.
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int t;
    cin >> t;
    string out;
    while (t--) {
        int n;
        cin >> n;
        long long s1 = 0, allx = 0;
        for (int i = 1; i <= n; i++) {
            long long v;
            cin >> v;
            if (i % 2 == 1) s1 ^= v;
            allx ^= v;
        }
        long long s2 = ((n - 1) % 2 == 1) ? allx : 0;
        out += to_string(s1) + " " + to_string(s2) + "\n";
    }
    cout << out;
    return 0;
}
