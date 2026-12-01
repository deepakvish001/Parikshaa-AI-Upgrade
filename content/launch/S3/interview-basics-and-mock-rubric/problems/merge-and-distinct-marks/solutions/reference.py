import sys

merged = []
distinct = []


def main():
    data = sys.stdin.buffer.read().split()
    n = int(data[0])
    a = [int(x) for x in data[1:1 + n]]
    m = int(data[1 + n])
    b = [int(x) for x in data[2 + n:2 + n + m]]
    i = j = 0
    # Run while EITHER list has scores left; an empty list is simply finished at once.
    while i < n or j < m:
        if j == m or (i < n and a[i] <= b[j]):
            x = a[i]
            src = "A"
            i += 1
        else:
            x = b[j]
            src = "B"
            j += 1
        merged.append(x)
        # Equal scores come out next to each other, so compare with the last kept one.
        if not distinct or distinct[-1] != x:
            distinct.append(x)
        kept = len(distinct)                                                   # viz: take
    out = " ".join(map(str, merged)) + "\n" + " ".join(map(str, distinct))    # viz: answer
    sys.stdout.write(out + "\n")


main()
