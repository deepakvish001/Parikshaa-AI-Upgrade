#include <bits/stdc++.h>
using namespace std;

// A NEW list with the numbers written on one line. An empty line gives an empty list.
vector<long long> parseLine(const string& line) {
    vector<long long> nums;
    stringstream ss(line);
    long long x;
    while (ss >> x) nums.push_back(x);
    return nums;
}

// The sum of a list, in 64 bits: 10^4 numbers of 10^9 make 10^13.
long long sumOf(const vector<long long>& nums) {
    long long total = 0;
    for (long long x : nums) total += x;
    return total;
}

// The line number (counted from 1) of the largest sum. Strict > keeps the first one on a tie.
int bestLine(const vector<long long>& sums) {
    int best = 0;
    for (int k = 1; k < (int)sums.size(); k++) {
        if (sums[k] > sums[best]) best = k;
    }
    return best + 1;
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
        vector<long long> nums = parseLine(line);  // viz: parse
        long long total = sumOf(nums);  // viz: total
        sums.push_back(total);
        out += to_string(nums.size()) + " " + to_string(total) + "\n";
    }
    int best = bestLine(sums);  // viz: best
    out += to_string(best) + "\n";
    cout << out;
    return 0;
}
