import sys

out = []


def main():
    data = sys.stdin.buffer.read().split()
    n = int(data[0])
    a = [int(x) for x in data[1:1 + n]]
    # Pass i (0-based) puts the lightest jar of places i .. n - 1 at place i. n - 1 passes in all.
    for i in range(n - 1):
        m = i
        for j in range(i + 1, n):
            if a[j] < a[m]:  # strictly lighter: on a tie the leftmost lightest stays chosen
                m = j
        a[i], a[m] = a[m], a[i]  # viz: pick
        out.append(" ".join(map(str, a)))  # viz: line
    sys.stdout.write("\n".join(out) + "\n")


main()
