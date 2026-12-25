#include <iostream>
#include <string>
using namespace std;

// Write the class template Ward here. T is int by default and N is 4 by default.
template <class T = int, int N = 4>
class Ward {
public:
    bool admit(const T& p) { return false; }
    bool discharge(T& out) { return false; }
    int freeBeds() const { return 0; }
};

template <class W, class T>
void serve(W& ward, char kind, T p) {
    if (kind == 'A') {
        cin >> p;
        bool ok = ward.admit(p);
        cout << (ok ? "YES" : "NO") << ' ' << ward.freeBeds() << '\n';
    } else {
        if (ward.discharge(p)) cout << p;
        else cout << "EMPTY";
        cout << ' ' << ward.freeBeds() << '\n';
    }
}

int main() {
    Ward<> tokens;
    Ward<string> names;
    Ward<long long, 2> records;
    int q;
    cin >> q;
    while (q--) {
        int w;
        char kind;
        cin >> w >> kind;
        if (w == 1) serve(tokens, kind, 0);
        else if (w == 2) serve(names, kind, string());
        else serve(records, kind, 0LL);
    }
    return 0;
}
