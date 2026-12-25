import sys
from itertools import product


def main():
    data = list(map(int, sys.stdin.read().split()))
    m, length, p = data[0], data[1], data[2]
    shared = set()
    for i in range(p):
        u, v = data[3 + 2 * i] - 1, data[4 + 2 * i] - 1
        shared.add((u, v))
        shared.add((v, u))
    seen = set()
    films = 0
    for word in product(range(m), repeat=length):
        if word in seen:
            continue
        films += 1
        seen.add(word)
        todo = [word]
        while todo:
            now = todo.pop()
            for i in range(length - 1):
                a, b = now[i], now[i + 1]
                if a != b and (a, b) not in shared:
                    nxt = now[:i] + (b, a) + now[i + 2 :]
                    if nxt not in seen:
                        seen.add(nxt)
                        todo.append(nxt)
    print(films % 1000000007)


main()
