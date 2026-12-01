# The slow way: throw the starter away and rewrite the program from scratch,
# building the whole scoreboard as one text with the newlines typed in by hand.
import sys

data = sys.stdin.read().split()
board = "Runs: " + data[0] + "\n" + "Balls: " + data[1] + "\n"
sys.stdout.write(board)
