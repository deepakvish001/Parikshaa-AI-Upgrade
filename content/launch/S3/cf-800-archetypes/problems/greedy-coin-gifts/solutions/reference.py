import sys

out = []


def main():
    data = sys.stdin.buffer.read().split()
    t = int(data[0])
    pos = 1
    for tc in range(t):
        n, B = int(data[pos]), int(data[pos + 1])
        p = [int(x) for x in data[pos + 2:pos + 2 + n]]
        pos += 2 + n
        # Greedy: cheapest gifts first; stop at the first gift that does not fit.
        order = sorted(range(n), key=lambda i: (p[i], i))
        total = 0
        k = 0
        for i in order:
            if total + p[i] > B:
                break                                                          # viz: stop
            total += p[i]
            k += 1                                                             # viz: take
        chosen = sorted(order[:k])
        out.append(" ".join([str(k)] + [str(x + 1) for x in chosen]))          # viz: answer
    sys.stdout.write("\n".join(out) + "\n")


main()
