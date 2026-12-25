#include <bits/stdc++.h>
using namespace std;

const long long M = 998244353;

vector<long long> path(const vector<long long>& base, int length) {
    vector<long long> free_ways = base, used(base.size(), 0);
    for (int step = 0; step < length; step++) {
        free_ways.push_back(0);
        used.push_back(0);
        for (int j = free_ways.size() - 1; j >= 0; j--) {
            long long both = (free_ways[j] + used[j]) % M;
            used[j] = j > 0 ? free_ways[j - 1] : 0;
            free_ways[j] = both;
        }  // viz: edge
    }
    for (size_t j = 0; j < free_ways.size(); j++) free_ways[j] = (free_ways[j] + used[j]) % M;
    return free_ways;
}

long long countAssignments(int n, const vector<pair<int, int>>& bans) {
    // TODO: your code here
    return 0;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    // read the input, solve, print
    return 0;
}
