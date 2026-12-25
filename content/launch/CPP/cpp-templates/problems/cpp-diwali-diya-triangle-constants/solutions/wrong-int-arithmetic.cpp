#include <array>
#include <iostream>
#include <type_traits>
using namespace std;

template <class T>
constexpr T diyasNeeded(T rows) {
    long long r = rows;
    return static_cast<T>(static_cast<int>(r * (r + 1)) / 2);
}

template <class T>
constexpr T rowsFrom(T diyas) {
    long long low = 0, high = 2000000000LL;
    while (low < high) {
        long long mid = low + (high - low + 1) / 2;
        if (mid * (mid + 1) / 2 <= diyas)
            low = mid;
        else
            high = mid - 1;
    }
    return static_cast<T>(low);
}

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
