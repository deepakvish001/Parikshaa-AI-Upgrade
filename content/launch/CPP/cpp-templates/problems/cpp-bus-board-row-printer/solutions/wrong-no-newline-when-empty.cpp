#include <iostream>
#include <sstream>
#include <string>
using namespace std;

template <class... Ts>
int printRow(ostream& out, const string& sep, const Ts&... items) {
    if (sizeof...(items) == 0) return 0;
    bool first = true;
    auto one = [&](const auto& x) {
        if (!first) out << sep;
        first = false;
        out << x;
    };
    (one(items), ...);
    out << '\n';
    return static_cast<int>(sizeof...(items));
}

int main() {
    int q;
    cin >> q;
    for (int i = 1; i <= q; i++) {
        int form;
        string name;
        cin >> form >> name;
        string sep;
        if (name == "comma") sep = ",";
        else if (name == "dash") sep = " - ";
        else if (name == "arrow") sep = "->";
        else if (name == "bar") sep = "|";
        ostringstream box;
        int n = 0;
        if (form == 0) {
            n = printRow(box, sep);
        } else if (form == 1) {
            string a;
            cin >> a;
            n = printRow(box, sep, a);
        } else if (form == 2) {
            int a;
            string b;
            cin >> a >> b;
            n = printRow(box, sep, a, b);
        } else if (form == 3) {
            string a;
            int b;
            char c;
            cin >> a >> b >> c;
            n = printRow(box, sep, a, b, c);
        } else if (form == 4) {
            int a, b, c, d;
            cin >> a >> b >> c >> d;
            n = printRow(box, sep, a, b, c, d);
        } else {
            string a, d;
            long long b;
            char c;
            int e;
            cin >> a >> b >> c >> d >> e;
            n = printRow(box, sep, a, b, c, d, e);
        }
        cout << i << ':' << n << " [" << box.str() << "]\n";
    }
    return 0;
}
