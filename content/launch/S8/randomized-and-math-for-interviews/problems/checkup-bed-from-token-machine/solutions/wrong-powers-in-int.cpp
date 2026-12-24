#include <bits/stdc++.h>
using namespace std;

// Return the chosen beds, in order.
vector<long long> drawBeds(int m, int n, const vector<int>& tokens) {
    int group = 0;
    int whole = 1;
    while (whole < n) {
        whole = (int)((unsigned)whole * (unsigned)m);
        group++;
    }
    long long limit = whole - whole % n;
    vector<long long> beds;
    for (size_t first = 0; first + group <= tokens.size(); first += group) {
        long long value = 0;
        for (size_t i = first; i < first + group; i++) value = value * m + tokens[i] - 1;
        if (value < limit) {  // viz: group
            beds.push_back(value % n + 1);
        }
    }
    return beds;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int m, n, r;
    cin >> m >> n >> r;
    vector<int> tokens(r);
    for (int& t : tokens) cin >> t;
    vector<long long> beds = drawBeds(m, n, tokens);
    cout << beds.size() << '\n';
    for (size_t i = 0; i < beds.size(); i++) cout << beds[i] << (i + 1 < beds.size() ? ' ' : '\n');
    return 0;
}
