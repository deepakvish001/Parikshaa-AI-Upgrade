#include <bits/stdc++.h>
using namespace std;

long long ropeTriples(int n, const vector<int>& a) {
    vector<long long> many(4096, 0);
    for (int x : a) many[x]++;
    vector<int> t;
    for (int x = 0; x < 4096; x++)
        if (many[x]) t.push_back(x);
    long long total = 0;
    for (size_t i = 0; i < t.size(); i++)
        for (size_t j = 0; j < i; j++) {
            long long inner = 0;
            int p = t[i] ^ t[j];
            for (size_t k = 0; k < j; k++) {
                int q = t[j] ^ t[k], r = t[i] ^ t[k];
                if ((p & q) && (q & r) && (p & r)) inner += many[t[k]];
            }
            total += inner * many[t[i]] * many[t[j]];
        }
    return total;
}

int main() {
    int n;
    cin >> n;
    vector<int> a(n);
    for (int& x : a) cin >> x;
    cout << ropeTriples(n, a) << '\n';
    return 0;
}
