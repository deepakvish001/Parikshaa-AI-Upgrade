#include <bits/stdc++.h>
using namespace std;

vector<string> shortLog(const vector<int>& posts) {
    vector<string> log;
    int n = posts.size(), start = 0;
    for (int i = 0; i < n; i++) {
        if (i + 1 == n || posts[i + 1] != (long long)posts[i] + 1) {  // viz: check
            string run = to_string(posts[start]);
            if (start < i) run += ".." + to_string(posts[i]);
            log.push_back(run);
            start = i + 1;
        }
    }
    return log;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<int> posts(n);
    for (int& x : posts) cin >> x;
    vector<string> log = shortLog(posts);
    cout << log.size() << '\n';
    for (const string& run : log) cout << run << '\n';
    return 0;
}
