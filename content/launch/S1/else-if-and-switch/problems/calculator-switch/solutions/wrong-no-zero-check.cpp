#include <iostream>
using namespace std;

int main() {
    long long a, b;
    char op;
    cin >> a >> op >> b;
    long long res = 0;
    switch (op) {                     // no check for b == 0: a / 0 or a % 0 crashes with SIGFPE
        case '+': res = a + b; break;
        case '-': res = a - b; break;
        case '*': res = a * b; break;
        case '/': res = a / b; break;
        case '%': res = a % b; break;
    }
    cout << res << "\n";
    return 0;
}
