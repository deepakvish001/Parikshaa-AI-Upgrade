## Samasya

**Har total time ke liye trips ki wo lines gino jinme do long trips kabhi saath na hon.**

```text
Input     Output
4 1       1 2 3 4
1 1 0 0
```

1 ghante ke short trip aur 2 ghante ke long trip se 4 ghante ki chaar duties banti hain.

## Samasya samjho

- Trips ka order matter karta hai.
- `a[L]` same length ke alag trips ki ginti hai.
- Long ka matlab `t` ghante se strictly zyada.

> **Note:** `t = 0` ho to har trip long hai, to har duty me ek hi trip hai.

## Hal tak pahuncho

### Example 1: 1 ghante ka short aur 2 ghante ka long trip

5 ghante me 11111, 1112, 1121, 1211, 2111, 212 jaisi duties banti hain: do 2 ghante wale trips tabhi theek hain jab unke beech 1 ho. To 221 bahar hai aur 212 andar.

**Kyun ye example?** Isse dikhta hai ki kai long trips chalenge, bas saath-saath nahi.

### Brute force

Do tables rakho, short par khatam aur long par khatam, aur har aakhri trip try karo. Ye karib n^2 / 2 multiplications hain, n = 50000 ke liye ek billion se zyada.

### Optimal

Duty ko aise kaato ki har long trip apne se pehle wale short trip ke saath rahe. Tab duty ek optional long trip aur phir blocks hai, aur series `(1 + L) / (1 - S(1 + L))` hai. Neeche wala multiply se banao, har round me sahi terms dugne karke uska inverse lo, aur upar wale se multiply karo.

## Code likho

Input padho, `timetables` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:maths-bus-depot-no-two-long-run]]

Time complexity O(n log n) hai aur extra space O(n) hai.

Aam galti: `1 / (1 - S - L)` likhna, jisme long trips saath khade ho sakte hain.

**Padosiyon ke beech ka niyam aksar sahi blocks chunte hi gayab ho jata hai, phir ek series inverse poori table de deta hai.**
