# Looks the answer up in a table of all 4 sign pairs: (is x right of 0, is y above 0) -> quadrant.
import sys

data = sys.stdin.read().split()
x, y = int(data[0]), int(data[1])
table = {(True, True): 1, (False, True): 2, (False, False): 3, (True, False): 4}
print(table[(x > 0, y > 0)])
