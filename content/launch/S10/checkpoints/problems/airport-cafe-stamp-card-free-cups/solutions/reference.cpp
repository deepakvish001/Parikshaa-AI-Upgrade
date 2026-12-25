#include <bits/stdc++.h>
using namespace std;

// t holds the visit days in order. Return how many cups are free.
int freeCups(const vector<int>& t, int k, int d) {
    int freeCount = 0, opened = 0, stamps = 0;
    for (int day : t) {
        if (stamps > 0 && day - opened >= d) stamps = 0;
        if (stamps == k) {
            freeCount++;
            stamps = 0;
        } else {
            if (stamps == 0) opened = day;
            stamps++;  // viz: cup
        }
    }
    return freeCount;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, k, d;
    cin >> n >> k >> d;
    vector<int> t(n);
    for (auto& v : t) cin >> v;
    cout << freeCups(t, k, d) << '\n';
    return 0;
}
