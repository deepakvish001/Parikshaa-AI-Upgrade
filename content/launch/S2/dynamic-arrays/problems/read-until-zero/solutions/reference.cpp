#include <bits/stdc++.h>
using namespace std;

// Collect the numbers before the 0 marker. We do not know how many there are.
vector<long long> readUntilZero() {
    vector<long long> v;
    long long x;
    while (cin >> x && x != 0) v.push_back(x);
    return v;
}

// A new list with the values of v, from the last to the first.
vector<long long> reversedList(const vector<long long>& v) {
    vector<long long> r;
    for (int i = (int)v.size() - 1; i >= 0; i--) {
        r.push_back(v[i]);  // viz: back
    }
    return r;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    vector<long long> v = readUntilZero();
    vector<long long> r = reversedList(v);
    string out = to_string(v.size()) + "\n";
    for (size_t i = 0; i < r.size(); i++) {
        if (i > 0) out += ' ';
        out += to_string(r[i]);
    }
    out += '\n';
    cout << out;
    return 0;
}
