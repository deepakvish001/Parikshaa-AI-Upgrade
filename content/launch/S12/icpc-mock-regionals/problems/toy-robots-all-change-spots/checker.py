import sys


def fail(why):
    print(why)
    sys.exit(1)


def main():
    data = open(sys.argv[1]).read().split()
    expected = open(sys.argv[2]).read().split("\n")
    got = [line.split() for line in open(sys.argv[3]).read().split("\n") if line.strip()]
    expected = [line.split() for line in expected if line.strip()]
    t = int(data[0])
    if len(got) != t:
        fail("wrong number of lines")
    for c in range(t):
        n, k = int(data[1 + 2 * c]), int(data[2 + 2 * c])
        possible = expected[c] != ["-1"]
        if got[c] == ["-1"]:
            if possible:
                fail(f"case {c + 1}: an arrangement exists")
            continue
        if len(got[c]) != n:
            fail(f"case {c + 1}: expected {n} numbers")
        seen = [False] * (n + 1)
        total = 0
        for i, word in enumerate(got[c], 1):
            if not word.isdigit() or len(word) > 7 or not 1 <= int(word) <= n:
                fail(f"case {c + 1}: spot out of range")
            v = int(word)
            if seen[v]:
                fail(f"case {c + 1}: a spot is used twice")
            if v == i:
                fail(f"case {c + 1}: a robot stays on its spot")
            seen[v] = True
            total += abs(v - i)
        if total != k:
            fail(f"case {c + 1}: the steps are {total}, not {k}")
        if not possible:
            fail(f"case {c + 1}: the reference says there is no arrangement, check the reference")


main()
