## Samasya

**Ek description aur ek `change` ko classes ki chain mein baanto, taaki har level sirf apni value sambhale.**

```text
Input                  Output
8                      b1 2 seats:72 berths:60
sleeper b1 72 60       yes
card b1                seats:50 berths:40 degrees:18
ac a1 50 40 22         no
change a1 degrees 18   s1 1 seats:90
describe a1
coach s1 90
change s1 berths 10
card s1
```

`b1` ke do level aur do lines hain. `a1` ke teen, aur `degrees` ko sabse neeche wale ne sambhala. `s1` upar hi khatam hota hai, jahan `berths` koi nahi jaanta.

## Samasya samjho

- Upar wali line pehle aati hai, isliye level apni line parent ke jawab ke baad jodta hai.
- Sabse upar wali class anjaan key par `false` deti hai: wahi chain ka ant hai.
- Seats aur berths ka niyam us pehle level ka hai jo dono jaanta hai.

> **Note:** List upar se shuru hokar neeche aate hue badhti hai; key upar jaati hai jab tak koi level use jaan na le.

## Hal tak pahuncho

### Example 1: 9 seats aur 7 berths wale ac coach par `change("seats", 6)`

`AcCoach` ke paas `seats` nahi hai, wo use `SleeperCoach` ko deta hai. Wo level dekhta hai ki 6, 7 berths se kam hai, aur `false` deta hai. `Coach`, jo 6 maan leta, usse poochha hi nahi jaata.

**Kyun ye example?** Beech ka niyam tabhi kaam karta hai jab koi uske upar se na koode.

### Brute force

Ek class jisme saari values aur ek `kind` ho. Har method kind poochta hai, aur kisi aur ke likhe chauthe level ki koi jagah nahi.

### Optimal

`describe` mein parent ki list lo aur ek line jodo. `change` mein apni key sambhalo, jo tumhara niyam tode use refuse karo, baaki upar do. `card` ek baar `Coach` mein hai aur object ka `describe()` call karta hai, isliye un levels ki lines bhi ginta hai jo usne kabhi dekhe nahi.

```text
   Coach          seats      describe, change, card
     ^
     |
   SleeperCoach   + berths   describe: parent's + own line
     ^                       change: own key, else the parent
     |
   AcCoach        + degrees  the same shape
     ^
     |
   RoyalCoach     + lamps    (the program's)
```

## Code likho

Ek `Coach` banao, input ke operations kram se us par chalao, aur har jawab print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(k) for a call on a coach with k levels hai aur extra space O(k) for a coach hai.

Aam galti: Dada class ko naam se call karna, kyunki key uski hai. Chhota lagta hai, par beech wale level ka niyam chhoot jaata hai.

**Apna hissa karo aur baaki apne parent ko do, uske upar se kabhi nahi.**
