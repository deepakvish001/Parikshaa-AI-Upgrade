#include <bits/stdc++.h>
using namespace std;

char kthNote(const string& sheet, long long k) {
    const long long cap = 1000000000000000001LL;
    int n = sheet.size();
    vector<long long> length(n, 0);
    vector<int> close(n, 0);
    vector<array<long long, 3>> stack_;
    long long total = 0, number = 0;
    for (int i = 0; i < n; i++) {
        char ch = sheet[i];
        if (isdigit(ch)) {
            number = number * 10 + (ch - '0');
        } else if (ch == '(') {
            stack_.push_back({i, total, number});
            total = number = 0;
        } else if (ch == ')') {
            auto top = stack_.back();
            stack_.pop_back();
            int start = top[0];
            length[start] = total;
            close[start] = i;
            long long whole = total > cap / top[2] ? cap : total * top[2];
            total = std::min(cap, top[1] + whole);
        } else {
            total = std::min(cap, total + 1);
        }
    }
    number = 0;
    for (int i = 0; i < n; i++) {
        char ch = sheet[i];  // viz: step
        if (isdigit(ch)) {
            number = number * 10 + (ch - '0');
        } else if (ch == '(') {
            long long whole = length[i] > cap / number ? cap : length[i] * number;
            number = 0;
            if (k > whole) {
                k -= whole;
                i = close[i];
            } else {
                k = (k - 1) % length[i] + 1;
            }
        } else if (ch != ')') {
            if (k == 1) return ch;
            k--;
        }
    }
    return '-';
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    long long k;
    string sheet;
    cin >> k >> sheet;
    cout << kthNote(sheet, k) << '\n';
    return 0;
}
