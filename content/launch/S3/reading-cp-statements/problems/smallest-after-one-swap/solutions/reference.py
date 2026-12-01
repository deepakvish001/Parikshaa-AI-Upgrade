import sys

out = []


def main():
    data = sys.stdin.buffer.read().split()
    t = int(data[0])
    pos = 1
    for _ in range(t):
        n = int(data[pos])
        s = list(data[pos + 1].decode())
        pos += 2
        # goal is the smallest string any number of swaps could make. Where s first
        # differs from it, 1 swap puts the right digit there.
        goal = sorted(s)
        i = 0
        while i < n and s[i] == goal[i]:
            i += 1                                                             # viz: match
        if i < n:
            # Take the LAST copy of the digit we want: the bigger digit s[i] then lands
            # as far right as possible.
            j = n - 1
            while s[j] != goal[i]:
                j -= 1
            s[i], s[j] = s[j], s[i]                                            # viz: swap
        out.append("".join(s))                                                 # viz: answer
    sys.stdout.write("\n".join(out) + "\n")


main()
