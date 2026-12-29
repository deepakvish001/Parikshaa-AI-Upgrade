#include <bits/stdc++.h>
using namespace std;

class Tile {
public:
    virtual ~Tile() = default;
    // The area of one tile in square centimetres.
    virtual long long area() const = 0;
};

class SquareTile : public Tile {
    long long side;

public:
    explicit SquareTile(long long side) : side(side) {}
    long long area() const override { return side * side; }
};

class RectTile : public Tile {
    long long length, width;

public:
    RectTile(long long length, long long width) : length(length), width(width) {}
    long long area() const override { return length * width; }
};

class Estimate {
    long long sum = 0;

public:
    void add(const Tile& tile, long long count) { sum += tile.area() * count; }
    long long totalArea() const { return sum; }
    long long cost(long long price) const { return (sum * price + 9999) / 10000; }
};

// ---- The program around your classes. ----
class CornerTile : public Tile {
    long long side, cut;

public:
    CornerTile(long long side, long long cut) : side(side), cut(cut) {}
    long long area() const override { return side * side - cut * cut; }
};

int main() {
    int q;
    cin >> q;
    Estimate estimate;
    while (q--) {
        string name;
        long long a, b, c;
        cin >> name;
        if (name == "new") estimate = Estimate();
        else if (name == "square") { cin >> a >> b; estimate.add(SquareTile(a), b); }
        else if (name == "rect") { cin >> a >> b >> c; estimate.add(RectTile(a, b), c); }
        else if (name == "corner") { cin >> a >> b >> c; estimate.add(CornerTile(a, b), c); }
        else if (name == "area") cout << estimate.totalArea() << "\n";
        else { cin >> a; cout << estimate.cost(a) << "\n"; }
    }
}
