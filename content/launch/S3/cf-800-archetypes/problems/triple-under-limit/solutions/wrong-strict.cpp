#include <bits/stdc++.h>
using namespace std;

// Bug: "no angle above 90 degrees" written as a^2 + b^2 > c^2, which also throws away the
// right-angled triangles. It matches both samples (no right triangle has all sides <= 4),
// but for n = 5 it misses 3, 4, 5 and prints 17 instead of 18.
int main() {
    int n;
    cin >> n;
    long long count = 0;
    for (int c = 1; c <= n; c++)
        for (int b = 1; b <= c; b++)
            for (int a = 1; a <= b; a++)
                if (a * a + b * b > c * c) count++;
    cout << count << "\n";
    return 0;
}
