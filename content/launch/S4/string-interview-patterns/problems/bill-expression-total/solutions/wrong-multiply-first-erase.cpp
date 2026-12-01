#include <bits/stdc++.h>
using namespace std;

// Correct but too slow: cuts the line into numbers and operators, then does the multiplications
// first by finding the first '*', merging its 2 numbers and erasing 1 number and 1 operator from the
// vectors. Each erase moves everything after it, so a line of 3 * 10^5 numbers joined by '*' costs
// about 4.5 * 10^10 element moves.
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    string line;
    getline(cin, line);
    int t = stoi(line);
    string out;
    for (int k = 0; k < t; k++) {
        getline(cin, line);
        vector<long long> nums;
        vector<char> ops;
        for (size_t i = 0; i < line.size();) {
            char c = line[i];
            if (c >= '0' && c <= '9') {
                long long x = 0;
                while (i < line.size() && line[i] >= '0' && line[i] <= '9') x = x * 10 + (line[i++] - '0');
                nums.push_back(x);
            } else {
                if (c != ' ' && c != '\r') ops.push_back(c);
                i++;
            }
        }
        while (true) {
            size_t p = 0;
            while (p < ops.size() && ops[p] != '*') p++;
            if (p == ops.size()) break;
            nums[p] = nums[p] * nums[p + 1];
            nums.erase(nums.begin() + p + 1);
            ops.erase(ops.begin() + p);
        }
        long long total = nums[0];
        for (size_t p = 0; p < ops.size(); p++) total += (ops[p] == '+') ? nums[p + 1] : -nums[p + 1];
        out += to_string(total);
        out += '\n';
    }
    cout << out;
    return 0;
}
