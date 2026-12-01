import sys


def count_passing(a, p):
    # A fresh counter for every call, so every test case starts from 0.
    count = 0
    for i in range(len(a)):
        if a[i] >= p:
            count += 1  # viz: pass
    return count  # viz: done


def main():
    data = sys.stdin.buffer.read().split()
    t = int(data[0])
    pos = 1
    out = []
    for _ in range(t):
        n, p = int(data[pos]), int(data[pos + 1])
        pos += 2
        a = [int(x) for x in data[pos:pos + n]]
        pos += n
        out.append(str(count_passing(a, p)))
    sys.stdout.write("\n".join(out) + "\n")


main()
