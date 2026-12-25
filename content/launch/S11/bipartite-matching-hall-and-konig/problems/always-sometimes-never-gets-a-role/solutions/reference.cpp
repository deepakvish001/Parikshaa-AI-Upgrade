#include <bits/stdc++.h>
using namespace std;

bool place(int x, const vector<vector<int>>& adj, vector<int>& own, vector<int>& other, vector<char>& seen) {
    for (int y : adj[x]) {
        if (seen[y]) continue;
        seen[y] = 1;
        if (!other[y] || place(other[y], adj, own, other, seen)) {
            other[y] = x;
            own[x] = y;
            return true;
        }
    }
    return false;
}

string letters(const vector<vector<int>>& adj, const vector<int>& own, const vector<int>& other) {
    int n = own.size();
    vector<char> out(n, 0);
    vector<int> todo;
    for (int v = 1; v < n; v++)
        if (!own[v]) {
            out[v] = 1;
            todo.push_back(v);
        }
    while (!todo.empty()) {
        int v = todo.back();
        todo.pop_back();
        for (int w : adj[v]) {
            int back = other[w];
            if (back && !out[back]) {
                out[back] = 1;
                todo.push_back(back);
            }
        }
    }
    string text;
    for (int v = 1; v < n; v++) text += adj[v].empty() ? 'N' : out[v] ? 'S' : 'A';
    return text;
}

// pairs holds {x, y}, numbered from 1. Return {actor letters, role letters}.
pair<string, string> castingChances(int n, int m, const vector<pair<int, int>>& pairs) {
    vector<vector<int>> likes(n + 1), fans(m + 1);
    for (auto& p : pairs) {
        likes[p.first].push_back(p.second);
        fans[p.second].push_back(p.first);
    }
    vector<int> roleOf(n + 1, 0), actorOf(m + 1, 0);
    for (int x = 1; x <= n; x++) {
        vector<char> seen(m + 1, 0);
        place(x, likes, roleOf, actorOf, seen);  // viz: try
    }
    string actors = letters(likes, roleOf, actorOf);  // viz: side
    string roles = letters(fans, actorOf, roleOf);  // viz: side2
    return {actors, roles};
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, m, k;
    cin >> n >> m >> k;
    vector<pair<int, int>> pairs(k);
    for (auto& p : pairs) cin >> p.first >> p.second;
    auto answer = castingChances(n, m, pairs);
    cout << answer.first << '\n' << answer.second << '\n';
    return 0;
}
