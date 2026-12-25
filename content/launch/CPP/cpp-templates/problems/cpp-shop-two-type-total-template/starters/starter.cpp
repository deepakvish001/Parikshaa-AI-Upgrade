#include <iomanip>
#include <iostream>
#include <string>
using namespace std;

// Write the templates total and totalAs here.
template <class A, class B>
auto total(A a, B b) {
    return a;
}
template <class R, class A, class B>
R totalAs(A a, B b) {
    return R();
}

void show(int v) { cout << "int " << v << '\n'; }
void show(long long v) { cout << "long " << v << '\n'; }
void show(double v) { cout << "double " << fixed << setprecision(2) << v << '\n'; }
void show(const string& v) { cout << "text " << v << '\n'; }

int main() {
    int q;
    cin >> q;
    while (q--) {
        int kind;
        cin >> kind;
        if (kind == 1) {
            int a;
            double b;
            cin >> a >> b;
            show(total(a, b));
        } else if (kind == 2) {
            int a, b;
            cin >> a >> b;
            show(total(a, b));
        } else if (kind == 3) {
            string a, b;
            cin >> a >> b;
            show(total(a, b));
        } else if (kind == 4 || kind == 5) {
            double a, b;
            cin >> a >> b;
            if (kind == 4) show(totalAs<int>(a, b));
            else show(totalAs<long long>(a, b));
        } else if (kind == 6) {
            int a, b;
            cin >> a >> b;
            show(totalAs<double>(a, b));
        } else {
            string a, b;
            cin >> a >> b;
            show(totalAs<string>(a.c_str(), b));
        }
    }
    return 0;
}
