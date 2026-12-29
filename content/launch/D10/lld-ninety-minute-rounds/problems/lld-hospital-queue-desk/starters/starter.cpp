#include <bits/stdc++.h>
using namespace std;

struct Board {
    virtual ~Board() = default;
    virtual void show(const string& department, const string& token) = 0;
};

class QueueDesk {
public:
    explicit QueueDesk(shared_ptr<Board> board) {} // TODO
    bool addDepartment(const string& name) { return false; }
    string arrive(const string& department, const string& patient) { return ""; }
    bool emergency(const string& patient) { return false; }
    string move(const string& patient, const string& department) { return ""; }
    bool leave(const string& patient) { return false; }
    string callNext(const string& department) { return ""; }
    vector<string> waiting(const string& department) const { return {}; }
};

// ---- The program around your classes. ----
struct WallBoard : Board {
    vector<string> shown;
    void show(const string& department, const string& token) override { shown.push_back(department + ":" + token); }
};

string text(bool b) { return b ? "yes" : "no"; }

string text(const vector<string>& list) {
    string words;
    for (const string& w : list) words += (words.empty() ? "" : " ") + w;
    return words.empty() ? "-" : words;
}

int main() {
    int q, k = 0;
    cin >> q;
    shared_ptr<WallBoard> boards[2] = {make_shared<WallBoard>(), make_shared<WallBoard>()};
    QueueDesk desks[2] = {QueueDesk(boards[0]), QueueDesk(boards[1])};
    while (q--) {
        string name, a, b;
        cin >> name;
        if (name == "hospital") { cin >> k; k--; continue; }
        QueueDesk& desk = desks[k];
        if (name != "board") cin >> a;
        if (name == "arrive" || name == "move") cin >> b;
        if (name == "dept") cout << text(desk.addDepartment(a));
        else if (name == "arrive") cout << desk.arrive(a, b);
        else if (name == "emergency") cout << text(desk.emergency(a));
        else if (name == "move") cout << desk.move(a, b);
        else if (name == "leave") cout << text(desk.leave(a));
        else if (name == "next") cout << desk.callNext(a);
        else if (name == "waiting") cout << text(desk.waiting(a));
        else { cout << text(boards[k]->shown); boards[k]->shown.clear(); }
        cout << "\n";
    }
}
