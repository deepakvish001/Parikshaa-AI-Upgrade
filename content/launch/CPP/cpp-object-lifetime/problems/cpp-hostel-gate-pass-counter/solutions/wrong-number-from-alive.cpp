#include <iostream>
#include <memory>
#include <vector>
using namespace std;

class GatePass {
    static int alive;
    static int made;
    int num;

public:
    GatePass() : num(alive + 1) { ++alive; ++made; }
    GatePass(const GatePass& other) : num(other.num) { ++alive; }
    ~GatePass() { --alive; }
    int number() const { return num; }
    static int out() { return alive; }
    static int issued() { return made; }
};
int GatePass::alive = 0;
int GatePass::made = 0;

int main() {
    int q;
    cin >> q;
    vector<unique_ptr<GatePass>> papers;
    while (q--) {
        int kind, i = 0;
        cin >> kind;
        if (kind != 1) cin >> i;
        if (kind == 1) papers.push_back(make_unique<GatePass>());
        else if (kind == 2) papers.push_back(make_unique<GatePass>(*papers[i - 1]));
        else papers.erase(papers.begin() + (i - 1));
        cout << GatePass::out() << ' ' << GatePass::issued();
        if (kind != 3) cout << ' ' << papers.back()->number();
        cout << '\n';
    }
    return 0;
}
