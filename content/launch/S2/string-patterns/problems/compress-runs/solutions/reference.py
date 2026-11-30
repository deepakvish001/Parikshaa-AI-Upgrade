import sys


def compress(s):
    # i is where the current run starts; j walks to the first letter that is different.
    n = len(s)
    r = ""
    i = 0
    while i < n:
        j = i
        while j < n and s[j] == s[i]:
            j += 1
        r += s[i] + str(j - i)  # viz: run
        i = j
    return r


def main():
    data = sys.stdin.buffer.read().split()
    t = int(data[0])
    out = []
    for k in range(t):
        s = data[1 + k].decode()
        answer = compress(s)
        out.append(answer)  # viz: print
    sys.stdout.write("\n".join(out) + "\n")


main()
