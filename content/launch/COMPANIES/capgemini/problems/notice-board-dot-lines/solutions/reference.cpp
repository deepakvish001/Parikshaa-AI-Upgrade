#include <bits/stdc++.h>
using namespace std;

// Return the finished lines, each exactly width long.
vector<string> formatNotice(const vector<string>& words, int width) {
    vector<string> lines;
    int n = words.size(), start = 0;
    while (start < n) {
        int end = start + 1;
        int length = words[start].size();
        while (end < n && length + 1 + (int)words[end].size() <= width) {
            length += 1 + words[end].size();
            end++;
        }
        int gaps = end - start - 1;
        string text = words[start];
        if (end == n) {
            for (int i = start + 1; i < end; i++) text += "." + words[i];
            text += string(width - text.size(), '.');
        } else if (gaps == 0) {
            int left = (width - length) / 2;
            text = string(left, '.') + words[start] + string(width - length - left, '.');
        } else {
            int dots = width - length + gaps;
            int each = dots / gaps, extra = dots % gaps;
            for (int i = 0; i < gaps; i++) {
                bool more = lines.size() % 2 == 0 ? i < extra : i >= gaps - extra;
                text += string(each + (more ? 1 : 0), '.') + words[start + i + 1];
            }
        }
        lines.push_back(text);  // viz: line
        start = end;
    }
    return lines;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, width;
    cin >> n >> width;
    vector<string> words(n);
    for (auto& w : words) cin >> w;
    for (const string& line : formatNotice(words, width)) cout << line << '\n';
    return 0;
}
