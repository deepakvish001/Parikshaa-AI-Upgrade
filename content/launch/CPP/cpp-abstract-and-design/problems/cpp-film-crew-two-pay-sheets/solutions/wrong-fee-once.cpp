#include <iostream>
#include <memory>
#include <vector>
using namespace std;

class Crew {
protected:
    int rate;

public:
    Crew(int rate) : rate(rate) {}
    virtual int pay(int days) const { return rate * days; }
    virtual ~Crew() = default;
};

class Stunt : public Crew {
    int stunts;
    int fee;

public:
    Stunt(int rate, int stunts, int fee) : Crew(rate), stunts(stunts), fee(fee) {}
    int pay(int days) const override { return rate * days + (stunts > 0 ? fee : 0); }
};

int payOnCopy(Crew c, int days) { return c.pay(days); }
int payOnOriginal(const Crew& c, int days) { return c.pay(days); }

int main() {
    int n, q;
    cin >> n >> q;
    vector<Crew> paper;
    vector<unique_ptr<Crew>> real;
    for (int k = 0; k < n; k++) {
        char kind;
        int rate;
        cin >> kind >> rate;
        if (kind == 'S') {
            int stunts, fee;
            cin >> stunts >> fee;
            paper.push_back(Stunt(rate, stunts, fee));
            real.push_back(make_unique<Stunt>(rate, stunts, fee));
        } else {
            paper.push_back(Crew(rate));
            real.push_back(make_unique<Crew>(rate));
        }
    }
    while (q--) {
        int i, days;
        cin >> i >> days;
        const Crew& member = *real[i - 1];
        cout << paper[i - 1].pay(days) << ' ' << member.pay(days) << ' ' << payOnCopy(member, days) << ' '
             << payOnOriginal(member, days) << '\n';
    }
    return 0;
}
