#include <bits/stdc++.h>
using namespace std;

// Sort lines in place. Return the number of merge passes.
int externalSort(vector<int>& lines, int m, int f) {
    long long n = lines.size();
    for (long long i = 0; i < n; i += m)
        sort(lines.begin() + i, lines.begin() + min(n, i + m));
    vector<int> out(n);
    int passes = 0;
    for (long long len = m; len < n; len *= f) {
        for (long long start = 0; start < n; start += len * f) {
            long long stop = min(n, start + len * f);
            priority_queue<pair<int, long long>, vector<pair<int, long long>>, greater<pair<int, long long>>> front;
            for (long long i = start; i < stop; i += len) front.push({lines[i], i});
            long long at = start;
            while (!front.empty()) {
                auto [value, i] = front.top();
                front.pop();
                out[at++] = value;
                long long next_i = i + 1;
                if (next_i < stop && (next_i - start) % len != 0) front.push({lines[next_i], next_i});
            }  // viz: merge
        }
        lines.swap(out);
        passes++;  // viz: pass
    }
    return passes;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, m, f;
    cin >> n >> m >> f;
    vector<int> lines(n);
    for (int& x : lines) cin >> x;
    cout << externalSort(lines, m, f) << '\n';
    for (int i = 0; i < n; i++) cout << (i ? " " : "") << lines[i];
    cout << '\n';
    return 0;
}
