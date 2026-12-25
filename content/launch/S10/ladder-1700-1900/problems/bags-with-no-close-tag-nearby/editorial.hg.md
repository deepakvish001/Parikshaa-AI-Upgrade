## Samasya

**Har stretch me wo bags gino jinke tag number se `D` ke andar stretch ka koi aur bag nahi.**

```text
Input            Output
5 3 2            1
10 20 11 30 19   3
1 5              3
2 4
3 5
```

Poore belt me 10 aur 11 ka fark 2 ke andar hai, 20 aur 19 ka bhi. Sirf 30 ka koi ek jaisa nahi.

## Samasya samjho

- Fark `|w[i] − w[j]| ≤ D` maayne rakhta hai, tags ka kram nahi.
- Stretch ke bahar wala ek jaisa bag nahi ginta.
- 30000 queries par har stretch par chal nahi sakte.

> **Note:** Position me sabse paas wala ek jaisa bag chahiye, aur wo tag number me sabse paas ho ye zaroori nahi.

## Hal tak pahuncho

### Example 1: teen bags aur `D = 5`

Tags 8, 14, 10. Bag 3 ka tag 10 hai, aur 8 aur 14 dono uske 5 ke andar hain. Sabse paas tag number 8 hai, jo bag 1 par hai, lekin belt par sabse paas wala ek jaisa bag 2 hai. To bag 3 kisi stretch me tabhi saaf hai jab stretch bag 3 se shuru ho: stretch 2 se 3 pehle hi kharab hai.

**Kyun ye example?** Isse dikhta hai ki saari paas wali values me se sabse latest position poochhni hai.

### Brute force

Har stretch ke saare jode milao. Kharch `q · n²`.

### Optimal

Bag `i` ke liye `L` `D` ke andar wala sabse latest pehla bag aur `R` pehla baad wala maano. Sorted tag values par segment tree, jo har value ki latest position rakhe, ek range maximum se `L` deta hai; `R` ke liye ulte belt par chalao. Bag `i` `[l, r]` me saaf hai jab `l` `(L, i]` me aur `r` `[i, R)` me ho. Ye `(l, r)` plane me ek rectangle hai aur har query ek point. `l` sweep karo: rectangle shuru ho to uski `r` range par 1 jodo, khatam ho to ghatao. Range add aur point value wala Fenwick tree us `l` ki queries ka jawab deta hai.

## Code likho

Input padho, `countClear` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:bags-with-no-close-tag-nearby-run]]

Time complexity O((n + q) log n) hai aur extra space O(n + q) hai.

Aam galti: sabse paas wali tag value hi dekhna, kisi bhi paas wali value ki latest position ki jagah.

**"[l, r] ke andar koi takraav nahi" ko har item ke achhe queries ke rectangle me badlo.**
