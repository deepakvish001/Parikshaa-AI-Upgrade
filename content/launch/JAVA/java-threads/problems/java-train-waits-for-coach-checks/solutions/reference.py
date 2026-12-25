def main():
    t = int(input())
    for _ in range(t):
        k, m = map(int, input().split())
        seen = set()
        total = 0
        for _ in range(m):
            coach, faults = map(int, input().split())
            first = coach not in seen
            if first:
                seen.add(coach)
                total += faults
            line = str(k - len(seen))
            if first and len(seen) == k:
                line += " go " + str(total)
            print(line)
        if len(seen) < k:
            print("held")


main()
