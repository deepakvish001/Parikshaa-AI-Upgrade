#include <bits/stdc++.h>
using namespace std;

struct Row {
    int id, price;
};

struct Page {
    vector<int> ids;
    optional<string> next_cursor;  // nullopt when no row comes after this page
};

Page page(const vector<Row>& rows, int size, const optional<string>& cursor) {
    // TODO: the ids of this page, and the cursor for the next one
    return {{}, nullopt};
}

// ---- The program around your function. ----
int main() {
    int q, size;
    cin >> q >> size;
    vector<Row> table;
    map<string, optional<string>> cursors;
    for (int i = 1; i < q; i++) {
        string word, reader;
        int id, price;
        cin >> word;
        if (word == "add") {
            cin >> id >> price;
            table.push_back({id, price});
        } else if (word == "del") {
            cin >> id;
            table.erase(find_if(table.begin(), table.end(), [&](const Row& row) { return row.id == id; }));
        } else {
            cin >> reader;
            if (word == "first") cursors[reader] = nullopt;
            else if (!cursors[reader]) continue;
            auto [ids, after] = page(table, size, cursors[reader]);
            if (after && after->size() > 40) {
                cout << "bad cursor\n";
                after = nullopt;
            }
            cursors[reader] = after;
            cout << reader;
            for (int shown : ids) cout << " " << shown;
            cout << (ids.empty() ? " -" : "") << (after ? " more\n" : " end\n");
        }
    }
}
