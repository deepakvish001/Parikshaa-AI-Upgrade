#include <iostream>
using namespace std;

struct Money {
    long long paise;
};

Money operator+(const Money& a, const Money& b) {
    return Money{a.paise + b.paise};
}

Money operator-(const Money& a, const Money& b) {
    return Money{a.paise > b.paise ? a.paise - b.paise : b.paise - a.paise};
}

void show(const Money& m) {
    long long v = m.paise;
    if (v < 0) {
        cout << '-';
        v = -v;
    }
    cout << v / 100 << '.' << v / 10 % 10 << v % 10 << '\n';
}

int main() {
    int n;
    cin >> n;
    Money till{0};
    while (n--) {
        char sign;
        long long r, p;
        cin >> sign >> r >> p;
        Money m{r * 100 + p};
        if (sign == '+') till = till + m;
        else till = till - m;
        show(till);
    }
    return 0;
}
