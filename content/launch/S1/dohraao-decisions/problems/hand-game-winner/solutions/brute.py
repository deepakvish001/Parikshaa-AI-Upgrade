# Writes out the full table of all 9 pairs of moves, exactly as a referee's card would list them,
# and looks the pair up. No rule is worked out; every case is spelled out by hand.
import sys

data = sys.stdin.read().split()
table = {
    ("R", "R"): "DRAW", ("R", "P"): "SECOND", ("R", "S"): "FIRST",
    ("P", "R"): "FIRST", ("P", "P"): "DRAW", ("P", "S"): "SECOND",
    ("S", "R"): "SECOND", ("S", "P"): "FIRST", ("S", "S"): "DRAW",
}
print(table[(data[0], data[1])])
