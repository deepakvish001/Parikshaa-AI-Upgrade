import sys

out = []


def main():
    data = sys.stdin.buffer.read().split()
    t = int(data[0])
    pos = 1
    for _ in range(t):
        n, p = int(data[pos]), int(data[pos + 1])
        marks = data[pos + 2:pos + 2 + n]
        # Move past ALL n marks of this student first, whatever the answer turns out to be.
        pos += 2 + n                                                           # viz: skip
        first = 0
        for i in range(n):
            if int(marks[i]) < p:
                first = i + 1
                break  # safe: this loop only looks at marks that are already read
        out.append(str(first))                                                 # viz: answer
    sys.stdout.write("\n".join(out) + "\n")


main()
