#include <iostream>
#include <vector>
using namespace std;

// Write the class Shelf here.
class Shelf {
public:
    Shelf(int width) {}
    bool place(int thickness) { return false; }
    bool takeLast() { return false; }
    bool resize(int width) { return false; }
    int books() const { return 0; }
    int freeSpace() const { return 0; }
};

int main() {
    int w, q;
    cin >> w >> q;
    Shelf shelf(w);
    while (q--) {
        int kind, value = 0;
        cin >> kind;
        if (kind != 2) cin >> value;
        bool ok = kind == 1 ? shelf.place(value) : kind == 2 ? shelf.takeLast() : shelf.resize(value);
        const Shelf& look = shelf;
        cout << (ok ? "OK " : "NO ") << look.books() << ' ' << look.freeSpace() << '\n';
    }
    return 0;
}
