#include <bits/stdc++.h>
using namespace std;

// load[i]: letters in bag i. Return the fewest moves, or -1.
long long fewestMoves(const vector<int>& load) {
    long long total = 0;
    for (int x : load) total += x;
    long long n = load.size();
    if (total % n != 0) return -1;
    long long target = total / n;
    long long running = 0;
    long long best = 0;
    for (int x : load) {
        running += x - target;
        best = std::max({best, llabs(running), llabs(x - target)});  // viz: bag
    }
    return best;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<int> load(n);
    for (int& x : load) cin >> x;
    cout << fewestMoves(load) << '\n';
    return 0;
}
