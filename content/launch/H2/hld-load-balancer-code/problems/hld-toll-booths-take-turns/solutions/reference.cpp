#include <bits/stdc++.h>
using namespace std;

class Booths {
    vector<string> row;
    size_t turn = 0;

public:
    void open(const string& name) {
        if (find(row.begin(), row.end(), name) == row.end()) row.push_back(name);
    }

    void close(const string& name) {
        auto it = find(row.begin(), row.end(), name);
        if (it == row.end()) return;
        size_t place = it - row.begin();
        row.erase(it);
        if (place < turn) turn--;
        if (turn == row.size()) turn = 0;
    }

    optional<string> send() {
        if (row.empty()) return nullopt;
        string name = row[turn];
        turn = (turn + 1) % row.size();
        return name;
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
