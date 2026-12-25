#include <cstdint>
#include <deque>
#include <iostream>
#include <string>
#include <string_view>
#include <vector>
using namespace std;

// Write trimmed and fields here.
string_view trimmed(string_view s) { return s; }
vector<string_view> fields(string_view line) { return {line}; }

bool inside(string_view part, const string& line) {
    auto p = reinterpret_cast<uintptr_t>(part.data());
    auto from = reinterpret_cast<uintptr_t>(line.data());
    return p >= from && p + part.size() <= from + line.size();
}

int main() {
    int q;
    cin >> q;
    deque<string> lines;
    vector<vector<string_view>> boards;
    while (q--) {
        string c;
        cin >> c;
        if (c == "add") {
            lines.emplace_back();
            cin >> lines.back();
            boards.push_back(fields(lines.back()));
            for (string_view part : boards.back()) {
                if (!inside(part, lines.back())) {
                    cout << "copy\n";
                    return 0;
                }
            }
            cout << boards.back().size() << '\n';
        } else if (c == "show") {
            size_t b, k;
            cin >> b >> k;
            if (k > boards[b - 1].size()) cout << "missing\n";
            else cout << '[' << boards[b - 1][k - 1] << "]\n";
        } else {
            size_t b, k, d, m;
            cin >> b >> k >> d >> m;
            bool same = k <= boards[b - 1].size() && m <= boards[d - 1].size() && boards[b - 1][k - 1] == boards[d - 1][m - 1];
            cout << (same ? "yes" : "no") << '\n';
        }
    }
}
