import sys


def letters_needed(k, names, score):
    # names[i] and score[i] describe place i. Return one number per place.
    order = sorted(range(len(names)), key=lambda i: (-score[i], names[i]))
    seen = {}
    answer = [-1] * len(names)
    for i in order:
        best = -1
        if seen.get(0, 0) < k:
            best = 0
        seen[0] = seen.get(0, 0) + 1
        for depth, letter in enumerate(names[i], 1):
            key = (depth, letter)
            if best < 0 and seen.get(key, 0) < k:
                best = depth
            seen[key] = seen.get(key, 0) + 1
        answer[i] = best  # viz: done
    return answer


def main():
    data = sys.stdin.read().split()
    n, k = int(data[0]), int(data[1])
    names = [data[2 + 2 * i] for i in range(n)]
    score = [int(data[3 + 2 * i]) for i in range(n)]
    print(*letters_needed(k, names, score))


main()
