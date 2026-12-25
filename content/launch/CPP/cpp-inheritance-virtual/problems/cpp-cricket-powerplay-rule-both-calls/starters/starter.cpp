#include <iostream>
using namespace std;

class RunRule {
public:
    virtual ~RunRule() = default;
    virtual int award(int runs) const { return runs; }
    long long award(int runs, int times) const { return 1LL * award(runs) * times; }
};

// Write the class PowerplayRule here. It is a RunRule.
class PowerplayRule : public RunRule {
public:
    using RunRule::award;
};

int main() {
    int q;
    cin >> q;
    RunRule plain;
    PowerplayRule power;
    long long total = 0;
    while (q--) {
        int kind, runs, times;
        cin >> kind >> runs >> times;
        long long got;
        if (kind == 1) got = plain.award(runs);
        else if (kind == 2) got = plain.award(runs, times);
        else if (kind == 3) got = power.award(runs);
        else got = power.award(runs, times);
        total += got;
        cout << got << '\n';
    }
    cout << "total " << total << '\n';
}
