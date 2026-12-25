#include <bits/stdc++.h>
using namespace std;

struct Road {
    int u, v, w;
};

struct Answer {
    int kitchen;
    long long stranded, extra;
};

// customers[0] belongs to junction 1.
Answer worstClosure(int n, const vector<int>& customers, const vector<int>& kitchens, const vector<Road>& roads) {
    // TODO: your code here
    return {0, 0, 0};
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    // read the input, solve, print
    return 0;
}
