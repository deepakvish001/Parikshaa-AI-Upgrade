import sys


def guard_costs(n, pay, roads, visits):
    # pay[c] belongs to crossing c, roads[i] = (a, b) is road i (index 0 of both is not used); a visit is (l, r). Return a list.
    m, q = len(roads) - 1, len(visits)
    size = max(1, int(m / (1.4 * q) ** 0.5))
    groups = [[] for _ in range(m // size + 1)]
    for x, (l, r) in enumerate(visits):
        groups[l // size].append((r, l, x))
    answers = [-1] * q
    for g, group in enumerate(groups):
        if not group:
            continue
        group.sort()
        end = (g + 1) * size
        done = end - 1
        up = list(range(n + 1))
        turn = [0] * (n + 1)
        count = [1] * (n + 1)
        here = pay[:]
        there = [0] * (n + 1)
        log = []

        def join(i, total):
            a, b = roads[i]
            t = 1
            while up[a] != a:
                t ^= turn[a]
                a = up[a]
            while up[b] != b:
                t ^= turn[b]
                b = up[b]
            if a == b:
                return -1 if t else total
            if count[a] < count[b]:
                a, b = b, a
            p, s, u, v = here[a], there[a], here[b], there[b]
            total -= (p if p < s else s) + (u if u < v else v)
            if t:
                u, v = v, u
            p += u
            s += v
            up[b] = a
            turn[b] = t
            count[a] += count[b]
            here[a] = p
            there[a] = s
            log.append(b)
            return total + (p if p < s else s)

        total = 0
        for r, l, x in group:
            while done < r and total >= 0:
                done += 1
                total = join(done, total)  # viz: right
            if total < 0:
                break
            log.clear()
            cost = total
            for i in range(l, min(end - 1, r) + 1):
                cost = join(i, cost)  # viz: left
                if cost < 0:
                    break
            answers[x] = cost
            while log:
                b = log.pop()
                a = up[b]
                count[a] -= count[b]
                if turn[b]:
                    here[a] -= there[b]
                    there[a] -= here[b]
                else:
                    here[a] -= here[b]
                    there[a] -= there[b]
                up[b] = b
                turn[b] = 0
    return answers


def main():
    data = list(map(int, sys.stdin.buffer.read().split()))
    n, m, q = data[:3]
    pay = [0] + data[3:n + 3]
    ends = data[n + 3:n + 3 + 2 * m]
    asked = data[n + 3 + 2 * m:]
    roads = [(0, 0)] + list(zip(ends[::2], ends[1::2]))
    visits = list(zip(asked[::2], asked[1::2]))
    print("\n".join(map(str, guard_costs(n, pay, roads, visits))))


main()
