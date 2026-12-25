import sys


def main():
    data = sys.stdin.read().split()
    s = data[0]
    pay = {data[2 + 2 * i]: int(data[3 + 2 * i]) for i in range(int(data[1]))}
    seen = {}

    def best(t):
        if t not in seen:
            top = 0
            for i in range(len(t) - 1):
                two = t[i:i + 2]
                if two in pay:
                    top = max(top, pay[two] + best(t[:i] + t[i + 2:]))
            seen[t] = top
        return seen[t]

    print(best(s))


main()
