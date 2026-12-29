## Samasya

**Order apna zone sirf buyer se jaane, aur ship hote waqt use rok de.**

```text
Input               Output
9                   0 -1
customer asha       4 120
order o1 asha 500   yes
ask o1              no
city pune 4         4 120
home asha pune
ask o1
ship o1
ship o1
ask o1
```

Bina ghar ke jawab 0 aur -1 hai. Pune jaane ke baad 4 aur 120 hai. Doosra `ship` mana ho jaata hai.

## Samasya samjho

- `Zoned` ek chhota vaada hai jo city, ghar aur buyer teeno nibha sakte hain.
- "Abhi" ka matlab: har sawaal par phir poocho, number kabhi copy mat karo.
- Copy sirf ship hote waqt sahi hai, kyunki niyam yahi kehta hai.

> **Note:** Har object sirf apne seedhe padosi se baat karta hai. Chain ab bhi hai, par koi ek class use poora nahi jaanti.

## Hal tak pahuncho

### Example 1: mithai ki dukaan

Customer zone 3 wali city mein rehta hai, price 200: fee 90. City zone 1 ho jaati hai: fee 30. Order ship hota hai. City zone 6 ho jaati hai: order ab bhi 1 aur 30 kehta hai.

**Kyun ye example?** City ke dono badlaav ek jaise dikhte hain, par sirf pehla ship hone se pehle aata hai.

### Brute force

Lamba raasta rakho aur `Village` aur `Counter` ke check jodo. Tab ghar ya buyer badalte hi `Order` bhi badlega, jabki uska apna kaam wahi hai.

### Optimal

`CityHome` apni city se poochta hai, `Customer` apne ghar se, `Order` apne buyer se. `Order` ek hi extra number rakhta hai, ship hone ka zone, jahan 0 matlab "abhi ship nahi hua".

```text
                 «interface» Zoned: zone()
      ^            ^            ^           ^          ^
      |            |            |           |          |
     City       CityHome     Customer    Village    Counter
     setZone       |          moveTo      (the program's)
      ^            |            |  0..1 home: any Zoned
      +--- asks ---+            +--> Zoned

   Order ---- asks ----> Zoned (the buyer)
   zone, fee, ship
```

## Code likho

Ek `Order` banao, input ke operations kram se us par chalao, aur har jawab print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(1) for a command hai aur extra space O(1) for an object hai.

Aam galti: Raasta bachane ke liye zone pehle hi copy kar lena, order mein ya customer mein. Koi ghar badle ya city ko naya zone mile to copy galat ho jaati hai.

**Apne padosi se poocho, aur padosi ko apne padosi se poochne do.**
