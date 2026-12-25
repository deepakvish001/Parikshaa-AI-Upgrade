#include <iostream>
#include <stdexcept>
#include <utility>
using namespace std;

long long copiesMade = 0, movesMade = 0;
long long armed = 0;

void countCopy() {
    if (armed > 0 && --armed == 0) throw runtime_error("copy failed");
    ++copiesMade;
}

struct Bat {
    long long wood[6] = {};
    int id = -1;
    Bat() = default;
    explicit Bat(int id) : id(id) {}
    Bat(const Bat& o) {
        countCopy();
        id = o.id;
    }
    Bat(Bat&& o) noexcept : id(o.id) {
        o.id = -1;
        ++movesMade;
    }
    Bat& operator=(const Bat& o) {
        countCopy();
        id = o.id;
        return *this;
    }
    Bat& operator=(Bat&& o) noexcept {
        int moved = o.id;
        o.id = -1;
        id = moved;
        ++movesMade;
        return *this;
    }
};

struct Net {
    long long knots[6] = {};
    int id = -1;
    Net() = default;
    explicit Net(int id) : id(id) {}
    Net(const Net& o) {
        countCopy();
        id = o.id;
    }
    Net(Net&& o) : id(o.id) {
        o.id = -1;
        ++movesMade;
    }
    Net& operator=(const Net& o) {
        countCopy();
        id = o.id;
        return *this;
    }
    Net& operator=(Net&& o) {
        int moved = o.id;
        o.id = -1;
        id = moved;
        ++movesMade;
        return *this;
    }
};

template <class T>
class LoanQueue {
    T* data = nullptr;
    int cap = 0, head = 0, n = 0;

    template <class U>
    void put(U&& x) {
        if (n == cap) {
            int bigger = cap ? 2 * cap : 1;
            T* fresh = new T[bigger];
            try {
                for (int i = 0; i < n; i++) fresh[i] = std::move_if_noexcept(data[(head + i) % cap]);
                fresh[n] = std::forward<U>(x);
            } catch (...) {
                delete[] fresh;
                throw;
            }
            delete[] data;
            data = fresh;
            cap = bigger;
            head = 0;
        } else {
            data[(head + n) % cap] = std::forward<U>(x);
        }
        n++;
    }

public:
    LoanQueue() = default;
    LoanQueue(const LoanQueue&) = delete;
    LoanQueue& operator=(const LoanQueue&) = delete;
    ~LoanQueue() { delete[] data; }
    void add(const T& x) { put(x); }
    void add(T&& x) { put(std::move(x)); }
    void take(T& out) {
        out = std::move(data[head]);
        head = (head + 1) % cap;
        n--;
    }
    const T& front() const { return data[head]; }
    int size() const { return n; }
    int capacity() const { return cap; }
};

template <class T>
void serve(LoanQueue<T>& line, int kind) {
    if (kind == 4) {
        if (!line.size()) {
            cout << "empty\n";
            return;
        }
        T out;
        long long m0 = movesMade;
        line.take(out);
        cout << out.id << ' ' << movesMade - m0 << '\n';
        return;
    }
    int id = 0;
    if (kind != 3) cin >> id;
    else if (!line.size()) {
        cout << "empty\n";
        return;
    }
    T item(id);
    long long c0 = copiesMade, m0 = movesMade;
    try {
        if (kind == 1) line.add(std::move(item));
        else if (kind == 2) line.add(item);
        else line.add(line.front());
        cout << line.size() << ' ' << line.capacity() << ' ' << copiesMade - c0 << ' ' << movesMade - m0 << ' ' << line.front().id << '\n';
    } catch (const runtime_error&) {
        cout << "failed " << line.size() << ' ' << line.capacity() << ' ' << (line.size() ? line.front().id : -1) << '\n';
    }
}

template <class T>
void drain(LoanQueue<T>& line) {
    if (!line.size()) cout << '-';
    while (line.size()) {
        T out;
        line.take(out);
        cout << out.id << ' ';
    }
    cout << '\n';
}

int main() {
    int q;
    cin >> q;
    LoanQueue<Bat> bats;
    LoanQueue<Net> nets;
    while (q--) {
        int kind;
        cin >> kind;
        if (kind == 5) {
            cin >> armed;
            continue;
        }
        int t;
        cin >> t;
        if (t == 0) serve(bats, kind);
        else serve(nets, kind);
    }
    armed = 0;
    drain(bats);
    drain(nets);
    return 0;
}
