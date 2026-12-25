#include <bits/stdc++.h>
using namespace std;

// Return {m, codes}: codes holds n lists of nights, numbered from 1.
pair<int, vector<vector<int>>> nightSignals(int n, int k) {
    int m = 0;
    while (true) {
        m++;
        long long need = n, cost = 0, many = 1;
        for (int w = 1; w <= m && need; w++) {
            many = many * (m - w + 1) / w;
            long long take = min(many, need);
            need -= take;
            cost += take * w;
        }
        if (!need && cost <= (long long)m * k) break;
    }
    vector<vector<int>> codes;
    long long left = n, many = 1;
    for (int w = 1; left; w++) {
        many = many * (m - w + 1) / w;
        long long r = min(many, left);
        left -= r;
        if (w == m) {
            vector<int> all(m);
            for (int d = 0; d < m; d++) all[d] = d + 1;
            codes.push_back(all);
            continue;
        }
        vector<int> base(w), turned(w);
        for (int j = 0; j < w; j++) base[j] = j;
        while (r) {
            int i = w - 1;
            while (i > 0 && base[i] == m - w + i) i--;
            if (i == 0) break;
            base[i]++;
            for (int j = i + 1; j < w; j++) base[j] = base[j - 1] + 1;
            int size = m;
            bool smallest = true;
            for (int first = 1; first < w; first++) {
                for (int j = 0; j < w; j++) turned[j] = (base[(first + j) % w] - base[first] + m) % m;
                if (turned < base) {
                    smallest = false;
                    break;
                }
                if (turned == base) {
                    size = base[first];
                    break;
                }
            }
            if (!smallest) continue;
            if (size > r) break;
            for (int t = 0; t < size; t++) {
                vector<int> code;
                for (int b : base) code.push_back((b + t) % m + 1);
                codes.push_back(code);  // viz: turn
            }
            r -= size;
        }
        int a = m, b = w;
        while (b) {
            int rest = a % b;
            a = b;
            b = rest;
        }
        for (int j = 0; j < r; j++) {
            int t = ((long long)j * w + j / (m / a)) % m;
            vector<int> code;
            for (int d = 0; d < w; d++) code.push_back((t + d) % m + 1);
            codes.push_back(code);  // viz: block
        }
    }
    return {m, codes};
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int t;
    cin >> t;
    while (t--) {
        int n, k;
        cin >> n >> k;
        auto [m, codes] = nightSignals(n, k);
        cout << m << '\n';
        for (auto& c : codes) {
            cout << c.size();
            for (int d : c) cout << ' ' << d;
            cout << '\n';
        }
    }
    return 0;
}
