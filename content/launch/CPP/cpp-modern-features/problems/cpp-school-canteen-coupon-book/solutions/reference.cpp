#include <iostream>
#include <map>
#include <string>
using namespace std;

int give(map<string, int>& book, const string& name, int k) {
    return book[name] += k;
}

int spend(map<string, int>& book, const string& name, int k) {
    if (auto it = book.find(name); it != book.end() && it->second >= k) {
        int left = it->second - k;
        if (left == 0)
            book.erase(it);
        else
            it->second = left;
        return left;
    }
    return -1;
}

int held(map<string, int>& book, const string& name) {
    if (auto it = book.find(name); it != book.end()) return it->second;
    return 0;
}

bool passCoupons(map<string, int>& book, const string& from, const string& to, int k) {
    if (int left = spend(book, from, k); left < 0) return false;
    give(book, to, k);
    return true;
}

int main() {
    int q;
    cin >> q;
    map<string, int> book;
    while (q--) {
        string op, name;
        cin >> op >> name;
        if (op == "held") {
            int value = held(book, name);
            cout << value << ' ' << book.size() << '\n';
        } else if (op == "pass") {
            string to;
            int k;
            cin >> to >> k;
            bool ok = passCoupons(book, name, to, k);
            cout << (ok ? "yes" : "no") << ' ' << book.size() << '\n';
        } else {
            int k;
            cin >> k;
            int value = op == "give" ? give(book, name, k) : spend(book, name, k);
            cout << value << ' ' << book.size() << '\n';
        }
    }
    return 0;
}
