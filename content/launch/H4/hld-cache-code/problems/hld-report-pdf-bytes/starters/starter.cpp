#include <bits/stdc++.h>
using namespace std;

class PdfShelf {
public:
    PdfShelf(long long budget) {
        // TODO: the budget, the PDFs, and the bytes in use
    }

    optional<string> get(const string& name) {
        return nullopt;
    }

    vector<string> put(const string& name, long long size, const string& copy) {
        return {};
    }

    long long used() {
        return 0;
    }
};

// ---- The program around your class. ----
int main() {
    int q;
    long long budget;
    cin >> q >> budget;
    PdfShelf shelf(budget);
    for (int i = 1; i < q; i++) {
        string kind, name, copy;
        long long size;
        cin >> kind;
        if (kind == "put") {
            cin >> name >> size >> copy;
            vector<string> evicted = shelf.put(name, size, copy);
            cout << "evicted";
            for (auto& gone : evicted) cout << " " << gone;
            cout << (evicted.empty() ? " nobody\n" : "\n");
        } else if (kind == "get") {
            cin >> name;
            cout << shelf.get(name).value_or("miss") << "\n";
        } else {
            cout << shelf.used() << "\n";
        }
    }
}
