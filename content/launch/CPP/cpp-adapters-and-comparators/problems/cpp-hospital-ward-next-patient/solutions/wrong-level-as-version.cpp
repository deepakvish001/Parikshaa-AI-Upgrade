#include <iostream>
#include <queue>
#include <unordered_map>
#include <map>
using namespace std;

struct Entry {
    int level, stamp, id;
    bool operator<(const Entry& o) const {
        if (level != o.level) return level < o.level;
        return stamp > o.stamp;
    }
};

class Ward {
    priority_queue<Entry> heap;
    map<int, int> live;
    map<int, int> now;
    int clock = 0;

    void put(int id, int level) {
        live[id] = ++clock;
        now[id] = level;
        heap.push({level, clock, id});
    }

public:
    void admit(int id, int level) {
        if (!live.count(id)) put(id, level);
    }
    void change(int id, int level) {
        if (live.count(id)) put(id, level);
    }
    void leave(int id) {
        live.erase(id);
    }
    int next() {
        while (!heap.empty()) {
            Entry e = heap.top();
            heap.pop();
            auto it = live.find(e.id);
            if (it != live.end() && now[e.id] == e.level) {
                live.erase(it);
                return e.id;
            }
        }
        return -1;
    }
    int waiting() {
        return (int)live.size();
    }
};

int main() {
    int q;
    cin >> q;
    Ward ward;
    while (q--) {
        char op;
        cin >> op;
        if (op == 'N') {
            cout << ward.next() << '\n';
            continue;
        }
        int id, level = 0;
        cin >> id;
        if (op == 'L') {
            ward.leave(id);
            continue;
        }
        cin >> level;
        if (op == 'A') ward.admit(id, level);
        else ward.change(id, level);
    }
    cout << "waiting " << ward.waiting() << '\n';
    return 0;
}
