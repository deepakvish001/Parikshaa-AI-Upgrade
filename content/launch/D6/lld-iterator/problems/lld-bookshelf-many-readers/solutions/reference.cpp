#include <bits/stdc++.h>
using namespace std;

class BookWalk {
    const vector<string>& books;
    size_t place;

public:
    explicit BookWalk(const vector<string>& books, size_t place = 0) : books(books), place(place) {}
    bool hasNext() const { return place < books.size(); }
    string next() { return hasNext() ? books[place++] : "none"; }
    void restart() { place = 0; }
    shared_ptr<BookWalk> fork() const { return make_shared<BookWalk>(books, place); }
};

class Bookshelf {
    vector<string> books;

public:
    void add(const string& title) { books.push_back(title); }
    shared_ptr<BookWalk> walk() const { return make_shared<BookWalk>(books); }
};

// ---- The program around your classes. ----
string pairsOf(const Bookshelf& shelf) {
    string found;
    auto first = shelf.walk();
    while (first->hasNext()) {
        string title = first->next();
        auto second = first->fork();
        while (second->hasNext()) found += " " + title + "+" + second->next();
    }
    return found.empty() ? "-" : found.substr(1);
}

int main() {
    int q;
    cin >> q;
    map<string, Bookshelf> shelves;
    map<string, shared_ptr<BookWalk>> walks;
    while (q--) {
        string name, a, b;
        cin >> name >> a;
        if (name == "add") { cin >> b; shelves[a].add(b); }
        else if (name == "walk") { cin >> b; walks[a] = shelves[b].walk(); }
        else if (name == "more") cout << (walks[a]->hasNext() ? "yes" : "no") << "\n";
        else if (name == "next") cout << walks[a]->next() << "\n";
        else if (name == "restart") walks[a]->restart();
        else if (name == "fork") { cin >> b; walks[b] = walks[a]->fork(); }
        else cout << pairsOf(shelves[a]) << "\n";
    }
}
