#include <bits/stdc++.h>
using namespace std;

// Read numbers with cin until the 0 marker. Return the numbers before the 0.
vector<long long> readUntilZero() {
    vector<long long> v;
    // TODO: your code here
    return v;
}

// Return a new list with the values of v, from the last to the first.
vector<long long> reversedList(const vector<long long>& v) {
    vector<long long> r;
    // TODO: your code here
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
