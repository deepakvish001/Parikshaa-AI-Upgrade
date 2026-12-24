import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, m, k = data[:3]
    lit = set(data[3:3 + k])
    rest = data[3 + k:]
    counts = [k]
    while True:
        new = set()
        for i in range(m):
            a, b = rest[2 * i], rest[2 * i + 1]
            if a in lit and b not in lit:
                new.add(b)
            if b in lit and a not in lit:
                new.add(a)
        if not new:
            break
        lit |= new
        counts.append(len(new))
    print(*counts)
    print(n - len(lit))


main()
