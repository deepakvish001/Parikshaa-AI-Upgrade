import sys


def main():
    data = sys.stdin.read().split()
    n, q = int(data[0]), int(data[1])
    nxt = [0] + [int(x) for x in data[2:2 + n]]
    at = 2 + n
    work = 0
    for _ in range(q):
        a, b = int(data[at]), int(data[at + 1])
        at += 2
        answer = "-1"
        seen = {}
        x, t = a, 0
        while x not in seen and work < 2000000:
            seen[x] = t
            x, t, work = nxt[x], t + 1, work + 1
        y, t, walked = b, 0, set()
        while y not in walked and work < 2000000:
            if y in seen:
                answer = f"{max(t, seen[y])} {y}"
                break
            walked.add(y)
            y, t, work = nxt[y], t + 1, work + 1
        print(answer)


main()
