## Samasya

**`a` aur `b` ko itna badhao ki XOR `k` ho jaye, kam se kam laddoo jod kar.**

```text
Input   Output
1       1
5 6 2
```

Sample 1 me 5 aur 7 ka XOR 2 hai, to ek laddoo kaafi hai, aur zero kaafi nahi.

## Samasya samjho

- Ginti sirf badh sakti hai.
- Kisi bit ko saaf karne ke liye bahut laddoo lag sakte hain.
- Aakhri ginti `10^18` se upar ja sakti hai.

> **Note:** Jawab hamesha hota hai, kyunki dono ginti ek bahut uncha bit share kar sakti hain.

## Hal tak pahuncho

### Example 1: ek query haath se

`a = 4`, `b = 4`, `k = 7` lo. 4 se 7 tak ka koi jodaa nahi chalta, kyunki unka XOR 4 se chhota hota hai. Dono ginti bit 8 share karti hain: 8 aur 15 chalte hain, 15 laddoo jod kar.

**Kyun ye example?** Isme dikhta hai ki dono thali badhani pad sakti hain.

### Brute force

Total 0, 1, 2 aur har batwara jaancho. Jawab `10^18` ke paas ho sakta hai.

### Optimal

Jahan `k` me 1 hai, aakhri ginti `x` aur `y` me se theek ek ke paas wo bit hai. Jahan `k` me 0 hai, dono ke paas ya kisi ke paas nahi. To `x + y = k + 2c`, jahan `c` me dono me set bits hain, aur humein `x ≥ a`, `y ≥ b` ke saath sabse chhota `c` chahiye. Bit 60 se neeche chalo. State batati hai ki `x`, `a` se aur `y`, `b` se bada ho chuka hai ya nahi. Jab tak ginti badi nahi hui, uska bit purane bit se chhota nahi ho sakta. Ek hi state tak do raaste hon to `c` ka chhota prefix hamesha behtar hai, to sirf wahi rakho. Jawab `k + 2c - a - b` hai.

## Code likho

Input padho, `fewestLadoos` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:two-prasad-thalis-lucky-mix-run]]

Time complexity O(q · 61) hai aur extra space O(1) hai.

Aam galti: sirf ek thali badhana.

**`x ^ y` tay ho to sum sirf saajhe bits par nirbhar hai.**
