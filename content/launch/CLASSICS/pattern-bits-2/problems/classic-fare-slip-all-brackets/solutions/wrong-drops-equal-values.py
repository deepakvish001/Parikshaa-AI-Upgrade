import sys
import re


def all_values(slip):
    parts = re.findall(r"\d+|[+*-]", slip)
    nums = [int(x) for x in parts[0::2]]
    signs = parts[1::2]
    m = len(nums)
    table = [[[] for _ in range(m)] for _ in range(m)]
    for i in range(m):
        table[i][i] = [nums[i]]
    for width in range(2, m + 1):
        for i in range(m - width + 1):
            j = i + width - 1
            cell = table[i][j]
            for k in range(i, j):
                for a in table[i][k]:
                    for b in table[k + 1][j]:
                        if signs[k] == "+":
                            value = a + b
                        elif signs[k] == "-":
                            value = a - b
                        else:
                            value = a * b
                        cell.append(value)  # viz: join
    return sorted(set(table[0][m - 1]))


def main():
    print(*all_values(sys.stdin.read().strip()))


main()
