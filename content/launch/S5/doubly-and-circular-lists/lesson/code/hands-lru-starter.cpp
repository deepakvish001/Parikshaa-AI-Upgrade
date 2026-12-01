#include <bits/stdc++.h>
using namespace std;

// get(key): the value, or -1 if the key is not there. A hit makes the key most recent.
// put(key, val): insert or update; the key becomes most recent. When a new key comes
// and the cache is full, first remove the least recently used key. Both O(1) on average.
class LRUCache {
    // TODO: a hash map from key to node, and a doubly list with two sentinels,
    // most recent right after head. Store the key in each node too.
public:
    explicit LRUCache(int capacity) { (void)capacity; }

    int get(int key) {
        // TODO: find the node, move it to the front, return its value
        (void)key;
        return -1;
    }

    void put(int key, int val) {
        // TODO: update and move to the front, or evict the node before tail if full, then add at the front
        (void)key;
        (void)val;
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
