import sys


def main():
    data = sys.stdin.read().split()
    v = [int(x) for x in data[1:]]
    seen = {}

    def visit(i, total):
        if i == len(v):
            seen[total] = seen.get(total, 0) + 1
            return
        visit(i + 1, total)
        visit(i + 1, total + v[i])

    visit(0, 0)
    print(sum(1 for t, k in seen.items() if t > 0 and k == 1))


main()
