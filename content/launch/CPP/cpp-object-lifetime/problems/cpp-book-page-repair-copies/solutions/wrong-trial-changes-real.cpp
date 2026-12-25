#include <iostream>
#include <vector>
using namespace std;

struct Book {
    static int copies;
    int pages, torn;
    Book(int pages, int torn) : pages(pages), torn(torn) {}
    Book(const Book& other) : pages(other.pages), torn(other.torn) { ++copies; }
};
int Book::copies = 0;

void repair(Book& book, int k) {
    book.torn = book.torn > k ? book.torn - k : 0;
}

int trial(Book& book, int k) {
    repair(book, k);
    return book.torn;
}

bool worse(const Book& a, const Book& b) {
    return a.torn > b.torn;
}

int main() {
    int n, q;
    cin >> n >> q;
    vector<Book> books;
    books.reserve(n);
    for (int i = 0; i < n; i++) {
        int p, t;
        cin >> p >> t;
        books.emplace_back(p, t);
    }
    while (q--) {
        int kind, a, b;
        cin >> kind >> a >> b;
        if (kind == 1) {
            repair(books[a - 1], b);
            cout << books[a - 1].torn << ' ' << Book::copies << '\n';
        } else if (kind == 2) {
            int left = trial(books[a - 1], b);
            cout << left << ' ' << books[a - 1].torn << ' ' << Book::copies << '\n';
        } else {
            bool w = worse(books[a - 1], books[b - 1]);
            cout << (w ? "yes " : "no ") << Book::copies << '\n';
        }
    }
    return 0;
}
