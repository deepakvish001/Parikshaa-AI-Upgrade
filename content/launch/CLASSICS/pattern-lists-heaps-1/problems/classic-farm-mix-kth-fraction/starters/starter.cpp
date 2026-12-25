#include <bits/stdc++.h>
using namespace std;

struct Mix {
    double value;
    int i, j;
    bool operator>(const Mix& other) const { return value > other.value; }
};

// sizes: 1 and then primes, increasing. Return {oil, water} of the k-th smallest sizes[i] / sizes[j], i < j.
pair<int, int> kthFraction(const vector<int>& sizes, int k) {
    // TODO: your code here
    return {0, 0};
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    // read the input, solve, print
    return 0;
}
