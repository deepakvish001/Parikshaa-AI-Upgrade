#include <bits/stdc++.h>
using namespace std;

// The three parts of an id; time is the full time, with the epoch added back.
struct Parts {
    long long time, machine, seq;
};

class ParcelIds {
    long long epoch, machine;
    int machineBits, seqBits;
    long long last = -1, seq = 0;

public:
    ParcelIds(long long epoch, int machineBits, int seqBits, int machine)
        : epoch(epoch), machine(machine), machineBits(machineBits), seqBits(seqBits) {}

    long long make(long long now) {
        seq = now == last ? seq + 1 : 0;
        last = now;
        return first(now) | machine << seqBits | seq;
    }

    Parts read(long long id) {
        long long time = id >> (machineBits + seqBits);
        return {time + epoch, (id >> seqBits) & ((1LL << machineBits) - 1), id & ((1LL << seqBits) - 1)};
    }

    long long first(long long time) {
        return (time - epoch) << (machineBits + seqBits);
    }
};

// ---- The program around your class. ----
int main() {
    int q, machineBits, seqBits;
    long long epoch;
    cin >> q >> epoch >> machineBits >> seqBits;
    map<int, ParcelIds> machines;
    auto maker = [&](int number) -> ParcelIds& {
        return machines.try_emplace(number, epoch, machineBits, seqBits, number).first->second;
    };
    ParcelIds& office = maker((1 << machineBits) - 1);
    vector<long long> ids;
    for (int i = 1; i < q; i++) {
        string kind;
        long long value;
        cin >> kind >> value;
        if (kind == "make") {
            int machine;
            cin >> machine;
            ids.push_back(maker(machine).make(value));
            cout << ids.back() << "\n";
        } else if (kind == "read") {
            Parts p = office.read(value);
            cout << p.time << " " << p.machine << " " << p.seq << "\n";
        } else {
            long long low = office.first(value);
            cout << low << " " << count_if(ids.begin(), ids.end(), [&](long long x) { return x >= low; }) << "\n";
        }
    }
}
