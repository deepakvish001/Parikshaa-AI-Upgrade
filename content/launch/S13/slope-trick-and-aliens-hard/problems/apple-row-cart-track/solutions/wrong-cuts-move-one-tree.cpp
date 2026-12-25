#include <bits/stdc++.h>
using namespace std;

const long long INF = 1000000000000000000LL;

long long ceilDiv(long long x, long long y) {
    return x / y + (x % y > 0);
}

// Any number of gangs, each costs fee more (all costs doubled). Return the cuts of one best plan.
vector<int> cheapest(const vector<long long>& total, int n, long long fee) {
    vector<long long> best(n + 1), high(n + 1), since(n + 2);
    vector<int> back(n + 1), hull(n + 2);
    int head = 0, tail = 1;
    for (int v = 1; v <= n; v++) {
        long long x = total[v];
        while (head + 1 < tail && since[head + 1] <= x) head++;
        int u = hull[head];
        back[v] = u;
        best[v] = best[u] + 2 * (x - total[u]) * (x - total[u]) + fee;
        high[v] = best[v] + 2 * x * x;
        long long t;
        while (true) {
            u = hull[tail - 1];
            t = ceilDiv(high[v] - high[u], 4 * (x - total[u]));
            if (tail - 1 > head && t <= since[tail - 1]) tail--;
            else break;
        }
        hull[tail] = v;
        since[tail++] = t;
    }
    vector<int> cuts(1, n);
    while (cuts.back() > 0) cuts.push_back(back[cuts.back()]);
    reverse(cuts.begin(), cuts.end());
    return cuts;
}

// The cuts of one best plan with exactly k gangs.
vector<int> bestPlan(const vector<long long>& total, int n, int k) {
    long long lo = 0, hi = total[n] * total[n] / (k - 1) + 1;
    while (lo < hi) {
        long long mid = (lo + hi) / 2;
        if ((int)cheapest(total, n, 2 * mid + 1).size() - 1 <= k) hi = mid;
        else lo = mid + 1;
    }
    vector<int> few = cheapest(total, n, 2 * lo + 1);
    if ((int)few.size() - 1 == k) return few;
    vector<int> many = cheapest(total, n, 2 * lo - 1);
    int extra = (int)many.size() - 1 - k, j = 0;
    while (few[j + 1] < many[j + 1 + extra]) j++;
    few.resize(j + 1);
    few.insert(few.end(), many.begin() + j + 1 + extra, many.end());
    return few;
}

// rows[s][v - cut[s - 1]]: least cost of s gangs on the first v trees, for v from cut[s - 1] to cut[s + 1]
vector<vector<long long>> nearRows(const vector<long long>& total, int k, const vector<int>& cut) {
    vector<vector<long long>> rows(1, vector<long long>(cut[1] + 1, INF));
    rows[0][0] = 0;
    vector<int> hull(cut[k] + 2);
    vector<long long> high(cut[k] + 2), since(cut[k] + 2);
    for (int s = 1; s <= k; s++) {
        const vector<long long>& before = rows.back();
        int first = cut[max(s - 2, 0)], lo = cut[s - 1], hi = cut[min(s + 1, k)];
        int head = 0, tail = 0, u = first;
        vector<long long> row;
        for (int v = lo; v <= hi; v++) {
            for (; u < v && u <= cut[s]; u++) {
                if (before[u - first] >= INF || u + 1 < cut[s - 1]) continue;
                long long y = before[u - first] + total[u] * total[u], t = 0;
                while (tail > head) {
                    t = ceilDiv(y - high[tail - 1], 2 * (total[u] - total[hull[tail - 1]]));
                    if (tail - 1 > head && t <= since[tail - 1]) tail--;
                    else break;
                }
                hull[tail] = u;
                high[tail] = y;
                since[tail++] = t;
            }
            while (head + 1 < tail && since[head + 1] <= total[v]) head++;
            if (head < tail) {
                long long kilos = total[v] - total[hull[head]];
                row.push_back(before[hull[head] - first] + kilos * kilos);
            } else {
                row.push_back(INF);
            }
        }
        rows.push_back(row);  // viz: row
    }
    return rows;
}

// Return the least total for a track after tree 1, 2, ..., n - 1.
vector<long long> trackCosts(int n, int k, const vector<int>& a) {
    vector<long long> total(n + 1, 0), turned(n + 1);
    for (int i = 0; i < n; i++) total[i + 1] = total[i] + a[i];
    vector<int> cut = bestPlan(total, n, k);
    vector<vector<long long>> front = nearRows(total, k, cut);
    for (int i = 0; i <= n; i++) turned[i] = total[n] - total[n - i];
    vector<int> other(k + 1);
    for (int s = 0; s <= k; s++) other[s] = n - cut[k - s];
    vector<vector<long long>> back = nearRows(turned, k, other);
    vector<long long> answer(n + 1, INF);
    for (int s = 1; s < k; s++) {
        for (int v = cut[s - 1]; v <= cut[s + 1]; v++) {
            answer[v] = min(answer[v], front[s][v - cut[s - 1]] + back[k - s][cut[s + 1] - v]);
        }
    }
    return vector<long long>(answer.begin() + 1, answer.begin() + n);
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, k;
    cin >> n >> k;
    vector<int> a(n);
    for (int& x : a) cin >> x;
    vector<long long> answer = trackCosts(n, k, a);
    for (int i = 0; i + 1 < n; i++) cout << answer[i] << (i + 2 < n ? ' ' : '\n');
    return 0;
}
