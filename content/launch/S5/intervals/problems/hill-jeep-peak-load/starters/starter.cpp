#include <bits/stdc++.h>
using namespace std;

struct Group {
    int c, a, b;
};

// Each group: c passengers ride from stop a to stop b. Stops are 0..L.
// Return {largest load on one stretch, first stretch s (stop s to s + 1) with it,
// number of stretches with it}. Loads can pass 2^31.
tuple<long long, int, int> peakLoad(const vector<Group>& groups, int L) {
    // TODO: your code here
    return {0, 0, 0};
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    // read the input, solve, print
    return 0;
}
