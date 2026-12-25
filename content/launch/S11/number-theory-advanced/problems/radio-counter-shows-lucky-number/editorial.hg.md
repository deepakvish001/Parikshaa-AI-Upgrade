## Samasya

**Minute 1 se N tak wo minutes gino jab multiply hone wala counter number b dikhata hai.**

```text
Input       Output
12 2 4 10   5
```

`m = 12` aur `a = 2` me counter 2 ek baar dikhata hai aur phir 4 aur 8 ke beech jhoolta hai. Number 4 har even minute par aata hai, to 10 minute me 5 points.

## Samasya samjho

- Minute `k` par counter `a^k mod m` dikhata hai.
- `N` 10^18 tak ho sakta hai, to minutes par chal nahi sakte.
- `m` composite ho sakta hai, to shuru ke kuch numbers shayad kabhi wapas na aayein.

> **Note:** Shuruaati hissa zyada se zyada 30 lamba hai, kyunki 2^30, 10^9 se bada hai.

## Hal tak pahuncho

### Example 1: loop se pehle ek chhoti tail

`m = 24`, `a = 2` lo. Counter 2, 4, 8, 16, 8, 16 aur aise hi dikhata hai. Numbers 2 aur 4 ek hi baar aate hain. Minute 3 se loop 8, 16 hai, jiski length 2 hai.

**Kyun ye example?** Isse dikhta hai ki koi number dikh kar bhi dobara kabhi nahi aa sakta.

### Brute force

Tab tak chalo jab tak koi number repeat na ho. Loop lagbhag 10^9 lamba ho sakta hai, jo bahut slow hai aur store karne ke liye bahut bada.

### Optimal

`a` aur `m` ka common prime factor 30 steps ke andar `m` wali apni poori power bhar leta hai. To minute 30 se values ek pure loop banati hain, jahan `a` se multiply ko ulta kiya ja sakta hai. Wo 30 minute seedha chalo. Phir `x·a^t = b` wala sabse chhota `t ≥ 1` baby-step giant-step se nikaalo. Loop length wahi search hai, `b` ki jagah `x` rakh kar. Ginti `(left - t) / length + 1` hai. `b` loop par na ho to table ka match jhootha ho sakta hai, isliye fast power se check karo.

## Code likho

Input padho, `countShows` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:radio-counter-shows-lucky-numb-run]]

Time complexity O(√m) hai aur extra space O(√m) hai.

Aam galti: composite `m` par minute 0 se hi saada baby-step giant-step lagana. Usme `a` ka inverse chahiye hota hai.

**Aisi har sequence ek chhoti tail aur uske baad ek saaf loop hai.**
