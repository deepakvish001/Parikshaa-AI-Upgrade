def account_line(change, balance):
    sign = "+" if change > 0 else ""
    return f"{sign}{change / 100:,.2f} {balance / 100:,.2f}"


def main():
    input()
    balance = 0
    for word in input().split():
        change = int(word)
        balance += change
        print(account_line(change, balance))


main()
