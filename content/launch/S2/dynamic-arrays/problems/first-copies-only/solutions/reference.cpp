#include <bits/stdc++.h>
using namespace std;

const int MAX_TOKEN = 1000000;

// A NEW list with the first copy of each token, in the order they first appear.
// seen[x] is true once token x is in the answer. Boxes 0..MAX_TOKEN, so box 10^6 exists.
vector<long long> firstCopies(const vector<long long>& v) {
    vector<bool> seen(MAX_TOKEN + 1, false);
    vector<long long> firsts;
    for (int i = 0; i < (int)v.size(); i++) {
        long long x = v[i];
        if (seen[x]) continue;  // viz: repeat
        seen[x] = true;
        firsts.push_back(x);  // viz: first
    }
    return firsts;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<long long> v;
    for (int i = 0; i < n; i++) {
        long long x;
        cin >> x;
        v.push_back(x);
    }
    vector<long long> firsts = firstCopies(v);
    string out = to_string(firsts.size()) + "\n";
    for (size_t i = 0; i < firsts.size(); i++) {
        if (i > 0) out += ' ';
        out += to_string(firsts[i]);
    }
    out += '\n';
    cout << out;
    return 0;
}
