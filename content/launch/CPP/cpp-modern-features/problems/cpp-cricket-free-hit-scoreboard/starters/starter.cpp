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

// Write the class Scoreboard here.
class Scoreboard {
public:
    Scoreboard(int limit) {}
    optional<Over> bowl(const Ball& ball) { return nullopt; }
    bool closed() const { return false; }
    tuple<int, int, int, int> result() const { return {0, 0, 0, 1}; }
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
