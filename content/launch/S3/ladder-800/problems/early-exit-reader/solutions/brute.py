import sys

# Collect the positions of ALL failed subjects of a student, then print the smallest one,
# or 0 if the list is empty. No early stop anywhere.


def main():
    data = sys.stdin.read().split()
    t = int(data[0])
    pos = 1
    out = []
    for _ in range(t):
        n, p = int(data[pos]), int(data[pos + 1])
        marks = [int(x) for x in data[pos + 2:pos + 2 + n]]
        pos += 2 + n
        failed = [i + 1 for i in range(n) if marks[i] < p]
        out.append(str(min(failed)) if failed else "0")
    print("\n".join(out))


main()
