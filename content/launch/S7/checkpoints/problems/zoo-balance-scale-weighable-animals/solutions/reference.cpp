#include <bits/stdc++.h>
using namespace std;

int countWeighable(const vector<int>& w) {
    int total = 0;
    for (int block : w) total += block;
    vector<char> reach(total + 1, 0);
    reach[0] = 1;
    int top = 0;
    for (int block : w) {
        vector<char> later = reach;
        for (int d = 0; d <= top; d++)
            if (reach[d]) {
                later[d + block] = 1;
                later[abs(d - block)] = 1;
            }
        top += block;
        reach = later;  // viz: block
    }
    int found = 0;
    for (int d = 1; d <= total; d++) found += reach[d];
    return found;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<int> w(n);
    for (int& x : w) cin >> x;
    cout << countWeighable(w) << '\n';
    return 0;
}
