import sys


def fail(why):
    print(why)
    sys.exit(1)


def main():
    data = list(map(int, open(sys.argv[1]).read().split()))
    n, m = data[0], data[1]

    def unhappy(text):
        seen = [0] * (n + 1)
        degree = [0] * (n + 1)
        for i in range(m):
            bit = 1 if text[i] == "R" else 2
            for v in (data[2 + 2 * i], data[3 + 2 * i]):
                seen[v] |= bit
                degree[v] += 1
        return sum(1 for v in range(1, n + 1) if degree[v] >= 2 and seen[v] != 3)

    got = open(sys.argv[3]).read().split()
    want = open(sys.argv[2]).read().split()
    if len(got) != 1 or len(got[0]) != m or set(got[0]) - {"R", "W"}:
        fail("one string of m letters R and W expected")
    a, b = unhappy(got[0]), unhappy(want[0])
    if a > b:
        fail(f"{a} unhappy keepers, {b} is possible")
    if a < b:
        fail("better than the reference: the reference is wrong")


main()
