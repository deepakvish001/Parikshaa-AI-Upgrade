#include <bits/stdc++.h>
using namespace std;

// join(g): the next person, of group g, arrives. serve(): the person served, or -1.
class SlipLine {

  public:
    explicit SlipLine(int limit) {
        // TODO: your code here
        (void)limit;
    }

    void join(int g) {
        // TODO: your code here
        (void)g;
    }

    int serve() {
        // TODO: your code here
        return -1;
    }
};

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int q, k;
    cin >> q >> k;
    SlipLine counter(k);
    while (q--) {
        char command;
        cin >> command;
        if (command == 'J') {
            int g;
            cin >> g;
            counter.join(g);
        } else {
            cout << counter.serve() << '\n';
        }
    }
    return 0;
}
