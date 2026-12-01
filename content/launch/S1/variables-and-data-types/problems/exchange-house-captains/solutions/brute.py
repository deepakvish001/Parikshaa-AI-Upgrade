# Keeps the captains in a list in board order and builds the new order by hand.
import sys

data = sys.stdin.read().split()
board = [data[0], data[1]]          # board[0] is Red, board[1] is Blue
new_board = [board[1], board[0]]    # each captain moves to the other house
lines = ["Red: " + new_board[0], "Blue: " + new_board[1]]
sys.stdout.write("\n".join(lines) + "\n")
