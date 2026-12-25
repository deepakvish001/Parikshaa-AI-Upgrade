#include <iostream>
#include <vector>
using namespace std;

class Shelf {
    int count;
    int* books;

public:
    explicit Shelf(const vector<int>& v) : count(static_cast<int>(v.size())), books(new int[v.size()]) {
        for (int k = 0; k < count; k++) books[k] = v[k];
    }
    Shelf(const Shelf& other) : count(other.count), books(new int[other.count]) {
        for (int k = 0; k < count; k++) books[k] = other.books[k];
    }
    Shelf& operator=(const Shelf& other) {
        int* fresh = new int[other.count];
        for (int k = 0; k < other.count; k++) fresh[k] = other.books[k];
        delete[] books;
        books = fresh;
        count = other.count;
        return *this;
    }
    ~Shelf() {
        delete[] books;
    }
    void set(int p, int v) {
        books[p % count] = v;
    }
    void print() const {
        cout << count;
        for (int k = 0; k < count; k++) cout << ' ' << books[k];
        cout << '\n';
    }
};

int main() {
    int m, q;
    cin >> m >> q;
    vector<Shelf> shelves;
    shelves.reserve(m);
    for (int i = 0; i < m; i++) {
        int c;
        cin >> c;
        vector<int> v(c);
        for (int& x : v) cin >> x;
        shelves.push_back(Shelf(v));
    }
    while (q--) {
        int kind, i, j, k, p, v;
        cin >> kind >> i;
        i--;
        if (kind == 1) {
            cin >> j;
            shelves[i] = shelves[j - 1];
        } else if (kind == 2) {
            cin >> j >> k;
            shelves[i] = shelves[j - 1] = shelves[k - 1];
        } else if (kind == 3) {
            cin >> j >> p >> v;
            (shelves[i] = shelves[j - 1]).set(p, v);
        } else {
            cin >> p >> v;
            shelves[i].set(p, v);
        }
    }
    for (const Shelf& s : shelves) s.print();
    return 0;
}
