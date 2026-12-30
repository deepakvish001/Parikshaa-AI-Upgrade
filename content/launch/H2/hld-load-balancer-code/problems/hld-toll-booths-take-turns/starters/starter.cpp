#include <bits/stdc++.h>
using namespace std;

class Booths {
public:
    Booths() {
        // TODO: the row, and where the turn stands
    }

    void open(const string& name) {
    }

    void close(const string& name) {
    }

    optional<string> send() {
        return nullopt;
    }
};

// ---- The program around your class. ----
int main() {
    int q;
    cin >> q;
    Booths booths;
    while (q-- > 0) {
        string word, name;
        cin >> word;
        if (word == "car") {
            cout << booths.send().value_or("wait") << "\n";
            continue;
        }
        cin >> name;
        if (word == "open") booths.open(name);
        else booths.close(name);
    }
}
