import sys

def main():
    data = list(map(int, sys.stdin.read().split()))
    n, x, k = data[:3]
    ahead = data[3:]
    for leader in range(1, n + 1):
        if ahead[leader - 1] != 0:
            continue
        line = [leader]
        while line[-1] in ahead:
            line.append(ahead.index(line[-1]) + 1)
        if x in line:
            print(line[-k] if k <= len(line) else -1)
            return

main()
