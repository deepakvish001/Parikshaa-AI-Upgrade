#include <bits/stdc++.h>
using namespace std;

vector<long long> out;

long long triangle(int k) {
    if (k == 0) return 0;
    return triangle(k - 1) + k;
}

// Wrong: prints T(k) BEFORE the call that handles the smaller stacks, so the
// biggest value comes first and the line is reversed: T(n), T(n - 1), ..., T(1).
void rows(int k) {
    if (k == 0) return;
    out.push_back(triangle(k));
    rows(k - 1);
}

int main() {
    int n;
    cin >> n;
    rows(n);
    for (size_t i = 0; i < out.size(); i++) {
        if (i > 0) cout << ' ';
        cout << out[i];
    }
    cout << '\n';
    return 0;
}
