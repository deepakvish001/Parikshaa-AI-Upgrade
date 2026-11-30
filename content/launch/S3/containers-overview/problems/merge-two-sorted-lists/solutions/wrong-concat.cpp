#include <bits/stdc++.h>
using namespace std;

// Bug: prints list a and then list b. Each list is sorted, but together they are sorted only
// when every number of a is at most every number of b.
int main() {
    int n, m;
    if (scanf("%d %d", &n, &m) != 2) return 0;
    vector<int> all(n + m);
    for (int& x : all)
        if (scanf("%d", &x) != 1) return 0;
    string out;
    for (int x : all) out += to_string(x) + ' ';
    out.back() = '\n';
    fwrite(out.data(), 1, out.size(), stdout);
    return 0;
}
