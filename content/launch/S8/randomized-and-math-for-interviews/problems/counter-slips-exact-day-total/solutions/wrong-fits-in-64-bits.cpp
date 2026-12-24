#include <bits/stdc++.h>
using namespace std;

// Each amount is text like "48.75". Return the total in the same form.
string dayTotal(const vector<string>& amounts) {
    vector<long long> column;
    for (const string& amount : amounts) {
        int place = 0;
        for (int i = (int)amount.size() - 1; i >= 0; i--) {
            if (amount[i] == '.') continue;
            if (place == (int)column.size()) column.push_back(0);
            column[place++] += amount[i] - '0';
        }
    }
    string out;
    long long carry = 0;
    for (size_t place = 0; place < column.size() || carry; place++) {
        long long value = carry + (place < column.size() ? column[place] : 0);
        out.push_back(char('0' + value % 10));
        carry = value / 10;  // viz: column
    }
    while (out.size() > 3 && out.back() == '0') out.pop_back();
    reverse(out.begin(), out.end());
    out.insert(out.size() - 2, ".");
    return out;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<string> amounts(n);
    for (auto& a : amounts) cin >> a;
    unsigned long long total = 0;
    for (const string& a : amounts) {
        unsigned long long paise = 0;
        for (char ch : a)
            if (ch != '.') paise = paise * 10 + (ch - '0');
        total += paise;
    }
    cout << total / 100 << '.' << total / 10 % 10 << total % 10 << '\n';
    return 0;
}
