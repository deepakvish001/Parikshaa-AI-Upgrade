import sys


def main():
    data = sys.stdin.read().split()
    pay = {data[2 + 2 * i]: int(data[3 + 2 * i]) for i in range(int(data[1]))}
    s, total = data[0], 0
    while True:
        options = [(pay[s[i:i + 2]], -i) for i in range(len(s) - 1) if s[i:i + 2] in pay]
        if not options:
            break
        value, i = max(options)
        total += value
        s = s[:-i] + s[-i + 2:]
    print(total)


main()
