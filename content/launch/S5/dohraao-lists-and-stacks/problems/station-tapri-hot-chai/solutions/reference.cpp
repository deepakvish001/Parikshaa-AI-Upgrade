#include <bits/stdc++.h>
using namespace std;

// The glasses wait in a queue in the order they were made: glasses[head..] are still on the tray,
// the oldest at index head. A glass made at minute g is hot at minute t when t - g <= h.
vector<long long> glasses;
size_t head = 0;
long long h = 0;

void glassReady(long long t) {
    glasses.push_back(t);  // viz: ready
}

long long serveCustomer(long long t) {
    // Throw away cold glasses from the front. A glass that is cold now stays cold for ever,
    // because the minutes only go up, so each glass is thrown away at most once.
    while (head < glasses.size() && t - glasses[head] > h) {
        long long cold = glasses[head];
        head++;  // viz: throw
        (void)cold;
    }
    long long got;
    if (head == glasses.size()) {
        got = -1;  // no hot glass on the tray
    } else {
        got = glasses[head];  // the oldest glass that is still hot
        head++;
    }
    return got;  // viz: serve
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n >> h;
    string out;
    for (int i = 0; i < n; i++) {
        char kind;
        long long t;
        cin >> kind >> t;
        if (kind == 'G') {
            glassReady(t);
        } else {
            out += to_string(serveCustomer(t));
            out += '\n';
        }
    }
    cout << out;
    return 0;
}
