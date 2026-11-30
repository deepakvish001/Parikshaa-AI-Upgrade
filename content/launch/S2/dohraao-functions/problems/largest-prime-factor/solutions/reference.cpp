#include <bits/stdc++.h>
using namespace std;

// n can be up to 10^12, so everything is long long. i * i is at most about 10^12, no overflow.
long long largestPrimeFactor(long long n) {
    long long answer = 1;
    // Take out every factor 2 first. After that, n is odd.
    while (n % 2 == 0) {
        answer = 2;  // viz: two
        n /= 2;
    }
    // Now try only odd i. Stop when i * i is bigger than what is left of n.
    for (long long i = 3; i * i <= n; i += 2) {
        while (n % i == 0) {
            answer = i;  // viz: factor
            n /= i;
        }
    }
    // Whatever is left and bigger than 1 is a prime, and the biggest one.
    if (n > 1) {
        answer = n;  // viz: leftover
    }
    return answer;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int t;
    cin >> t;
    string out;
    while (t--) {
        long long n;
        cin >> n;
        long long answer = largestPrimeFactor(n);
        out += to_string(answer);  // viz: print
        out += '\n';
    }
    cout << out;
    return 0;
}
