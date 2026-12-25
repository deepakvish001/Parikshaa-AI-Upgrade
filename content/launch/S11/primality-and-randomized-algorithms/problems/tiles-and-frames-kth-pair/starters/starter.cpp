#include <bits/stdc++.h>
using namespace std;

vector<int> tileSize, frameSize;
long long asked = 0, allowed = 0;

int ask(int i, int j) {
    if (++asked > allowed) {
        puts("Too many questions");
        exit(0);
    }
    return (tileSize[i] > frameSize[j]) - (tileSize[i] < frameSize[j]);
}

// Return {tile, frame} of the k-th smallest size.
pair<int, int> kthPair(int n, int k) {
    // TODO: your code here
    return {0, 0};
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, k;
    cin >> n >> k;
    tileSize.assign(n + 1, 0);
    frameSize.assign(n + 1, 0);
    for (int i = 1; i <= n; i++) cin >> tileSize[i];
    for (int i = 1; i <= n; i++) cin >> frameSize[i];
    allowed = 30LL * n + 100;
    // call kthPair and print
    return 0;
}
