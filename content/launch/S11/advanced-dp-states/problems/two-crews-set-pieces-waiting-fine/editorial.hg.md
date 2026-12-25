## Samasya

**Pieces ko tez aur aadhi speed wali crew me baanto aur kram do taaki weighted finishing times ka total sabse kam ho.**

```text
Input   Output
4       44
3 1
1 2
2 4
4 4
```

Dono crews do do pieces leti hain, aur fines ka jod 44 banta hai.

## Samasya samjho

- `t[i]` senior ka time hai; trainee ko do guna lagta hai.
- Us piece ke taiyaar hone tak har ghante ka `w[i]` dena padta hai.
- Dono crews ek saath kaam karti hain.

> **Note:** Koi crew khaali reh sakti hai, waise trainee ko chhota piece dena aksar faayda karta hai.

## Hal tak pahuncho

### Example 1: ek crew ke andar kram

Ek crew ke paas do pieces hain, (10 ghante, fine 1) aur (1 ghanta, fine 5). Lamba pehle ho to 10 + 55 = 65. Chhota pehle ho to 5 + 11 = 16. Aam taur par piece a, b se pehle aata hai jab t(a) guna w(b) chhota ho t(b) guna w(a) se.

**Kyun ye example?** Do padosi badalne se kisi aur piece ka finishing time nahi badalta.

### Brute force

Har kram aur har piece ke liye dono crews try karo. Ye factorial ki tarah badhta hai aur das pieces ke aas paas namumkin ho jaata hai.

### Optimal

Swap se pata chalta hai ki har crew ko `t / w` ke badhte kram me kaam karna chahiye. Trainee har time ko do guna karta hai, to wahan bhi wahi kram hai. Ek baar sort karo. Ab pieces usi kram me padho; har piece kisi ek crew ke ant me judta hai. Senior ke paas `a` ghante hon aur ab tak ke sab pieces ka total `S` ho, to trainee ke paas `2 · (S − a)` ghante hain. Isliye akela `a` state hai. Piece jodne par senior side fine `w · (a + t)`, ya trainee side `w · 2 · (S − a + t)`.

## Code likho

Input padho, `leastFine` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:two-crews-set-pieces-waiting-f-run]]

Time complexity O(n · S + n log n), S is the sum of all times hai aur extra space O(S) hai.

Aam galti: Crew greedy se chunna. Ek piece jaldi khatam karne wali choice baad ke mehenge pieces ko late kar sakti hai.

**Pehle swap se kram tay karo, phir DP sirf bachi hui choices kare.**
