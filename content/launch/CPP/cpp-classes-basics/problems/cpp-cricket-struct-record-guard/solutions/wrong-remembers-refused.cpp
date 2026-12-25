#include <iostream>
using namespace std;

struct Ball {
    int runs;
    int wide;
};

class ScoreBook {
    int limit_;
    int total = 0;
    int legal = 0;
    Ball last_{0, 0};

public:
    ScoreBook(int limit) : limit_(limit) {}
    bool record(const Ball& b) {
        last_ = b;
        if (b.runs < 0 || b.runs > 6) return false;
        if (b.wide < 0 || b.wide > 1) return false;
        if (legal >= limit_) return false;
        total += b.runs + b.wide;
        legal += 1 - b.wide;
        last_ = b;
        return true;
    }
    int runs() const { return total; }
    int balls() const { return legal; }
    Ball last() const { return last_; }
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
