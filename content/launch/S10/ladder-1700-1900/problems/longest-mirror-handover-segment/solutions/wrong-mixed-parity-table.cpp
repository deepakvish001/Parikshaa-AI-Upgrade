#include <bits/stdc++.h>
using namespace std;

vector<int> longestHandover(const string& s, const string& partner, const vector<pair<int, int>>& queries) {
    int m = 2 * s.size() + 1;
    vector<int> u(m, 26), d(m, -1), mate(27, 26);
    for (int i = 0; i < 26; i++) mate[i] = partner[i] - 'a';
    for (size_t i = 0; i < s.size(); i++) u[2 * i + 1] = s[i] - 'a';
    int centre = 0, right = 0;
    for (int c = 0; c < m; c++) {
        if (mate[u[c]] == u[c]) {
            int k = c < right ? min(d[2 * centre - c], right - c) : 0;
            while (k < c && c + k + 1 < m && mate[u[c + k + 1]] == u[c - k - 1]) k++;
            d[c] = k;
            if (c + k > right) centre = c, right = c + k;
        }
        right = max(right, 0);  // viz: centre
    }
    vector<vector<int>> tables[2];
    for (int parity = 0; parity < 2; parity++) {
        vector<int> row;
        for (int c = parity; c < m; c += 2) row.push_back(d[c]);
        tables[parity].push_back(row);
        for (int half = 1; 2 * half <= (int)tables[parity][0].size(); half *= 2) {
            const vector<int>& old = tables[parity].back();
            vector<int> next_row(old.size() - half);
            for (size_t i = 0; i < next_row.size(); i++) next_row[i] = std::max(old[i], old[i + half]);
            tables[parity].push_back(next_row);
        }
    }
    vector<int> answer;
    for (auto [l, r] : queries) {
        int lo = 2 * l - 2, hi = 2 * r, best = 0;
        for (int parity = 0; parity < 2; parity++) {
            int low = 0, high = (r - l + 1 - parity) / 2;
            while (low <= high) {
                int mid = (low + high) / 2, length = parity + 2 * mid;
                bool works = length == 0;
                if (!works) {
                    int i = (lo + length - parity) / 2, j = (hi - length - parity) / 2;
                    int h = 31 - __builtin_clz(j - i + 1);
                    works = std::max(tables[parity][h][i], tables[parity][h][j - (1 << h) + 1]) >= length;
                    for (int other = max(0, i - 1); !works && other <= i && other < (int)tables[1 - parity][0].size(); other++) works = tables[1 - parity][0][other] >= length;
                }
                if (works) best = std::max(best, length), low = mid + 1;
                else high = mid - 1;
            }
        }
        answer.push_back(best);
    }
    return answer;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, q;
    string s, partner;
    cin >> n >> q >> s >> partner;
    vector<pair<int, int>> queries(q);
    for (auto& [l, r] : queries) cin >> l >> r;
    for (int a : longestHandover(s, partner, queries)) cout << a << '\n';
    return 0;
}
