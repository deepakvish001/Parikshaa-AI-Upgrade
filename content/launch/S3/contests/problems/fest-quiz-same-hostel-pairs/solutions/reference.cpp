#include <bits/stdc++.h>
using namespace std;

// hostel[i] and branch[i] belong to student i.
long long quizPairs(const vector<int>& hostel, const vector<int>& branch) {
    map<int, int> inHostel;
    map<pair<int, int>, int> inBoth;
    long long total = 0;
    for (size_t i = 0; i < hostel.size(); i++) {
        total += inHostel[hostel[i]] - inBoth[{hostel[i], branch[i]}];  // viz: add
        inHostel[hostel[i]]++;
        inBoth[{hostel[i], branch[i]}]++;
    }
    return total;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<int> hostel(n), branch(n);
    for (int i = 0; i < n; i++) cin >> hostel[i] >> branch[i];
    cout << quizPairs(hostel, branch) << '\n';
    return 0;
}
