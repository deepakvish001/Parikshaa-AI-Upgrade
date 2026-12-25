#include <bits/stdc++.h>
using namespace std;

static int findRoot(vector<int>& group, int x) {
    while (group[x] != x) x = group[x] = group[group[x]];
    return x;
}

// corridor i joins u[i] and v[i] and is open from l[i] to r[i]. Return the number of minutes.
int longestStay(int n, const vector<int>& u, const vector<int>& v, const vector<int>& l, const vector<int>& r) {
    // TODO: your code here
    return 0;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    // read the input, solve, print
    return 0;
}
