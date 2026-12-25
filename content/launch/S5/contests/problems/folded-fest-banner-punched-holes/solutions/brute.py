import sys

def main():
    data = list(map(int, sys.stdin.read().split()))
    w, k, m, q = data[:4]
    holes = sorted(data[4:4 + m])
    width = w
    for _ in range(k):
        holes = holes + [2 * width + 1 - h for h in reversed(holes)]
        width *= 2
    for j in data[4 + m:]:
        print(holes[j - 1])

main()
