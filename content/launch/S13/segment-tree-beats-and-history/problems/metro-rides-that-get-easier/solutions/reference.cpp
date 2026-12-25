#include <bits/stdc++.h>
using namespace std;

static int total;
static vector<long long> weighted;
static vector<int> add;
static vector<long long> plain;
static vector<long long> heavy;

/* Adds v to add[d] and keeps all the sums. */
static void put(int d, int v) {
    add[d] += v;
    total += v;
    weighted[0] += (long long)v * d;
    plain[d >> 9] += v;
    heavy[d >> 9] += (long long)v * d;
}

// crowd[0] is station 1. Each question is {l, r}. Return the answers in their order.
vector<long long> easyRides(const vector<int>& crowd, const vector<array<int, 2>>& questions) {
    int n = (int)crowd.size(), q = (int)questions.size();
    vector<int> boards(n + 1, 0);
    vector<int> calm(n + 1, 0);
    vector<int> first(n, 0);
    vector<int> after(q, 0);
    add.assign(n + 1, 0);
    plain.assign((n >> 9) + 1, 0);
    heavy.assign((n >> 9) + 1, 0);
    weighted.assign(1, 0);
    total = 0;
    vector<long long> closed(n, 0);
    vector<long long> closedBlock((n >> 9) + 1, 0);
    vector<long long> out(q, 0);
    for (int j = 0; j < q; j++) {
        int r = questions[j][1] - 1;
        after[j] = first[r];
        first[r] = j + 1;
    }
    int m = 0, c = 0;
    long long closedTotal = 0;
    for (int r = 0; r < n; r++) {
        int x = crowd[r];
        while (c > 0 && crowd[calm[c - 1]] >= x) c--;
        int before = c > 0 ? calm[c - 1] : -1;
        calm[c++] = r;
        while (m > 0 && crowd[boards[m - 1]] < x) {
            m--;
            int i = boards[m];
            closed[i] = total;
            closedBlock[i >> 9] += total;
            closedTotal += total;
            put(m, -add[m]);
        }
        int d = (int)(lower_bound(boards.begin(), boards.begin() + m, before + 1) - boards.begin());
        if (d < m) put(d, 1);
        boards[m] = r;  // viz: ride
        put(m, -total);  // station r starts with 0 rides
        m++;
        for (int j = first[r] - 1; j >= 0; j = after[j] - 1) {
            int l = questions[j][0] - 1;
            long long answer = closedTotal, left = 0, leftHeavy = 0;
            for (int k = 0; k < l >> 9; k++) answer -= closedBlock[k];
            for (int i = (l >> 9) << 9; i < l; i++) answer -= closed[i];
            int s = (int)(lower_bound(boards.begin(), boards.begin() + m, l) - boards.begin());
            for (int k = 0; k < s >> 9; k++) {
                left += plain[k];
                leftHeavy += heavy[k];
            }
            for (int i = (s >> 9) << 9; i < s; i++) {
                left += add[i];
                leftHeavy += (long long)add[i] * i;
            }
            out[j] = answer + left * (m - s) + (total - left) * m - (weighted[0] - leftHeavy);
        }
    }
    return out;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, q;
    cin >> n >> q;
    vector<int> crowd(n);
    for (int& x : crowd) cin >> x;
    vector<array<int, 2>> questions(q, array<int, 2>{});
    for (auto& e : questions) cin >> e[0] >> e[1];
    for (long long x : easyRides(crowd, questions)) cout << x << '\n';
    return 0;
}
