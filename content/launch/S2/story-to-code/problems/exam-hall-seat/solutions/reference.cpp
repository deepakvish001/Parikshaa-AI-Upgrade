#include <bits/stdc++.h>
using namespace std;

// roll - 1 students sit before this one; every full hall holds s of them.
long long hallOf(long long roll, long long s) {
    long long hall = (roll - 1) / s + 1;  // viz: hall
    return hall;
}

// Inside the hall, (roll - 1) % s students sit before this one.
long long seatOf(long long roll, long long s) {
    long long seat = (roll - 1) % s + 1;  // viz: seat
    return seat;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    long long h, s;
    int q;
    cin >> h >> s >> q;
    vector<long long> rolls(q);
    for (int i = 0; i < q; i++) cin >> rolls[i];
    string out;
    for (int i = 0; i < q; i++) {
        out += to_string(hallOf(rolls[i], s)) + " " + to_string(seatOf(rolls[i], s)) + "\n";
    }
    cout << out;
    return 0;
}
