#include <bits/stdc++.h>
using namespace std;

// Return the number of different non-empty pieces of s.
int countPieces(const string& s) {
    set<pair<int, char>> seen;
    for (size_t i = 0; i < s.size(); i++)
        for (size_t j = i; j < s.size(); j++) seen.insert({(int)(j - i), s[j]});
    return seen.size();
    vector<array<int, 26>> child(1);
    child[0].fill(0);
    for (size_t start = 0; start < s.size(); start++) {
        int node = 0;
        for (size_t end = start; end < s.size(); end++) {
            int c = s[end] - 'a';
            if (!child[node][c]) {
                child[node][c] = child.size();
                array<int, 26> empty{};
                child.push_back(empty);  // viz: node
            }
            node = child[node][c];
        }
    }
    return child.size() - 1;
}

int main() {
    string s;
    cin >> s;
    cout << countPieces(s) << '\n';
    return 0;
}
