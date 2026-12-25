import sys


def main():
    data = sys.stdin.read().split()
    n, q, s = int(data[0]), int(data[1]), data[2]

    def grow(t):
        while True:
            places = [i for i in range(n - len(t) + 1) if s.startswith(t, i)]
            after = {s[i + len(t):i + len(t) + 1] for i in places}
            before = {s[i - 1] if i else "" for i in places}
            if len(after) == 1 and "" not in after:
                t += after.pop()
            elif len(before) == 1 and "" not in before:
                t = before.pop() + t
            else:
                return t

    final, members = {}, {}
    for i in range(n):
        for j in range(i + 1, n + 1):
            t = s[i:j]
            if t not in final:
                final[t] = grow(t)
                members[final[t]] = members.get(final[t], 0) + 1
    for i in range(q):
        l, r = int(data[3 + 2 * i]), int(data[4 + 2 * i])
        end = final[s[l - 1:r]]
        print(len(end), members[end])


main()
