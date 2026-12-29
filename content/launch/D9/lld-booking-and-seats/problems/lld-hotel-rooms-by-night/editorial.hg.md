## Samasya

**Kamre raat ke hisaab se becho, bookings ko hilne do, aur tay hue daam sambhaal kar rakho.**

```text
Input                Output
9                    yes
type double 1 1000   1
book double 3 5      0
book double 4 6      2
book double 5 6      yes
season 10 12 50      1500 1500
change 2 10 12       0
prices 2             1000 1000
free double 3 6
prices 1
```

Raat 3 aur 4 booking 1 ki hain, isliye raat 4 wala stay mana hota hai. Booking 2 raat 5 chhodkar raat 10 aur 11 par jaati hai, dono nayi hain, isliye season ka daam lagta hai.

## Samasya samjho

- Jaane ka din raat nahi ginta, isliye do guest wo din baant sakte hain.
- Room type jaanta hai kitne kamre bhare hain; booking apni raatein aur unka daam jaanti hai.
- Tariff se tabhi poochte hain jab raat booking mein aati hai.

> **Note:** Ek type ke kamre ek jaise hain, isliye har raat ki ginti kaafi hai.

## Hal tak pahuncho

### Example 1: aakhri single kamra

Ek kamra 100 ka, raat 5 se 7 tak book. Guest ko raat 6 se 8 chahiye. Raat 6 aur 7 usi ki hain, raat 8 khaali hai: chalega. Raat 5 wapas jaati hai, raat 8 ko aaj ka daam milta hai, aur raat 6 aur 7 ka daam 100 rehta hai.

**Kyun ye example?** Raat 6 aur 7 par hotel bhara dikhta hai, par sirf isi booking ki wajah se.

### Brute force

Bookings ki list rakho aur har raat ke liye gino kitni use dhakti hain. Sahi hai, par har sawaal saari bookings par ghoomta hai, aur daam ke niyam ka koi ghar nahi hota.

### Optimal

Teen chhoti classes. `RoomType` raat ke hisaab se ginta hai, `Booking` raat se tay daam ka map rakhti hai, `Hotel` objects dhoondhta hai aur abhi ka tariff deta hai. `Booking` ke do methods hain: chalega ya nahi, aur move. Nayi booking khaali raaton se move karti hai, cancel hui booking khaali raaton tak, isliye ginti ek hi jagah likhi hai aur teen commands mein alag nahi ho sakti. Naya tariff matlab nayi class, aur `Hotel` waisa hi rehta hai.

```text
   Hotel ----------------> «interface» Tariff
   addType, setTariff           nightPrice(base, day)
   free, book, change             ^          ^
   cancel, prices                 |          |
     |          |               Plain      Season (the program's)
     | 0..*     | 0..*
     v          v
  RoomType <-- Booking
  rooms, base   nights: day -> agreed price
  taken by day  fits(days), moveTo(days, tariff)
```

## Code likho

Ek `Hotel` banao, input ke operations kram se us par chalao, aur har jawab print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(n) for a command, with n nights hai aur extra space O(b · n) hai.

Aam galti: Change ko cancel aur phir book ki tarah likhna. Nayi dates bhari ho to guest purani bhi kho deta hai, aur kaam ho jaaye tab bhi tay daam chale jaate hain.

**Pehle poora move jaancho, phir use ek hi kadam mein karo.**
