#include <iostream>
#include <string>
using namespace std;

namespace mess {
    int serve(int& plate) {
        plate += 1;
        return plate;
    }
    int serve(const int& plate) {
        return plate * 10;
    }
    int serve(double litres) {
        return static_cast<int>(litres * 1000);
    }
    int serve(char token) {
        return token - 'A' + 1;
    }
    int serve(const string& dish, int plates = 1) {
        return static_cast<int>(dish.size()) * plates;
    }
}

namespace hostel {
    int serve(int plate, int extra = 2) {
        return plate + extra;
    }
}

int main() {
    int q;
    cin >> q;
    while (q--) {
        int k;
        cin >> k;
        if (k == 1) {
            int a;
            cin >> a;
            int r = mess::serve(a);
            cout << r << ' ' << a << '\n';
        } else if (k == 2) {
            int v;
            cin >> v;
            const int a = v;
            cout << mess::serve(a) << '\n';
        } else if (k == 3) {
            int v;
            cin >> v;
            cout << mess::serve(v + 0) << '\n';
        } else if (k == 4) {
            int h;
            cin >> h;
            cout << mess::serve(h / 2.0) << '\n';
        } else if (k == 5) {
            char c;
            cin >> c;
            cout << mess::serve(c) << '\n';
        } else if (k == 6) {
            char c;
            cin >> c;
            cout << mess::serve(c + 1) << '\n';
        } else if (k == 7) {
            short a;
            cin >> a;
            cout << mess::serve(a) << '\n';
        } else if (k == 8) {
            string s;
            cin >> s;
            cout << mess::serve(s) << '\n';
        } else if (k == 9) {
            string s;
            int p;
            cin >> s >> p;
            cout << mess::serve(s, p) << '\n';
        } else if (k == 10) {
            int v;
            cin >> v;
            cout << hostel::serve(v) << '\n';
        } else {
            int v, e;
            cin >> v >> e;
            cout << hostel::serve(v, e) << '\n';
        }
    }
    return 0;
}
