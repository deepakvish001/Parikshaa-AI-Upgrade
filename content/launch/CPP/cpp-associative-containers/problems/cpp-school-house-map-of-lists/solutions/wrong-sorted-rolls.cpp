#include <iostream>
#include <map>
#include <string>
#include <utility>
#include <vector>
using namespace std;

class Houses {
    map<string, vector<int>> lists;

public:
    void join(const string& house, int roll) {
        lists[house].push_back(roll);
    }
    vector<int> members(const string& house) const {
        auto it = lists.find(house);
        if (it == lists.end()) return {};
        vector<int> copy = it->second;
        for (size_t i = 1; i < copy.size(); i++)
            for (size_t j = i; j > 0 && copy[j] < copy[j - 1]; j--) {
                int t = copy[j];
                copy[j] = copy[j - 1];
                copy[j - 1] = t;
            }
        return copy;
    }
    void leave(const string& house) {
        auto it = lists.find(house);
        if (it == lists.end()) return;
        it->second.pop_back();
        if (it->second.empty()) lists.erase(it);
    }
    vector<pair<string, int>> board() const {
        vector<pair<string, int>> out;
        for (const auto& entry : lists) out.push_back({entry.first, (int)entry.second.size()});
        return out;
    }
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
