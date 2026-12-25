#include <bits/stdc++.h>
using namespace std;

// Return one reading for every key.
vector<int> meterReadings(const string& keys) {
    int q = keys.size();
    vector<int> pi(q + 1, 0), out;
    vector<array<int, 26>> rows(q + 1);
    int len = 0;
    for (char ch : keys) {
        if (ch == '<') {
            if (len > 0) len--;
        } else {
            int c = ch - 'a';
            array<int, 26> row{};
            if (len > 0) row = rows[pi[len]];
            pi[len + 1] = row[c];
            row[c] = len + 1;
            rows[len] = row;
            len++;
        }
        out.push_back(pi[len]);  // viz: key
    }
    return out;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    string keys;
    cin >> keys;
    for (int x : meterReadings(keys)) cout << x << ' ';
    cout << '\n';
    return 0;
}
