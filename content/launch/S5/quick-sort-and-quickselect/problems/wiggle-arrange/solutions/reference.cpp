#include <bits/stdc++.h>
using namespace std;

mt19937 rng((unsigned)chrono::steady_clock::now().time_since_epoch().count());

// Sort a[lo..hi]: random pivot, three-way split (< v, == v, > v).
// Recurse into the smaller side and loop on the bigger one, so the depth stays about log2 n.
void quickSort3(vector<long long>& a, int lo, int hi) {
    while (lo < hi) {
        long long v = a[lo + (int)(rng() % (unsigned)(hi - lo + 1))];
        int lt = lo, i = lo, gt = hi;  // a[lo..lt-1] < v, a[lt..i-1] == v, a[gt+1..hi] > v
        while (i <= gt) {
            if (a[i] < v) swap(a[lt++], a[i++]);
            else if (a[i] > v) swap(a[i], a[gt--]);
            else i++;
        }
        if (lt - lo < hi - gt) {
            quickSort3(a, lo, lt - 1);
            lo = gt + 1;
        } else {
            quickSort3(a, gt + 1, hi);
            hi = lt - 1;
        }
    }
}

// Return the shop rule's line for the weights a, or an empty vector if it is not a wave.
// When the rule's line is not a wave, no line is (proved in the editorial).
vector<long long> waveOrder(vector<long long> a) {
    int n = a.size();
    quickSort3(a, 0, n - 1);
    vector<long long>& s = a;
    int m = (n + 1) / 2;  // the light half s[0..m-1] goes to the even places
    vector<long long> b(n);
    for (int i = 0; i < n; i++) {
        if (i % 2 == 0) {
            b[i] = s[m - 1 - i / 2];  // viz: valley
        } else {
            b[i] = s[n - 1 - i / 2];  // viz: peak
        }
    }
    for (int i = 0; i + 1 < n; i++) {
        bool ok = (i % 2 == 0) ? b[i] < b[i + 1] : b[i] > b[i + 1];
        if (!ok) {
            return {};  // viz: bad
        }
    }
    return b;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int t;
    cin >> t;
    string out;
    while (t--) {
        int n;
        cin >> n;
        vector<long long> a(n);
        for (auto& x : a) cin >> x;
        vector<long long> b = waveOrder(a);
        if (b.empty()) {
            out += "-1\n";
            continue;
        }
        for (int i = 0; i < n; i++) {
            if (i) out += ' ';
            out += to_string(b[i]);
        }
        out += '\n';
    }
    cout << out;
    return 0;
}
