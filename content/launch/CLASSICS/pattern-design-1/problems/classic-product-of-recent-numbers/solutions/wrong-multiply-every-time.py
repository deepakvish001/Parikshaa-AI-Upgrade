import sys


def main():
    data = sys.stdin.read().split()
    seen = []
    for i in range(int(data[0])):
        op, v = data[1 + 2 * i], int(data[2 + 2 * i])
        if op == "+":
            seen.append(v)
        else:
            answer = 1
            for value in seen[len(seen) - v:]:
                answer *= value
            print(answer)


main()
