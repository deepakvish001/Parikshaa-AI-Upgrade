## Samasya

**Kaunsi classes parent constructor ke dauraan seats ki ginti likhti hain aur uske baad ka badlav ginti hain?**

```text
Input    Output
3 4      40 40
C 10     0 62
S 10 2   50 47
H 10 3   59
s 1
s 2
s 3
g
```

Plain coach 40 likhta hai. Sleeper se tab poocha jaata hai jab `side` aur `berths` 0 hain, to wo 0 likhta hai, jabki baad mein 62 rakhta hai. Chair car 50 likhti hai aur phir 47 hain. Gain hai 0 aur 62 minus 3, yaani 59.

## Samasya samjho

- `first` wahi hai jo `capacity()` ne bahut jaldi bola; ye asli capacity nahi hai.
- Seats hatne par `gained()` negative ho sakta hai.

> **Note:** `rows` safe hai, kyunki `Coach` ne use call se pehle set kiya.

## Hal tak pahuncho

### Example 1: banta hua sleeper

`S 3 1` banao. `new` har field ko 0 karta hai. `SleeperCoach` `super(3)` call karta hai. `Coach` `rows = 3` rakhta hai aur `capacity()` call karta hai, jo sleeper ka hai: 3 guna 0 aur 0. To `first` 0 hai. Uske baad hi `side` 6 banta hai aur `berths` 1; ab capacity 19 hai.

**Kyun ye example?** child ka method child ke apne fields set hone se pehle chal gaya.

### Brute force

Har `g` par har coach dekho aur antar jodo. Wo 60000 tak lines mein har ek ke liye 30000 coaches hain.

### Optimal

Constructor theek waise likho jaisa bola hai: `rows` set karo, phir `capacity()` call karo. `side` ko normal field rakho. `Yard` mein sum rakho: coach aaye to `capacity() - first` jodo, aur change par nayi capacity minus purani jodo.

## Code likho

Ek `Yard` banao, input ke operations kram se us par chalao, aur har jawab print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(n + q) hai aur extra space O(n) hai.

Aam galti: `side` ko `final int side = 6` banana, jisse wo constant ban jaata hai aur shuru se dikhta hai.

**Parent ke constructor mein child ke field ki umeed kabhi mat rakho.**
