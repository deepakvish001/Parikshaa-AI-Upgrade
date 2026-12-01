#include <bits/stdc++.h>
using namespace std;

// get(key): the value, or -1 if the key is not there. A hit makes the key most recent.
// put(key, val): insert or update; the key becomes most recent. When a new key comes
// and the cache is full, first remove the least recently used key. Both O(1) on average.
class LRUCache {
    struct Node {
        int key, val;
        Node* prev;
        Node* next;
    };
    int cap;
    unordered_map<int, Node*> where;
    Node head{0, 0, nullptr, nullptr}, tail{0, 0, nullptr, nullptr};  // sentinels

    void unlink(Node* x) {
        x->prev->next = x->next;
        x->next->prev = x->prev;
    }
    void addFront(Node* x) {
        x->prev = &head;
        x->next = head.next;
        head.next->prev = x;
        head.next = x;
    }

public:
    explicit LRUCache(int capacity) : cap(capacity) { head.next = &tail; tail.prev = &head; }
    ~LRUCache() {
        for (Node* p = head.next; p != &tail;) { Node* nx = p->next; delete p; p = nx; }
    }

    int get(int key) {
        auto it = where.find(key);
        if (it == where.end()) return -1;
        unlink(it->second);
        addFront(it->second);
        return it->second->val;
    }

    void put(int key, int val) {
        auto it = where.find(key);
        if (it != where.end()) {
            it->second->val = val;
            unlink(it->second);
            addFront(it->second);
            return;
        }
        if ((int)where.size() == cap) {
            Node* old = tail.prev;
            unlink(old);
            where.erase(old->key);
            delete old;
        }
        Node* x = new Node{key, val, nullptr, nullptr};
        addFront(x);
        where[key] = x;
    }
};

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int cap, q;
    cin >> cap >> q;
    LRUCache cache(cap);
    string op, out;
    for (int i = 0; i < q; i++) {
        cin >> op;
        if (op == "put") {
            int k, v;
            cin >> k >> v;
            cache.put(k, v);
        } else {
            int k;
            cin >> k;
            out += to_string(cache.get(k)) + "\n";
        }
    }
    cout << out;
    return 0;
}
