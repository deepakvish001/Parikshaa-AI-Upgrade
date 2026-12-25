#include <bits/stdc++.h>
using namespace std;

// Return a / b as a decimal string, the repeating part in brackets. b is not 0.
string toDecimal(long long a, long long b) {
    string out = (a != 0 && (a < 0) != (b < 0)) ? "-" : "";
    a = llabs(a);
    b = llabs(b);
    out += to_string(a / b);
    long long rest = a % b;
    if (rest == 0) return out;
    out += '.';
    vector<int> seen(b, -1);
    string digits;
    while (rest != 0) {
        rest *= 10;
        char d = char('0' + rest / b);
        rest %= b;
        size_t at = digits.find(d);
        if (at != string::npos) {
            digits.insert(at, "(");
            digits += ')';
            break;
        }
        digits += d;
    }
    return out + digits;
}

int main() {
    long long a, b;
    cin >> a >> b;
    cout << toDecimal(a, b) << '\n';
    return 0;
}
