#include <bits/stdc++.h>
using namespace std;

// Bug: ignores p and always uses push_back. That is right only when every student goes to the end.
int main() {
    int q;
    if (scanf("%d", &q) != 1) return 0;
    vector<int> line;
    for (int i = 0; i < q; i++) {
        int p, x;
        if (scanf("%d %d", &p, &x) != 2) return 0;
        line.push_back(x);
    }
    string out;
    for (int x : line) out += to_string(x) + ' ';
    out.back() = '\n';
    fwrite(out.data(), 1, out.size(), stdout);
    return 0;
}
