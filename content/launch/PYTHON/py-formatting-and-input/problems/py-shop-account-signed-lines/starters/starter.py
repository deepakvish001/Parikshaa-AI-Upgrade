# Return "change balance" in rupees, from amounts in paise.


def main():
    input()
    balance = 0
    for word in input().split():
        change = int(word)
        balance += change
        print(account_line(change, balance))


main()
