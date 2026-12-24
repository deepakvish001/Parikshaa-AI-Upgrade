#include <bits/stdc++.h>
using namespace std;

// Return the badge numbers in roll call order.
vector<int> noteOrder(const string& note) {
    vector<int> order;
    vector<pair<int, int>> stack;
    size_t i = 0, size = note.size();
    while (i < size) {
        char c = note[i];
        if (isdigit((unsigned char)c)) {
            int value = 0;
            while (i < size && isdigit((unsigned char)note[i])) value = value * 10 + (note[i++] - '0');
            stack.push_back({value, 0});
            continue;
        }
        if (c == '(' && note[i + 1] == ')') {
            order.push_back(stack.back().first);
            stack.back().second = 1;
            i += 2;
            continue;
        }
        if (c == ')') {
            auto [value, groups] = stack.back();
            stack.pop_back();
            if (groups == 0) order.push_back(value);  // viz: leaf
            if (++stack.back().second == 1) {
                order.push_back(stack.back().first);  // viz: call
            }
        }
        i++;
    }
    if (stack[0].second == 0) order.push_back(stack[0].first);
    return order;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    string note;
    cin >> note;
    vector<int> order = noteOrder(note);
    for (size_t i = 0; i < order.size(); i++) cout << (i ? " " : "") << order[i];
    cout << '\n';
    return 0;
}
