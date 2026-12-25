#include <iostream>
#include <string>
#include <type_traits>
using namespace std;

// Write Desk<T>, stamp and nameCount here (add any helpers you need).
template <class T>
struct Desk {
    static int take() { return 0; }
    static int issued() { return 0; }
};
template <class... Ts>
string stamp(const Ts&... items) { return ""; }
template <class... Ts>
constexpr int nameCount() { return 0; }

int main() {
    cout << integral_constant<int, nameCount<>()>::value << ' '
         << integral_constant<int, nameCount<string, int, string*, char*>()>::value << ' '
         << integral_constant<int, nameCount<long long, string>()>::value << '\n';
    int room = 101, q;
    long long fee = 5000;
    char block = 'C';
    string name = "asha";
    cin >> q;
    while (q--) {
        int op;
        cin >> op;
        if (op == 1) {
            cout << stamp(room) << '\n';
        } else if (op == 2) {
            cout << stamp(room, name, fee) << '\n';
        } else if (op == 3) {
            cout << stamp(block, room) << '\n';
        } else if (op == 4) {
            cout << stamp() << '\n';
        } else if (op == 5) {
            int a, b;
            cin >> a >> b;
            int* pr = a ? &room : nullptr;
            string* pn = b ? &name : nullptr;
            cout << stamp(pr, name, pn) << '\n';
        } else if (op == 6) {
            cout << stamp(fee, fee, 91.5) << '\n';
        } else if (op == 7) {
            int a;
            cin >> a;
            long long* pf = a ? &fee : nullptr;
            cout << stamp(pf, 0.5f) << '\n';
        } else if (op == 8) {
            cout << Desk<int>::take() << '\n';
        } else {
            cout << Desk<int>::issued() << ' ' << Desk<long long>::issued() << ' ' << Desk<char>::issued() << ' '
                 << Desk<string>::issued() << ' ' << Desk<double>::issued() << ' ' << Desk<float>::issued() << '\n';
        }
    }
    return 0;
}
