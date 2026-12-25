import sys


def main():
    data = sys.stdin.read().split()
    p, q, m = int(data[0]), int(data[1]), int(data[2])
    skills = set((int(data[3 + 2 * i]), int(data[4 + 2 * i])) for i in range(m))

    def most(pairs):
        can = [[] for _ in range(p + 1)]
        for a, b in pairs:
            can[a].append(b)
        holder = {}

        def place(a, seen):
            for b in can[a]:
                if b not in seen:
                    seen.add(b)
                    if b not in holder or place(holder[b], seen):
                        holder[b] = a
                        return True
            return False

        return sum(place(a, set()) for a in range(1, p + 1))

    base = most(skills)
    total = 0
    for a in range(1, p + 1):
        for b in range(1, q + 1):
            if (a, b) not in skills and most(list(skills) + [(a, b)]) > base:
                total += 1
    print(total)


main()
