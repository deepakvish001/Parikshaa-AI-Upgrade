import sys

out = []


def main():
    data = sys.stdin.buffer.read().split()
    t = int(data[0])
    pos = 1
    for tc in range(t):
        n, B = int(data[pos]), int(data[pos + 1])
        a = list(map(int, data[pos + 2:pos + 2 + n]))
        pos += 2 + n
        left = 0   # the window is a[left..right]; left only moves forward
        s = 0      # sum of the window (Python ints never overflow; C++/Java need 64 bits)
        best = 0   # the longest window found so far
        cnt = 0    # how many right ends gave a window of exactly that length
        for right in range(n):
            s += a[right]
            while s > B:
                s -= a[left]
                left += 1   # viz: shrink
            length = right - left + 1
            if length > best:
                best = length
                cnt = 1   # viz: best
            elif length == best and length > 0:
                cnt += 1   # viz: tie
        out.append(f"{best} {cnt}")   # viz: answer
    sys.stdout.write("\n".join(out) + "\n")


main()
