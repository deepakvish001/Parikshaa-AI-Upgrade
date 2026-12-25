import sys


def main():
    words = iter(map(int, sys.stdin.read().split()))
    k, q = next(words), next(words)
    held = [()]
    for _ in range(q):
        j, m = next(words), next(words)
        all_args = held[j] + tuple(next(words) for _ in range(m))
        if len(all_args) < k:
            held.append(all_args)
            print("wait")
        else:
            print(sum((i + 1) * all_args[i] for i in range(k)))


main()
