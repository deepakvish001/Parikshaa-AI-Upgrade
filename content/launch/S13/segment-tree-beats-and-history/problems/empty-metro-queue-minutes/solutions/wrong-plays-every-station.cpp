#include <bits/stdc++.h>
using namespace std;

int main() {
    int n, w, d, c, h;
    scanf("%d %d %d %d %d", &n, &w, &d, &c, &h);
    int m = w * d, k = c * h;
    vector<long long> people(n);
    for (auto& a : people) scanf("%lld", &a);
    vector<array<int, 3>> plan(w);
    for (auto& x : plan) scanf("%d %d %d", &x[0], &x[1], &x[2]);
    vector<vector<array<int, 3>>> note(m + 1);  // after this minute: station, question, sign
    for (int i = 0; i < c; i++) {
        int p, s, e;
        scanf("%d %d %d", &p, &s, &e);
        for (int j = 0; j < h; j++) {
            note[s - 1].push_back({p + j - 1, i * h + j, -1});
            note[e].push_back({p + j - 1, i * h + j, 1});
        }
    }
    vector<int> empty(n), out(k);
    for (int j = 1; j <= m; j++) {
        int l = plan[(j - 1) % w][0] - 1, r = plan[(j - 1) % w][1];
        long long v = plan[(j - 1) % w][2];
        long long* queue = people.data();
        int* zero = empty.data();
        for (int i = l; i < r; i++) queue[i] = max(0LL, queue[i] + v);
        for (int i = 0; i < n; i++) zero[i] += queue[i] == 0;
        for (auto& x : note[j]) out[x[1]] += x[2] * empty[x[0]];
    }
    for (int a : out) printf("%d\n", a);
    return 0;
}
