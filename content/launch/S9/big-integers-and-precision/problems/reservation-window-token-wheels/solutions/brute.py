import sys


def main():
    data = sys.stdin.read().split()
    n = int(data[0])
    size = [int(x) for x in data[1:n + 1]]
    now = [int(x) for x in data[n + 1:2 * n + 1]]
    carry = data[2 * n + 1]
    for i in range(n - 1, -1, -1):
        rem = 0
        quotient = []
        for ch in carry:
            rem = rem * 10 + int(ch)
            quotient.append(rem // size[i])
            rem %= size[i]
        value = now[i] + rem
        now[i] = value % size[i]
        more = value // size[i]
        digits = "".join(map(str, quotient)).lstrip("0")
        back = []
        for ch in reversed(digits):
            add = int(ch) + more
            back.append(str(add % 10))
            more = add // 10
        if more:
            back.append(str(more))
        carry = "".join(reversed(back)) or "0"
    print(*now)


main()
