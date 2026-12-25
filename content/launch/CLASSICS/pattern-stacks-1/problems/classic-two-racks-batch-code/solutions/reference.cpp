#include <bits/stdc++.h>
using namespace std;

string pick(const string& roll, int length) {
    int drop = (int)roll.size() - length;
    string stack;
    for (char digit : roll) {
        while (drop > 0 && !stack.empty() && stack.back() < digit) {
            stack.pop_back();
            drop--;
        }
        stack.push_back(digit);
    }
    return stack.substr(0, length);
}

// a and b are strings of digits. Return the largest code of k digits.
string bestCode(const string& a, const string& b, int k) {
    string best;
    int n = a.size(), m = b.size();
    for (int take = std::max(0, k - m); take <= std::min(k, n); take++) {
        string x = pick(a, take), y = pick(b, k - take);
        string out;
        size_t i = 0, j = 0;
        while ((int)out.size() < k) {
            char digit;
            if (x.compare(i, string::npos, y, j, string::npos) > 0) digit = x[i++];
            else digit = y[j++];
            out.push_back(digit);  // viz: take
        }
        best = std::max(best, out);  // viz: split
    }
    return best;
}

int main() {
    int k;
    string a, b;
    cin >> k >> a >> b;
    cout << bestCode(a, b, k) << '\n';
    return 0;
}
