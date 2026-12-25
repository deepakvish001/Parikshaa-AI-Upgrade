#include <bits/stdc++.h>
using namespace std;

// words are the codes; return a string of 0 and 1, one for each letter of stream.
string streamHits(const vector<string>& words, const string& stream) {
    vector<array<int, 26>> child(1);
    vector<bool> ends(1, false);
    child[0].fill(0);
    for (const string& word : words) {
        int node = 0;
        for (int i = (int)word.size() - 1; i >= 0; i--) {
            int c = word[i] - 'a';
            if (!child[node][c]) {
                child[node][c] = child.size();
                child.push_back({});
                ends.push_back(false);
            }
            node = child[node][c];
        }
        ends[node] = true;  // viz: add
    }
    string marks;
    for (int i = 0; i < (int)stream.size(); i++) {
        int node = 0;
        char hit = '0';
        for (int j = i; j >= 0; j--) {
            node = child[node][stream[j] - 'a'];
            if (!node) break;
            if (ends[node]) { hit = '1'; break; }
        }
        marks += hit;  // viz: letter
    }
    return marks;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int w;
    cin >> w;
    vector<string> words(w);
    for (auto& word : words) cin >> word;
    string stream;
    cin >> stream;
    cout << streamHits(words, stream) << '\n';
    return 0;
}
