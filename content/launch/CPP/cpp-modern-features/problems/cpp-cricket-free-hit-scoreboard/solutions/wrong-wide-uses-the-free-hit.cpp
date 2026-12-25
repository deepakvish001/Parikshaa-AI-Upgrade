#include <iostream>
#include <optional>
#include <string>
#include <tuple>
#include <utility>
#include <variant>
using namespace std;

struct Run { int runs; };
struct Wide { int runs; };
struct NoBall { int runs; };
struct Out {};
using Ball = variant<Run, Wide, NoBall, Out>;
using Over = tuple<int, int, int, int>;
enum class Delivery { Legal, Extra };

class Scoreboard {
    int limit;
    int score = 0, wickets = 0, legal = 0;
    int striker = 1, other = 2;
    bool freeHit = false;

    void runs(int extra, int r) {
        score += extra + r;
        if (r % 2 == 1) swap(striker, other);
    }

    struct Play {
        Scoreboard& s;
        Delivery operator()(const Run& b) const {
            s.runs(0, b.runs);
            s.freeHit = false;
            return Delivery::Legal;
        }
        Delivery operator()(const Wide& b) const {
            s.runs(1, b.runs);
            s.freeHit = false;
            return Delivery::Extra;
        }
        Delivery operator()(const NoBall& b) const {
            s.runs(1, b.runs);
            s.freeHit = true;
            return Delivery::Extra;
        }
        Delivery operator()(const Out&) const {
            if (!s.freeHit) {
                s.wickets++;
                s.striker = s.wickets + 2;
            }
            s.freeHit = false;
            return Delivery::Legal;
        }
    };

public:
    Scoreboard(int limit) : limit(limit) {}

    optional<Over> bowl(const Ball& ball) {
        if (closed()) return nullopt;
        if (visit(Play{*this}, ball) == Delivery::Extra) return nullopt;
        legal++;
        if (legal % 6 != 0 || closed()) return nullopt;
        swap(striker, other);
        return Over{legal / 6, score, wickets, striker};
    }

    bool closed() const { return wickets == limit; }

    tuple<int, int, int, int> result() const { return {score, wickets, legal, striker}; }
};

int main() {
    int limit, q;
    cin >> limit >> q;
    Scoreboard board(limit);
    while (q--) {
        string c;
        cin >> c;
        Ball ball = Out{};
        if (c != "out") {
            int r;
            cin >> r;
            if (c == "run") ball = Run{r};
            else if (c == "wide") ball = Wide{r};
            else ball = NoBall{r};
        }
        if (auto over = board.bowl(ball)) {
            auto [k, score, wickets, striker] = *over;
            cout << "over " << k << ": " << score << '/' << wickets << ", " << striker << " on strike\n";
        }
    }
    auto [score, wickets, legal, striker] = board.result();
    cout << score << '/' << wickets << " in " << legal / 6 << '.' << legal % 6 << ", ";
    if (board.closed()) cout << "closed\n";
    else cout << striker << " on strike\n";
}
