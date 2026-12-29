class MoneyFormat:
    def text(self, paise, parts):
        raise NotImplementedError


class RupeeFormat(MoneyFormat):
    def text(self, paise, parts):
        return ""  # TODO


class Labels:
    def __init__(self, format):
        pass  # the four methods below do not use the format yet

    def shelf(self, paise):
        return f"Rs {paise // 100}.{paise % 100}"

    def pack(self, paise, pieces):
        total = paise * pieces
        return f"Rs {total // 100}.{total % 100:02d}"

    def each(self, paise, pieces):
        one = paise // pieces
        return f"Rs {one // 100}.{one % 100:02d}"

    def sale(self, paise, percent):
        left = paise - paise * percent // 100
        return f"Rs {(left + 50) // 100}"


# ---- The program around your classes. ----
class WholeRupees(MoneyFormat):
    def text(self, paise, parts):
        rupee = 100 * parts
        return f"{(paise + rupee - 1) // rupee}/-"


def main():
    labels = Labels(RupeeFormat())
    for _ in range(int(input())):
        what, *a = input().split()
        if what == "use":
            labels = Labels(RupeeFormat() if a[0] == "rupee" else WholeRupees())
        elif what == "shelf":
            print(labels.shelf(int(a[0])))
        elif what == "pack":
            print(labels.pack(int(a[0]), int(a[1])))
        elif what == "each":
            print(labels.each(int(a[0]), int(a[1])))
        else:
            print(labels.sale(int(a[0]), int(a[1])))


main()
