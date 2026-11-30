#include <bits/stdc++.h>
using namespace std;

// Base fare 30 covers the first 1500 m. Every started km after that costs 15.
// The first 5 waiting minutes are free; every later minute costs 1.
long long fareOf(long long d, long long w) {
    long long km = 0;
    if (d > 1500) {
        km = (d - 1500 + 999) / 1000;  // viz: km
    }
    long long late = 0;
    if (w > 5) {
        late = w - 5;
    }
    long long fare = 30 + 15 * km + late;  // viz: price
    return fare;
}

vector<long long> rideFares(const vector<long long>& dist, const vector<long long>& wait) {
    int t = dist.size();
    vector<long long> fares(t);
    for (int i = 0; i < t; i++) {
        fares[i] = fareOf(dist[i], wait[i]);
    }
    return fares;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int t;
    cin >> t;
    vector<long long> dist(t), wait(t);
    for (int i = 0; i < t; i++) cin >> dist[i] >> wait[i];
    vector<long long> fares = rideFares(dist, wait);
    string out;
    for (int i = 0; i < t; i++) {
        if (i > 0) out += ' ';
        out += to_string(fares[i]);
    }
    out += '\n';
    cout << out;
    return 0;
}
