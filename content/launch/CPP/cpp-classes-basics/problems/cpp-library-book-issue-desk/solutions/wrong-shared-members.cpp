#include <algorithm>
#include <iostream>
#include <vector>
using namespace std;

class Book {
    int left;

public:
    Book(int copies) : left(copies) {}
    int free() const { return left; }
    void lend() { left--; }
    void take() { left++; }
};

class Member {
    vector<int> books;

public:
    bool has(int book) const { return std::find(books.begin(), books.end(), book) != books.end(); }
    int total() const { return static_cast<int>(books.size()); }
    void add(int book) { books.push_back(book); }
    void drop(int book) { books.erase(std::find(books.begin(), books.end(), book)); }
};

class Desk {
    vector<Book> shelf;
    static vector<Member> people;

public:
    Desk(const vector<int>& copies, int members) : shelf(copies.begin(), copies.end()) { people.resize(members); }
    int issue(int member, int book) {
        Member& who = people[member - 1];
        Book& what = shelf[book - 1];
        if (who.has(book)) return 1;
        if (who.total() == 3) return 2;
        if (what.free() == 0) return 3;
        who.add(book);
        what.lend();
        return 0;
    }
    bool giveBack(int member, int book) {
        Member& who = people[member - 1];
        if (!who.has(book)) return false;
        who.drop(book);
        shelf[book - 1].take();
        return true;
    }
    int available(int book) const { return shelf[book - 1].free(); }
    int held(int member) const { return people[member - 1].total(); }
};

vector<Member> Desk::people;

int main() {
    int b, m, q;
    cin >> b >> m >> q;
    vector<int> copies(b);
    for (int& c : copies) cin >> c;
    Desk city(copies, m);
    Desk hostel(copies, m);
    while (q--) {
        int d, kind, member, book;
        cin >> d >> kind >> member >> book;
        Desk& desk = d == 1 ? city : hostel;
        int result = kind == 1 ? desk.issue(member, book) : static_cast<int>(desk.giveBack(member, book));
        const Desk& look = desk;
        cout << result << ' ' << look.available(book) << ' ' << look.held(member) << '\n';
    }
    return 0;
}
