import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, roll = data[0], data[1]
    says = [0] + data[2:2 + n]
    seen = [False] * (n + 1)
    asked = []
    result = "lost"
    while not seen[roll]:
        seen[roll] = True
        asked.append(roll)
        if says[roll] == 0:
            result = f"holder {roll}"
            break
        roll = says[roll]
    print("asked", *asked)
    print(result)


main()
