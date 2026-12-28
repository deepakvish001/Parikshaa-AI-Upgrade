def main():
    t = int(input())
    for _ in range(t):
        n = int(input())
        team = [int(x) for x in input().split()]
        luck = [float(x) for x in input().split()] if n > 1 else []
        for step in range(n - 1):
            left = n - step
            part = 0
            while part + 1 <= luck[step] * left:
                part += 1
            last = left - 1
            if part != last:
                team = team[:part] + [team[last]] + team[part + 1:last] + [team[part]] + team[last + 1:]
        print(" ".join(map(str, team)))


main()
