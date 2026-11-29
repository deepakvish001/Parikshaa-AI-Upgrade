import sys

out = []


def jar_total(k):
    top = 1 << k                   # viz: top
    before = top - 1               # viz: before
    total = before + top           # viz: total
    return total


def main():
    data = sys.stdin.buffer.read().split()
    t = int(data[0])
    for i in range(t):
        k = int(data[1 + i])
        out.append(jar_total(k))   # viz: answer
    sys.stdout.write("\n".join(map(str, out)) + "\n")


main()
