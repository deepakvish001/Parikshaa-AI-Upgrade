## Samasya

**Tay karo kaunsi reel pehle aur phir kaunsi uthani hai, taaki mahine ke looks sabse kam hon aur kisi number ko h se zyada na lagein.**

```text
Input    Output
3 2      23
10 1 1
```

Do looks me reel 2 pehle aani hi chahiye, chahe reel 1 sabse zyada maangi jaati ho. Total 23 hai.

## Samasya samjho

- Plan ek tree hai: pehla uthana upar, har taraf ki ek branch.
- Kisi number ke looks us tree me uski depth hain.
- `-1` ka matlab `n`, `2^h − 1` se zyada hai.

> **Note:** Line sorted hai, isliye har taraf phir ek stretch hai.

## Hal tak pahuncho

### Example 1: khula plan banaam limit wala

Requests 20, 2, 1 lo. Teen looks me 1, phir 2, phir 3 uthao: 20 + 4 + 3 = 27. Do looks me 2 pehle: 2 + 40 + 2 = 44.

**Kyun ye example?** Wahi requests bahut alag total dete hain, to limit matter karti hai.

### Brute force

Har pehla uthana try karo aur dono taraf phir shuru se solve karo. 100 reels ke liye plan bahut zyada hain.

### Optimal

`best[d][l][r]` ko stretch `l..r` ke sabse kam looks maano jab `d` looks bache hon. Koi ek reel `m` pehle uthti hai. Stretch ki har request us look ka paisa deti hai, aur dono taraf `d − 1` se solve hoti hain. To value request ka jod aur sabse sasta `m` hai. `d = 0` sirf khaali stretch ke liye chalta hai.

## Code likho

Input padho, `fewestLooks` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:thread-drawer-limited-looks-run]]

Time complexity O(h · n^3) hai aur extra space O(n^2) hai.

Aam galti: hamesha sabse zyada maangi reel pehle uthana. Isse ek taraf bahut lambi ya mehngi ho sakti hai.

**Depth ki limit table ka ek aur size ban jaati hai.**
