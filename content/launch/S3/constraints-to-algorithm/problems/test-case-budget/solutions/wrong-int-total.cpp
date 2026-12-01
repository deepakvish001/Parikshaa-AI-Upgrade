#include <bits/stdc++.h>
using namespace std;

// Bug: total and n are int. n * n alone passes 2^31 - 1 for n > 46340, and the sum wraps around.
int main() {
    int t;
    cin >> t;
    int total = 0;
    for (int i = 0; i < t; i++) {
        int n;
        cin >> n;
        total += n * n;
    }
    cout << total << "\n" << (total <= 100000000 ? "YES" : "NO") << "\n";
    return 0;
}
