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
    vector<int> count_(100000 / S + 1, 0), out(q);
    auto flip = [&](int y) {
        odd[y] ^= 1;
        count_[y / S] += odd[y] ? 1 : -1;
    };
    int left = 0, right = -1, done = 0;
    for (long long key : keys) {
        int i = key % q;
        int a = l[i] - 1, b = r[i] - 1;
        while (left > a) flip(year[--left]);
        while (right < b) flip(year[++right]);
        while (left < a) flip(year[left++]);
        while (right > b) flip(year[right--]);
        int need = k[i], found = -1;
        for (int block = 0; block < (int)count_.size(); block++) {
            if (count_[block] >= need) {
                int y = block * S - 1;
                while (need) need -= odd[++y];
                found = y;
                break;
            }
            need -= count_[block];
        }
        out[done++] = found;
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
