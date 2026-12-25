#include <iostream>
#include <vector>
using namespace std;

// Write the class Over here.
class Over {
public:
    void bowl(int r) {}
    int balls() const { return 0; }
    int runs() const { return 0; }
    int boundaries() const { return 0; }
    bool maiden() const { return false; }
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
