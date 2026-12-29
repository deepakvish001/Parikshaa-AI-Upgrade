class Item:
    def __init__(self, name, price, quantity):
        self.name, self.price, self.quantity = name, price, quantity


class Printer:
    def text(self, invoice):
        raise NotImplementedError


# The old class: it counts, writes and stores.
class Invoice:
    def __init__(self, number):
        self._number = number
        self._items = []

    def add_item(self, name, price, quantity):
        self._items.append(Item(name, price, quantity))

    def number(self):
        return self._number

    def items(self):
        return list(self._items)

    def total(self):
        return sum(i.price * i.quantity for i in self._items)

    shelf = {}

    def paper_text(self):
        rows = ", ".join(f"{i.name} {i.quantity}x{i.price}" for i in self._items)
        return f"bill {self._number}: {rows or 'empty'} = {self.total()}"

    def save_paper(self):
        Invoice.shelf[self._number] = self.paper_text()


class PaperPrinter(Printer):
    def text(self, invoice):
        return ""  # TODO: the text belongs here


class InvoiceStore:
    def __init__(self, printer):
        pass

    def save(self, invoice):
        pass

    def find(self, number):
        return "none"


# ---- The program around your classes. ----
class SmsPrinter(Printer):
    def text(self, invoice):
        return f"sms {invoice.number()}: {len(invoice.items())} items, {invoice.total()} rupees"


def main():
    printers = {"paper": PaperPrinter(), "sms": SmsPrinter()}
    stores = {kind: InvoiceStore(p) for kind, p in printers.items()}
    invoice = None
    for _ in range(int(input())):
        name, *a = input().split()
        if name == "open":
            invoice = Invoice(int(a[0]))
        elif name == "item":
            invoice.add_item(a[0], int(a[1]), int(a[2]))
        elif name == "total":
            print(invoice.total())
        elif name == "save":
            stores[a[0]].save(invoice)
        elif name == "find":
            print(stores[a[0]].find(int(a[1])))
        else:
            print(printers[name].text(invoice))


main()
