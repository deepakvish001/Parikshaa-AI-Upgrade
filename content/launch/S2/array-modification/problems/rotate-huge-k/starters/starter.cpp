#include <bits/stdc++.h>
using namespace std;

// Turn a by k steps, to the left if d == 'L' and to the right if d == 'R', in place.
// k can be as big as 10^18, so it is a long long. a is a reference (&) to main's vector.
void rotateHuge(vector<int>& a, long long k, char d) {
    // TODO: your code here
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int t;
    cin >> t;
    string out;
    while (t--) {
        int n;
        long long k;
        char d;
        cin >> n >> k >> d;
        vector<int> a(n);
        for (int i = 0; i < n; i++) cin >> a[i];
        rotateHuge(a, k, d);
        for (int i = 0; i < n; i++) {
            if (i > 0) out += ' ';
            out += to_string(a[i]);
        }
        out += '\n';
    }
    cout << out;
    return 0;
}
