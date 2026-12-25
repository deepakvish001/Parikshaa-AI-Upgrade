#include <cstdlib>
#include <iostream>
#include <new>
#include <utility>
#include <vector>
using namespace std;

long long arraysAlive = 0;

void* operator new[](size_t bytes) {
    void* p = malloc(bytes ? bytes : 1);
    if (!p) throw bad_alloc();
    ++arraysAlive;
    return p;
}
void operator delete[](void* p) noexcept {
    if (p) {
        --arraysAlive;
        free(p);
    }
}
void operator delete[](void* p, size_t) noexcept { operator delete[](p); }

struct Tally {
    static long long copies, moves;
};
long long Tally::copies = 0;
long long Tally::moves = 0;

// Write the class Garland here.
class Garland {
public:
    Garland(int len, int colour) {}
    int size() const { return 0; }
    int get(int p) const { return 0; }
    void set(int p, int v) {}
};

int main() {
    int q;
    cin >> q;
    {
        vector<Garland> row;
        row.reserve(2000);
        while (q--) {
            int kind;
            cin >> kind;
            long long c0 = Tally::copies, m0 = Tally::moves;
            if (kind == 1) {
                int len, c;
                cin >> len >> c;
                row.push_back(Garland(len, c));
            } else if (kind == 2) {
                int i;
                cin >> i;
                row.push_back(row[i]);
            } else if (kind == 3) {
                row.reserve(row.capacity() + 1);
            } else if (kind == 4) {
                int i;
                cin >> i;
                row.erase(row.begin() + i);
            } else if (kind == 5) {
                int i, p, v;
                cin >> i >> p >> v;
                if (p < row[i].size()) row[i].set(p, v);
                continue;
            } else {
                int i;
                cin >> i;
                int n = row[i].size();
                cout << n << ' ' << (n ? row[i].get(0) : -1) << ' ' << (n ? row[i].get(n - 1) : -1) << '\n';
                continue;
            }
            cout << Tally::copies - c0 << ' ' << Tally::moves - m0 << '\n';
        }
        long long sum = 0;
        for (const Garland& g : row) sum += g.size() ? g.get(0) : -1;
        size_t count = row.size();
        row.clear();
        cout << count << ' ' << sum << ' ';
    }
    cout << arraysAlive << '\n';
    return 0;
}
