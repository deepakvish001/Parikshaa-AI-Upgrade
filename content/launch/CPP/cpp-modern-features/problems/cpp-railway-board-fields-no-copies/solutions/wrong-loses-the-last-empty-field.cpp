#include <cstdint>
#include <deque>
#include <iostream>
#include <string>
#include <string_view>
#include <vector>
using namespace std;

string_view trimmed(string_view s) {
    size_t first = s.find_first_not_of('_');
    if (first == string_view::npos) return s.substr(0, 0);
    size_t last = s.find_last_not_of('_');
    return s.substr(first, last - first + 1);
}

vector<string_view> fields(string_view line) {
    vector<string_view> out;
    size_t start = 0;
    while (start < line.size()) {
        size_t bar = line.find('|', start);
        if (bar == string_view::npos) break;
        out.push_back(trimmed(line.substr(start, bar - start)));
        start = bar + 1;
    }
    if (start < line.size()) out.push_back(trimmed(line.substr(start)));
    return out;
}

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
