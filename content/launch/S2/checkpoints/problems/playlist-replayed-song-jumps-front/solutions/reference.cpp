#include <bits/stdc++.h>
using namespace std;

vector<int> replaySongs(int n, const vector<int>& ks) {
    vector<int> songs(n);
    for (int i = 0; i < n; i++) songs[i] = i + 1;
    for (int k : ks) {
        int chosen = songs[k - 1];
        for (int i = k - 1; i > 0; i--) {
            songs[i] = songs[i - 1];  // viz: shift
        }
        songs[0] = chosen;  // viz: top
    }
    return songs;
}

int main() {
    int n, q;
    cin >> n >> q;
    vector<int> ks(q);
    for (int& k : ks) cin >> k;
    vector<int> songs = replaySongs(n, ks);
    for (int i = 0; i < n; i++) cout << songs[i] << (i + 1 < n ? " " : "\n");
    return 0;
}
