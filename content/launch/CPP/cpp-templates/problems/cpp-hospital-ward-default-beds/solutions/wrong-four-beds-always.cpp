#include <iostream>
#include <string>
using namespace std;

template <class T = int, int N = 4>
class Ward {
    T bed[N];
    int head = 0;
    int used = 0;

public:
    bool admit(const T& p) {
        if (used == 4) return false;
        bed[(head + used) % N] = p;
        used++;
        return true;
    }
    bool discharge(T& out) {
        if (used == 0) return false;
        out = bed[head];
        head = (head + 1) % N;
        used--;
        return true;
    }
    int freeBeds() const { return N - used; }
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
