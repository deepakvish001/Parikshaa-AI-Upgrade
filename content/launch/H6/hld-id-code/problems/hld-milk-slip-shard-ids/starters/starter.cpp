#include <bits/stdc++.h>
using namespace std;

// The three parts of an id.
struct Parts {
    long long time, shard, seq;
};

class Store {
    vector<set<long long>> ids;

public:
    int rows = 0;

    explicit Store(int shards) : ids(shards) {}

    void put(int shard, long long id) { ids[shard].insert(id); }

    // The shard's ids from low to high, both included, smallest first, at most count.
    vector<long long> scan(int shard, long long low, long long high, int count) {
        vector<long long> found;
        for (auto it = ids[shard].lower_bound(low); it != ids[shard].end() && *it <= high && (int)found.size() < count; ++it) found.push_back(*it);
        rows += found.size();
        return found;
    }
};

class SlipIds {
public:
    SlipIds(int shards, int shardBits, int seqBits) {
        // TODO: the settings, and what you must count
    }

    optional<long long> make(long long time, int farmer) {
        return 0;
    }

    Parts read(long long id) {
        return {0, 0, 0};
    }

    vector<long long> page(Store& store, int shard, long long start, long long end, int count, optional<long long> after) {
        return {};
    }
};

// ---- The program around your class. ----
int main() {
    int q, shards, shardBits, seqBits;
    cin >> q >> shards >> shardBits >> seqBits;
    SlipIds maker(shards, shardBits, seqBits);
    Store store(shards);
    for (int i = 1; i < q; i++) {
        string kind;
        cin >> kind;
        if (kind == "slip") {
            long long time;
            int farmer;
            cin >> time >> farmer;
            optional<long long> id = maker.make(time, farmer);
            if (id) store.put(farmer % shards, *id);
            cout << (id ? to_string(*id) : "full") << "\n";
        } else if (kind == "read") {
            long long id;
            cin >> id;
            Parts p = maker.read(id);
            cout << p.time << " " << p.shard << " " << p.seq << "\n";
        } else {
            int shard, count;
            long long start, end;
            string word;
            cin >> shard >> start >> end >> count >> word;
            optional<long long> after;
            if (word != "-") after = stoll(word);
            store.rows = 0;
            vector<long long> found = maker.page(store, shard, start, end, count, after);
            for (long long id : found) cout << id << " ";
            cout << (found.empty() ? "none rows " : "rows ") << store.rows << "\n";
        }
    }
}
