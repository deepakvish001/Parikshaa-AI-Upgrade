def main():
    d = iter(__import__("sys").stdin.read().split())
    for _ in range(int(next(d))):
        a, b, k = int(next(d)), int(next(d)), int(next(d))
        next(d)
        line = [next(d) for _ in range(a)]
        next(d)
        line += [next(d) for _ in range(b)]
        left = len(line)
        pos = 0
        for i in range(k):
            counters = k - i
            size = (left + counters - 1) // counters
            print(*([size] + line[pos:pos + size]))
            pos += size
            left -= size


main()
