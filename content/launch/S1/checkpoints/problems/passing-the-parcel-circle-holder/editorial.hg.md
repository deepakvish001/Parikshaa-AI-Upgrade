## Samasya

**Circle me k passes ke baad parcel kis seat par hai, ye batao.**

```text
Input    Output
6 4 13   5
```

6 seats hain aur parcel seat 4 se shuru hota hai. 13 passes me do poore chakkar nikal jaate hain aur ek pass bachta hai, to seat 5.

## Samasya samjho

- `n` bachchon ki ginti hai.
- `s` wo seat hai jahan se parcel shuru hota hai.
- `k` passes ki ginti hai aur bahut badi ho sakti hai.

> **Note:** Seat numbers 1 se shuru hote hain, isliye seedha remainder 0 de sakta hai, jo koi seat nahi.

## Hal tak pahuncho

### Example 1: paanch ka gol ghera

5 seats lo, seat 4 se shuru karo aur 8 baar pass karo. 0 se ginne par start position 3 hai. 8 jodo to 11. 11 ko 5 se divide karne ka remainder 1 hai. 1 se ginti par seat 2. Haath se: 5, 1, 2, 3, 4, 5, 1, 2. Jawab milta hai.

**Kyun ye example?** Parcel aakhri seat se do baar aage nikalta hai, isliye wrap sach me use hota hai.

### Brute force

Parcel ko ek-ek seat pass karo aur `n` ke baad wapas 1 par aao. Sahi hai, par `k` sau crore ho sakta hai, to poore chakkar pehle hata dene chahiye.

### Optimal

`n` passes ka ek poora chakkar parcel ko wapas le aata hai, isliye sirf `k % n` maayne rakhta hai. Remainder theek se use karne ke liye seats ko 0 se shuru karo: start `s - 1`. `k` jodo, `n` se remainder lo, aur seat number par wapas aane ke liye 1 jodo.

## Code likho

Input padho, `holder` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:passing-the-parcel-circle-hold-run]]

Time complexity O(1) hai aur extra space O(1) hai.

Aam galti: `(s + k) % n` likhna. Jawab aakhri seat ho to ye 0 print karta hai.

**Zero par shift karo, remainder lo, aur wapas shift karo.**
