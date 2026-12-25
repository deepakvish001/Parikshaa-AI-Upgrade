#include <bits/stdc++.h>
using namespace std;

static vector<int> cuts, up_, sz, home, parts[1 << 18];
static vector<long long> credit;
static vector<array<int, 4>> all_links;
static long long now_ = 0;

void place(int i, int lo, int hi, int a, int b, int link) {
    if (b <= lo || hi <= a) return;
    if (a <= lo && hi <= b) {
        parts[i].push_back(link);
        return;
    }
    int mid = (lo + hi) / 2;
    place(2 * i, lo, mid, a, b, link);
    place(2 * i + 1, mid, hi, a, b, link);
}

int root(int x) {
    while (up_[x] != x) x = up_[x];
    return x;
}

void walk(int i, int lo, int hi) {
    vector<array<int, 3>> done;
    for (int link : parts[i]) {
        int a = root(all_links[link][0]), b = root(all_links[link][1]);
        if (a == b) continue;
        if (sz[a] < sz[b]) swap(a, b);
        int old = home[a], child = home[b];
        int both = old | child;
        credit[a] += (old - both) * now_;
        credit[b] += (child - both) * now_ - credit[a];
        up_[b] = a;
        sz[a] += sz[b];
        home[a] = both;
        done.push_back({a, b, old});  // viz: join
    }
    if (hi - lo == 1) {
        now_ += cuts[hi] - cuts[lo];  // viz: pass
    } else {
        int mid = (lo + hi) / 2;
        walk(2 * i, lo, mid);
        walk(2 * i + 1, mid, hi);
    }
    for (int j = (int)done.size() - 1; j >= 0; j--) {
        int a = done[j][0], b = done[j][1], old = done[j][2];
        int both = home[a];
        credit[b] += credit[a] + (both - home[b]) * now_;
        credit[a] += (both - old) * now_;
        up_[b] = b;
        sz[a] -= sz[b];
        home[a] = old;
    }
}

// links are {u, v, l, r}. Return the online minutes of satellites 1..n.
vector<long long> minutesOnline(int n, int t, const vector<int>& gateways, const vector<array<int, 4>>& links) {
    all_links = links;
    cuts = {1, t + 1};
    for (auto& x : links) {
        cuts.push_back(x[2]);
        cuts.push_back(x[3] + 1);
    }
    sort(cuts.begin(), cuts.end());
    cuts.erase(unique(cuts.begin(), cuts.end()), cuts.end());
    int pieces = cuts.size() - 1;
    for (int i = 0; i < (int)links.size(); i++) {
        int a = lower_bound(cuts.begin(), cuts.end(), links[i][2]) - cuts.begin();
        int b = lower_bound(cuts.begin(), cuts.end(), links[i][3] + 1) - cuts.begin();
        place(1, 0, pieces, a, b, i);
    }
    up_.resize(n + 1);
    for (int i = 0; i <= n; i++) up_[i] = i;
    sz.assign(n + 1, 1);
    home.assign(n + 1, 0);
    credit.assign(n + 1, 0);
    for (int g : gateways) home[g] = 1;
    walk(1, 0, pieces);
    vector<long long> answer;
    for (int x = 1; x <= n; x++) answer.push_back(credit[x] + home[x] * now_);
    return answer;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, m, s, t;
    cin >> n >> m >> s >> t;
    vector<int> gateways(s);
    for (int& g : gateways) cin >> g;
    vector<array<int, 4>> links(m);
    for (auto& x : links) cin >> x[0] >> x[1] >> x[2] >> x[3];
    vector<long long> answer = minutesOnline(n, t, gateways, links);
    for (int i = 0; i < n; i++) cout << answer[i] << (i + 1 < n ? ' ' : '\n');
    return 0;
}
