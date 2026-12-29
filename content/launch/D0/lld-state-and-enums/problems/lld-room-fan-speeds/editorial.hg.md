## Samasya

**Fan ko chaar tay speeds ke beech step karne do, aur jo step nahi hai use mana karo.**

```text
Input           Output
7               yes
new hall        yes
next hall       MEDIUM
next hall       yes
speed hall      LOW
previous hall   yes
speed hall
off hall
```

`next` ke do call fan ko OFF se LOW hote hue MEDIUM tak le jaate hain. Ek `previous` use LOW par laata hai, aur `off` band karta hai. Har call ne kuch badla, isliye har jawab yes hai.

## Samasya samjho

- Enum ek type hai jiski values ki list chhoti aur band hoti hai. Fan hamesha unme se theek ek par hota hai.
- `next` aur `previous` abhi ki speed par depend karte hain, isliye fan ko wo yaad rakhni hai.
- Dono sire alag hain: HIGH se tez kuch nahi, aur LOW par fan ko sirf `off` band kar sakta hai.

> **Note:** Abhi ki value aur us par allowed moves ko milakar object ki state kehte hain.

## Hal tak pahuncho

### Example 1: hostel ke kamre ka fan

Naya fan OFF par hai. `previous` mana hai. `next` ke teen call HIGH tak le jaate hain, aur chautha mana hai. `off` seedha OFF par jaata hai, MEDIUM aur LOW se hokar nahi.

**Kyun ye example?** Isme dono sire aate hain, aur dikhta hai ki `off` step nahi, seedhi chhalaang hai.

### Brute force

"low" jaisa text rakho aur har jagah milao. Tab tak chalta hai jab tak koi "Low" ya "fast" na likh de. Phir fan ki speed aisi hai jise koi method nahi jaanta, aur kisi ko pata bhi nahi chalta.

### Optimal

Har `Fan` object ke paas `Speed` type ka ek private field hai. Har method pehle dekhta hai ki move allowed hai ya nahi, nahi to false return karta hai, aur uske baad hi field badalta hai. Bahar ka code speed pooch sakta hai par set nahi kar sakta, isliye koi fan galat speed par ho hi nahi sakta.

```text
   Fan  ----------------------->  «enum» Speed
   - speed                1       OFF
   + speed()                      LOW
   + next()                       MEDIUM
   + previous()                   HIGH
   + off()
```

## Code likho

Ek `Fan` banao, input ke operations kram se us par chalao, aur har jawab print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(1) for a call hai aur extra space O(1) hai.

Aam galti: Speed ko static ya class field mein rakhna. Ek fan ke saath sab theek lagta hai. Do hon to hall ka fan ghumane se study ka bhi ghoom jaata hai.

**Kisi cheez ki gini chuni values ko naam do, aur unke beech sirf object khud chale.**
