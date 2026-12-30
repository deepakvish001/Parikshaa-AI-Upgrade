#include <bits/stdc++.h>
using namespace std;

// The three parts of an id; time is the full time, with the epoch added back.
struct Parts {
    long long time, machine, seq;
};

class ParcelIds {
public:
    ParcelIds(long long epoch, int machineBits, int seqBits, int machine) {
        // TODO: the settings, and what the machine remembers
    }

    long long make(long long now) {
        return 0;
    }

    Parts read(long long id) {
        return {0, 0, 0};
    }

    long long first(long long time) {
        return 0;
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
