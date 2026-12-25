#include <iostream>
#include <vector>
using namespace std;

// Write the class ReadingList here.
class ReadingList {
public:
    void add(int pages) {}
    void show() const {}
};

void scribble(ReadingList copy, int x) {
    copy.add(x);
    copy.show();
}

void own(ReadingList& list, int x) { list.add(x); }

void look(const ReadingList& list) { list.show(); }

void passOn(ReadingList copy, int x) { scribble(copy, x); }

int main() {
    int q;
    cin >> q;
    ReadingList mine;
    while (q--) {
        int kind, x = 0;
        cin >> kind;
        if (kind != 3) cin >> x;
        if (kind == 1) scribble(mine, x);
        else if (kind == 2) own(mine, x);
        else if (kind == 3) look(mine);
        else passOn(mine, x);
    }
    look(mine);
    return 0;
}
