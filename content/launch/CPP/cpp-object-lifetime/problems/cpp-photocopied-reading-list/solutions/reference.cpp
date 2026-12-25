#include <iostream>
#include <vector>
using namespace std;

class ReadingList {
    vector<int> books;
    int gen = 0;

public:
    ReadingList() {}
    ReadingList(const ReadingList& other) : books(other.books), gen(other.gen + 1) { cout << "photocopy\n"; }
    void add(int pages) { books.push_back(pages); }
    void show() const {
        int total = 0;
        for (int p : books) total += p;
        cout << gen << ' ' << books.size() << ' ' << total << '\n';
    }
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
