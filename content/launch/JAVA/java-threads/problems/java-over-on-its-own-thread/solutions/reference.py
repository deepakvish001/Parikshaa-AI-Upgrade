import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    q, p = data[0], 1
    runs = wickets = 0
    for i in range(q):
        m = data[p]
        for x in data[p + 1:p + 1 + m]:
            if x == -1:
                wickets += 1
            else:
                runs += x
        p += 1 + m
        print(f"over-{i + 1} {runs} {wickets}")


main()
