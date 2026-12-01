import sys

out = []


def main():
    data = sys.stdin.buffer.read().split()
    t = int(data[0])
    pos = 1
    for tc in range(t):
        n, k = int(data[pos]), int(data[pos + 1])
        s = list(data[pos + 2].decode())
        pos += 3
        # Sliding window: s[left..right] may hold at most k zeros ("at most", so fewer is fine).
        best = 0
        zeros = 0
        left = 0
        for right in range(n):
            if s[right] == "0":
                zeros += 1
            while zeros > k:
                if s[left] == "0":
                    zeros -= 1
                left += 1
            if right - left + 1 > best:
                best = right - left + 1                                        # viz: grow
        out.append(str(best))                                                  # viz: answer
    sys.stdout.write("\n".join(out) + "\n")


main()
