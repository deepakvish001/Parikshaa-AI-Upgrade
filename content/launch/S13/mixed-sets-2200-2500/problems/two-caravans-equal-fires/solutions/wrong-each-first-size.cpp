#include <bits/stdc++.h>
using namespace std;

long long countCamps(int A, int B) {
    long long total = 0;
    for (int g = 1; g <= min(A, B) && g * g <= A + B; g++) {
        for (int x = 1; x <= A / g; x++) {
            for (int y = g - x % g; y <= B / g; y += g) {
                if (__gcd(x, y) == 1) total++;
            }
        }
    }
    return total;
}

int main() {
    int A, B;
    cin >> A >> B;
    cout << countCamps(A, B) << '\n';
    return 0;
}
