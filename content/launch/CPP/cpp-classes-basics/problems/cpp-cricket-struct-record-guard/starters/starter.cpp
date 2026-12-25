#include <iostream>
using namespace std;

// Write struct Ball and class ScoreBook here.
struct Ball {
    int runs;
    int wide;
};
class ScoreBook {
public:
    ScoreBook(int limit) {}
    bool record(const Ball& b) { return false; }
    int runs() const { return 0; }
    int balls() const { return 0; }
    Ball last() const { return Ball{0, 0}; }
};

int main() {
    int limit, q;
    cin >> limit >> q;
    ScoreBook book(limit);
    while (q--) {
        int r, w;
        cin >> r >> w;
        Ball b{r, w};
        bool ok = book.record(b);
        b.runs = 999;
        b.wide = 999;
        Ball copy = book.last();
        copy.runs += 50;
        copy.wide += 50;
        Ball now = book.last();
        cout << ok << ' ' << book.runs() << ' ' << book.balls() << ' ' << now.runs << ' ' << now.wide << '\n';
    }
    return 0;
}
