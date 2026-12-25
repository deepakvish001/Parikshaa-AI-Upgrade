#include <bits/stdc++.h>
using namespace std;

struct Step {
    long long a, lo, hi;
};

const long long FAR = 1000000000000000000LL;
const Step NOTHING = {0, -FAR, FAR};

// first f, then g
Step joinSteps(const Step& f, const Step& g) {
    // TODO: your code here
    return NOTHING;
}

// a and h are indexed 1..n, ops holds {kind, p, r, s}. Return the answers of kind 2.
vector<long long> answerTrips(int n, const vector<int>& a, const vector<int>& h,
                              const vector<pair<int, int>>& roads, const vector<array<int, 4>>& ops) {
    // TODO: your code here
    return {};
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    // read the input, solve, print
    return 0;
}
