#include <bits/stdc++.h>
using namespace std;

// Wrong: the base case is n == 2 ("one step left"), because every path passes 2.
// But the input itself can be 1: then 1 is odd, goes to 4, 2, and the answer is 3 instead of 0.
int stepsToOne(long long n) {
    if (n == 2) return 1;
    if (n % 2 == 0) return 1 + stepsToOne(n / 2);
    return 1 + stepsToOne(3 * n + 1);
}

int main() {
    int t;
    cin >> t;
    while (t--) {
        long long n;
        cin >> n;
        cout << stepsToOne(n) << '\n';
    }
    return 0;
}
