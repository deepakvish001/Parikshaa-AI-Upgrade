#include <array>
#include <iostream>
#include <type_traits>
using namespace std;

// Write the two constexpr function templates here.
template <class T>
constexpr T diyasNeeded(T rows) { return 0; }
template <class T>
constexpr T rowsFrom(T diyas) { return 0; }

int main() {
    char stage[diyasNeeded<int>(6) + 1] = {};
    array<char, rowsFrom(100) + 1> poles{};
    constexpr long long big = integral_constant<long long, diyasNeeded(100000LL)>::value;
    constexpr long long far = integral_constant<long long, rowsFrom<long long>(1000000000000LL)>::value;
    cout << sizeof(stage) - 1 << ' ' << poles.size() - 1 << ' ' << big << ' ' << far << '\n';
    int q;
    cin >> q;
    while (q--) {
        int op, type;
        long long value;
        cin >> op >> type >> value;
        if (type == 1) {
            int v = static_cast<int>(value);
            cout << (op == 1 ? diyasNeeded<int>(v) : rowsFrom<int>(v)) << '\n';
        } else {
            cout << (op == 1 ? diyasNeeded<long long>(value) : rowsFrom<long long>(value)) << '\n';
        }
    }
    return 0;
}
