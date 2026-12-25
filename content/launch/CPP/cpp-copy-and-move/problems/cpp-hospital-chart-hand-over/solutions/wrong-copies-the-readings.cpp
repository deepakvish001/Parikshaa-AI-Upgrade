#include <cstdlib>
#include <iostream>
#include <memory>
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

struct Stamp {
    int ward;
    explicit Stamp(int w) : ward(w) {}
    Stamp(const Stamp& o) : ward(o.ward) { cout << "stamp copied\n"; }
    Stamp(Stamp&& o) noexcept : ward(o.ward) {
        o.ward = 0;
        cout << "stamp moved\n";
    }
};

class Chart {
    int len;
    int* r;

public:
    Stamp stamp;
    Chart(int ward, int len, int start) : len(len), r(new int[len]), stamp(ward) {
        for (int i = 0; i < len; i++) r[i] = start + i;
    }
    Chart(const Chart& o) : len(o.len), r(new int[o.len]), stamp(o.stamp) {
        for (int i = 0; i < len; i++) r[i] = o.r[i];
        cout << "chart copied " << stamp.ward << '\n';
    }
    Chart(Chart&& o) noexcept : len(o.len), r(new int[o.len]), stamp(std::move(o.stamp)) {
        for (int i = 0; i < len; i++) r[i] = o.r[i];
        delete[] o.r;
        o.len = 0;
        o.r = nullptr;
        cout << "chart moved " << stamp.ward << '\n';
    }
    Chart& operator=(const Chart&) = delete;
    ~Chart() { delete[] r; }
    int size() const { return len; }
    int get(int p) const { return r[p]; }
    void set(int p, int v) { r[p] = v; }
};

Chart* handOver(Chart& c) { return new Chart(std::move(c)); }

int main() {
    int k, q;
    cin >> k >> q;
    {
        vector<unique_ptr<Chart>> desk(k);
        for (int i = 0; i < k; i++) {
            int len, start;
            cin >> len >> start;
            desk[i].reset(new Chart(i + 1, len, start));
        }
        while (q--) {
            int kind, i;
            cin >> kind >> i;
            i--;
            if (kind == 3) {
                Chart& c = *desk[i];
                int n = c.size();
                cout << c.stamp.ward << ' ' << n << ' ' << (n ? c.get(0) : -1) << ' ' << (n ? c.get(n - 1) : -1) << '\n';
            } else if (kind == 4) {
                int p, v;
                cin >> p >> v;
                if (p < desk[i]->size()) desk[i]->set(p, v);
            } else {
                int j;
                cin >> j;
                j--;
                Chart* made = kind == 1 ? handOver(*desk[i]) : new Chart(*desk[i]);
                desk[j].reset(made);
                cout << desk[i]->stamp.ward << ' ' << desk[i]->size() << ' ' << desk[j]->stamp.ward << ' ' << desk[j]->size() << '\n';
            }
        }
    }
    cout << "left " << arraysAlive << '\n';
    return 0;
}
