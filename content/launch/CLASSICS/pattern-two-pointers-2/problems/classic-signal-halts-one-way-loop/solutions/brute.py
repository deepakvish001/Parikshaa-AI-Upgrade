import sys


def main():
    data = sys.stdin.read().split()
    pos = 1
    for _ in range(int(data[0])):
        n = int(data[pos])
        a = [int(x) for x in data[pos + 1 : pos + 1 + n]]
        pos += 1 + n
        found = False
        for start in range(n):
            order = {}
            path = []
            at = start
            while at not in order:
                order[at] = len(path)
                path.append(at)
                at = (at + a[at]) % n
            loop = path[order[at] :]
            if len(loop) > 1 and (all(a[x] > 0 for x in loop) or all(a[x] < 0 for x in loop)):
                found = True
                break
        print("YES" if found else "NO")


main()
