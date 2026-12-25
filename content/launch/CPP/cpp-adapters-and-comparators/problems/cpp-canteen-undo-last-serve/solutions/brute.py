def main():
    wait = []
    done = []
    token = 0
    for _ in range(int(input())):
        a = input().split()
        if a[0] == "1":
            token += 1
            wait.append((int(a[1]), token))
        elif a[0] == "2":
            if wait:
                best = min(wait)
                wait.remove(best)
                done.append(best)
                print(best[1])
            else:
                print(-1)
        else:
            if done:
                back = done.pop()
                wait.append(back)
                print(back[1])
            else:
                print(-1)


main()
