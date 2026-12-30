#include <bits/stdc++.h>
using namespace std;

struct Row {
    string name;
    int marks;
};

// A district server. All you can do with it is next().
class Shard {
    vector<Row> rows;
    size_t at = 0;

public:
    inline static int moved = 0;  // rows moved by all shards together

    Shard(vector<Row> rows) : rows(move(rows)) {}

    // The next row, or nullopt when no row is left.
    optional<Row> next() {
        if (at == rows.size()) return nullopt;
        moved++;
        return rows[at++];
    }
};

class Toppers {
        vector<Shard>& shards;

    public:
        Toppers(vector<Shard>& shards) : shards(shards) {
            // TODO: what do you keep between two pages?
        }

        vector<Row> more(int k) {
            return {};
        }
};

// ---- The program around your class. ----
int main() {
    int q, s;
    cin >> q >> s;
    cin.ignore();
    vector<Shard> shards;
    string line, one;
    for (int i = 0; i < s; i++) {
        getline(cin, line);
        stringstream words(line);
        vector<Row> rows;
        while (words >> one) {
            size_t colon = one.find(':');
            if (colon != string::npos) rows.push_back({one.substr(0, colon), stoi(one.substr(colon + 1))});
        }
        shards.push_back(Shard(rows));
    }

    Toppers toppers(shards);
    for (int i = 1 + s; i < q; i++) {
        int k;
        cin >> one >> k;
        string out;
        for (const auto& [name, marks] : toppers.more(k)) out += (out.empty() ? "" : " ") + name + ":" + to_string(marks);
        cout << (out.empty() ? "-" : out) << "\nmoved " << Shard::moved << "\n";
    }
}
