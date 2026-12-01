#include <bits/stdc++.h>
using namespace std;

// Return the fare of one ride: d metres and w waiting minutes.
long long fareOf(long long d, long long w) {
    // TODO: your code here
    return 0;
}

// Return a new array: box i holds the fare of ride i. Tip: call fareOf.
vector<long long> rideFares(const vector<long long>& dist, const vector<long long>& wait) {
    int t = dist.size();
    vector<long long> fares(t);
    // TODO: your code here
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
