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
    vector<int> cuts;
    vector<Shard*> shards;
    unordered_map<string, int> scores;

    // The number of the shard for this score.
    int home(int score) {
        return upper_bound(cuts.begin(), cuts.end(), score) - cuts.begin() - 1;
    }

    // How many entries stand on the shards above this one.
    int before(int home) {
        return accumulate(shards.begin() + home + 1, shards.end(), 0, [](int sum, Shard* shard) { return sum + shard->size(); });
    }

    // Up to count entries of the whole board from position start on.
    vector<Entry> window(int start, int count) {
        vector<Entry> found;
        for (int i = shards.size() - 1; i >= 0 && (int)found.size() < count; i--) {
            if (start >= shards[i]->size()) {
                start -= shards[i]->size();
                continue;
            }
            for (const Entry& entry : shards[i]->read(start, count - found.size())) found.push_back(entry);
            start = 0;
        }
        return found;
    }

public:
    Board(const vector<int>& cuts, const vector<Shard*>& shards) : cuts(cuts), shards(shards) {}

    void setScore(const string& player, int score) {
        auto it = scores.find(player);
        if (it != scores.end()) shards[home(it->second)]->drop(player, it->second);
        shards[home(score)]->put(player, score);
        scores[player] = score;
    }

    // nullopt for an unknown player.
    optional<int> rank(const string& player) {
        if (!scores.count(player)) return nullopt;
        int score = scores[player], shard = home(score);
        return 1 + before(shard) + shards[shard]->higher(score);
    }

    vector<Entry> top(int n) {
        return window(0, n);
    }

    vector<Entry> around(const string& player, int n) {
        if (!scores.count(player)) return {};
        int score = scores[player], shard = home(score);
        int position = before(shard) + shards[shard]->place(player, score);
        int first = max(0, position - n);
        return window(first, position + n + 1 - first);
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
