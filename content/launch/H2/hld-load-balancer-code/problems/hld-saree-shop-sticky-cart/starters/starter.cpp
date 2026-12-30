#include <bits/stdc++.h>
using namespace std;

// ---- Given to you: call score(user, server). ----
long long score(const string& user, const string& server) {
    long long h = 0;
    for (char character : user + "/" + server) h = (h + character) * (h + character) % 1000003;
    return h;
}

class Sticky {
public:
    Sticky() {
        // TODO: the servers that are up, and the known users
    }

    optional<string> visit(const string& user) {
        return nullopt;
    }

    vector<string> up(const string& server) {
        return {};
    }

    vector<string> down(const string& server) {
        return {};
    }
};

// ---- The program around your class. ----
int main() {
    int q;
    cin >> q;
    Sticky sticky;
    while (q-- > 0) {
        string word, name;
        cin >> word >> name;
        if (word == "visit") {
            cout << sticky.visit(name).value_or("none") << "\n";
            continue;
        }
        vector<string> moved = word == "up" ? sticky.up(name) : sticky.down(name);
        cout << "moved";
        for (const string& user : moved) cout << " " << user;
        cout << (moved.empty() ? " nobody\n" : "\n");
    }
}
