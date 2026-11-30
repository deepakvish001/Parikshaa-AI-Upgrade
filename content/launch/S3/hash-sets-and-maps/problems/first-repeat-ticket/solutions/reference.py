import sys

out = []


def main():
    data = sys.stdin.buffer.read().split()
    n = int(data[0])
    # seen holds every ticket scanned so far. "t in seen" is an average O(1) hash lookup.
    # Python ints have no size limit, so 10^18 needs no special type.
    seen = set()
    answer = "NONE"
    for i in range(1, n + 1):
        t = int(data[i])                                          # viz: read
        if t in seen:
            answer = str(t)                                       # viz: found
            break
        seen.add(t)                                               # viz: add
    out.append(answer)
    sys.stdout.write("\n".join(out) + "\n")


main()
