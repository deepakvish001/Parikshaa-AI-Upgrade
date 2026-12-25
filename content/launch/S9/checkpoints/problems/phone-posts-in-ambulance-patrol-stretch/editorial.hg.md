## Samasya

**Sabse kam kilometre batao jo jodne par stretch me kam se kam `m` posts ho jaayein.**

```text
Input        Output
4            15
10 25 10 4   0
12 48 10 3   0
10 25 10 2   20
30 30 10 3
```

10 se 25 tak ke stretch me posts 10 aur 20 hain. Do aur chahiye. Post 30 right me 5 km ki aur post 0 left me 10 km ki padti hai.

## Samasya samjho

- `k` ke har multiple par post hai, negative taraf bhi.
- Stretch ke dono ends gine jaate hain, to theek `l` ya `r` par wali post pehle se andar hai.
- Jawab lagbhag `10^18` tak ja sakta hai, isliye 64-bit numbers lo.

> **Note:** Andar ki posts `ceil(l/k)` se `floor(r/k)` tak ke multiples hain. Unki ginti in dono ka antar plus ek hai, aur koi post andar na ho to zero.

## Hal tak pahuncho

### Example 1: ek negative stretch

`l = -13`, `r = -11`, `k = 5`, `m = 2` lo. 5 ka koi multiple andar nahi. Left me agli post -15 hai, kharcha 2. Right me agli post -10 hai, kharcha 1. Do posts kam hain, to dono lo: jawab 3 hai.

**Kyun ye example?** Isme negative positions hain aur andar koi post nahi, yahi do jagah hain jahan laaparwah division galat hota hai.

### Brute force

Posts ek ek karke jodo, har baar sasti taraf se. `m` ek billion tak hai aur cases 10000, to ye bahut slow hai.

### Optimal

Ends se bahar ki pehli post tak ki dooriyan `left` aur `right` maano, dono 1 aur `k` ke beech. Us pehli post ke baad usi taraf har agli post `k` ki padti hai. Ek post kam ho to dono me se chhoti lo. Agar `need` 2 ya zyada hai, to dono pehli posts ka kharcha `left + right` hai, jo ek taraf plus `k` se kabhi zyada nahi. Baaki har post `k` ki.

## Code likho

Input padho, `minExtension` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:phone-posts-in-ambulance-patro-run]]

Time complexity O(t) hai aur extra space O(1) hai.

Aam galti: negative numbers par `/` ko floor samajhna, ya jawab 32-bit type me rakhna.

**Floor aur ceil se multiples gino, phir barabar mehenge steps se pehle dono saste pehle steps lo.**
