#include <bits/stdc++.h>
using namespace std;

// Return the ready minute of every student, or -1 for one who walks away.
vector<long long> foodMinutes(const vector<int>& t, const vector<int>& d, const vector<int>& p) {
    deque<long long> line;
    vector<long long> ready;
    for (size_t i = 0; i < t.size(); i++) {
        while (!line.empty() && line.front() <= t[i]) {
            line.pop_front();  // viz: leave
        }
        if ((int)line.size() > p[i]) {
            ready.push_back(-1);  // viz: skip
        } else {
            long long start = line.empty() ? t[i] : line.back();
            line.push_back(start + d[i]);  // viz: join
            ready.push_back(start + d[i]);
        }
    }
    return ready;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<int> t(n), d(n), p(n);
    for (int i = 0; i < n; i++) cin >> t[i] >> d[i] >> p[i];
    for (long long v : foodMinutes(t, d, p)) cout << v << '\n';
    return 0;
}
