#include <bits/stdc++.h>
using namespace std;

// Question j is trays l[j] .. r[j] (from 1) and the number k[j]. Return one answer for each.
vector<int> unpairedYears(const vector<int>& year, const vector<int>& l, const vector<int>& r, const vector<int>& k) {
    const int S = 316;
    int n = year.size(), q = l.size();
    int width = n / ((int)sqrt((double)q) + 1) + 1;
    vector<long long> keys(q);
    for (int i = 0; i < q; i++) {
        int block = (l[i] - 1) / width;
        int end = r[i] - 1;
        if (block % 2) end = n - 1 - end;
        keys[i] = ((long long)block * n + end) * q + i;
    }
    sort(keys.begin(), keys.end());
    vector<char> odd(100001, 0);
    vector<int> out(q);
    set<int> ordered;
    auto flip = [&](int y) {
        odd[y] ^= 1;
        if (odd[y]) ordered.insert(y);
        else ordered.erase(y);
    };
    int left = 0, right = -1;
    for (long long key : keys) {
        int i = key % q;
        int a = l[i] - 1, b = r[i] - 1;
        while (left > a) flip(year[--left]);
        while (right < b) flip(year[++right]);
        while (left < a) flip(year[left++]);
        while (right > b) flip(year[right--]);
        int need = k[i], found = -1;
        if (need <= (int)ordered.size()) {
            auto it = ordered.begin();
            advance(it, need - 1);
            found = *it;
        }
        out[i] = found;  // viz: ask
    }
    return out;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, q;
    cin >> n >> q;
    vector<int> year(n), l(q), r(q), k(q);
    for (int& y : year) cin >> y;
    for (int i = 0; i < q; i++) cin >> l[i] >> r[i] >> k[i];
    for (int v : unpairedYears(year, l, r, k)) cout << v << '\n';
    return 0;
}
