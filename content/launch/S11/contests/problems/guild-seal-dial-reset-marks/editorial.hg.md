## Samasya

**a se guna hone wale aur nishaanon par koodne wale dial ka T raat baad number nikalo.**

```text
Input         Output
11 3 1 10 2   6
9 2
10 3
```

Sample 1 me dial do raat me nishaan 9 par pahunchta hai, 2 par koodta hai, aur baad me 10 par.

## Samasya samjho

- Jump bhi ek raat leta hai, guna ki tarah.
- Bina jump ke dial x guna a ki powers wale set me ghoomta hai.
- Us set me har number ho, ye zaroori nahi.

> **Note:** T itna bada hai ki raat dar raat nahi chal sakte; alag states bhi `5 · 10^11` tak ho sakti hain.

## Hal tak pahuncho

### Example 1: Chhota dial

`p = 5`, `a = 2`, `x = 1` aur nishaan `4 → 1` lo: dial 1, 2, 4, 1 dikhata hai, yaani har 3 raat me dohrata hai.

**Kyun ye example?** Jump shuru par hi lautata hai, isliye saaf cycle banta hai.

### Brute force

Har raat chalna cycle length jitna hai, lagbhag `k · p` raatein.

### Optimal

Primitive root `g` lo aur har number ko `g^L` likho. `a = g^α` ho to `h = gcd(α, p-1)` lo. Do numbers ek orbit par tab hain jab unke `L` modulo `h` barabar hon, aur orbit par jagah `L/h` guna `α/h` ka inverse, modulo `(p-1)/h` hai. Sirf `2k+2` log chahiye, isliye `√(p·k)` ki baby table aur saste giant steps lo. Har orbit ke nishaan position se sort karo, to agla nishaan binary search se milta hai. Landing numbers sirf `k+1` hain, to safar `k+1` jumps me dohrata hai; `T` ko cycle length se modulo lo aur aakhir me ek power.

## Code likho

Input padho, `dialAfter` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:guild-seal-dial-reset-marks-run]]

Time complexity O(√(p·k) + k log k) hai aur extra space O(√(p·k) + k) hai.

Aam galti: Ye maan lena ki `a` sab numbers banata hai, ya orbit ke end se shuru par lautna bhool jaana.

**Log baar-baar ke guna ko gole par doori bana deta hai.**
