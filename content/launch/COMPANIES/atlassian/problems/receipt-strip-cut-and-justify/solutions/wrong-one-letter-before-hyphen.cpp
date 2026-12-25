#include <bits/stdc++.h>
using namespace std;

static string justify(int w, const vector<string>& pieces) {
    int gaps = pieces.size() - 1, letters = 0;
    for (const auto& p : pieces) letters += p.size();
    string text = pieces[0];
    if (gaps == 0) return text + string(w - letters, '.');
    int base = (w - letters) / gaps, extra = (w - letters) % gaps;
    for (int i = 0; i < gaps; i++) {
        text += string(base + (i < extra ? 1 : 0), '.');
        text += pieces[i + 1];
    }
    return text;
}
// Return the lines, each exactly w characters.
vector<string> printStrip(int w, const vector<string>& words) {
    vector<string> lines, pieces;
    int used = 0;
    for (const auto& word : words) {
        int start = 0;
        while (true) {
            int rest = (int)word.size() - start;
            int need = pieces.empty() ? rest : used + 1 + rest;
            if (need <= w) {
                pieces.push_back(word.substr(start));  // viz: place
                used = need;
                break;
            }
            int room = pieces.empty() ? w : w - used - 1;
            if (room >= 2) {
                pieces.push_back(word.substr(start, room - 1) + "-");  // viz: cut
                start += room - 1;
                used = w;
            }
            lines.push_back(justify(w, pieces));
            pieces.clear();
            used = 0;
        }
    }
    string text = pieces[0];
    for (size_t i = 1; i < pieces.size(); i++) text += "." + pieces[i];
    text += string(w - text.size(), '.');
    lines.push_back(text);
    return lines;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, w;
    cin >> n >> w;
    vector<string> words(n);
    for (auto& s : words) cin >> s;
    for (const auto& l : printStrip(w, words)) cout << l << '\n';
    return 0;
}
