#include <bits/stdc++.h>
using namespace std;

class Book {
    string name;
    string reader = "-";
    int times = 0;

public:
    explicit Book(string title) : name(move(title)) {}
    string title() const { return name; }
    bool lend(const string& newReader) {
        if (reader != "-") return false;
        reader = newReader;
        times++;
        return true;
    }
    string giveBack() {
        string before = reader;
        reader = "-";
        return before;
    }
    string holder() const { return reader; }
    int timesLent() const { return times; }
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
