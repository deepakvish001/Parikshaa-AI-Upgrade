## Samasya

**Levels, tickets aur fees ko aise banao ki har baat wahin rahe jahan uski jagah hai.**

```text
Input            Output
9                1
at north         1
level 1 2 0      2
park p1 car 0    0
park p2 car 10   1 car
park p3 car 20   40
where p2         1
leave 1 61       -1
free car
leave 1 90
```

Car 1 aur 2 level bhar deti hain, isliye teesri ko 0 milta hai. Car 1 61 minute baad jaati hai aur do ghante ke 40 deti hai. Uske baad uska ticket khatam.

## Samasya samjho

- Gaadi ka ek size hai aur spot ka bhi. Dono alag ho sakte hain, isliye ticket dono rakhta hai.
- Mana ki gayi gaadi ticket number kharch nahi karti.
- Band level apne khaali spot ginta rehta hai; bas poochhne par use chhod dete hain.

> **Note:** Fee aisa niyam hai jo aksar badalta hai, isliye wo `FeeRule` ke peeche alag object hai.

## Hal tak pahuncho

### Example 1: tyohaar ki shaam

Ek bike minute 0 par 10 rupaye ghante ke rule mein aati hai. Bike ka spot khaali nahi, isliye wo car spot mein khadi hoti hai. Minute 30 par maalik shaam ke liye flat 40 laga deta hai. Bike minute 70 par jaati hai: do shuru hue ghante, 20. Minute 30 ke baad aane wali bike 40 deti hai.

**Kyun ye example?** Isme dono galtiyan ek saath dikhti hain: spot ka size aur aaj ka rule maayne nahi rakhte.

### Brute force

Gaadiyon ki ek list aur ek chalu rule rakho, aur bahar jaate waqt jo us samay sach ho usse sab nikalo. Rule ya rates badalte hi andar khadi gaadiyan wo deti hain jo unhe kisi ne bataya nahi.

### Optimal

Ticket ek chhota object hai jo aane ki har baat yaad rakhta hai: size, spot, level, minute aur rule. `leave` ko sirf ticket aur ghadi chahiye. `HourlyFee` apne rates ki copy rakhta hai, isliye banne ke baad kabhi nahi badalta, aur kai tickets use aaram se baant sakte hain. `park` pehle sizes par aur phir levels par jaata hai.

```text
     CarPark --------------------> «interface» FeeRule
     park, leave, where, free      fee(size, minutes)
      |            |                 ^     ^      ^
      | 0..*       | 0..*            |     |      |
    Level        Ticket -------------+  HourlyFee FlatFee
  free spots   vehicle size, spot,               (the program's)
  open or not  minute, its rule
```

## Code likho

Ek `CarPark` banao, input ke operations kram se us par chalao, aur har jawab print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(L) for park and free, O(1) for the rest hai aur extra space O(v + L) hai.

Aam galti: Mile hue rates ke map ko waise hi rakh lena. Tab tak chalta hai jab tak program agle rule ke liye wahi map nahi badalta, aur phir har purane ticket ka daam badal jaata hai.

**Jo entrance par sach tha use ticket par likho; exit par use dobara mat nikalo.**
