import sys


def main():
    data = [int(x) for x in sys.stdin.read().split()]
    n = data[0]
    target = data[1:4]
    jars = [data[4 + 3 * i:7 + 3 * i] for i in range(n)]
    found = False
    for mask in range(1, 1 << n):
        group = [jars[i] for i in range(n) if mask >> i & 1]
        if [max(jar[k] for jar in group) for k in range(3)] == target:
            found = True
    print("YES" if found else "NO")


main()
