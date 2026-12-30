#include <bits/stdc++.h>
using namespace std;

// One entry of the board. The order of the board: higher score first, then the name.
struct Entry {
    string player;
    int score;

    bool operator<(const Entry& other) const {
        return score != other.score ? score > other.score : player < other.player;
    }
};

// Given: one shard. It knows only its own entries.
class Shard {
    vector<Entry> rows;  // in the order of the board

public:
    int returned = 0;  // entries that read gave out

    void put(const string& player, int score) {
        rows.insert(rows.begin() + place(player, score), {player, score});
    }

    void drop(const string& player, int score) {
        size_t i = place(player, score);
        if (i == rows.size() || rows[i].player != player || rows[i].score != score) throw invalid_argument("no such entry");
        rows.erase(rows.begin() + i);
    }

    int size() const {
        return rows.size();
    }

    int higher(int score) const {
        return place("", score);
    }

    int place(const string& player, int score) const {
        return lower_bound(rows.begin(), rows.end(), Entry{player, score}) - rows.begin();
    }

    vector<Entry> read(int start, int count) {
        int from = min(max(0, start), size());
        int length = min(max(0, count), size() - from);
        returned += length;
        return {rows.begin() + from, rows.begin() + from + length};
    }
};

class Board {
public:
    Board(const vector<int>& cuts, const vector<Shard*>& shards) {
        // TODO: keep what you need
    }

    void setScore(const string& player, int score) {
    }

    // nullopt for an unknown player.
    optional<int> rank(const string& player) {
        return nullopt;
    }

    vector<Entry> top(int n) {
        return {};
    }

    vector<Entry> around(const string& player, int n) {
        return {};
    }
};

// ---- The program around your class. ----
string text(const vector<Entry>& found) {
    string line;
    for (const Entry& entry : found) line += (line.empty() ? "" : " ") + entry.player + ":" + to_string(entry.score);
    return line.empty() ? "none" : line;
}

int main() {
    int q;
    string line;
    cin >> q >> ws;
    getline(cin, line);
    istringstream numbers(line);
    vector<int> cuts;
    for (int cut; numbers >> cut;) cuts.push_back(cut);
    vector<Shard> shards(cuts.size());
    vector<Shard*> given;
    for (Shard& shard : shards) given.push_back(&shard);
    Board board(cuts, given);
    for (int i = 1; i < q; i++) {
        string kind, player;
        int n = 0;
        cin >> kind;
        if (kind == "set") {
            cin >> player >> n;
            board.setScore(player, n);
            continue;
        }
        if (kind == "sizes") {
            for (size_t j = 0; j < shards.size(); j++) cout << (j ? " " : "") << shards[j].size();
            cout << "\n";
            continue;
        }
        for (Shard& shard : shards) shard.returned = 0;
        int allowed = 0;
        string answer;
        if (kind == "rank") {
            cin >> player;
            optional<int> found = board.rank(player);
            answer = found ? to_string(*found) : "none";
        } else if (kind == "top") {
            cin >> n;
            allowed = n;
            answer = text(board.top(n));
        } else {
            cin >> player >> n;
            allowed = 2 * n + 1;
            answer = text(board.around(player, n));
        }
        int returned = 0;
        for (Shard& shard : shards) returned += shard.returned;
        cout << (returned > allowed ? "read too much" : answer) << "\n";
    }
}
