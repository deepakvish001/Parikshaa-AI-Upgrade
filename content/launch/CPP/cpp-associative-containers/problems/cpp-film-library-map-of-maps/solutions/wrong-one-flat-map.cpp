#include <iostream>
#include <map>
#include <set>
#include <string>
#include <utility>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    map<pair<string, string>, int> films;
    map<string, int> live;
    int q;
    cin >> q;
    while (q--) {
        int kind;
        cin >> kind;
        if (kind == 4) {
            cout << live.size() << '\n';
            continue;
        }
        string genre, title;
        cin >> genre;
        if (kind == 1) {
            int copies;
            cin >> title >> copies;
            auto& c = films[{genre, title}];
            if (c == 0) live[genre]++;
            c += copies;
        } else if (kind == 2) {
            cin >> title;
            auto it = films.find({genre, title});
            if (it == films.end()) {
                cout << "no\n";
                continue;
            }
            cout << "yes\n";
            if (--it->second == 0) {
                films.erase(it);
                if (--live[genre] == 0) live.erase(genre);
            }
        } else {
            int n = 0;
            string first = "-";
            for (const auto& f : films) {
                if (f.first.first == genre) {
                    if (n == 0) first = f.first.second;
                    n++;
                }
            }
            cout << n << ' ' << first << '\n';
        }
    }
    return 0;
}
