#include <bits/stdc++.h>
using namespace std;

struct Row {
    int id, price;
};

struct Page {
    vector<int> ids;
    optional<string> next_cursor;  // nullopt when no row comes after this page
};

// The order of the list: the higher price first, then the smaller id.
bool before(const Row& a, const Row& b) {
    return a.price != b.price ? a.price > b.price : a.id < b.id;
}

Page page(const vector<Row>& rows, int size, const optional<string>& cursor) {
    vector<Row> order;
    if (cursor) {
        size_t colon = cursor->find(':');
        Row last{stoi(cursor->substr(colon + 1)), stoi(cursor->substr(0, colon))};
        copy_if(rows.begin(), rows.end(), back_inserter(order), [&](const Row& row) { return before(last, row); });
    } else {
        order = rows;
    }
    sort(order.begin(), order.end(), before);
    bool more = (int)order.size() > size;
    if (more) order.resize(size);
    Page out;
    for (const Row& row : order) out.ids.push_back(row.id);
    if (more) out.next_cursor = to_string(order.back().price) + ":" + to_string(order.back().id);
    return out;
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
