## Samasya

**0 se `d` tak `n` steps ke saare walks ka gold jodo, jahan gold is par hai ki walk kitne alag dunes dekhta hai.**

```text
Input        Output
4 0          46
5 3 10 1 1
```

4 raaton me laut aane wale 6 walks me se 2 do dunes dekhte hain aur 4 teen dunes. To 2·3 + 4·10 = 46.

## Samasya samjho

- Walk ke dunes saath-saath hote hain, isliye alag dunes ki ginti sabse east minus sabse west plus one hai.
- Steps ka kram maayne rakhta hai: do walks wahi dunes dekh kar bhi do alag diaries ho sakte hain.
- Agar `d` bahut door hai ya uski parity galat hai, to koi diary nahi hai.

> **Note:** West aur east ek doosre ke mirror hain, isliye `d` ki absolute value lo.

## Hal tak pahuncho

### Example 1: do dunes ki window

3 raatein aur d = 1 lo, window 2 dunes ki. Sirf walk 0 1 0 1 andar rehta hai, aur tabhi jab shuruaat west wala dune ho. To window ki ginti 1 hai. 3 dunes ke liye ginti 4 hai: patla walk do jagah fit hota hai, aur dono chaude walks ek-ek jagah.

**Kyun ye example?** Isse dikhta hai ki patla walk chaudi windows me dobara gina jaata hai.

### Brute force

Jagah, sabse west aur sabse east dune rakho. Iske karib n^3 states hain, 100000 raaton ke liye namumkin.

### Optimal

`I(k)` un walks ki ginti hai jo `k` dunes ki window me rehte hain, window ki saari jagahon par jodi hui. Dono deewaron par baar-baar reflection se har end point period `k + 1` par dohrata hai. Direct ends har period me ek binomial dete hain, mirror wale ends padosi binomials ka ek block, jo prefix sums O(1) me dete hain. Saare `k` milkar n/1 + n/2 + ... = n log n steps lete hain. `r` dunes wala walk `I(k)` me `k - r + 1` baar gina jaata hai. Isliye theek `k` dunes wale walks `I(k) - 2·I(k-1) + I(k-2)` hain.

## Code likho

Input padho, `diaryGold` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:gold-for-every-dune-diary-run]]

Time complexity O(n log n) hai aur extra space O(n) hai.

Aam galti: har deewar par sirf ek baar mirror karna. Do deewaron ke saath images dono taraf chalti rehti hain.

**Pehle "window me fit hota hai" gino; second difference use "theek utna" bana deta hai.**
