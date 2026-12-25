#include <bits/stdc++.h>
using namespace std;

// Return the largest number of pull requests for each question.
vector<int> meetingLengths(const vector<int>& a, const vector<int>& s, const vector<long long>& x) {
    int n = a.size();
    vector<vector<int>> table = {a};
    for (int width = 1; 2 * width <= n; width *= 2) {
        const vector<int>& row = table.back();
        vector<int> next(row.size() - width);
        for (size_t i = 0; i < next.size(); i++) next[i] = max(row[i], row[i + width]);
        table.push_back(next);
    }
    vector<int> answers;
    for (size_t t = 0; t < s.size(); t++) {
        int left = s[t] - 1;
        int low = 0, high = n - left;
        while (low < high) {
            int mid = (low + high + 1) / 2;
            int k = 31 - __builtin_clz(mid);
            long long top = max(table[k][left], table[k][left + mid - (1 << k)]);
            if (top * mid <= x[t]) low = mid;
            else high = mid - 1;
        }
        answers.push_back(low);  // viz: answer
    }
    return answers;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, q;
    cin >> n >> q;
    vector<int> a(n), s(q);
    vector<long long> x(q);
    for (int& v : a) cin >> v;
    for (int t = 0; t < q; t++) cin >> s[t] >> x[t];
    vector<int> answers = meetingLengths(a, s, x);
    for (int t = 0; t < q; t++) cout << answers[t] << (t + 1 < q ? ' ' : '\n');
    return 0;
}
