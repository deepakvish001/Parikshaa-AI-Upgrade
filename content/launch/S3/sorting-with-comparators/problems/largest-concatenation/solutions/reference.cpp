#include <bits/stdc++.h>
using namespace std;

// Does a + b come out bigger than b + a? Compare the 2 joined strings place by place without building
// them: place i of a + b is a[i] while i < |a|, then b[i - |a|]. Stop at the first difference.
static bool goesFirst(const string& a, const string& b) {
    size_t total = a.size() + b.size();
    for (size_t i = 0; i < total; i++) {
        char x = i < a.size() ? a[i] : b[i - a.size()];
        char y = i < b.size() ? b[i] : a[i - b.size()];
        if (x != y) return x > y;
    }
    return false;   // a + b == b + a: neither goes first
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<string> nums(n);
    for (int i = 0; i < n; i++) {
        cin >> nums[i];   // viz: read
    }
    // goesFirst is a strict weak ordering: it is the same as comparing the repeating decimals
    // 0.aaaa... and 0.bbbb... with >, and it returns false when a + b == b + a.
    sort(nums.begin(), nums.end(), goesFirst);   // viz: sort
    string answer;
    answer.reserve(500000);
    for (const string& s : nums) answer += s;   // viz: join
    if (answer[0] == '0') {
        answer = "0";
    }
    answer += '\n';
    cout << answer;
    return 0;
}
