## Samasya

**Merit list ka kram aise chhote niyamon se banao jo ek doosre ko nahi jaante.**

```text
Input                Output
9                    dev bilal esha
add esha 40 50 12    1
add bilal 50 40 13   2
add dev 60 45 12
marks total
marks maths
use
names
rank dev
rank bilal
```

Total Dev ko pehle rakhta hai aur baaki do ke liye 0 kehta hai. Tabhi maths se poochha jaata hai, aur wo Bilal ko Esha se pehle rakhta hai.

## Samasya samjho

- Niyam ke teen jawab hain: pehle, baad mein, aur "main tay nahi kar sakta".
- `Reversed` aur `InOrder` aise niyam hain jo niyam rakhte hain, isliye jahan niyam lagta hai wahan wo bhi lagte hain.
- Ek hi rank ka matlab hai ki niyam 0 kehta hai, ye nahi ki naam paas paas hain.

> **Note:** Ye strategy ke saath composite hai: kai strategies ek ki tarah chalti hain.

## Hal tak pahuncho

### Example 1: do dhaavak aur ek photo

Ravi aur Sana dono 12 second mein daude, Ravi 11 saal ka hai aur Sana 10 ki. Time ka niyam 0 kehta hai. Chhoti umar ka niyam Sana kehta hai. Doosre niyam ke bina dono ka rank 1 hai.

**Kyun ye example?** Doosra niyam isliye bolta hai kyunki pehla tay nahi kar saka.

### Brute force

Ek compare function likho jisme if ke andar if ho. Chalne mein utna hi tez hai. Par total, maths, umar aur naam ko darjanon tareekon se lagaya ja sakta hai, aur har tareeka unhi lines wala ek aur function hai.

### Optimal

Har class mein ek tulna hai. `InOrder` apni khud ki list rakhta hai aur pehle aise jawab par rukta hai jo 0 nahi. `Reversed` students ki jagah badal kar apne niyam se poochta hai, isliye 0, 0 hi rehta hai. `MeritList` bas ek `Rule` jaanti hai, aur ye nahi ki wo chhota hai ya das se bana. Naya kram matlab nayi list, nayi class nahi.

```text
   MeritList ------------> «interface» Rule <--------------+
   add, setRule,       1   compare(a, b)                   |
   names, rank              ^        ^                     |
      | 0..*                |        |                     |
      v               +-----+----+   +--- Reversed -- 1 ---+
   Student            |     |    |   |                     |
   name, age,         |     |    |   +--- InOrder -- 0..* -+
   marks(subject)     |     |    |
            HigherMarks  ByName  Younger (the program's)
```

## Code likho

Ek `InOrder` banao, input ke operations kram se us par chalao, aur har jawab print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(s log s · k) for a list, O(s · k) for a rank hai aur extra space O(s + k) hai.

Aam galti: Niyamon ke jawab jod dena. Jab tak wo sirf -1, 0 aur 1 kehte hain aur ek raay ke hain tab tak chalta hai, aur jab baad wala niyam 40 kehta hai tab tootta hai.

**Jab niyamon ki list khud ek niyam ho, to har kram ke liye chhote niyam kaafi hain.**
