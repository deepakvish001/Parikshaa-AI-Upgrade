import sys


def main():
    lines = sys.stdin.read().split("\n")
    t = int(lines[0])
    for k in range(t):
        watts = lines[1 + k].split()[1:]
        print(sum(int(w) for w in watts))


main()
