#include <bits/stdc++.h>
using namespace std;

// Correct but slow: it stops a branch only when the total is already too BIG. A branch that can
// never reach the total (its numbers are too small) is explored to the bottom. When the ways all
// use large numbers, the search wanders through billions of dead branches that start 1 2 3 ...
int N, M, K, found;
vector<int> path;
string out;
vector<string> lines;

void pick(int start, int r, long long rem) {
    if (r == 0) {
        if (rem == 0) {
            string line;
            for (int i = 0; i < K; i++) line += (i ? " " : "") + to_string(path[i]);
            lines.push_back(line);
            found++;
        }
        return;
    }
    for (int v = start; v <= N; v++) {
        if (v > rem) break;
        path.push_back(v);
        pick(v + 1, r - 1, rem - v);
        path.pop_back();
        if (found == M) return;
    }
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int t;
    cin >> t;
    while (t--) {
        long long s;
        cin >> N >> K >> s >> M;
        found = 0;
        path.clear();
        lines.clear();
        pick(1, K, s);
        out += to_string(lines.size()) + "\n";
        for (auto& l : lines) out += l + "\n";
    }
    cout << out;
    return 0;
}
