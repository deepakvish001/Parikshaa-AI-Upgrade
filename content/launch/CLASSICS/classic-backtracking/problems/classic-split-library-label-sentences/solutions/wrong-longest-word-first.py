def main():
    data = sys.stdin.read().split()
    s = data[0]
    known = set(data[2:])
    i, parts = 0, []
    while i < len(s):
        for j in range(min(len(s), i + 10), i, -1):
            if s[i:j] in known:
                parts.append(s[i:j])
                i = j
                break
        else:
            print(0)
            return
    print(1)
    print(" ".join(parts))


import sys
main()
