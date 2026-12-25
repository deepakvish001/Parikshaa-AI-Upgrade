import sys


def main():
    data = sys.stdin.read().split()
    count = [0] * 10
    for length in range(1, 10):
        for order in itertools.permutations(range(9), length):
            seen = set()
            ok = True
            previous = None
            for dot in order:
                if previous is not None:
                    r1, c1 = divmod(previous, 3)
                    r2, c2 = divmod(dot, 3)
                    if (r1 + r2) % 2 == 0 and (c1 + c2) % 2 == 0 and (r1 + r2) // 2 * 3 + (c1 + c2) // 2 not in seen:
                        ok = False
                        break
                seen.add(dot)
                previous = dot
            if ok:
                count[length] += 1
    for i in range(int(data[0])):
        m, n = int(data[1 + 2 * i]), int(data[2 + 2 * i])
        print(sum(count[m:n + 1]))


import itertools
main()
