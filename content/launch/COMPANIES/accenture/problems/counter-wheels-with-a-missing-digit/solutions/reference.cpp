#include <bits/stdc++.h>
using namespace std;

string tokenNumber(int b, int d, long long k) {
    vector<int> works;
    for (int x = 0; x < b; x++)
        if (x != d) works.push_back(x);
    string digits;
    while (k > 0) {
        if (d == 0) k--;
        digits += char('0' + works[k % (b - 1)]);  // viz: digit
        k /= b - 1;
    }
    reverse(digits.begin(), digits.end());
    return digits;
}

int main() {
    int b, d;
    long long k;
    cin >> b >> d >> k;
    cout << tokenNumber(b, d, k) << '\n';
    return 0;
}
