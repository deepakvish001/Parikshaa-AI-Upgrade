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

class Mailbag {
    int len = 0;
    int* codes = nullptr;

public:
    Mailbag() = default;
    Mailbag(int len, int start) : len(len), codes(new int[len]) {
        for (int i = 0; i < len; i++) codes[i] = start + i;
    }
    Mailbag(const Mailbag& o) : len(o.len), codes(o.len ? new int[o.len] : nullptr) {
        for (int i = 0; i < len; i++) codes[i] = o.codes[i];
    }
    Mailbag& operator=(const Mailbag& o) {
        Mailbag copy(o);
        *this = std::move(copy);
        return *this;
    }
    Mailbag(Mailbag&& o) noexcept : len(o.len), codes(o.codes) {
        o.len = 0;
        o.codes = nullptr;
    }
    Mailbag& operator=(Mailbag&& o) noexcept {
        if (this != &o) {
            delete[] codes;
            len = o.len;
            codes = len ? new int[len] : nullptr;
            for (int i = 0; i < len; i++) codes[i] = o.codes[i];
            delete[] o.codes;
            o.len = 0;
            o.codes = nullptr;
        }
        return *this;
    }
    ~Mailbag() { delete[] codes; }
    int size() const { return len; }
    int get(int p) const { return codes[p]; }
    void set(int p, int v) { codes[p] = v; }
};

void show(const Mailbag& b) {
    int n = b.size();
    cout << n << ' ' << (n ? b.get(0) : -1) << ' ' << (n ? b.get(n - 1) : -1) << ' ';
}

int main() {
    int k, q;
    cin >> k >> q;
    {
        vector<Mailbag> bag(k);
        while (q--) {
            int kind, i;
            cin >> kind >> i;
            i--;
            if (kind == 1) {
                int len, s;
                cin >> len >> s;
                bag[i] = Mailbag(len, s);
                show(bag[i]);
                cout << arraysAlive << '\n';
            } else if (kind == 2 || kind == 3) {
                int j;
                cin >> j;
                j--;
                if (kind == 2) bag[i] = bag[j];
                else bag[i] = std::move(bag[j]);
                show(bag[i]);
                show(bag[j]);
                cout << arraysAlive << '\n';
            } else if (kind == 4) {
                Mailbag van(std::move(bag[i]));
                show(van);
                show(bag[i]);
                cout << arraysAlive << '\n';
            } else {
                int p, v;
                cin >> p >> v;
                if (p < bag[i].size()) bag[i].set(p, v);
            }
        }
    }
    cout << "left " << arraysAlive << '\n';
    return 0;
}
