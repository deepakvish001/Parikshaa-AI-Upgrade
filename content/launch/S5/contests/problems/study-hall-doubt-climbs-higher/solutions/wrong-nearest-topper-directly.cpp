#include <bits/stdc++.h>
using namespace std;

// m[0..n-1] are the marks of seats 1..n. Return n seat numbers.
vector<int> doubtSolvers(int n, const vector<int>& m) {
    vector<int> left(n, -1), right(n, -1), stack;
    for (int i = 0; i < n; i++) {
        while (!stack.empty() && m[stack.back()] <= m[i]) stack.pop_back();
        if (!stack.empty()) left[i] = stack.back();
        stack.push_back(i);
    }
    stack.clear();
    for (int i = n - 1; i >= 0; i--) {
        while (!stack.empty() && m[stack.back()] <= m[i]) stack.pop_back();
        if (!stack.empty()) right[i] = stack.back();
        stack.push_back(i);
    }
    vector<int> order(n), solver(n);
    for (int i = 0; i < n; i++) order[i] = i;
    sort(order.begin(), order.end(), [&](int x, int y) { return m[x] > m[y]; });
    for (int i : order) {
        int a = left[i], b = right[i], asked = a;
        if (a < 0 || (b >= 0 && (b - i < i - a || (b - i == i - a && m[b] > m[a])))) asked = b;
        solver[i] = asked < 0 ? i + 1 : solver[asked];  // viz: solve
    }
    int best = *max_element(m.begin(), m.end());
    vector<int> before(n, -1);
    int last = -1;
    for (int i = 0; i < n; i++) {
        if (m[i] == best) last = i;
        before[i] = last;
    }
    last = -1;
    for (int i = n - 1; i >= 0; i--) {
        if (m[i] == best) last = i;
        int a = before[i], b = last;
        if (a < 0 || (b >= 0 && b - i < i - a)) a = b;
        solver[i] = a + 1;
    }
    return solver;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<int> m(n);
    for (int& x : m) cin >> x;
    vector<int> solver = doubtSolvers(n, m);
    for (int i = 0; i < n; i++) cout << solver[i] << (i + 1 < n ? ' ' : '\n');
    return 0;
}
