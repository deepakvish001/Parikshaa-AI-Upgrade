#include <bits/stdc++.h>
using namespace std;

// Return {box number, boxes directly inside}.
pair<int, int> busiestBox(const string& log) {
    vector<int> held = {0}, open;
    for (char c : log) {
        if (c == '(') {
            if (!open.empty()) held[open.back()]++;
            held.push_back(0);  // viz: open
            open.push_back((int)held.size() - 1);
        } else {
            open.pop_back();
        }
    }
    int best = 1;
    for (int box = 2; box < (int)held.size(); box++)
        if (held[box] > held[best]) best = box;
    return {best, held[best]};
}

int main() {
    string log;
    cin >> log;
    auto [box, inside] = busiestBox(log);
    cout << box << ' ' << inside << '\n';
    return 0;
}
