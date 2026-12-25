#include <iostream>
#include <map>
#include <string>
#include <utility>
using namespace std;

// Write the class FilmShelf here with add, lend, look and genres.
class FilmShelf {
public:
    void add(const string& genre, const string& title, int copies) {}
    bool lend(const string& genre, const string& title) { return false; }
    pair<int, string> look(const string& genre) { return {0, "-"}; }
    int genres() { return 0; }
};

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    FilmShelf library;
    int q;
    cin >> q;
    while (q--) {
        int kind;
        cin >> kind;
        if (kind == 4) {
            cout << library.genres() << '\n';
            continue;
        }
        string genre, title;
        cin >> genre;
        if (kind == 1) {
            int copies;
            cin >> title >> copies;
            library.add(genre, title, copies);
        } else if (kind == 2) {
            cin >> title;
            cout << (library.lend(genre, title) ? "yes" : "no") << '\n';
        } else {
            pair<int, string> a = library.look(genre);
            cout << a.first << ' ' << a.second << '\n';
        }
    }
    return 0;
}
