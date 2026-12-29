class MoneyFormat:
    def text(self, paise, parts):
        raise NotImplementedError


class RupeeFormat(MoneyFormat):
    def text(self, paise, parts):
        whole = (2 * paise + parts) // (2 * parts)
        return f"Rs {whole // 100}.{whole % 100:02d}"


class Labels:
    def __init__(self, format):
        self._format = format

    def shelf(self, paise):
        return f"Rs {paise // 100}.{paise % 100:02d}"

    def pack(self, paise, pieces):
        return self._format.text(paise * pieces, 1)

    def each(self, paise, pieces):
        return self._format.text(paise, pieces)

    def sale(self, paise, percent):
        return self._format.text(paise * (100 - percent), 100)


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
