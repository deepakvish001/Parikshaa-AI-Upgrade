#include <bits/stdc++.h>
using namespace std;

// s[i] is the substitute of product i (1..n); stock[i] is '1' or '0'. Return n answers.
vector<int> finalItem(int n, const vector<int>& s, const string& stock) {
    vector<int> answer(n + 1, 0), place(n + 1, -1), path;
    for (int start = 1; start <= n; start++) {
        path.clear();
        int x = start;
        while (!answer[x] && stock[x] == '0' && place[x] < 0) {
            place[x] = path.size();
            path.push_back(x);  // viz: walk
            x = s[x];
        }
        int found;
        if (answer[x]) {
            found = answer[x];
        } else if (stock[x] == '1') {
            found = answer[x] = x;
        } else {
            found = -((int)path.size() - place[x]);
        }
        for (int v : path) answer[v] = found;
    }
    return vector<int>(answer.begin() + 1, answer.end());
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<int> s(n + 1, 0);
    for (int i = 1; i <= n; i++) cin >> s[i];
    string stock;
    cin >> stock;
    stock = "0" + stock;
    vector<int> out = finalItem(n, s, stock);
    for (int i = 0; i < n; i++) cout << (i ? " " : "") << out[i];
    cout << '\n';
    return 0;
}
