import sys

out = []


def main():
    data = sys.stdin.buffer.read().split()
    n = int(data[0])
    a = list(map(int, data[1:1 + n]))
    last = {}   # song -> the last position where it was played
    left = 0    # the streak is a[left..right]; left only moves forward
    best = 0
    start = 0
    for right in range(n):
        x = a[right]
        p = last.get(x, -1)
        if p >= left:
            left = p + 1   # viz: jump
        last[x] = right   # viz: save
        if right - left + 1 > best:
            best = right - left + 1
            start = left   # viz: best
    out.append(f"{best} {start + 1}")
    sys.stdout.write(out[0] + "\n")


main()
