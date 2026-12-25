#include <bits/stdc++.h>
using namespace std;

struct Step {
    int a, b, w;
};

// Return the totals for the stations 3..n+2.
vector<long long> unrelatedPassengers(int n, const vector<Step>& steps) {
    int size = n + 2;
    vector<int> after(size + 1, 0), before(size + 1, 0);  // first list forwards, second list backwards
    vector<long long> people(size + 1, 0);
    after[1] = 2;
    before[2] = 1;
    for (int i = 0; i < n; i++) {
        auto [a, b, w] = steps[i];
        int fresh = i + 3;
        people[fresh] = w;
        after[fresh] = after[a];
        after[a] = fresh;
        before[fresh] = before[b];
        before[b] = fresh;  // viz: put
    }
    vector<int> second, place(size + 1, 0);
    for (int v = 2; v; v = before[v]) second.push_back(v);
    reverse(second.begin(), second.end());
    vector<long long> earlier(size + 1, 0), tree(size + 1, 0), total(size + 1, 0);
    long long run = 0, seen = 0;
    for (int i = 0; i < size; i++) {
        int v = second[i];
        place[v] = i + 1;
        earlier[v] = run;  // passengers before v in the second list
        run += people[v];
    }
    for (int v = 1; v; v = after[v]) {
        long long both = 0;  // passengers before v in both lists
        for (int i = place[v]; i > 0; i &= i - 1) both += tree[i];
        total[v] = seen + earlier[v] - 2 * both;
        for (int i = place[v]; i <= size; i += i & -i) tree[i] += people[v];
        seen += people[v];
    }
    return vector<long long>(total.begin() + 3, total.end());
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<Step> steps(n);
    for (Step& s : steps) cin >> s.a >> s.b >> s.w;
    for (long long x : unrelatedPassengers(n, steps)) cout << x << '\n';
    return 0;
}
