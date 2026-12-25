#include <iostream>
#include <vector>
using namespace std;

class Over {
    int count_ = 0;
    int total = 0;
    int fours = 0;

public:
    void bowl(int r) {
        if (count_ == 6) return;
        count_++;
        total += r;
        if (r == 4 || r == 6) fours++;
    }
    int balls() const { return count_; }
    int runs() const { return total; }
    int boundaries() const { return fours; }
    bool maiden() const { return count_ == 6 && total == 0; }
};

void report(const Over& o) {
    cout << o.balls() << ' ' << o.runs() << ' ' << o.boundaries() << ' ' << (o.maiden() ? "M" : "-") << '\n';
}

int main() {
    int n, q;
    cin >> n >> q;
    vector<Over> overs(n);
    while (q--) {
        int kind, i;
        cin >> kind >> i;
        if (kind == 1) {
            int r;
            cin >> r;
            overs[i - 1].bowl(r);
        } else {
            report(overs[i - 1]);
        }
    }
    for (const Over& o : overs) report(o);
    return 0;
}
