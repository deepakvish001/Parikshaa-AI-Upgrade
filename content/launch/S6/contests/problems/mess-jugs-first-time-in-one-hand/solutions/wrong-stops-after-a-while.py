import sys


def main():
    data = sys.stdin.read().split()
    n, q = int(data[0]), int(data[1])
    nxt = [0] + [int(x) for x in data[2:2 + n]]
    at = 2 + n
    for _ in range(q):
        a, b = int(data[at]), int(data[at + 1])
        at += 2
        answer = "-1"
        for second in range(min(n, 2000) + 1):
            if a == b:
                answer = f"{second} {a}"
                break
            a, b = nxt[a], nxt[b]
        print(answer)


main()
