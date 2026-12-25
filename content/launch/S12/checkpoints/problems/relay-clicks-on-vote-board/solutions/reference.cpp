#include <bits/stdc++.h>
using namespace std;

const int STEP[10] = {4, 5, 2, 3, 3, 1, 5, 4, 1, 2};

long long upTo(long long m) {
    long long total = 0;
    for (long long place = 1; place <= m; place *= 10) {
        long long moves = m / place;
        total += moves / 10 * 30;  // viz: place
        for (int d = 0; d < moves % 10; d++) total += STEP[d];
        if (place > 1) total -= STEP[0] - 2;
    }
    return total;
}

// Return the number of bar changes while the board counts from a up to b.
long long boardClicks(long long a, long long b) {
    return upTo(b) - upTo(a);
}

int main() {
    long long a, b;
    cin >> a >> b;
    cout << boardClicks(a, b) << '\n';
    return 0;
}
