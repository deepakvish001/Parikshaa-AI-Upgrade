#include <bits/stdc++.h>
using namespace std;

// marks[k] = line[k] XOR line[k + 1]. Return the n tokens.
vector<int> restoreLine(int n, const vector<int>& marks) {
    int first = 0;
    for (int token = 1; token <= n; token++) first ^= token;
    for (int k = 1; k < n - 1; k += 2) {
        first ^= marks[k];  // viz: skip
    }
    vector<int> line(1, first);
    for (int k = 0; k < n - 1; k++) {
        line.push_back(line[k] ^ marks[k]);  // viz: next
    }
    return line;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<int> marks(n - 1);
    for (int& mark : marks) cin >> mark;
    vector<int> line = restoreLine(n, marks);
    for (int i = 0; i < n; i++) cout << line[i] << (i + 1 < n ? ' ' : '\n');
    return 0;
}
