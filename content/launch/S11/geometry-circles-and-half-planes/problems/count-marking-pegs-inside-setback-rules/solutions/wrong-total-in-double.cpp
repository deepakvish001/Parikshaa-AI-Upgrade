#include <bits/stdc++.h>
using namespace std;

struct Line {
    long long p, q, d, since;
};

static long long downDiv(long long a, long long b) {
    long long q = a / b;
    if (a % b != 0 && (a < 0) != (b < 0)) q--;
    return q;
}

static long long upDiv(long long a, long long b) {
    return -downDiv(-a, b);
}

// Sum of floor((a * i + b) / m) for i = 0 .. n - 1.
static long long floorSum(long long n, long long m, long long a, long long b) {
    long long total = 0;
    while (true) {
        total += downDiv(a, m) * (n * (n - 1) / 2) + downDiv(b, m) * n;
        a -= downDiv(a, m) * m;
        b -= downDiv(b, m) * m;
        long long top = a * n + b;
        if (top < m) return total;
        n = top / m;
        b = top % m;
        swap(m, a);
    }
}

// Lower envelope of the lines (p * x + q) / d over the whole numbers low..high.
static vector<Line> envelope(vector<Line> lines, long long low, long long high) {
    sort(lines.begin(), lines.end(), [](const Line& a, const Line& b) {
        if (a.p * b.d != b.p * a.d) return a.p * b.d > b.p * a.d;
        return a.q * b.d < b.q * a.d;
    });
    vector<Line> kept;
    long long lastP = 0, lastD = 0;
    for (Line line : lines) {
        if (lastD != 0 && line.p * lastD == lastP * line.d) continue;
        lastP = line.p;
        lastD = line.d;
        line.since = low;
        while (!kept.empty()) {
            const Line& top = kept.back();
            long long k = top.p * line.d - line.p * top.d;
            long long first = upDiv(line.q * top.d - top.q * line.d, k);
            if (first <= top.since) {
                kept.pop_back();
                continue;
            }
            line.since = first;
            break;
        }
        if (line.since <= high) kept.push_back(line);  // viz: line
    }
    return kept;
}
// side is W; rules[i] = {a, b, c}. Return the number of legal points.
long long countPegs(long long side, const vector<array<long long, 3>>& rules) {
    long long low = -side, high = side;
    vector<Line> ceilings{{0, side, 1, 0}}, floors{{0, side, 1, 0}};
    for (const auto& r : rules) {
        long long a = r[0], b = r[1], c = r[2];
        if (b > 0) ceilings.push_back({-a, c, b, 0});
        else if (b < 0) floors.push_back({-a, c, -b, 0});
        else if (a > 0) high = min(high, downDiv(c, a));
        else low = max(low, upDiv(c, a));
    }
    if (low > high) return 0;
    vector<Line> up = envelope(ceilings, low, high), down = envelope(floors, low, high);
    double total = 0;
    long long x = low;
    size_t i = 0, j = 0;
    while (x <= high) {
        long long end = high;
        if (i + 1 < up.size()) end = min(end, up[i + 1].since - 1);
        if (j + 1 < down.size()) end = min(end, down[j + 1].since - 1);
        Line u = up[i], v = down[j];
        long long k = u.p * v.d + v.p * u.d, m = -(u.q * v.d + v.q * u.d);
        long long left = x, right = end;
        if (k > 0) left = max(left, upDiv(m, k));
        else if (k < 0) right = min(right, downDiv(m, k));
        else if (m > 0) right = left - 1;
        if (left <= right) {
            long long width = right - left + 1;
            total += width + floorSum(width, u.d, u.p, u.p * left + u.q) + floorSum(width, v.d, v.p, v.p * left + v.q);  // viz: piece
        }
        x = end + 1;
        if (i + 1 < up.size() && up[i + 1].since == x) i++;
        if (j + 1 < down.size() && down[j + 1].since == x) j++;
    }
    return (long long)total;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    long long side;
    cin >> n >> side;
    vector<array<long long, 3>> rules(n);
    for (auto& r : rules) cin >> r[0] >> r[1] >> r[2];
    cout << countPegs(side, rules) << '\n';
    return 0;
}
