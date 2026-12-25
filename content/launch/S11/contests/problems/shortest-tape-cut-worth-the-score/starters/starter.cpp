#include <bits/stdc++.h>
using namespace std;

struct Machine {
    vector<array<int, 26>> go;
    vector<int> fail, depth;
    vector<long long> total;

    Machine(const vector<string>& words, const vector<long long>& values, bool reversed) {
        add(0);
        for (size_t i = 0; i < words.size(); i++) {
            string w = words[i];
            if (reversed) reverse(w.begin(), w.end());
            int node = 0;
            for (char ch : w) {
                int c = ch - 'a';
                if (!go[node][c]) {
                    int made = add(depth[node] + 1);
                    go[node][c] = made;
                }
                node = go[node][c];
            }
            total[node] += values[i];
        }
        vector<int> order = {0};
        for (size_t i = 0; i < order.size(); i++) {
            int node = order[i];
            for (int c = 0; c < 26; c++) {
                int next = go[node][c];
                if (next && depth[next] == depth[node] + 1) {
                    fail[next] = node ? go[fail[node]][c] : 0;
                    total[next] += total[fail[next]];
                    order.push_back(next);
                } else {
                    go[node][c] = node ? go[fail[node]][c] : 0;
                }
            }
        }
    }

    int add(int d) {
        go.push_back({});
        fail.push_back(0);
        depth.push_back(d);
        total.push_back(0);
        return go.size() - 1;
    }
};

pair<int, int> shortestCut(const vector<string>& words, const vector<long long>& values, long long need, const string& tape) {
    // TODO: your code here
    return {-1, -1};
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    // read the input, solve, print
    return 0;
}
