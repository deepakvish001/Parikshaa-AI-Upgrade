#include <bits/stdc++.h>
using namespace std;

// Return every value that appears exactly k times in a, from smallest to largest.
// Return an empty vector if there is none.
vector<int> valuesSeenK(const vector<int>& a, int k) {
    // TODO: your code here
    return {};
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, k;
    cin >> n >> k;
    vector<int> a(n);
    for (int i = 0; i < n; i++) cin >> a[i];
    vector<int> found = valuesSeenK(a, k);
    if (found.empty()) {
        cout << "NONE\n";
    } else {
        for (size_t i = 0; i < found.size(); i++) cout << (i ? " " : "") << found[i];
        cout << '\n';
    }
    return 0;
}
