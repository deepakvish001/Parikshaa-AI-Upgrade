#include <bits/stdc++.h>
using namespace std;

// Return how many copies of t are cut from the first N letters of s repeated.
long long countCuts(const string& s, const string& t, long long N) {
    int n = s.size(), m = t.size();
    vector<int> fail(m, 0);
    for (int i = 1, k = 0; i < m; i++) {
        while (k && t[i] != t[k]) k = fail[k - 1];
        if (t[i] == t[k]) k++;
        fail[i] = k;
    }
    vector<char> starts(n, 0);
    bool any = false;
    for (int i = 0, k = 0; i < n + m - 1; i++) {
        char letter = s[i % n];
        while (k && letter != t[k]) k = fail[k - 1];
        if (letter == t[k]) k++;
        if (k == m) {
            starts[(i - m + 1) % n] = 1;
            any = true;
            k = fail[k - 1];
        }
    }
    if (!any) return 0;
    vector<long long> step(n, 0), oldPos(n, -1), oldCount(n, 0);
    for (int i = 2 * n - 1, nearest = 0; i >= 0; i--) {
        if (starts[i % n]) nearest = i;
        if (i < n) step[i] = nearest - i + m;
    }
    long long pos = 0, done = 0;
    while (pos + step[pos % n] <= N) {
        int place = pos % n;
        if (oldPos[place] >= 0) {
            long long lap = pos - oldPos[place], gain = done - oldCount[place];
            long long rounds = (N - pos) / lap;
            pos += rounds * lap;
            done += rounds * gain;
            break;
        }
        oldPos[place] = pos;
        oldCount[place] = done;
        pos += step[place], done++;  // viz: walk
    }
    while (pos + step[pos % n] <= N) {
        pos += step[pos % n], done++;  // viz: rest
    }
    return done;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    string s, t;
    long long N;
    cin >> s >> t >> N;
    cout << countCuts(s, t, N) << '\n';
    return 0;
}
