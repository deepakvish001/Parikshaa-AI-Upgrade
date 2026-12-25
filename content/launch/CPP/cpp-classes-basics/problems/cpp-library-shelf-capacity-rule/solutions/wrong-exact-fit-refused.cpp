#include <iostream>
#include <vector>
using namespace std;

class Shelf {
    int wide;
    int used;
    vector<int> row;

public:
    Shelf(int width) : wide(width), used(0) {}
    bool place(int thickness) {
        if (thickness <= 0 || thickness >= wide - used) return false;
        row.push_back(thickness);
        used += thickness;
        return true;
    }
    bool takeLast() {
        if (row.empty()) return false;
        used -= row.back();
        row.pop_back();
        return true;
    }
    bool resize(int width) {
        if (width < used) return false;
        wide = width;
        return true;
    }
    int books() const { return static_cast<int>(row.size()); }
    int freeSpace() const { return wide - used; }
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
