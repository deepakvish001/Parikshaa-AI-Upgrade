import sys


def needed_commands(c):
    # c is a list of commands. Return the needed command numbers (1-based), increasing.
    seen = {}
    for v in c:
        seen[v] = seen.get(v, 0) + 1
    return [i + 1 for i, v in enumerate(c) if v and seen[v] == 1]
    vector = [0] * 60
    made = [0] * 60
    owner = []
    replaceable = 0
    for i, v in enumerate(c):
        used = 0
        while v:
            top = v.bit_length() - 1
            if not vector[top]:
                break
            v ^= vector[top]
            used ^= made[top]
        if v:
            top = v.bit_length() - 1
            vector[top] = v
            made[top] = used | (1 << len(owner))
            owner.append(i + 1)  # viz: keep
        else:
            replaceable |= used  # viz: drop
    return [index for k, index in enumerate(owner) if not replaceable >> k & 1]


def main():
    data = list(map(int, sys.stdin.read().split()))
    found = needed_commands(data[1:])
    print(len(found))
    if found:
        print(*found)


main()
