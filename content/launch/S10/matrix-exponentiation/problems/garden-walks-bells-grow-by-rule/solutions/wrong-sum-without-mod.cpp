#include <bits/stdc++.h>
using namespace std;

const long long P = 1000000007LL;
typedef vector<vector<long long>> Mat;

vector<long long> bellWalks(const vector<string>& words, const vector<Mat>& gates,
                            const vector<pair<long long, int>>& queries) {
    int s = words.size(), m = gates[0].size();
    vector<vector<long long>> len(1, vector<long long>(s, 1));
    vector<vector<Mat>> blocks(1, gates);
    while (len.back()[0] < 1000000000000000000LL) {
        int d = len.size() - 1;
        vector<long long> sizes(s, 0);
        vector<Mat> level(s);
        for (int c = 0; c < s; c++) {
            for (size_t t = 0; t < words[c].size(); t++) {
                int x = words[c][t] - 'A';
                sizes[c] = min(sizes[c] + len[d][x], 2000000000000000000LL);
                if (t == 0) {
                    level[c] = blocks[d][x];
                    continue;
                }
                Mat product(m, vector<long long>(m, 0));
                for (int i = 0; i < m; i++)
                    for (int k = 0; k < m; k++)
                        for (int j = 0; j < m; j++)
                            product[i][j] = (long long)((unsigned long long)product[i][j] + (unsigned long long)(level[c][i][k] * blocks[d][x][k][j]));
                for (auto& row : product)
                    for (auto& value : row) value %= P;
                level[c] = product;
            }
        }
        len.push_back(sizes);
        blocks.push_back(level);
    }
    vector<long long> answer;
    for (auto [rem, v] : queries) {
        vector<long long> walks(m, 0);
        walks[0] = 1;
        int c = 0;
        for (int d = (int)len.size() - 2; d >= 0; d--) {
            for (char letter : words[c]) {
                int x = letter - 'A';
                if (len[d][x] <= rem) {
                    rem -= len[d][x];
                    vector<long long> next(m, 0);
                    for (int i = 0; i < m; i++)
                        for (int j = 0; j < m; j++) next[j] = (next[j] + walks[i] * blocks[d][x][i][j]) % P;
                    walks = next;  // viz: take
                } else {
                    c = x;
                    break;
                }
            }
        }
        answer.push_back(walks[v - 1]);
    }
    return answer;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int m, s, q;
    cin >> m >> s >> q;
    vector<string> words(s);
    for (auto& word : words) cin >> word;
    vector<Mat> gates(s, Mat(m, vector<long long>(m, 0)));
    for (int k = 0; k < s; k++)
        for (int i = 0; i < m; i++) {
            string row;
            cin >> row;
            for (int j = 0; j < m; j++) gates[k][i][j] = row[j] - '0';
        }
    vector<pair<long long, int>> queries(q);
    for (auto& query : queries) cin >> query.first >> query.second;
    for (long long count_ : bellWalks(words, gates, queries)) cout << count_ << '\n';
    return 0;
}
