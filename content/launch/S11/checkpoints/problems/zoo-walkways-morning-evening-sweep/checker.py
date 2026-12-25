import sys


def no(why):
    print(why)
    sys.exit(1)


def main():
    data = open(sys.argv[1]).read().split()
    expected = open(sys.argv[2]).read().split()
    got = open(sys.argv[3]).read().split()
    n, m = int(data[0]), int(data[1])
    if len(got) != 1:
        no("print exactly one word")
    if got[0] == "-1":
        if expected != ["-1"]:
            no("printed -1, but the shifts can be given")
        return
    s = got[0]
    if len(s) != m or set(s) - {"M", "E"}:
        no("the answer must be m letters M or E")
    near = [[] for _ in range(n + 1)]
    for i in range(m):
        near[int(data[2 + 2 * i])].append(s[i])
        near[int(data[3 + 2 * i])].append(s[i])
    for v in range(1, n + 1):
        if len(near[v]) >= 2 and len(set(near[v])) < 2:
            no(f"enclosure {v} gets only one shift")
    if expected == ["-1"]:
        no("a valid answer where the reference says none exists: the reference is wrong")


main()
