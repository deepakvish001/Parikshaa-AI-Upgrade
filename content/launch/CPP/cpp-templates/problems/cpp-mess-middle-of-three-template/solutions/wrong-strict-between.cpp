#include <iostream>
#include <string>
#include <utility>
using namespace std;

template <class T>
T middleOf(const T& a, const T& b, const T& c) {
    if ((a < b && b < c) || (c < b && b < a)) return b;
    if ((b < a && a < c) || (c < a && a < b)) return a;
    return c;
}

struct Clock {
    int h, m;
};

bool operator<(const Clock& a, const Clock& b) {
    return a.h != b.h ? a.h < b.h : a.m < b.m;
}

template <class V>
V readOne() {
    V v;
    cin >> v;
    return v;
}

template <class V>
void serve() {
    V a = readOne<V>();
    V b = readOne<V>();
    V c = readOne<V>();
    cout << middleOf(a, b, c) << '\n';
}

int main() {
    int q;
    cin >> q;
    while (q--) {
        char kind;
        cin >> kind;
        if (kind == 'i') {
            serve<int>();
        } else if (kind == 'w') {
            serve<string>();
        } else {
            Clock a, b, c;
            cin >> a.h >> a.m >> b.h >> b.m >> c.h >> c.m;
            Clock r = middleOf(a, b, c);
            cout << r.h << ':' << r.m << '\n';
        }
    }
    return 0;
}
