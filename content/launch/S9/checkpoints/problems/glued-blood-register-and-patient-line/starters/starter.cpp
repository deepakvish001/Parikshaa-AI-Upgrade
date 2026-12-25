#include <bits/stdc++.h>
using namespace std;

// One number for each group: 1 for A, 2 for B, 4 for +.
vector<int> codes(const string& text) {
    vector<int> out;
    int value = 0;
    for (char ch : text) {
        if (ch == 'A') value |= 1;
        else if (ch == 'B') value |= 2;
        else if (ch == '+' || ch == '-') {
            out.push_back(value | (ch == '+' ? 4 : 0));
            value = 0;
        }
    }
    return out;
}

// Return {patients served, position of the first bag left or 0}.
pair<int, int> serveLine(const string& bags, const string& patients) {
    // TODO: your code here
    return {0, 0};
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    // read the input, solve, print
    return 0;
}
