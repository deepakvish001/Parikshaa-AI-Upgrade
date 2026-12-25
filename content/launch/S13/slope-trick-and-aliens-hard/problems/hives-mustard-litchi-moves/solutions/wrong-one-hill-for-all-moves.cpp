#include <bits/stdc++.h>
using namespace std;

typedef vector<long long> List;
typedef array<array<List, 2>, 2> Table;  // [first place][last place][pairs of moves]

// Both lists are concave: the best sum for every total index.
List join(const List& x, const List& y) {
    if (x.empty() || y.empty()) return {};
    List out;
    out.reserve(x.size() + y.size() - 1);
    size_t i = 0, j = 0;
    out.push_back(x[0] + y[0]);
    while (i + 1 < x.size() || j + 1 < y.size()) {
        if (j + 1 == y.size() || (i + 1 < x.size() && x[i + 1] - x[i] >= y[j + 1] - y[j])) i++;
        else j++;
        out.push_back(x[i] + y[j]);
    }
    return out;
}

// The larger value at every index; y starts `shift` places later.
List better(const List& x, const List& y, int shift) {
    List out(max(x.size(), y.empty() ? 0 : y.size() + shift), -1);
    for (size_t i = 0; i < x.size(); i++) out[i] = x[i];
    for (size_t i = 0; i < y.size(); i++) out[i + shift] = max(out[i + shift], y[i]);
    return out;
}

Table solve(int l, int r, const vector<int>& mustard, const vector<int>& litchi) {
    Table best;
    if (r - l == 1) {
        best[0][0] = {mustard[l]};
        best[1][1] = {litchi[l]};
        return best;
    }
    int mid = (l + r) / 2;
    Table first = solve(l, mid, mustard, litchi), second = solve(mid, r, mustard, litchi), after;
    // after[c][b]: the second half, when the hives stood at place c just before it
    for (int c = 0; c < 2; c++)
        for (int b = 0; b < 2; b++) after[c][b] = better(second[c][b], second[1 - c][b], c == b);
    for (int a = 0; a < 2; a++)
        for (int b = 0; b < 2; b++)
            best[a][b] = better(join(first[a][b], after[b][b]), join(first[a][1 - b], after[1 - b][b]), a == b);
    return best;  // viz: cut
}

// Return the best incomes for 0, 1, ..., n - 1 moves.
vector<long long> allMoves(int n, const vector<int>& mustard, const vector<int>& litchi) {
    Table best = solve(0, n, mustard, litchi);
    vector<long long> answer(n, 0);
    for (int k = 0; k < n; k++)
        for (int a = 0; a < 2; a++) {
            const List& list = best[a][a ^ (k % 2)];
            if (k / 2 < (int)list.size()) answer[k] = max(answer[k], list[k / 2]);
        }
    vector<int> hull;
    for (int k = 0; k < n; k++) {
        while (hull.size() > 1) {
            long long p = hull[hull.size() - 2], q = hull.back();
            if ((answer[q] - answer[p]) * (k - q) > (answer[k] - answer[q]) * (q - p)) break;
            hull.pop_back();
        }
        hull.push_back(k);
    }
    for (size_t h = 1; h < hull.size(); h++) {
        long long p = hull[h - 1], q = hull[h];
        for (long long k = p + 1; k < q; k++) answer[k] = answer[p] + (answer[q] - answer[p]) * (k - p) / (q - p);
    }
    return answer;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<int> mustard(n), litchi(n);
    for (auto& x : mustard) cin >> x;
    for (auto& x : litchi) cin >> x;
    vector<long long> answer = allMoves(n, mustard, litchi);
    for (int k = 0; k < n; k++) cout << answer[k] << (k + 1 < n ? ' ' : '\n');
    return 0;
}
