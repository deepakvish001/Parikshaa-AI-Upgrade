import sys
from itertools import permutations


def main():
    data = sys.stdin.read().split()
    n = int(data[0])
    start = "".join(data[1:])
    seen = {start}
    todo = [start]
    for table in todo:
        for x, y, z in permutations(range(n), 3):
            if x < y and x < z and table[x * n + y] == table[y * n + z] == table[z * n + x] == "1":
                new = list(table)
                for p, q in ((x, y), (y, z), (z, x)):
                    new[p * n + q], new[q * n + p] = "0", "1"
                new = "".join(new)
                if new not in seen:
                    seen.add(new)
                    todo.append(new)
    best = min(seen)
    for i in range(n):
        print(best[i * n:i * n + n])


main()
