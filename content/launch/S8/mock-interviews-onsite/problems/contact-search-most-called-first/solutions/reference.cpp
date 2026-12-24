#include <bits/stdc++.h>
using namespace std;

// ops: {kind, word}. Return the suggestions of the F events.
vector<string> contactSearch(const vector<pair<char, string>>& ops) {
    unordered_map<string, int> calls;
    unordered_map<string, pair<int, string>> best;
    vector<string> out;
    for (auto& [kind, word] : ops) {
        if (kind == 'C') {
            pair<int, string> rank = {-(++calls[word]), word};
            for (size_t i = 1; i <= word.size(); i++) {
                auto [it, added] = best.try_emplace(word.substr(0, i), rank);
                if (!added && rank < it->second) it->second = rank;
            }
        } else {
            auto it = best.find(word);
            out.push_back(it == best.end() ? "-" : it->second.second);
        }  // viz: event
    }
    return out;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int q;
    cin >> q;
    vector<pair<char, string>> ops(q);
    for (auto& op : ops) cin >> op.first >> op.second;
    for (const string& s : contactSearch(ops)) cout << s << ' ';
    cout << '\n';
    return 0;
}
