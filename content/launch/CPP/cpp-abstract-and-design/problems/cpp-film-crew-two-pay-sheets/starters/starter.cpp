#include <iostream>
#include <memory>
#include <vector>
using namespace std;

// Write Crew, Stunt, payOnCopy and payOnOriginal here.
struct Crew {
    Crew(int rate) {}
    virtual int pay(int days) const { return 0; }
    virtual ~Crew() = default;
};
struct Stunt : Crew { Stunt(int rate, int stunts, int fee) : Crew(rate) {} };
int payOnCopy(Crew c, int days) { return 0; }
int payOnOriginal(const Crew& c, int days) { return 0; }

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
