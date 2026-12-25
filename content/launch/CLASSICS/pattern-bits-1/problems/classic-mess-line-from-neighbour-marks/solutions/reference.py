import sys


def restore_line(n, marks):
    # marks[k] = line[k] XOR line[k + 1]. Return the list of n tokens.
    first = 0
    for token in range(1, n + 1):
        first ^= token
    for k in range(1, n - 1, 2):
        first ^= marks[k]  # viz: skip
    line = [first]
    for k in range(n - 1):
        line.append(line[k] ^ marks[k])  # viz: next
    return line


def main():
    data = sys.stdin.read().split()
    n = int(data[0])
    marks = [int(v) for v in data[1:n]]
    print(*restore_line(n, marks))


main()
