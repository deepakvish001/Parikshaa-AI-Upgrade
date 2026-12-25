#include <iostream>
#include <map>
#include <string>
#include <utility>
using namespace std;

class FilmShelf {
    map<string, map<string, int>> shelf;

public:
    void add(const string& genre, const string& title, int copies) {
        shelf[genre][title] += copies;
    }
    bool lend(const string& genre, const string& title) {
        auto g = shelf.find(genre);
        if (g == shelf.end()) return false;
        auto t = g->second.find(title);
        if (t == g->second.end()) return false;
        if (--t->second == 0) g->second.erase(t);
        if (g->second.empty()) shelf.erase(g);
        return true;
    }
    pair<int, string> look(const string& genre) {
        auto g = shelf.find(genre);
        if (g == shelf.end()) return {0, "-"};
        return {(int)g->second.size(), g->second.begin()->first};
    }
    int genres() {
        return (int)shelf.size();
    }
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
