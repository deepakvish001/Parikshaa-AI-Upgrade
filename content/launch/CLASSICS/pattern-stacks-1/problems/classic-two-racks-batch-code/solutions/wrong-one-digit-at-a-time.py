import sys


def main():
    data = sys.stdin.read().split()
    k, a, b = int(data[0]), data[1], data[2]
    i = j = 0
    out = ""
    for need in range(k, 0, -1):
        end_a = min(len(a), len(a) + len(b) - j - need + 1)
        end_b = min(len(b), len(b) + len(a) - i - need + 1)
        top_a = max(a[i:max(i, end_a)], default="")
        top_b = max(b[j:max(j, end_b)], default="")
        if top_a >= top_b:
            out += top_a
            i = a.index(top_a, i) + 1
        else:
            out += top_b
            j = b.index(top_b, j) + 1
    print(out)


main()
