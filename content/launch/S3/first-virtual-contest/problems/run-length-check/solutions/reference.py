import sys

out = []


def main():
    data = sys.stdin.buffer.read().split()
    t = int(data[0])
    pos = 1
    for _ in range(t):
        s = data[pos].decode()
        c = data[pos + 1].decode()
        pos += 2
        n = len(s)
        parts = []
        code = ""
        i = 0
        while i < n:
            # Find the end j of the run that starts at i: s[i..j-1] are equal letters.
            j = i
            while j < n and s[j] == s[i]:
                j += 1
            parts.append(s[i] + str(j - i))                                    # viz: group
            i = j
        # The right code is unique, so the clerk's code is right only if it is the same string.
        code = "".join(parts)
        out.append("YES" if code == c else "NO")                               # viz: answer
    sys.stdout.write("\n".join(out) + "\n")


main()
