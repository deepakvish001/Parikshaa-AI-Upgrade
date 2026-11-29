#include <iostream>
using namespace std;

int main() {
    long long a, b;
    char op;
    cin >> a >> op >> b;
    if ((op == '/' || op == '%') && b == 0) {
        cout << "ERROR\n";
        return 0;
    }
    long long res = 0;
    switch (op) {
        case '+': res = a + b;        // no break: falls into case '-' and res becomes a - b
        case '-': res = a - b; break;
        case '*': res = a * b; break;
        case '/': res = a / b; break;
        case '%': res = a % b; break;
    }
    cout << res << "\n";
    return 0;
}
