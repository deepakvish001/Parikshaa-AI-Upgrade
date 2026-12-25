import sys


def final_item(n, s, stock):
    # s[i] is the substitute of product i (1..n); stock[i] is "1" or "0". Return n answers.
    answer = [0] * (n + 1)
    place = [-1] * (n + 1)
    for start in range(1, n + 1):
        path = []
        if not answer[start] and stock[start] == "1":
            place[start] = 0
            path = [start]
            x = s[start]
        else:
            x = start
        while not answer[x] and stock[x] == "0" and place[x] < 0:
            place[x] = len(path)
            path.append(x)  # viz: walk
            x = s[x]
        if answer[x]:
            found = answer[x]
        elif stock[x] == "1":
            found = x
            answer[x] = x
        else:
            found = -(len(path) - place[x])
        for v in path:
            answer[v] = found
    return answer[1:]


def main():
    data = sys.stdin.read().split()
    n = int(data[0])
    s = [0] + [int(x) for x in data[1:n + 1]]
    stock = "0" + data[n + 1]
    print(*final_item(n, s, stock))


main()
