#include <bits/stdc++.h>
using namespace std;

static long long pairsOf(long long k) {
    return k * (k - 1) / 2;
}

// Return {p, q}: the probability that a random pair can start a game.
pair<long long, long long> playChance(const string& bat, const string& ball) {
    long long noBat = 0, noBall = 0, neither = 0;
    for (size_t i = 0; i < bat.length(); i++) {
        noBat += bat[i] == '0';
        noBall += ball[i] == '0';
        neither += bat[i] == '0' && ball[i] == '0';  // viz: student
    }
    long long total = (int)((unsigned)bat.length() * (unsigned)(bat.length() - 1)) / 2;
    long long good = total - pairsOf(noBat) - pairsOf(noBall) + pairsOf(neither);
    long long g = __gcd(good, total);
    return {good / g, total / g};
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    string bat, ball;
    cin >> n >> bat >> ball;
    auto [p, q] = playChance(bat, ball);
    cout << p << ' ' << q << '\n';
    return 0;
}
