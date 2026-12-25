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

class Garland {
    int len;
    int* f;

public:
    Garland(int len, int colour) : len(len), f(new int[len]) {
        for (int i = 0; i < len; i++) f[i] = colour;
    }
    Garland(const Garland& o) : len(o.len), f(new int[o.len]) {
        for (int i = 0; i < len; i++) f[i] = o.f[i];
        ++Tally::copies;
    }
    Garland(Garland&& o) noexcept : len(o.len), f(new int[o.len]) {
        for (int i = 0; i < len; i++) f[i] = o.f[i];
        delete[] o.f;
        o.len = 0;
        o.f = nullptr;
        ++Tally::moves;
    }
    Garland& operator=(const Garland& o) {
        int* fresh = new int[o.len];
        for (int i = 0; i < o.len; i++) fresh[i] = o.f[i];
        delete[] f;
        f = fresh;
        len = o.len;
        ++Tally::copies;
        return *this;
    }
    Garland& operator=(Garland&& o) noexcept {
        if (this != &o) {
            delete[] f;
            f = o.f;
            len = o.len;
            o.f = nullptr;
            o.len = 0;
        }
        ++Tally::moves;
        return *this;
    }
    ~Garland() { delete[] f; }
    int size() const { return len; }
    int get(int p) const { return f[p]; }
    void set(int p, int v) { f[p] = v; }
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
