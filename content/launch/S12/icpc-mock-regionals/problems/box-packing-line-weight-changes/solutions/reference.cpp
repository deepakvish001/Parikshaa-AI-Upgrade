#include <bits/stdc++.h>
using namespace std;

vector<int> runPacker(int C, const vector<int>& w, const vector<array<int, 3>>& queries) {
    int n = w.size(), size = 1;
    while (size < n) size *= 2;
    vector<array<int, 11>> boxes(2 * size), after(2 * size);
    for (int i = 0; i < 2 * size; i++)
        for (int s = 0; s <= C; s++) boxes[i][s] = 0, after[i][s] = s;
    auto leaf = [&](int i, int x) {
        for (int s = 0; s <= C; s++) {
            bool fits = s && s + x <= C;
            boxes[i][s] = fits ? 0 : 1;
            after[i][s] = fits ? s + x : x;
        }
    };
    auto pull = [&](int i) {
        for (int s = 0; s <= C; s++) {
            int mid = after[2 * i][s];
            boxes[i][s] = boxes[2 * i][s] + boxes[2 * i + 1][mid];
            after[i][s] = after[2 * i + 1][mid];
        }
    };
    for (int i = 0; i < n; i++) leaf(size + i, w[i]);
    for (int i = size - 1; i > 0; i--) pull(i);
    vector<int> answer;
    for (auto& query : queries) {
        int kind = query[0], a = query[1], b = query[2];
        if (kind == 1) {  // viz: query
            leaf(size + a - 1, b);
            for (int i = (size + a - 1) / 2; i; i /= 2) pull(i);
            continue;
        }
        vector<int> left, right;
        for (int low = size + a - 1, high = size + (kind == 2 ? b : n); low < high; low /= 2, high /= 2) {
            if (low & 1) left.push_back(low++);
            if (high & 1) right.push_back(--high);
        }
        left.insert(left.end(), right.rbegin(), right.rend());
        int used = 0, s = 0, found = -1;
        for (int node : left) {
            if (kind == 3 && used + boxes[node][s] >= b) {
                while (node < size) {
                    node *= 2;
                    if (used + boxes[node][s] < b) {
                        used += boxes[node][s];
                        s = after[node][s];
                        node++;
                    }
                }
                found = node - size + 1;
                break;
            }
            used += boxes[node][s];
            s = after[node][s];
        }
        answer.push_back(kind == 2 ? used : found);
    }
    return answer;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, q, C;
    cin >> n >> q >> C;
    vector<int> w(n);
    for (int& x : w) cin >> x;
    vector<array<int, 3>> queries(q);
    for (auto& x : queries) cin >> x[0] >> x[1] >> x[2];
    vector<int> answer = runPacker(C, w, queries);
    for (size_t i = 0; i < answer.size(); i++) cout << (i ? " " : "") << answer[i];
    cout << '\n';
    return 0;
}
