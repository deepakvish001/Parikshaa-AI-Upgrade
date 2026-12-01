#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    string s;
    cin >> n >> s;
    vector<int> sizes;
    // TODO: find the box sizes, from left to right
    cout << sizes.size() << "\n";
    for (size_t k = 0; k < sizes.size(); k++) cout << (k ? " " : "") << sizes[k];
    cout << "\n";
    return 0;
}
