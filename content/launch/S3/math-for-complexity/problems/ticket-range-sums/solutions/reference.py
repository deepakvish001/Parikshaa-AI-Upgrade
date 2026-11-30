import sys

out = []


def strip_total(l, r):
    count = r - l + 1              # viz: count
    pair = l + r                   # viz: pair
    total = pair * count // 2      # viz: total
    return total


def main():
    data = sys.stdin.buffer.read().split()
    q = int(data[0])
    for i in range(q):
        l = int(data[1 + 2 * i])
        r = int(data[2 + 2 * i])
        out.append(strip_total(l, r))   # viz: answer
    sys.stdout.write("\n".join(map(str, out)) + "\n")


main()
