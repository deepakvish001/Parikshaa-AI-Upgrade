#include <bits/stdc++.h>
using namespace std;

// v.size() is an unsigned size_t, so v.size() - 1 on an empty vector is not -1 but about
// 1.8 * 10^19. Write the loop condition as i + 1 < v.size(): nothing is subtracted, so it is
// simply false for a vector of 0 or 1 readings.
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int q;
    cin >> q;
    string out;
    for (int j = 0; j < q; j++) {
        int k;
        cin >> k;
        vector<int> a(k);
        for (int& v : a) cin >> v;
        int rises = 0;
        for (size_t i = 0; i + 1 < a.size(); i++) {
            if (a[i] < a[i + 1]) {
                rises++;                                                       // viz: rise
            }
        }
        out += to_string(rises) + '\n';                                        // viz: answer
    }
    cout << out;
    return 0;
}
