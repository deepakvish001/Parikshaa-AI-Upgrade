#include <bits/stdc++.h>
using namespace std;

// Return {count, first milestone}.
pair<int, int> bestRun(int n, const vector<int>& val, const vector<int>& left, const vector<int>& right, int d) {
    vector<int> a, stack;
    int node = 1;
    while (!stack.empty() || node) {
        while (node) {
            stack.push_back(node);
            node = left[node];
        }
        node = stack.back();
        stack.pop_back();
        a.push_back(val[node]);
        node = right[node];
    }
    int best = 0, first = 0, start = 0;
    for (int end = 0; end < n; end++) {
        while (a[end] - a[start] > d) start++;
        if (end - start + 1 > best) {  // viz: slide
            best = end - start + 1;
            first = a[start];
        }
    }
    return {best, first};
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<int> val(n + 1, 0), left(n + 1, 0), right(n + 1, 0);
    for (int i = 1; i <= n; i++) cin >> val[i] >> left[i] >> right[i];
    int d;
    cin >> d;
    auto [count, first] = bestRun(n, val, left, right, d);
    cout << count << ' ' << first << '\n';
    return 0;
}
