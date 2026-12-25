#include <cstdlib>
#include <iostream>
#include <new>
#include <utility>
#include <vector>
using namespace std;

long long arraysAlive = 0;
bool failNext = false;

void* operator new[](size_t bytes) {
    if (failNext) {
        failNext = false;
        throw bad_alloc();
    }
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

class SeedStore {
    int n;
    int* w;

public:
    SeedStore(int n, int start) : n(n), w(new int[n]) {
        for (int i = 0; i < n; i++) w[i] = start + i;
    }
    SeedStore(const SeedStore& o) : n(o.n), w(new int[o.n]) {
        for (int i = 0; i < n; i++) w[i] = o.w[i];
    }
    SeedStore& operator=(SeedStore other) {
        swap(*this, other);
        return *this;
    }
    friend void swap(SeedStore& a, SeedStore& b) noexcept {
        SeedStore t(a);
        a.copyFrom(b);
        b.copyFrom(t);
    }
    ~SeedStore() { delete[] w; }
    void copyFrom(const SeedStore& o) {
        int* fresh = new int[o.n];
        for (int i = 0; i < o.n; i++) fresh[i] = o.w[i];
        delete[] w;
        w = fresh;
        n = o.n;
    }
    int size() const { return n; }
    int get(int p) const { return w[p]; }
    void set(int p, int v) { w[p] = v; }
};

void show(const SeedStore& s) {
    int n = s.size();
    cout << n << ' ' << (n ? s.get(0) : -1) << ' ' << (n ? s.get(n - 1) : -1) << ' ' << arraysAlive << '\n';
}

int main() {
    int k, q;
    cin >> k >> q;
    vector<SeedStore> store;
    store.reserve(k);
    for (int i = 0; i < k; i++) {
        int n, start;
        cin >> n >> start;
        store.emplace_back(n, start);
    }
    while (q--) {
        int kind, i;
        cin >> kind >> i;
        i--;
        if (kind == 3) {
            int p, v;
            cin >> p >> v;
            if (p < store[i].size()) store[i].set(p, v);
        } else if (kind == 5) {
            int p;
            cin >> p;
            cout << (p < store[i].size() ? store[i].get(p) : -1) << '\n';
        } else {
            int j;
            cin >> j;
            j--;
            if (kind == 1) {
                store[i] = store[j];
                show(store[i]);
            } else if (kind == 2) {
                swap(store[i], store[j]);
                show(store[i]);
            } else {
                bool threw = false;
                failNext = true;
                try {
                    store[i] = store[j];
                } catch (const bad_alloc&) {
                    threw = true;
                }
                failNext = false;
                cout << (threw ? "no " : "ok ");
                show(store[i]);
            }
        }
    }
    for (const SeedStore& s : store) {
        long long sum = 0;
        for (int p = 0; p < s.size(); p++) sum += s.get(p);
        cout << s.size() << ' ' << sum << '\n';
    }
    return 0;
}
