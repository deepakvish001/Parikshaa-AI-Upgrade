#include <bits/stdc++.h>
using namespace std;

// Wrong: after cin >> t the '\n' of the first line is still waiting. The first getline reads
// that empty rest of line 1, so "line 1" comes out empty, every line after it is one late,
// and the last line is never read.
vector<long long> parseLine(const string& line) {
    vector<long long> nums;
    stringstream ss(line);
    long long x;
    while (ss >> x) nums.push_back(x);
    return nums;
}

int main() {
    int t;
    cin >> t;
    vector<long long> sums;
    string line;
    for (int k = 0; k < t; k++) {
        if (!getline(cin, line)) line = "";
        vector<long long> nums = parseLine(line);
        long long total = 0;
        for (long long x : nums) total += x;
        sums.push_back(total);
        cout << nums.size() << ' ' << total << '\n';
    }
    int best = 0;
    for (int k = 1; k < t; k++)
        if (sums[k] > sums[best]) best = k;
    cout << best + 1 << '\n';
    return 0;
}
