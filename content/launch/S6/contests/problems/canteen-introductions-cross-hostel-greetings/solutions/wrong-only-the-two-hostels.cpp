#include <bits/stdc++.h>
using namespace std;

int findRoot(vector<int>& up, int v) {
    while (up[v] != v) {
        up[v] = up[up[v]];
        v = up[v];
    }
    return v;
}

// hostel[i] is the hostel of student i + 1. Return the total after each introduction.
vector<long long> greetingCounts(int n, const vector<int>& hostel, const vector<int>& a, const vector<int>& b) {
    vector<int> up(n), size(n, 1);
    vector<unordered_map<int, int>> tally(n);
    for (int i = 0; i < n; i++) {
        up[i] = i;
        tally[i][hostel[i]] = 1;
    }
    long long pairs = 0;
    vector<long long> result;
    for (size_t j = 0; j < a.size(); j++) {
        int x = findRoot(up, a[j] - 1), y = findRoot(up, b[j] - 1);
        if (x != y) {
            if (tally[x].size() < tally[y].size()) swap(x, y);
            long long same = 0;
            for (auto& [h, people] : tally[y]) {
                int& have = tally[x][h];
                if (h == hostel[a[j] - 1] || h == hostel[b[j] - 1]) same += (long long)have * people;
                have += people;
            }
            pairs += (long long)size[x] * size[y] - same;
            size[x] += size[y];
            up[y] = x;
        }
        result.push_back(2 * pairs);  // viz: meet
    }
    return result;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, m;
    cin >> n >> m;
    vector<int> hostel(n), a(m), b(m);
    for (int& h : hostel) cin >> h;
    for (int j = 0; j < m; j++) cin >> a[j] >> b[j];
    for (long long total : greetingCounts(n, hostel, a, b)) cout << total << '\n';
    return 0;
}
