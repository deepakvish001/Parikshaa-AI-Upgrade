import sys


def main():
    data = sys.stdin.buffer.read().split()
    n = int(data[0])
    par = [0] * (n + 1)
    for i in range(2, n + 1):
        par[i] = int(data[i - 1])
    depth = [0] * (n + 1)
    depth[1] = 0                                   # viz: root
    for i in range(2, n + 1):
        depth[i] = depth[par[i]] + 1               # viz: step
    sys.stdout.write(" ".join(map(str, depth[1:])) + "\n")


main()
