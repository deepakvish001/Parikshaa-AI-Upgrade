#include <bits/stdc++.h>
using namespace std;

const int MAX_TOKEN = 1000000;

// Return a NEW list with the first copy of each token, in the order they first appear.
// Tip: a vector<bool> seen of MAX_TOKEN + 1 boxes tells you if a token is already in the answer.
vector<long long> firstCopies(const vector<long long>& v) {
    vector<long long> firsts;
    // TODO: your code here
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
