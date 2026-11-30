#include <bits/stdc++.h>
using namespace std;

// Return a NEW list with the numbers written on one line. An empty line gives an empty list.
// Tip: stringstream ss(line); then while (ss >> x) ...
vector<long long> parseLine(const string& line) {
    vector<long long> nums;
    // TODO: your code here
    return nums;
}

// Return the sum of the list. Think about how big it can get.
long long sumOf(const vector<long long>& nums) {
    // TODO: your code here
    return 0;
}

// Return the line number (counted from 1) of the largest sum; the first one on a tie.
int bestLine(const vector<long long>& sums) {
    // TODO: your code here
    return 1;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int t;
    cin >> t;
    string line;
    getline(cin, line);  // eat the rest of the first line (its '\n')
    vector<long long> sums;
    string out;
    for (int k = 1; k <= t; k++) {
        if (!getline(cin, line)) line = "";
        vector<long long> nums = parseLine(line);
        long long total = sumOf(nums);
        sums.push_back(total);
        out += to_string(nums.size()) + " " + to_string(total) + "\n";
    }
    out += to_string(bestLine(sums)) + "\n";
    cout << out;
    return 0;
}
