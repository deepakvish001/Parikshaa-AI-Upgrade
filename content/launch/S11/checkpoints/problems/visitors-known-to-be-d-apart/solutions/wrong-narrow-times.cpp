#include <bits/stdc++.h>
using namespace std;

struct Note {
    int u, v;
    long long w;
};

// Each note says time[u] - time[v] = w. Return the number of D-pairs after each note.
vector<long long> knownPairs(int n, long long d, const vector<Note>& notes) {
    vector<int> group(n + 1);
    vector<int> time(n + 1, 0);
    vector<long long> answer;
    vector<vector<int>> members(n + 1);
    vector<map<long long, int>> have(n + 1);
    for (int x = 1; x <= n; x++) {
        group[x] = x;
        members[x] = {x};
        have[x][0] = 1;
    }
    long long total = 0;
    for (const Note& note : notes) {
        int big = group[note.u], small = group[note.v];
        if (big != small) {
            long long shift = time[note.u] - note.w - time[note.v];
            if (members[big].size() < members[small].size()) {
                swap(big, small);
                shift = -shift;
            }
            for (int x : members[small]) {
                long long t = time[x] + shift;
                auto it = have[big].find(t + d);
                if (it != have[big].end()) total += it->second;
                if (d != 0) {
                    it = have[big].find(t - d);
                    if (it != have[big].end()) total += it->second;
                }
            }
            for (int x : members[small]) {
                time[x] += shift;
                group[x] = big;
                have[big][time[x]]++;  // viz: move
                members[big].push_back(x);
            }
            members[small].clear();
            have[small].clear();
        }
        answer.push_back(total);  // viz: note
    }
    return answer;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, m;
    long long d;
    cin >> n >> m >> d;
    vector<Note> notes(m);
    for (auto& note : notes) cin >> note.u >> note.v >> note.w;
    for (long long x : knownPairs(n, d, notes)) cout << x << '\n';
    return 0;
}
