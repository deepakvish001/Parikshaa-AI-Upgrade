#include <bits/stdc++.h>
using namespace std;

// Return the hall (1-based) of this roll number. Every hall has s seats.
long long hallOf(long long roll, long long s) {
    // TODO: your code here
    return 0;
}

// Return the seat (1-based) of this roll number inside its hall.
long long seatOf(long long roll, long long s) {
    // TODO: your code here
    return 0;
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
