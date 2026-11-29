#include <iostream>
#include <string>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    long long a, b;
    char op;
    cin >> a >> op >> b;                              // viz: read
    string ans;
    if ((op == '/' || op == '%') && b == 0) {         // viz: zero
        ans = "ERROR";
    } else {
        long long res = 0;
        switch (op) {                                 // viz: switch
            case '+': res = a + b; break;
            case '-': res = a - b; break;
            case '*': res = a * b; break;
            case '/': res = a / b; break;             // C++ cuts the quotient toward zero
            case '%': res = a % b; break;             // the remainder has the sign of a
        }
        ans = to_string(res);
    }
    cout << ans << "\n";                              // viz: print
    return 0;
}
