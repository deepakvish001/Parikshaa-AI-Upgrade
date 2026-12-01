#include <bits/stdc++.h>
using namespace std;

// Bug: compares a / b with integer division. 1 / 2 and 0 / 7 are both 0, and 3 / 4 is 0 too,
// so every value below 1 looks the same and only the tie rule decides.
struct Frac {
    long long a, b;
    int id;
    bool operator<(const Frac& o) const {
        if (a / b != o.a / o.b) return a / b < o.a / o.b;
        return id < o.id;
    }
};

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<Frac> f(n);
    for (int k = 0; k < n; k++) {
        cin >> f[k].a >> f[k].b;
        f[k].id = k + 1;
    }
    sort(f.begin(), f.end());
    string out;
    for (int k = 0; k < n; k++) {
        if (k > 0) out += ' ';
        out += to_string(f[k].id);
    }
    cout << out << '\n';
    return 0;
}
