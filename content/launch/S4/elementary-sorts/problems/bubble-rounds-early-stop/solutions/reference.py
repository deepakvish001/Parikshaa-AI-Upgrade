import sys

out = []


def main():
    data = sys.stdin.buffer.read().split()
    n = int(data[0])
    h = [int(x) for x in data[1:1 + n]]
    # In every pass, a child with at least one taller child in front moves exactly 1 place forward, and exactly 1
    # of those taller children passes it. So the passes with a swap are max over i of
    # t = (number of children before i who are strictly taller), and 1 more pass finds no swap and stops the sort.
    best = 0
    for i in range(n):
        t = 0
        for j in range(i):
            if h[j] > h[i]:
                t += 1
        if t > best:  # viz: kid
            best = t  # viz: best
    passes = best + 1 if n > 1 else 0  # viz: answer
    out.append(str(passes))
    sys.stdout.write("\n".join(out) + "\n")


main()
