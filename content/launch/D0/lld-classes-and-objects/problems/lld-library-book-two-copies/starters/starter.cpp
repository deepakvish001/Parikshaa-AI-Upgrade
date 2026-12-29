#include <bits/stdc++.h>
using namespace std;

class Book {
public:
    explicit Book(string title) {} // TODO
    string title() const { return ""; }
    bool lend(const string& reader) { return false; }
    string giveBack() { return ""; }
    string holder() const { return ""; }
    int timesLent() const { return 0; }
};

// ---- The program around your classes. ----
int main() {
    int q;
    cin >> q;
    map<string, unique_ptr<Book>> copies;
    while (q--) {
        string command, sticker, word;
        cin >> command >> sticker;
        if (command == "add") {
            cin >> word;
            copies[sticker] = make_unique<Book>(word);
            continue;
        }
        Book& book = *copies[sticker];
        if (command == "lend") { cin >> word; cout << (book.lend(word) ? "lent" : "refused") << "\n"; }
        else if (command == "back") cout << book.giveBack() << "\n";
        else if (command == "holder") cout << book.holder() << "\n";
        else if (command == "times") cout << book.timesLent() << "\n";
        else cout << book.title() << "\n";
    }
}
