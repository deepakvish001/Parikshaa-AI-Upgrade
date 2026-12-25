#include <iostream>
#include <memory>
#include <vector>
using namespace std;

// Write the class GatePass here.
class GatePass {
public:
    int number() const { return 0; }
    static int out() { return 0; }
    static int issued() { return 0; }
};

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
