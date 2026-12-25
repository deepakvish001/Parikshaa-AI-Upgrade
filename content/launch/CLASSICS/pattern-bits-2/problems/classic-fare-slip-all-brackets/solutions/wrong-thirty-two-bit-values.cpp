#include <bits/stdc++.h>
using namespace std;

vector<long long> allValues(const string& slip) {
    vector<long long> nums;
    vector<char> signs;
    long long now = 0;
    for (char c : slip) {
        if (c >= '0' && c <= '9') now = now * 10 + (c - '0');
        else {
            nums.push_back(now);
            signs.push_back(c);
            now = 0;
        }
    }
    nums.push_back(now);
    int m = nums.size();
    vector<vector<vector<long long>>> table(m, vector<vector<long long>>(m));
    for (int i = 0; i < m; i++) table[i][i] = {nums[i]};
    for (int width = 2; width <= m; width++) {
        for (int i = 0; i + width <= m; i++) {
            int j = i + width - 1;
            for (int k = i; k < j; k++) {
                for (long long a : table[i][k]) {
                    for (long long b : table[k + 1][j]) {
                        long long value = (int)(signs[k] == '+' ? a + b : signs[k] == '-' ? a - b : a * b);
                        table[i][j].push_back(value);  // viz: join
                    }
                }
            }
        }
    }
    vector<long long> result = table[0][m - 1];
    sort(result.begin(), result.end());
    return result;
}

int main() {
    string slip;
    cin >> slip;
    vector<long long> values = allValues(slip);
    for (size_t i = 0; i < values.size(); i++) cout << values[i] << (i + 1 < values.size() ? ' ' : '\n');
    return 0;
}
