import sys


def main():
    data = sys.stdin.read().split()
    ropes = data[1:]
    longest = max(len(r) for r in ropes)
    total = 0
    for size in range(1, longest + 1):
        seen = set()
        for rope in ropes:
            for i in range(len(rope) - size + 1):
                run = rope[i:i + size]
                seen.add(min(run, run[::-1]))
        total += len(seen)
    print(total)


main()
