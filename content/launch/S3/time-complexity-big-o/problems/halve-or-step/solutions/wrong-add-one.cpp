#include <bits/stdc++.h>
using namespace std;

// Bug: for an odd n it adds 1 instead of taking 1 away. 3 becomes 4, 2, 1: 3 moves instead of 2.
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int t;
    cin >> t;
    string out;
    while (t--) {
        long long n;
        cin >> n;
        int steps = 0;
        while (n > 1) {
            steps++;
            if (n % 2 == 0) n /= 2;
            else n = n + 1;
        }
        out += to_string(steps) + "\n";
    }
    cout << out;
    return 0;
}
