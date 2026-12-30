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
    int shards, shardBits, seqBits;
    long long topSeq;
    unordered_map<long long, int> used;  // the smallest id of a time and shard -> ids made there

    long long pack(long long time, long long shard, long long seq) const {
        return (time << shardBits | shard) << seqBits | seq;
    }

public:
    SlipIds(int shards, int shardBits, int seqBits)
        : shards(shards), shardBits(shardBits), seqBits(seqBits), topSeq((1LL << seqBits) - 1) {}

    optional<long long> make(long long time, int farmer) {
        long long first = pack(time, farmer % shards, 0);
        int& seq = used[first];
        if (seq > topSeq) return nullopt;
        return first + seq++;
    }

    Parts read(long long id) {
        long long high = id >> seqBits;
        return {high >> shardBits, high & ((1LL << shardBits) - 1), id & topSeq};
    }

    vector<long long> page(Store& store, int shard, long long start, long long end, int count, optional<long long> after) {
        long long low = pack(start, shard, 0), high = pack(end, shard, topSeq);
        if (after) {
            if (*after >= high) return {};  // also keeps *after + 1 inside a long long
            low = max(low, *after + 1);
        }
        return store.scan(shard, low, high, count);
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
