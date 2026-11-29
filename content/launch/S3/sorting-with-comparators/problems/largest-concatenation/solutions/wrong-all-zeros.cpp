#include <bits/stdc++.h>
using namespace std;

// Bug: the order is right, but when every number is 0 it prints "000..." instead of "0".
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<string> nums(n);
    for (auto& s : nums) cin >> s;
    sort(nums.begin(), nums.end(), [](const string& a, const string& b) { return a + b > b + a; });
    string answer;
    for (const auto& s : nums) answer += s;
    cout << answer << '\n';
    return 0;
}
