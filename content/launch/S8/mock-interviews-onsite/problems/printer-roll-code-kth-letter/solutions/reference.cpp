#include <bits/stdc++.h>
using namespace std;

// Return the k-th printed letter, or '-'.
char kthLetter(const string& code, long long k) {
    const long long cap = 1000000000000000000LL;
    int n = code.size();
    vector<long long> body(n, 0);
    vector<int> shut(n, 0);
    vector<pair<long long, int>> stack;
    long long cur = 0;
    for (int i = 0; i < n; i++) {
        if (code[i] == '[') {
            stack.push_back({cur, i});
            cur = 0;
        } else if (code[i] == ']') {
            auto [before, start] = stack.back();
            stack.pop_back();
            int times = code[start - 1] - '0';
            body[start] = cur;
            shut[start] = i;
            cur = cur > (cap - before) / times ? cap : before + times * cur;
        } else if (isalpha(code[i])) {
            cur = min(cap, cur + 1);
        }
    }
    if (k > cur) return '-';
    int i = 0;
    while (true) {
        char ch = code[i];  // viz: read
        if (isdigit(ch)) {
            long long len = body[i + 1];
            int times = ch - '0';
            if (len > (k - 1) / times) {
                k = (k - 1) % len + 1;
                i += 2;
            } else {
                k -= times * len;
                i = shut[i + 1] + 1;
            }
        } else if (k == 1) {
            return ch;
        } else {
            k--;
            i++;
        }
    }
}

int main() {
    string code;
    long long k;
    cin >> code >> k;
    cout << kthLetter(code, k) << '\n';
    return 0;
}
