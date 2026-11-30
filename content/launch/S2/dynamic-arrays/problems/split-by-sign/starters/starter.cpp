#include <bits/stdc++.h>
using namespace std;

// Add each value of v to the end of pos (> 0) or neg (< 0). A 0 goes in neither.
void splitBySign(const vector<long long>& v, vector<long long>& pos, vector<long long>& neg) {
    // TODO: your code here
}

// Return the text of one output line: the values with single spaces, or EMPTY.
string lineOf(const vector<long long>& w) {
    // TODO: your code here
    return "";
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
    vector<long long> pos, neg;
    splitBySign(v, pos, neg);
    cout << lineOf(pos) << '\n' << lineOf(neg) << '\n';
    return 0;
}
