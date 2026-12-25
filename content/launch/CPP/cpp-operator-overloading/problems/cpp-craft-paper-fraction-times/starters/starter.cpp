#include <iostream>
using namespace std;

struct Fraction {
    long long num, den;
    Fraction(long long n, long long d) : num(n), den(d) {
        long long a = n < 0 ? -n : n;
        long long b = d;
        while (b != 0) {
            long long r = a % b;
            a = b;
            b = r;
        }
        if (a != 0) {
            num /= a;
            den /= a;
        }
    }
};

// Write the three operator* functions here.
Fraction operator*(const Fraction& x, const Fraction& y) { return x; }
Fraction operator*(const Fraction& x, int k) { return x; }
Fraction operator*(int k, const Fraction& x) { return x; }

void show(const Fraction& f) {
    cout << f.num << '/' << f.den;
}

int main() {
    int q;
    cin >> q;
    while (q--) {
        int a, b, c, d, k;
        cin >> a >> b >> c >> d >> k;
        const Fraction x(a, b), y(c, d);
        show(x * y);
        cout << ' ';
        show(x * k);
        cout << ' ';
        show(k * x);
        cout << ' ';
        show(k * x * y);
        cout << '\n';
    }
    return 0;
}
