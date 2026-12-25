import sys


def main():
    data = sys.stdin.read().split("\n")
    a = list(map(int, data[0].split()))[1:]
    b = list(map(int, data[1].split()))[1:]
    n, m = len(a), len(b)
    out = []
    i = j = 0
    while i < n or j < m:
        if j >= m or (i < n and a[i] <= b[j]):
            out.append(f"A{a[i]}")
            i += 1
        else:
            out.append(f"B{b[j]}")
            j += 1
    text = " ".join(out) if out else "-"
    print(text)
    print(text)


main()
