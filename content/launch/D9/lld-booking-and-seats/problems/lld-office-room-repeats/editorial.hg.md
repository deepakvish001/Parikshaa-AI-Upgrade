## Samasya

**Repeat ke har din room book karo, ya kisi din nahi, aur baad mein din wapas nikaalo.**

```text
Input                     Output
8                         yes
room sun                  no
room sun                  1
every sun 1 600 660 7 3   0
once sun 8 630 700        2
once sun 8 660 700        yes
skip 1 8                  660-700#2
busy sun 8                2
cancel 1
```

Booking 1 din 1, 8 aur 15 leti hai. 630 wali call din 8 par takraati hai aur 0 paati hai, 660 wali ko number 2 milta hai. Ek din skip hua, isliye `cancel` ko 2 din milte hain.

## Samasya samjho

- Repeat sirf ek sawaal ka jawab deta hai: kaun se din?
- Takraav ka niyam ek room ke ek din ka hai, isliye wo room ka kaam hai.
- `skipDay` aur `cancel` number se shuru hote hain, isliye booking ko apna room aur din pata hone chahiye.

> **Note:** Do samay tab takraate hain jab har ek doosre ke khatam hone se pehle shuru ho.

## Hal tak pahuncho

### Example 1: hall mein yoga class

Hall din 7 par 600 se 660 tak bhara hai. Yoga ko din 3, 5 aur 7 par 630 baje chahiye. Din 3 aur 5 khaali hain, din 7 nahi, isliye jawab 0 hai aur din 3 aur 5 khaali rehte hain.

**Kyun ye example?** Takraav sabse ant mein aata hai, do achhe dinon ke baad.

### Brute force

`RoomBooker` mein saari bookings ki ek list rakho aur har method mein use dhoondho. Jawab sahi ho sakte hain, par takraav ka niyam kai jagah likha hota hai, aur har naye repeat ke liye `book` phir kholna padta hai.

### Optimal

`Room` ke paas calendar hai, `isFree`, `put` aur `drop` ke saath. `book` repeat se ek baar poochta hai, saare din dekhta hai aur tabhi likhta hai. Booking room aur dinon ki copy rakhti hai. `Rota`, jo tumne kabhi dekha nahi, tumhare dono ki tarah hi chalta hai.

```text
      «interface»
        Repeat <------------- RoomBooker
      days(first)   asks once   book, skipDay, cancel, busy, free
      ^    ^    ^                 |                  |
      |    |    |                 | 0..*             | 0..*
    Once Every Rota              Room <----------- Booking
          (the program's)     isFree, put, drop    its room, its days
```

## Code likho

Ek `RoomBooker` banao, input ke operations kram se us par chalao, aur har jawab print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(d · s) for a booking of d days with s entries a day hai aur extra space O(all booked days) hai.

Aam galti: `days` se mili list ko hi rakh lena. Wo kisi aur ki hai, aur agli rota booking ke baad tumhari purani booking galat din cancel karti hai.

**Pehle sab kuch jaancho, phir sab kuch badlo.**
