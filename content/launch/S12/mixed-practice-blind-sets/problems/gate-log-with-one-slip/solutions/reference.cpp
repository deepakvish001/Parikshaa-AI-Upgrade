#include <bits/stdc++.h>
using namespace std;

// s holds only 'O' and 'I'. Return the number of believable blocks.
long long cleanStretches(const string& s) {
    int n = s.size();
    int level = n + 3;
    vector<long long> strict(2 * n + 8, 0), loose(2 * n + 8, 0);
    strict[level] = loose[level] = 1;
    long long total = 0;
    for (char ch : s) {
        level += ch == 'O' ? 1 : -1;
        strict[level + 1] = 0;
        loose[level + 3] = 0;
        total += strict[level] + strict[level - 2] + loose[level + 2];  // viz: step
        strict[level]++;
        loose[level]++;
    }
    return total;
}

int main() {
    string s;
    cin >> s;
    cout << cleanStretches(s) << '\n';
    return 0;
}
