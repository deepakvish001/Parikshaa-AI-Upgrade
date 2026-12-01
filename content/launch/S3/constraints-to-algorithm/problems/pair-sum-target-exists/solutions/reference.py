import sys

MAX_V = 10 ** 6


def has_pair(a, target):
    seen = bytearray(MAX_V + 1)          # seen[v] = 1 once v has appeared to the left
    for x in a:
        need = target - x                # viz: need
        if 0 <= need <= MAX_V and seen[need]:
            return True                  # viz: found
        seen[x] = 1                      # viz: mark
    return False                         # viz: none


def main():
    data = sys.stdin.buffer.read().split()
    n, target = int(data[0]), int(data[1])
    a = list(map(int, data[2:2 + n]))
    sys.stdout.write("YES\n" if has_pair(a, target) else "NO\n")


main()
