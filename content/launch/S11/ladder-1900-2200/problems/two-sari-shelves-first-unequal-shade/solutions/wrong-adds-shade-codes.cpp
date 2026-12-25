#include <bits/stdc++.h>
using namespace std;

// checks[i] = {l1, r1, l2, r2}, 1-based. Return {shade, difference} per check.
vector<pair<int, int>> firstMismatch(int n, const vector<int>& shade, const vector<array<int, 4>>& checks) {
    vector<int> codes(shade);
    sort(codes.begin(), codes.end());
    codes.erase(unique(codes.begin(), codes.end()), codes.end());
    mt19937_64 rng(987654321);
    vector<unsigned long long> weight(codes.size());
    for (size_t i = 0; i < codes.size(); i++) weight[i] = codes[i];
    struct Node { int left, right, count; unsigned long long mix; };
    vector<Node> t(1, {0, 0, 0, 0});
    t.reserve(n * 18 + 2);
    vector<int> roots(1, 0);
    int top = (int)codes.size() - 1;
    for (int s : shade) {
        int at = (int)(lower_bound(codes.begin(), codes.end(), s) - codes.begin());
        int old = roots.back(), lo = 0, hi = top;
        roots.push_back((int)t.size());
        while (true) {
            Node now = t[old];
            now.count++;
            now.mix += weight[at];
            if (lo == hi) {
                t.push_back(now);
                break;
            }
            int mid = (lo + hi) / 2, child = (int)t.size() + 1;
            if (at <= mid) {
                old = now.left;
                now.left = child;
                hi = mid;
            } else {
                old = now.right;
                now.right = child;
                lo = mid + 1;
            }
            t.push_back(now);
        }
    }
    vector<pair<int, int>> out;
    for (auto [l1, r1, l2, r2] : checks) {
        int a = roots[l1 - 1], b = roots[r1], c = roots[l2 - 1], d = roots[r2];
        if (t[b].mix - t[a].mix == t[d].mix - t[c].mix) {
            out.push_back({0, 0});  // viz: twin
            continue;
        }
        int lo = 0, hi = top;
        while (lo < hi) {
            int mid = (lo + hi) / 2;
            if (t[t[b].left].mix - t[t[a].left].mix != t[t[d].left].mix - t[t[c].left].mix) {
                a = t[a].left, b = t[b].left, c = t[c].left, d = t[d].left, hi = mid;  // viz: down
            } else {
                a = t[a].right, b = t[b].right, c = t[c].right, d = t[d].right, lo = mid + 1;  // viz: over
            }
        }
        out.push_back({codes[lo], t[b].count - t[a].count - t[d].count + t[c].count});  // viz: found
    }
    return out;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, q;
    cin >> n >> q;
    vector<int> shade(n);
    for (int& s : shade) cin >> s;
    vector<array<int, 4>> checks(q);
    for (auto& c : checks) cin >> c[0] >> c[1] >> c[2] >> c[3];
    for (auto [s, diff] : firstMismatch(n, shade, checks)) cout << s << ' ' << diff << '\n';
    return 0;
}
