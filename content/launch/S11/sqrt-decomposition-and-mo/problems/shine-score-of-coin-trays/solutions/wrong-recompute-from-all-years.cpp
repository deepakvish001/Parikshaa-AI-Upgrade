#include <bits/stdc++.h>
using namespace std;

// Section k is trays l[k] .. r[k], counted from 1. Return one score for each section.
vector<int> shineScores(const vector<int>& year, const vector<int>& l, const vector<int>& r) {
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
    vector<int> have(100001, 0), atLeast(n + 2, 0), out(q);
    int left = 0, right = -1, h = 0;
    auto takeIn = [&](int y) {
        int c = ++have[y];
        atLeast[c]++;
    };
    auto throwOut = [&](int y) {
        int c = have[y]--;
        atLeast[c]--;
    };
    for (long long key : keys) {
        int i = key % q;
        int a = l[i] - 1, b = r[i] - 1;
        while (left > a) takeIn(year[--left]);
        while (right < b) takeIn(year[++right]);
        while (left < a) throwOut(year[left++]);
        while (right > b) throwOut(year[right--]);
        vector<int> how(n + 1, 0);
        for (int y = 1; y <= 100000; y++) how[have[y]]++;
        int years = 0;
        h = n;
        while (h > 0) {
            years += how[h];
            if (years >= h) break;
            h--;
        }
        out[i] = h;  // viz: ask
    }
    return out;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, q;
    cin >> n >> q;
    vector<int> year(n), l(q), r(q);
    for (int& y : year) cin >> y;
    for (int i = 0; i < q; i++) cin >> l[i] >> r[i];
    for (int v : shineScores(year, l, r)) cout << v << '\n';
    return 0;
}
