#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<string> words(n);
    for (auto &w : words) cin >> w;
    int families = 0, largest = 0;
    // TODO: group the words into shift families
    cout << families << " " << largest << "\n";
    return 0;
}
