class DeliveryDesk:
    def open_city(self, name, base, per_km, max_km, free_from):
        return False  # TODO

    def fee(self, city, total, km):
        if total >= 99:
            if city == "pune":
                if km <= 12:
                    if total >= 500:
                        return 0
                    else:
                        return 20 + 5 * km
                else:
                    return -1
            else:
                if city == "nashik":
                    if km <= 8:
                        if total >= 400:
                            return 0
                        else:
                            return 15 + 4 * km
                    else:
                        return -1
                else:
                    return -1
        else:
            return -1


# ---- The program around your classes. ----
def main():
    desks = {"1": DeliveryDesk(), "2": DeliveryDesk()}
    for _ in range(int(input())):
        command, number, city, *rest = input().split()
        desk = desks[number]
        a = [int(x) for x in rest]
        if command == "open":
            print("opened" if desk.open_city(city, *a) else "refused")
        else:
            print(desk.fee(city, a[0], a[1]))


main()
