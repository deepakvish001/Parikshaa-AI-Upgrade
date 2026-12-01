import sys

out = []


def main():
    data = sys.stdin.buffer.read().split()
    n, k = int(data[0]), int(data[1])
    a = [int(x) for x in data[2:2 + n]]
    last = {}
    for j in range(n):
        v = a[j]
        if v in last and j - last[v] <= k:
            out.append(f"YES\n{last[v] + 1} {j + 1}")   # viz: found
            break
        last[v] = j   # viz: store
    if not out:
        out.append("NO")
    sys.stdout.write(out[0] + "\n")


main()
