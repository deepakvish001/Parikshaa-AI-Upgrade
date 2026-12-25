import sys


notes = sys.stdin.read().split()[1:]
print(8 * notes.count("L") + 4 * notes.count("H") + 2 * notes.count("Q") + notes.count("T"))
