#include <bits/stdc++.h>
using namespace std;

class RideSearch {
    unordered_map<string, int> rides;
    unordered_map<string, vector<string>> best;

public:
    int ride(const string& place) {
        int total = ++rides[place];
        for (size_t end = 1; end <= place.size(); end++) {
            vector<string>& top = best[place.substr(0, end)];
            auto it = std::find(top.begin(), top.end(), place);
            if (it != top.end()) top.erase(it);
            size_t at = 0;
            while (at < top.size() && rides[top[at]] >= total) at++;
            top.insert(top.begin() + at, place);
            if (top.size() > 3) top.pop_back();
        }
        return total;  // viz: ride
    }
    vector<string> suggest(const string& prefix) {
        auto it = best.find(prefix);
        vector<string> found = it == best.end() ? vector<string>() : it->second;
        return found;  // viz: ask
    }
};

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int q;
    cin >> q;
    RideSearch search;
    while (q--) {
        char op;
        string word;
        cin >> op >> word;
        if (op == 'R') {
            cout << search.ride(word) << '\n';
        } else {
            vector<string> found = search.suggest(word);
            if (found.empty()) cout << '-';
            for (size_t i = 0; i < found.size(); i++) cout << (i ? " " : "") << found[i];
            cout << '\n';
        }
    }
    return 0;
}
