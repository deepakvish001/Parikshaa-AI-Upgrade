import sys

out = []


def out_of_order(a):
    # Every pair i < j once: n * (n - 1) / 2 checks, about 4.5 * 10^6 for n = 3000.
    total = 0
    n = len(a)
    for i in range(n):
        ai = a[i]                          # viz: pick
        for j in range(i + 1, n):
            if ai > a[j]:
                total += 1                 # viz: hit
    return total


def main():
    data = sys.stdin.buffer.read().split()
    n = int(data[0])
    a = [int(x) for x in data[1:1 + n]]
    out.append(out_of_order(a))            # viz: answer
    sys.stdout.write("\n".join(map(str, out)) + "\n")


main()
