#include <bits/stdc++.h>
using namespace std;

int res_[90][90], level_[90], at_[90], nodes_;

int push_(int u, int t, int limit) {
    if (u == t) return limit;
    for (int& v = at_[u]; v < nodes_; v++) {
        if (res_[u][v] > 0 && level_[v] == level_[u] + 1) {
            int got = push_(v, t, std::min(limit, res_[u][v]));
            if (got) {
                res_[u][v] -= got;
                res_[v][u] += got;
                return got;
            }
        }
    }
    return 0;
}

int flow_(int s, int t) {
    int total = 0;
    while (true) {
        memset(level_, -1, sizeof level_);
        level_[s] = 0;
        vector<int> q{s};
        for (size_t h = 0; h < q.size(); h++)
            for (int v = 0; v < nodes_; v++)
                if (res_[q[h]][v] > 0 && level_[v] < 0) {
                    level_[v] = level_[q[h]] + 1;
                    q.push_back(v);
                }
        if (level_[t] < 0) return total;
        memset(at_, 0, sizeof at_);
        while (int got = push_(s, t, 1000000000)) total += got;
    }
}

// path from one side of cell (a, b) to the other, not over that cell's own arc
bool loops_(int r, int c, int start, int goal) {
    vector<char> seen(r + c + 2, 0);
    vector<int> st{start};
    seen[start] = 1;
    while (!st.empty()) {
        int u = st.back();
        st.pop_back();
        for (int v = 1; v <= r + c; v++) {
            if (seen[v] || res_[u][v] <= 0 || (u == start && v == goal)) continue;
            if (v == goal) return true;
            seen[v] = 1;
            st.push_back(v);
        }
    }
    return false;
}
// Return r rows of c numbers (-1 where fillings differ), or an empty vector if there is no filling.
vector<vector<int>> fixedCells(int r, int c, const vector<int>& rowNeed, const vector<int>& colNeed, const vector<vector<int>>& cap) {
    nodes_ = r + c + 2;
    int s = 0, t = nodes_ - 1;
    memset(res_, 0, sizeof res_);
    long long rows = 0, cols = 0;
    for (int i = 0; i < r; i++) {
        res_[s][1 + i] = rowNeed[i];
        rows += rowNeed[i];
        for (int j = 0; j < c; j++) res_[1 + i][1 + r + j] = cap[i][j];
    }
    for (int j = 0; j < c; j++) {
        res_[1 + r + j][t] = colNeed[j];
        cols += colNeed[j];
    }
    if (rows != cols || flow_(s, t) != rows) return {};
    vector<vector<int>> answer(r, vector<int>(c));
    for (int i = 0; i < r; i++)
        for (int j = 0; j < c; j++) {
            int row = 1 + i, col = 1 + r + j, x = res_[col][row];
            bool differs = (x < cap[i][j] && loops_(r, c, col, row)) || (x > 0 && loops_(r, c, row, col));  // viz: cell
            answer[i][j] = differs ? -1 : x;
        }
    return answer;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int r, c;
    cin >> r >> c;
    vector<int> rn(r), cn(c);
    for (int& v : rn) cin >> v;
    for (int& v : cn) cin >> v;
    vector<vector<int>> cap(r, vector<int>(c));
    for (auto& row : cap)
        for (int& v : row) cin >> v;
    auto answer = fixedCells(r, c, rn, cn, cap);
    if (answer.empty()) cout << "NO\n";
    for (auto& row : answer)
        for (int j = 0; j < c; j++) cout << row[j] << (j + 1 < c ? ' ' : '\n');
    return 0;
}
