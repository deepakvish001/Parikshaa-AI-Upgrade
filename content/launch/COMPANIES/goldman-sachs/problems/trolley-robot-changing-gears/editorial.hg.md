## Samasya

**Sabse kam moves batao jisme robot ka koi move dock par khatam ho.**

```text
Input     Output
1 7 2     4
2 1
S.....T
```

Gears 2 aur 1 ke saath robot column 3, phir 4, phir 6 par pahunchta hai, aur move 4 column 7 par khatam hota hai. Isse chhoti koi series column 7 par khatam nahi hoti.

## Samasya samjho

- Kisi move ka gear sirf uske number par depend karta hai, robot ki jagah par nahi.
- Raaste me kahin bhi shelf ho to poora roll band hai.
- Dock ke upar se guzarna count nahi hota.

> **Note:** Ek hi cell par do baar aana pad sakta hai, jab aage alag gear aane wale hon.

## Hal tak pahuncho

### Example 1: ek chhoti aisle

Aisle `ST..` lo, gears 1 aur 2. Move 1 ek cell chal kar dock par aata hai, to jawab 1 hai. Gears 2 aur 1 hon to move 1 dock ke upar se column 3 par jata hai, aur move 2 ek cell wapas dock par aata hai, to jawab 2 hai.

**Kyun ye example?** Isse dikhta hai ki dock ke upar se guzarna aur us par rukna alag baatein hain.

### Brute force

Theek t moves ke baad possible cells ka set rakho aur har t ke liye agla set banao. R·C·K move numbers me har baar R·C tak cells dekhne padte hain, 200 by 200 par bahut slow.

### Optimal

Robot aage kya kar sakta hai ye sirf uske cell aur `moves mod K` par depend karta hai. To states zyada se zyada R·C·K hain. In par breadth first search ek ek move chalti hai aur har state tak sabse kam moves me pahunchti hai. Har state se chaar directions try karo aur roll ko cell by cell chalo. Pehla roll jo dock par khatam ho, wahin ruk jao.

## Code likho

Input padho, `fewestMoves` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:trolley-robot-changing-gears-run]]

Time complexity O(R · C · K · 4 · 3) hai aur extra space O(R · C · K) hai.

Aam galti: har cell ka ek hi visited mark rakhna. Tab doosre gear ke saath baad me aana kho jata hai.

**Jab niyam time ke saath badle, to time modulo period ko state me daalo.**
