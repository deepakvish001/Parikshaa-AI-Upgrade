#include <bits/stdc++.h>
using namespace std;

vector<long long> boothTimes(long long d, int k, int m, long long r, const vector<long long>& a, const vector<int>& s, const vector<long long>& w) {
    int n = a.size();
    vector<long long> out(n, -1);
    deque<int> lines[2];
    long long now = 0;
    int run = 0, cast = 0, nxt = 0;
    while (true) {
        while (nxt < n && a[nxt] <= now) {
            lines[s[nxt]].push_back(nxt);
            nxt++;
        }
        for (auto& q : lines)
            while (!q.empty() && a[q.front()] + w[q.front()] < now) q.pop_front();
        deque<int>& rest = lines[0];
        deque<int>& old = lines[1];
        if (old.empty() && rest.empty()) {
            if (nxt == n) return out;
            now = a[nxt];
            continue;
        }
        int who;
        if (!old.empty() && (rest.empty() || run < k)) {
            who = old.front();
            old.pop_front();
            run++;
        } else {
            who = rest.front();
            rest.pop_front();
            run = 0;
        }
        cast++;
        now += d;
        out[who] = now;  // viz: vote
        if (cast % m == 0) now += r;
    }
}

int main() {
    int n, k, m;
    long long d, r;
    cin >> n >> d >> k >> m >> r;
    vector<long long> a(n), w(n);
    vector<int> s(n);
    for (int i = 0; i < n; i++) cin >> a[i] >> s[i] >> w[i];
    vector<long long> out = boothTimes(d, k, m, r, a, s, w);
    for (int i = 0; i < n; i++) cout << out[i] << (i + 1 < n ? ' ' : '\n');
    return 0;
}
