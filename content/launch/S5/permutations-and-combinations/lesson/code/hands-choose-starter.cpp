#include <bits/stdc++.h>
using namespace std;

int n, k;
vector<int> cur;
vector<vector<int>> out;

// Add to out every way to finish cur with numbers from start..n, in increasing order.
void choose(int start) {
    // TODO: your code here
}

int main() {
    cin >> n >> k;
    choose(1);
    cout << out.size() << "\n";
    for (auto& c : out) {
        for (int j = 0; j < (int)c.size(); j++) cout << (j ? " " : "") << c[j];
        cout << "\n";
    }
    return 0;
}
