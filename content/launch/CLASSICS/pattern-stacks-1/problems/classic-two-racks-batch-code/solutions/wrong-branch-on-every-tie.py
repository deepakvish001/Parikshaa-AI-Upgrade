import sys


def main():
    sys.setrecursionlimit(5000)
    data = sys.stdin.read().split()
    k, a, b = int(data[0]), data[1], data[2]

    def go(i, j, need):
        if need == 0:
            return ""
        end_a = min(len(a), len(a) + len(b) - j - need + 1)
        end_b = min(len(b), len(b) + len(a) - i - need + 1)
        top_a = max(a[i:max(i, end_a)], default="")
        top_b = max(b[j:max(j, end_b)], default="")
        found = ""
        if top_a >= top_b:
            found = top_a + go(a.index(top_a, i) + 1, j, need - 1)
        if top_b >= top_a:
            found = max(found, top_b + go(i, b.index(top_b, j) + 1, need - 1))
        return found

    print(go(0, 0, k))


main()
