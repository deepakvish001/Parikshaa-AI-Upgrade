import sys


def short_log(log):
    parts = []
    n = len(log)
    start = 0
    while start < n:
        end = start
        capital = False
        while end < n and log[end].lower() == log[start].lower():
            if log[end].isupper():
                capital = True
            end += 1
        letter = log[start].upper() if capital else log[start].lower()
        left = end - start
        pos = start
        while left > 0:
            size = min(9, left)
            letter = log[start].upper() if any(ch.isupper() for ch in log[pos:pos + size]) else log[start].lower()
            pos += size
            parts.append(str(size) + letter if size >= 3 else letter * size)  # viz: write
            left -= size
        start = end
    return "".join(parts)


def main():
    log = sys.stdin.readline().strip()
    print(short_log(log))


main()
