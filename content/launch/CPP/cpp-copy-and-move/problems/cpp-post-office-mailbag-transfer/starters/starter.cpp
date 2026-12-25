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

// Write the class Mailbag here.
class Mailbag {
public:
    Mailbag() {}
    Mailbag(int len, int start) {}
    int size() const { return 0; }
    int get(int p) const { return 0; }
    void set(int p, int v) {}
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
