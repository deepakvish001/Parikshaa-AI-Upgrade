#include <bits/stdc++.h>
using namespace std;

const long long NONE = -1000000000000000000LL;
typedef vector<vector<long long>> Mat;

vector<long long> join(const vector<long long>& row, const Mat& matrix, long long cap) {
    int k = row.size();
    vector<long long> out(k, NONE);
    for (int m = 0; m < k; m++) {
        if (row[m] < 0) continue;
        for (int c = 0; c < k; c++)
            if (matrix[m][c] >= 0) out[c] = std::max(out[c], std::min(cap, row[m] + matrix[m][c]));
    }
    return out;
}

// paths[i] = {u, v, w} with plots numbered from 1.
long long fewestPaths(int k, const vector<array<long long, 3>>& paths, long long target) {
    Mat step(k, vector<long long>(k, NONE));
    for (auto& [u, v, w] : paths) step[u - 1][v - 1] = std::max(step[u - 1][v - 1], std::min(w, target));
    vector<Mat> levels;
    for (int level = 0; level < 57; level++) {
        levels.push_back(step);
        Mat next;
        for (auto& row : step) next.push_back(join(row, levels.back(), target));
        step = next;
    }
    vector<long long> row(k, NONE);
    row[0] = 0;
    long long walked = 0;
    for (int j = 56; j >= 0; j--) {
        vector<long long> longer = join(row, levels[j], target);
        if (*max_element(longer.begin(), longer.end()) < target) {
            row = longer, walked += 1LL << j;  // viz: jump
        }
    }
    return walked == (1LL << 57) - 1 ? -1 : walked + 1;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int k, m;
    long long target;
    cin >> k >> m >> target;
    vector<array<long long, 3>> paths(m);
    for (auto& path : paths) cin >> path[0] >> path[1] >> path[2];
    cout << fewestPaths(k, paths, target) << '\n';
    return 0;
}
