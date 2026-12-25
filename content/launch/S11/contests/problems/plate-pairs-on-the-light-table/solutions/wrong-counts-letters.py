import sys
from collections import Counter

s = sys.stdin.readline().strip()
moves = sum(v // 2 for v in Counter(s).values())
print("Tara" if moves % 2 else "Kabir", len(s) - 2 * moves)
