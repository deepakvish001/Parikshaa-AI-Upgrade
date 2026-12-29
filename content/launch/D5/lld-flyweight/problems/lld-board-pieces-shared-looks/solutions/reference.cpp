#include <bits/stdc++.h>
using namespace std;

struct Look {
    const string kind, colour;
    Look(string kind, string colour) : kind(kind), colour(colour) {}
    string draw(int square) const { return colour + "-" + kind + "@" + to_string(square); }
};

struct Artist {
    virtual ~Artist() = default;
    virtual shared_ptr<Look> paint(const string& kind, const string& colour) = 0;
};

class LookBook {
    shared_ptr<Artist> artist;
    map<pair<string, string>, shared_ptr<Look>> looks;

public:
    explicit LookBook(shared_ptr<Artist> artist) : artist(artist) {}
    shared_ptr<Look> look(const string& kind, const string& colour) {
        auto& found = looks[{kind, colour}];
        if (!found) found = artist->paint(kind, colour);
        return found;
    }
};

struct Piece {
    shared_ptr<Look> look;
    int square;
};

class Board {
    shared_ptr<LookBook> book;
    map<string, Piece> pieces;
    map<int, string> squares;

public:
    explicit Board(shared_ptr<LookBook> book) : book(book) {}
    bool place(const string& id, const string& kind, const string& colour, int square) {
        if (pieces.count(id) || squares.count(square)) return false;
        pieces[id] = Piece{book->look(kind, colour), square};
        squares[square] = id;
        return true;
    }
    string move(const string& id, int square) {
        auto it = pieces.find(id);
        if (it == pieces.end()) return "nobody";
        Piece& piece = it->second;
        string result = "moved";
        auto there = squares.find(square);
        if (there != squares.end()) {
            string other = there->second;
            if (pieces[other].look->colour == piece.look->colour) return "blocked";
            pieces.erase(other);
            result = "took " + other;
        }
        squares.erase(piece.square);
        piece.square = square;
        squares[square] = id;
        return result;
    }
    bool promote(const string& id, const string& kind) {
        auto it = pieces.find(id);
        if (it == pieces.end()) return false;
        it->second.look = book->look(kind, it->second.look->colour);
        return true;
    }
    string at(int square) const {
        auto it = squares.find(square);
        return it == squares.end() ? "-" : it->second;
    }
    shared_ptr<Look> lookOf(const string& id) const {
        auto it = pieces.find(id);
        return it == pieces.end() ? nullptr : it->second.look;
    }
};

// ---- The program around your classes. ----
struct NotingArtist : Artist {
    vector<string> notes;
    shared_ptr<Look> paint(const string& kind, const string& colour) override {
        notes.push_back(colour + "-" + kind);
        return make_shared<Look>(kind, colour);
    }
};

string show(const Board& board, const string& id) {
    auto look = board.lookOf(id);
    for (int s = 1; s <= 64 && look; s++)
        if (board.at(s) == id) return look->draw(s);
    return "-";
}

int main() {
    int q, square;
    cin >> q;
    auto artist = make_shared<NotingArtist>();
    auto book = make_shared<LookBook>(artist);
    map<string, shared_ptr<Board>> boards;
    auto board = boards["main"] = make_shared<Board>(book);
    auto yes = [](bool ok) { return string(ok ? "yes" : "no"); };
    while (q--) {
        string name, a, b, c, line;
        cin >> name;
        if (name == "board") {
            cin >> a;
            if (!boards.count(a)) boards[a] = make_shared<Board>(book);
            board = boards[a];
            continue;
        }
        if (name == "place") { cin >> a >> b >> c >> square; line = yes(board->place(a, b, c, square)); }
        else if (name == "move") { cin >> a >> square; line = board->move(a, square); }
        else if (name == "promote") { cin >> a >> b; line = yes(board->promote(a, b)); }
        else if (name == "at") { cin >> square; line = board->at(square); }
        else if (name == "show") { cin >> a; line = show(*board, a); }
        else if (name == "same") { cin >> a >> b; line = yes(board->lookOf(a) && board->lookOf(a) == board->lookOf(b)); }
        else {
            for (const auto& note : artist->notes) line += (line.empty() ? "" : " ") + note;
            if (line.empty()) line = "-";
        }
        cout << line << "\n";
    }
}
