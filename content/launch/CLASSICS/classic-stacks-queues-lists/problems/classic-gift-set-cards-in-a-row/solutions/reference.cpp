#include <bits/stdc++.h>
using namespace std;

// cards holds n numbers. Return true if they split into packs of k in a row.
bool canPack(int n, int k, const vector<int>& cards) {
    if (n % k) return false;
    map<int, int> count_of;
    for (int card : cards) count_of[card]++;
    for (auto& [low, left] : count_of) {
        int copies = left;
        if (copies == 0) continue;
        for (int value = low; value < low + k; value++) {
            auto it = count_of.find(value);
            if (it == count_of.end() || it->second < copies) return false;
            it->second -= copies;  // viz: take
        }
    }
    return true;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, k;
    cin >> n >> k;
    vector<int> cards(n);
    for (int& c : cards) cin >> c;
    cout << (canPack(n, k, cards) ? "YES" : "NO") << '\n';
    return 0;
}
