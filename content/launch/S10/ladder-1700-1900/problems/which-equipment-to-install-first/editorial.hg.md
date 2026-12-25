## Samasya

**Installation ka aisa order banao ki har contract ke rate guna shuru hone ke din ka jod sabse chhota ho.**

```text
Input   Output
3 3     60
4 3 1
4 100
5 011
1 101
```

Contract 2 sabse keemti hai aur use kinds 2 aur 3 chahiye, jo milkar 4 din lete hain, to wo pehle jaate hain.

## Samasya samjho

- Contract tab tak har din paisa khota hai jab tak uska aakhri zaroori kind na lag jaaye.
- Kisi set ke kinds kis din poore honge ye unki durations ka jod hai, order chahe jo ho.
- `n ≤ 17` hai, to zyada se zyada 131072 sets hain.

> **Note:** Nuksaan step step gin sakte ho: kaam ke har din ka kharch saare adhoore contracts ka total rate hai.

## Hal tak pahuncho

### Example 1: do kinds, teen contracts

Din 2 aur 3. Contracts: 6 ko kind 1, 1 ko kind 2, 10 ko dono. Kind 1 pehle: 2 · 17 = 34, phir 3 · 11 = 33, total 67. Kind 2 pehle: 3 · 17 = 51, phir 2 · 16 = 32, total 83. To kind 1 pehle.

**Kyun ye example?** Isse ek step ka kharch dikhta hai: duration guna abhi intezaar me rate.

### Brute force

Saare `n!` orders try karo. 17 kinds ke liye bahut slow.

### Optimal

`ready[S]` un contracts ka total rate maano jinke saare kinds `S` me hain. Har rate ko uske apne set par rakho aur ek ek bit karke sum over subsets chalao. Phir `best[S + i] = best[S] + t[i] · (all − ready[S])`, kyunki `t[i]` dinon me `ready[S]` ke bahar ka har contract intezaar karta hai; is step se poore hone wale bhi step ke ant tak rukte hain. `i` par minimum lo. Jawab saare kinds ka `best` hai.

## Code likho

Input padho, `minLoss` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:which-equipment-to-install-fir-run]]

Time complexity O(m · n + 2^n · n) hai aur extra space O(2^n) hai.

Aam galti: kinds ya contracts ko kisi ratio se sort karna; equipment ka saajha hona aise har niyam ko tod deta hai.

**Jab completion kharch judte hain, to har step par abhi intezaar wale total rate ka charge lagao.**
