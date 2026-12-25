import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    m, n, limit = data[:3]
    p = data[3:]
    sys.setrecursionlimit(10**6)
    turns = []
    times = [0] * m

    def search(most):
        if 0 not in times:
            return True
        if len(turns) == most:
            return False
        peg = times.index(0)
        for tooth in p:
            t = (peg - tooth) % m
            turns.append(t)
            for x in p:
                times[(x + t) % m] += 1
            if search(most):
                return True
            for x in p:
                times[(x + t) % m] -= 1
            turns.pop()
        return False

    for most in range(1, limit + 1):
        if search(most):
            break
    print(len(turns))
    print(*turns)


main()
