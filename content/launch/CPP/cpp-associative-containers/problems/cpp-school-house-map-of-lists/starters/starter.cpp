#include <iostream>
#include <map>
#include <string>
#include <utility>
#include <vector>
using namespace std;

// Write the class Houses here with join, members, leave and board.
class Houses {
public:
    void join(const string& house, int roll) {}
    vector<int> members(const string& house) const { return {}; }
    void leave(const string& house) {}
    vector<pair<string, int>> board() const { return {}; }
};

int main() {
    int q;
    cin >> q;
    Houses school;
    while (q--) {
        int kind;
        cin >> kind;
        if (kind == 4) {
            auto rows = school.board();
            if (rows.empty()) cout << "none";
            for (size_t i = 0; i < rows.size(); i++) cout << (i ? " " : "") << rows[i].first << ':' << rows[i].second;
            cout << '\n';
            continue;
        }
        string house;
        cin >> house;
        if (kind == 1) {
            int roll;
            cin >> roll;
            school.join(house, roll);
        } else if (kind == 2) {
            vector<int> rolls = school.members(house);
            if (rolls.empty()) cout << "none";
            for (size_t i = 0; i < rolls.size(); i++) cout << (i ? " " : "") << rolls[i];
            cout << '\n';
        } else {
            school.leave(house);
        }
    }
    cout << "done\n";
    return 0;
}
