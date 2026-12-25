import sys


def fair_lots(m, a):
    # Return the number of runs whose total mod m equals the remainder of one of their crates.
    seen = [0] * m
    seen[0] = 1
    saved = [[0] * m for _ in range(m)]
    here = total = 0
    for i, weight in enumerate(a):
        v = weight % m
        saved[v] = [x + y for x, y in zip(saved[v], seen)]
        here = (here + v) % m
        total += sum(saved[u][(here - u) % m] for u in range(m))  # viz: end
        seen[here] += 1
    return total


def main():
    data = list(map(int, sys.stdin.buffer.read().split()))
    print(fair_lots(data[1], data[2:]))


main()
