import sys


def main():
    words = sys.stdin.read().split()
    n, s, m = int(words[0]), int(words[1]), int(words[2])
    cans = [int(w) for w in words[3:3 + n]]
    rest = words[3 + n:]
    stations = [(rest[2 * i], int(rest[2 * i + 1])) for i in range(s)]
    passed = [0] * s
    dead = [False] * (s + 1)
    pulled = 0

    def get(i):
        nonlocal pulled
        if i == 0:
            if pulled == n:
                return None
            pulled += 1
            return cans[pulled - 1]
        name, x = stations[i - 1]
        if dead[i]:
            return None
        while True:
            if name == "first" and passed[i - 1] == x:
                dead[i] = True
                return None
            can = get(i - 1)
            if can is None:
                dead[i] = True
                return None
            if name == "add":
                return can + x
            if name == "over":
                if can > x:
                    return can
                continue
            passed[i - 1] += 1
            if name == "first" or passed[i - 1] % x == 0:
                return can

    for _ in range(m):
        can = get(s)
        print(-1 if can is None else can, pulled)


main()
