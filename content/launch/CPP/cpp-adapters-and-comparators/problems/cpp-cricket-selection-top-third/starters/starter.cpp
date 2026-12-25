#include <functional>
#include <iostream>
#include <queue>
#include <vector>
using namespace std;

// Write the class Selectors here: add, cut and topSum.
class Selectors {
public:
    void add(int score) {}
    int cut() { return 0; }
    long long topSum() { return 0; }
};

int main() {
    int q;
    cin >> q;
    Selectors academy[2];
    while (q--) {
        int a, score;
        cin >> a >> score;
        Selectors& s = academy[a - 1];
        s.add(score);
        cout << s.cut() << ' ' << s.topSum() << '\n';
    }
    return 0;
}
