#include <bits/stdc++.h>
using namespace std;

// Return the lines of the poster, each exactly width characters, dots as spaces.
vector<string> justify(const vector<string>& words, int width) {
    vector<string> lines;
    int n = words.size(), start = 0, letters = 0;
    auto build = [&](int end, bool last) {
        int gaps = end - start - 1;
        string text = words[start];
        if (last || gaps == 0) {
            for (int k = start + 1; k < end; k++) text += "." + words[k];
            text.append(width - text.size(), '.');
        } else {
            int each = (width - letters) / gaps, extra = (width - letters) % gaps;
            for (int k = 0; k < gaps; k++) {
                text.append(each + (k == 0 ? extra : 0), '.');
                text += words[start + 1 + k];
            }
        }
        lines.push_back(text);
    };
    for (int i = 0; i < n; i++) {
        if (letters + (int)words[i].size() + (i - start) > width) {
            build(i, false);
            start = i;
            letters = 0;
        }
        letters += words[i].size();  // viz: take
    }
    build(n, true);
    return lines;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, width;
    cin >> n >> width;
    vector<string> words(n);
    for (string& w : words) cin >> w;
    for (const string& line : justify(words, width)) cout << line << '\n';
    return 0;
}
