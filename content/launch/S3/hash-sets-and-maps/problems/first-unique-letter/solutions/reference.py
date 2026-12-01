import sys

out = []


def main():
    data = sys.stdin.buffer.read().split()
    q = int(data[0])
    for t in range(q):
        s = data[1 + t].decode()
        cnt = {}
        for ch in s:
            cnt[ch] = cnt.get(ch, 0) + 1
        pos = -1   # viz: count
        for i in range(len(s)):
            if cnt[s[i]] == 1:
                pos = i + 1   # viz: found
                break
        out.append(pos)   # viz: answer
    sys.stdout.write("\n".join(map(str, out)) + "\n")


main()
