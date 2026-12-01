#include <bits/stdc++.h>
using namespace std;

// LRU cache: a hash map from key to node, plus a doubly list ordered by use.
// Most recent is right after head; least recent is right before tail.
class LRUCache {
    struct Node {
        int key, val;
        Node* prev;
        Node* next;
    };
    int cap;
    unordered_map<int, Node*> where;  // key -> its node in the list
    Node head{0, 0, nullptr, nullptr}, tail{0, 0, nullptr, nullptr};

    void unlink(Node* x) {            // O(1): we hold x, so we hold both neighbours
        x->prev->next = x->next;
        x->next->prev = x->prev;
    }
    void addFront(Node* x) {          // O(1): insert right after head
        x->prev = &head;
        x->next = head.next;
        head.next->prev = x;
        head.next = x;
    }

public:
    int evictions = 0;
    explicit LRUCache(int capacity) : cap(capacity) { head.next = &tail; tail.prev = &head; }
    ~LRUCache() {
        for (Node* p = head.next; p != &tail;) { Node* nx = p->next; delete p; p = nx; }
    }

    int get(int key) {
        auto it = where.find(key);
        if (it == where.end()) return -1;
        Node* x = it->second;
        unlink(x);                    // a use: move it to the front
        addFront(x);
        return x->val;
    }

    void put(int key, int val) {
        auto it = where.find(key);
        if (it != where.end()) {      // update, and it counts as a use
            it->second->val = val;
            unlink(it->second);
            addFront(it->second);
            return;
        }
        if ((int)where.size() == cap) {  // full: drop the least recent
            Node* old = tail.prev;
            unlink(old);
            where.erase(old->key);    // this is why the node stores its key
            delete old;
            evictions++;
        }
        Node* x = new Node{key, val, nullptr, nullptr};
        addFront(x);
        where[key] = x;
    }

    string order() const {
        string s = "[";
        for (Node* p = head.next; p != &tail; p = p->next)
            s += (p == head.next ? "" : " ") + to_string(p->key) + "=" + to_string(p->val);
        return s + "]";
    }
};

// A slow cache for checking: a vector, most recent first. O(capacity) per call.
struct SlowCache {
    int cap;
    vector<pair<int, int>> v;
    int get(int key) {
        for (size_t i = 0; i < v.size(); i++)
            if (v[i].first == key) { auto e = v[i]; v.erase(v.begin() + i); v.insert(v.begin(), e); return e.second; }
        return -1;
    }
    void put(int key, int val) {
        for (size_t i = 0; i < v.size(); i++)
            if (v[i].first == key) { v.erase(v.begin() + i); break; }
        if ((int)v.size() == cap) v.pop_back();
        v.insert(v.begin(), {key, val});
    }
};

int main() {
    LRUCache c(2);
    c.put(1, 100); cout << "put(1, 100)  -> " << c.order() << "\n";
    c.put(2, 200); cout << "put(2, 200)  -> " << c.order() << "\n";
    cout << "get(1) = " << c.get(1) << "   -> " << c.order() << "\n";
    c.put(3, 300); cout << "put(3, 300)  -> " << c.order() << "  (2 was least recent: evicted)\n";
    cout << "get(2) = " << c.get(2) << "    -> " << c.order() << "\n";
    c.put(1, 111); cout << "put(1, 111)  -> " << c.order() << "  (update moves 1 to the front)\n";
    c.put(4, 400); cout << "put(4, 400)  -> " << c.order() << "  (3 evicted)\n";
    cout << "get(3) = " << c.get(3) << "    -> " << c.order() << "\n";
    cout << "get(4) = " << c.get(4) << "  -> " << c.order() << "\n";

    // 200000 calls with capacity 100 and keys 0..299, checked against the slow cache.
    LRUCache fast(100);
    SlowCache slow{100, {}};
    long long x = 2024, checksum = 0;
    int hits = 0, misses = 0;
    bool agree = true;
    for (int i = 0; i < 200000; i++) {
        x = (x * 1103515245 + 12345) % 2147483648LL;
        long long y = x >> 8;  // the low bits of this generator are weak
        int key = (int)(y % 300);
        if (y / 300 % 3 == 0) {     // about one call in three is a put
            fast.put(key, i);
            slow.put(key, i);
        } else {
            int a = fast.get(key), b = slow.get(key);
            if (a != b) agree = false;
            if (a == -1) misses++; else { hits++; checksum = (checksum * 31 + a) % 1000000007; }
        }
    }
    cout << "big: hits " << hits << ", misses " << misses << ", evictions " << fast.evictions
         << ", checksum " << checksum << ", slow cache agrees: " << (agree ? "yes" : "no") << "\n";
    return 0;
}
