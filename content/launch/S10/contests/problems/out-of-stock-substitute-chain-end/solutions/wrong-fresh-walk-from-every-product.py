import sys


def main():
    data = sys.stdin.read().split()
    n = int(data[0])
    s = [0] + [int(x) for x in data[1:n + 1]]
    stock = "0" + data[n + 1]
    out = []
    for start in range(1, n + 1):
        seen = {}
        x = start
        while stock[x] == "0" and x not in seen:
            seen[x] = len(seen)
            x = s[x]
        out.append(x if stock[x] == "1" else -(len(seen) - seen[x]))
    print(*out)


main()
