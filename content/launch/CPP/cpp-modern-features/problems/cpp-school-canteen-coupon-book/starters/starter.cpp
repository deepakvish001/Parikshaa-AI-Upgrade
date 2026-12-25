#include <iostream>
#include <map>
#include <string>
using namespace std;

// Write give, spend, held and passCoupons here.
int give(map<string, int>& book, const string& name, int k) { return 0; }
int spend(map<string, int>& book, const string& name, int k) { return 0; }
int held(map<string, int>& book, const string& name) { return 0; }
bool passCoupons(map<string, int>& book, const string& from, const string& to, int k) { return false; }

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
