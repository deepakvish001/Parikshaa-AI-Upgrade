#include <algorithm>
#include <iostream>
#include <vector>
using namespace std;

// Write the class Desk here (and any other classes it needs).
class Desk {
public:
    Desk(const vector<int>& copies, int members) {}
    int issue(int member, int book) { return 0; }
    bool giveBack(int member, int book) { return false; }
    int available(int book) const { return 0; }
    int held(int member) const { return 0; }
};

int main() {
    int b, m, q;
    cin >> b >> m >> q;
    vector<int> copies(b);
    for (int& c : copies) cin >> c;
    Desk city(copies, m);
    Desk hostel(copies, m);
    while (q--) {
        int d, kind, member, book;
        cin >> d >> kind >> member >> book;
        Desk& desk = d == 1 ? city : hostel;
        int result = kind == 1 ? desk.issue(member, book) : static_cast<int>(desk.giveBack(member, book));
        const Desk& look = desk;
        cout << result << ' ' << look.available(book) << ' ' << look.held(member) << '\n';
    }
    return 0;
}
