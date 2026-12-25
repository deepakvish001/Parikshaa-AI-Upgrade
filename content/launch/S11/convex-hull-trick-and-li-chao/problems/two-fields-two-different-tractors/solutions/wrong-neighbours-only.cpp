#include <bits/stdc++.h>
using namespace std;

struct Line {
    long long m, c;
    int id;
};

static void hullOf(vector<Line> lines, vector<Line>& kept, vector<Line>& left) {
    sort(lines.begin(), lines.end(), [](const Line& p, const Line& r) { return p.m != r.m ? p.m > r.m : p.c < r.c; });
    for (const Line& line : lines) {
        if (!kept.empty() && kept.back().m == line.m) {
            left.push_back(line);
            continue;
        }
        while (kept.size() >= 2) {
            const Line& first = kept[kept.size() - 2];
            const Line& last = kept.back();
            if ((__int128)(line.c - first.c) * (first.m - last.m) > (__int128)(last.c - first.c) * (first.m - line.m)) break;
            left.push_back(last);
            kept.pop_back();
        }
        kept.push_back(line);  // viz: push
    }
}

static int lowest(const vector<Line>& hull, long long x) {
    int lo = 0, hi = (int)hull.size() - 1;
    while (lo < hi) {
        int mid = (lo + hi) / 2;
        if (hull[mid + 1].m * x + hull[mid + 1].c < hull[mid].m * x + hull[mid].c) lo = mid + 1;
        else hi = mid;
    }
    return lo;
}

// Return the q smallest totals.
vector<long long> twoFields(int n, int q, const vector<long long>& fee, const vector<long long>& rate, const vector<long long>& a, const vector<long long>& b) {
    vector<Line> lines, hull, rest, second, dropped;
    for (int i = 0; i < n; i++) lines.push_back({rate[i], fee[i], i});
    hullOf(lines, hull, rest);
    hullOf(rest, second, dropped);
    auto two = [&](long long x, long long& first, int& who, long long& other) {
        int k = lowest(hull, x);
        first = hull[k].m * x + hull[k].c;
        who = hull[k].id;
        other = LLONG_MAX / 4;
        if (k > 0) other = min(other, hull[k - 1].m * x + hull[k - 1].c);
        if (k + 1 < (int)hull.size()) other = min(other, hull[k + 1].m * x + hull[k + 1].c);
        if (second.empty() && hull.empty()) {
            const Line& line = second[lowest(second, x)];
            other = min(other, line.m * x + line.c);
        }
    };
    vector<long long> out;
    for (int i = 0; i < q; i++) {
        long long firstA, nextA, firstB, nextB;
        int whoA, whoB;
        two(a[i], firstA, whoA, nextA);
        two(b[i], firstB, whoB, nextB);
        long long total = firstA + firstB;
        if (whoA == whoB) total = min(firstA + nextB, nextA + firstB);
        out.push_back(total);  // viz: farmer
    }
    return out;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, q;
    cin >> n >> q;
    vector<long long> fee(n), rate(n), a(q), b(q);
    for (int i = 0; i < n; i++) cin >> fee[i] >> rate[i];
    for (int i = 0; i < q; i++) cin >> a[i] >> b[i];
    for (long long answer : twoFields(n, q, fee, rate, a, b)) cout << answer << '\n';
    return 0;
}
