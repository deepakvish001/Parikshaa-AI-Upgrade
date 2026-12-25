import sys
from bisect import bisect_left


def coal_dug(n, commands, questions):
    # commands[i - 1] = (l, r, v) of hour i, questions holds (l, r, a, b). Return the list of answers.
    due = [[] for _ in range(len(commands) + 1)]
    for j, (l, r, a, b) in enumerate(questions):
        due[b].append((j, 1))
        due[a - 1].append((j, -1))
    answer = [0] * len(questions)
    # coal of section x up to hour T is A[x] * T + C[x]; four Fenwick trees keep the range sums of A and C
    a1, a2, c1, c2 = ([0] * (n + 2) for _ in range(4))

    def add(x, d, hour):
        dx, e = d * x, -d * (hour - 1)
        ex = e * x
        while x <= n:
            a1[x] += d
            a2[x] += dx
            c1[x] += e
            c2[x] += ex
            x += x & -x

    def up_to(p, hour):
        s1 = s2 = 0
        x = p
        while x > 0:
            s1 += a1[x] * hour + c1[x]
            s2 += a2[x] * hour + c2[x]
            x &= x - 1
        return s1 * (p + 1) - s2

    starts = [1]  # the first sections of the pieces of equal rate
    rate = [0] * (n + 2)

    def cut(p):
        i = bisect_left(starts, p)
        if i == len(starts) or starts[i] != p:
            starts.insert(i, p)
            rate[p] = rate[starts[i - 1]]
        return i

    for hour, (l, r, v) in enumerate(commands, 1):
        if rate[starts[bisect_left(starts, l + 1) - 1]] == v:
            l = r = starts[bisect_left(starts, l + 1) - 1]
            r = starts[bisect_left(starts, l + 1)] - 1 if bisect_left(starts, l + 1) < len(starts) else n
        first = cut(l)
        last = cut(r + 1) if r < n else len(starts)
        for i in range(first, last):
            s = starts[i]
            e = starts[i + 1] - 1 if i + 1 < len(starts) else n
            change = v - rate[s]  # viz: piece
            if change != 0:
                add(s, change, hour)
                add(e + 1, -change, hour)
        del starts[first + 1:last]
        rate[l] = v
        for j, sign in due[hour]:
            x, y = questions[j][:2]
            answer[j] += sign * (up_to(y, hour) - up_to(x - 1, hour))
    return answer


def main():
    data = list(map(int, sys.stdin.buffer.read().split()))
    n, t, q = data[:3]
    end = 3 + 3 * t
    commands = list(zip(data[3:end:3], data[4:end:3], data[5:end:3]))
    questions = list(zip(data[end::4], data[end + 1::4], data[end + 2::4], data[end + 3::4]))
    print("\n".join(map(str, coal_dug(n, commands, questions))))


main()
