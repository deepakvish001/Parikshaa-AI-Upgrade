#include <bits/stdc++.h>
using namespace std;

typedef pair<long long, int> Key;  // (distance, position): pairs compare by distance, then position

unsigned long long seed = 505;
int rnd(int m) {  // a small fixed random generator: a random index in 0..m-1
    seed = seed * 6364136223846793005ULL + 1442695040888963407ULL;
    return (int)((seed >> 33) % (unsigned long long)m);
}

// Quickselect on keys: afterwards s[idx] holds the key that sorting would put there, every key
// left of idx is <= it and every key right of it is >= it. Random pivot, three-way partition.
void selectKey(vector<Key>& s, int idx) {
    int lo = 0, hi = (int)s.size() - 1;
    while (lo < hi) {
        Key v = s[lo + rnd(hi - lo + 1)];
        int lt = lo, i = lo, gt = hi;
        while (i <= gt) {
            if (s[i] < v) std::swap(s[lt++], s[i++]);
            else if (v < s[i]) std::swap(s[i], s[gt--]);
            else i++;
        }
        if (idx < lt) {
            hi = lt - 1;  // viz: left
        } else if (idx <= gt) {
            return;  // viz: found
        } else {
            lo = gt + 1;  // viz: right
        }
    }
}

// The k stalls nearest to home h, ordered by (distance, position).
vector<int> closestK(const vector<int>& pos, int h, int k) {
    int n = pos.size();
    vector<Key> s(n);
    for (int i = 0; i < n; i++) {
        s[i] = {llabs((long long)pos[i] - h), pos[i]};  // viz: key
        // the distance reaches 3 * 10^9, so it is computed in 64 bits
    }
    selectKey(s, k - 1);
    sort(s.begin(), s.begin() + k);  // sort only the k chosen keys
    vector<int> res(k);
    for (int i = 0; i < k; i++) res[i] = s[i].second;  // viz: pick
    return res;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, h, k;
    cin >> n >> h >> k;
    vector<int> pos(n);
    for (int& p : pos) cin >> p;
    vector<int> res = closestK(pos, h, k);
    string out;
    for (int i = 0; i < k; i++) {
        if (i) out += ' ';
        out += to_string(res[i]);
    }
    out += '\n';
    cout << out;
    return 0;
}
