#include <bits/stdc++.h>
using namespace std;

// Return a string with 'Y' or 'N' for each word.
string hiddenWords(const string& banner, const vector<string>& words) {
    vector<vector<int>> where(26);
    for (int i = 0; i < (int)banner.size(); i++) where[banner[i] - 'a'].push_back(i);
    string answer;
    for (const string& word : words) {
        int last = -1;
        char found = 'Y';
        for (char ch : word) {
            const vector<int>& spots = where[ch - 'a'];
            auto it = upper_bound(spots.begin(), spots.end(), last);  // viz: jump
            if (it == spots.end()) {
                found = 'N';
                break;
            }
            last = *it;
        }
        answer += found;
    }
    return answer;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    string banner;
    int q;
    cin >> banner >> q;
    vector<string> words(q);
    for (string& w : words) cin >> w;
    cout << hiddenWords(banner, words) << '\n';
    return 0;
}
