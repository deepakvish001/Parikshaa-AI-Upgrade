## Samasya

**Pattern banaye bina level k ki m-th beat ka dhol batao.**

```text
Input   Output
1       1
5 14
```

Level 5 ki beat 14 beech wali beat 9 ke baad hai, to wo level 4 ki beat 6 hai. Ye beech wali beat 5 ke baad hai, to level 3 ki beat 2. Ye ulte aadhe me hai, to level 2 ki beat 1, jo dhol 1 hai.

## Samasya samjho

- Level `k` ke pattern me `2^(k-1)` beats hain, to level 60 store karna namumkin hai.
- Naya dhol `k` position `2^(k-2) + 1` par hai.
- Uske baad wala hissa level `k - 1` hai, uski doosri beat se.

> **Note:** Positions ke liye 64 bits chahiye. `long long` ya `long` lo, aur JavaScript me `BigInt`.

## Hal tak pahuncho

### Example 1: level 4 ki beat 2

Level 4 me 8 beats hain aur half 4 hai. Beat 2 pehle aadhe me hai, jo level 3 ulta hai, to wo level 3 ki beat `4 + 1 - 2 = 3` hai. Level 3 me half 2 hai, aur beat 3 beech wali hai, to dhol 3 hai.

**Kyun ye example?** Isme ulte aadhe ke liye position palatni padti hai aur phir ek beech wali beat par rukte hain.

### Brute force

Har pattern pichhle se banao aur position m padho. Level 60 ke liye kisi bhi computer se zyada memory chahiye.

### Optimal

Dekho beat m kahan padti hai. Pehli `half = 2^(k-2)` beats me pattern level `k - 1` ulta hai, to beat m level `k - 1` ki beat `half + 1 - m` hai. `half + 1` par wo dhol `k` hai. Warna wo copy me hai: copy position `half + 1` ke baad level `k - 1` ki doosri beat se shuru hoti hai, to beat m wahan beat `m - half` hai. Har step me k ek ghatta hai, to ek sawaal zyada se zyada 60 calls me hal ho jaata hai.

## Code likho

Input padho, `beat` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:festival-drum-pattern-find-one-run]]

Time complexity O(t · k) hai aur extra space O(k) hai.

Aam galti: pehle aadhe me `m` ko waise hi rakhna. Wo aadha ulta bajta hai, isliye position ko palatna padta hai.

**Apne jaisa banne wali sequence ka ek item dhoondhne ke liye sirf usi hisse me jao jisme wo hai.**
