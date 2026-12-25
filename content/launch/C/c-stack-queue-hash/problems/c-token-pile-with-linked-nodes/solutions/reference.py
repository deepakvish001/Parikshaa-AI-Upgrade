import sys


def main():
    d = sys.stdin.read().split()
    q = int(d[0])
    s = [[], []]
    i = 1
    for _ in range(q):
        op, p = d[i], int(d[i + 1]) - 1
        i += 2
        if op == "1":
            s[p].append(d[i])
            i += 1
            print(len(s[0]), len(s[1]))
        elif not s[p]:
            print("empty")
        elif op == "2":
            print(s[p].pop())
        else:
            t = s[p].pop()
            s[1 - p].append(t)
            print("moved", t)
    for a in s:
        print(" ".join([str(len(a))] + a[::-1]))
    print(0)


main()
