import sys

out = []


def main():
    data = sys.stdin.buffer.read().split()
    t = int(data[0])
    pos = 1
    for _ in range(t):
        n, a, b = int(data[pos]), int(data[pos + 1]), int(data[pos + 2])
        pos += 3
        # Build the good numbers length by length: every good number of length L + 1 is a good
        # number of length L with a or b written after it. There are only 2 + 4 + ... + 512 = 1022
        # good numbers below 10^9, so we can list them all.
        count = 0
        level = [0]
        while level:
            nxt = []
            for x in level:
                for d in (a, b):
                    y = 10 * x + d
                    if y <= n:
                        count += 1                                             # viz: found
                        nxt.append(y)
            level = nxt
        out.append(str(count))                                                 # viz: answer
    sys.stdout.write("\n".join(out) + "\n")


main()
