import sys


def main():
    data = sys.stdin.buffer.read().split()
    t = int(data[0])
    out = []
    pos = 1
    for _ in range(t):
        c = [int(x) for x in data[pos:pos + 26]]
        pos += 26
        # A palindrome pairs position i with its mirror, so every letter is used in pairs,
        # except at most 1 letter that also takes the middle cell.
        odd = [i for i in range(26) if c[i] % 2 == 1]
        if len(odd) > 1:
            out.append("-1")  # viz: impossible
            continue
        half = []
        for i in range(26):
            if c[i] >= 2:
                # c[i] // 2 copies go to the left half; the mirror gets the same number.
                half.append(chr(97 + i) * (c[i] // 2))  # viz: half
        left = "".join(half)
        mid = chr(97 + odd[0]) if odd else ""
        out.append(left + mid + left[::-1])  # viz: build
    sys.stdout.write("\n".join(out) + "\n")


main()
