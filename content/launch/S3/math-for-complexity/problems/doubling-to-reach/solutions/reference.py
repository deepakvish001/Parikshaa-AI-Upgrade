import sys

out = []


def years_needed(a, b):
    k = 0                          # viz: start
    while a < b:
        a = a * 2
        k = k + 1                  # viz: grow
    return k


def main():
    data = sys.stdin.buffer.read().split()
    t = int(data[0])
    for i in range(t):
        a = int(data[1 + 2 * i])
        b = int(data[2 + 2 * i])
        out.append(years_needed(a, b))   # viz: answer
    sys.stdout.write("\n".join(map(str, out)) + "\n")


main()
