def account_line(change, balance):
    return f"{change // 100:+,}.{change % 100:02d} {balance // 100:,}.{balance % 100:02d}"


def main():
    input()
    balance = 0
    for word in input().split():
        change = int(word)
        balance += change
        print(account_line(change, balance))


main()
