#include <bits/stdc++.h>
using namespace std;

long long gcdOf(long long a, long long b) {
    while (b != 0) {
        long long r = a % b;
        a = b;
        b = r;
    }
    return a;
}

// Wrong: starts the running gcd at 1, like a product. gcdOf(1, x) is always 1,
// so the answer is 1 for every input.
int main() {
    int n;
    cin >> n;
    long long g = 1;
    for (int k = 0; k < n; k++) {
        long long length;
        cin >> length;
        g = gcdOf(g, length);
    }
    cout << g << '\n';
    return 0;
}
