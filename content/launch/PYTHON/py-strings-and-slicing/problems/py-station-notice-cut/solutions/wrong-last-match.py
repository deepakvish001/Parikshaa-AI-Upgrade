def read_notice(notice, word):
    label, colon, message = notice.partition(":")
    if not colon:
        label, message = "", notice
    return (label, message, message.rfind(word))


def main():
    for _ in range(int(input())):
        notice = input()
        word = input()
        label, message, at = read_notice(notice, word)
        print(f"label=[{label}]")
        print(f"message=[{message}]")
        print(f"at={at}")


main()
