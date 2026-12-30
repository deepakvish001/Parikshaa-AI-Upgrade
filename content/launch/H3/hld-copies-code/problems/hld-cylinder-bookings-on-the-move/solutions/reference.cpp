#include <bits/stdc++.h>
using namespace std;

// A row of a page: the change with this number wrote this value.
struct Row {
    int key, number, value;
};

// A row as rows() gives it.
struct Booking {
    int key, value;
};

class NewServer {
    // The newest change known of a key. A delete has no value.
    struct News {
        int number = 0;
        optional<int> value;
    };

    int start;
    map<int, News> news;
    set<int> arrived;  // numbers brought by change()

    void keep(int number, int key, optional<int> value) {
        News& known = news[key];
        if (number > known.number) known = {number, value};
    }

public:
    NewServer(int start) : start(start) {}

    void page(const vector<Row>& rows) {
        for (const auto& [key, number, value] : rows) keep(number, key, value);
    }

    void change(int number, int key, optional<int> value) {
        arrived.insert(number);
        keep(number, key, value);
    }

    vector<int> missing(int last) {
        vector<int> gone;
        for (int n = start + 1; n <= last; n++)
            if (!arrived.count(n)) gone.push_back(n);
        return gone;
    }

    vector<Booking> rows() {
        vector<Booking> result;
        for (const auto& [key, known] : news)
            if (known.value) result.push_back({key, *known.value});
        return result;
    }
};

// ---- The program around your class. ----
int main() {
    map<int, Row> old;                     // the rows of the old server
    vector<pair<int, optional<int>>> log;  // all changes: key and value
    optional<NewServer> fresh;
    bool moved = false, ended = false;
    vector<vector<Row>> pages;
    set<int> landed;
    int q, cursor = 0;
    cin >> q;
    while (q-- > 0) {
        string kind;
        int n;
        cin >> kind;
        if (kind == "put" || kind == "del") {
            optional<int> value;
            cin >> n;
            if (kind == "put") cin >> value.emplace();
            log.push_back({n, value});
            if (moved) fresh->change(log.size(), n, value);
            else if (value) old[n] = {n, (int)log.size(), *value};
            else old.erase(n);
        } else if (kind == "start") {
            fresh.emplace((int)log.size());
        } else if (kind == "read") {
            cin >> n;
            vector<Row> page;
            for (auto r = old.upper_bound(cursor); r != old.end() && (int)page.size() < n; r++) page.push_back(r->second);
            if (!page.empty()) cursor = page.back().key;
            if ((int)page.size() < n) ended = true;
            pages.push_back(page);
        } else if (kind == "land") {
            cin >> n;
            landed.insert(n);
            fresh->page(pages[n - 1]);
        } else if (kind == "send") {
            cin >> n;
            fresh->change(n, log[n - 1].first, log[n - 1].second);
        } else if (kind == "switch") {
            if (!ended || landed.size() < pages.size()) {
                cout << "copy not done\n";
                continue;
            }
            vector<int> gone = fresh->missing(log.size());
            moved = gone.empty();
            cout << (moved ? "switched" : "missing");
            for (int number : gone) cout << " " << number;
            cout << "\n";
        } else {
            vector<Booking> rows;
            if (moved) rows = fresh->rows();
            else for (const auto& [key, row] : old) rows.push_back({key, row.value});
            string line;
            for (const auto& [key, value] : rows) line += (line.empty() ? "" : " ") + to_string(key) + "=" + to_string(value);
            cout << (line.empty() ? "-" : line) << "\n";
        }
    }
}
