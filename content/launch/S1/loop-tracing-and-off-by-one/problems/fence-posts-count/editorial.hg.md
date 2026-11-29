## Samasya

**Ek seedhi baad `L` metre lambi hai. 0 metre par ek khamba hai, phir har `g` metre par 1 khamba, aur bilkul ant par 1 khamba. Loop se khambe gino aur ginti chhapo.**

```text
Input:  12 3
Output: 5
```

Ye sabse mashhoor off-by-one sawaal hai. Isi se poore parivaar ka naam pada hai: fence-post error. Lagbhag sabka pehla jawab `L / g` hota hai, aur lagbhag sab 1 se chook jaate hain. Ilaaj koi jaadu nahi hai. Tum wo positions likhte ho jahan loop chalta hai, pehli aur aakhri position dekhte ho, aur ginte ho.

## Samasya samjho

**Input.** Ek line me 2 poore numbers, `L` aur `g`. Starter ne inhe pehle se `L` aur `g` naam ke `int` variables me padh liya hai.

- Kya `g` `L` ke barabar ho sakta hai? **Haan.** Tab 0 par 1 khamba aur `L` par 1 khamba hai: 2 khambe.
- Kya `g` 1 ho sakta hai? **Haan.** Tab har metre par khamba hai, aur `L + 1` khambe hain.
- Kya aisa ho sakta hai ki `g` `L` ko divide na kare? **Nahi.** Statement vaada karta hai ki `g` `L` ko divide karta hai, isliye aakhri khamba bilkul `L` par aata hai.
- Kya jawab `int` ki seema paar kar sakta hai? **Nahi.** Sabse bada jawab 1000001 hai, `L` = 10^6 aur `g` = 1 ke liye. `int` kaafi hai.

**Output.** Ek line me 1 number: kitne khambe, dono siron ke khambe milakar.

**Process.** Ek variable `pos` ko khambon ki positions 0, `g`, `2g`, aur aage par chalao. Har round me ek counter me 1 jodo. `L` wale round ke baad ruko. Counter chhapo.

> **Note:** Baad me khambe aur gap hote hain. 4 gap ke liye 5 khambe chahiye, kyunki har gap ke baayein ek khamba chahiye, aur aakhri gap ke daayein bhi ek khamba chahiye. Gap `L / g` hain. Khambe 1 zyada hain.

## Hal tak pahuncho

Chalo Devraj ke khet ke saath chalkar haath se ginte hain.

**Udaharan 1:** `12 3` → khambe 0, 3, 6, 9, 12 par → `5`

Kyun ye example? Ye pehla sample hai. Ye dono jawabon ka fark dikhata hai: 12 / 3 se 4 gap bante hain, par khambe 5 hain. Agar tumhara program 4 chhapta hai, to usme fence-post bug hai.

**Udaharan 2:** `10 10` → khambe 0 aur 10 par → `2`

Kyun ye example? Gap poori side jitna hai, isliye loop sirf 2 round chalta hai. `pos < L` wala loop sirf 0 wala round chalata hai aur 1 chhapta hai. 1 khambe ki baad, baad nahi hoti.

**Udaharan 3:** `1 1` → khambe 0 aur 1 par → `2`

Kyun ye example? Ye sabse chhota input hai. Ye check karta hai ki baad chhoti ho tab bhi program dono sire ginta hai.

**Udaharan 4:** `1000000 1` → 1000001 khambe

Kyun ye example? Ye sabse bada jawab hai. Loop 1000001 round chalta hai. Ye har bhasha me tez hai, aur jawab phir bhi `int` me fit hota hai.

**Observations.**

- Pehli position 0 hai, `g` nahi. Shuruaat ka khamba asli hai aur gina jaana chahiye.
- Aakhri position `L` hai. Isliye `pos` ke `L` ke barabar hone par bhi loop chalna chahiye. Condition `pos <= L` hai.
- Positions 0, `g`, …, `L` hain. Yaani `k × g` values, `k` = 0, 1, …, `L / g` ke liye. 0 se `L / g` tak, dono shamil, `L / g + 1` values hain. Yahi formula hai.

### Brute force

Sabse seedha tareeka hai baad ke saath 1 metre ek baar chalna aur har metre par poochhna: kya yahan khamba hai?

```text
READ L, g
posts ← 0
FOR metre FROM 0 TO L (both included):
    IF metre MOD g = 0:
        posts ← posts + 1
PRINT posts
```

Khamba `g` ke har multiple par hai, aur 0 har number ka multiple hai. Ye loop `L + 1` checks karta hai, isliye `g` bada ho to dheema hai. Par isme galti karna mushkil hai, isliye ye tez loop ko check karne ka accha auzaar hai.

### Optimal

Seedha ek khambe se agle khambe par kood jao:

```text
READ L, g
posts ← 0
pos ← 0
WHILE pos <= L:
    posts ← posts + 1
    pos ← pos + g
PRINT posts
```

Loop har khambe ke liye ek baar chalta hai, isliye `L / g + 1` round karta hai. C, C++, Java aur JavaScript me ye ek `for` line hai: `for (pos = 0; pos <= L; pos += g)`. Python me ye `for pos in range(0, L + 1, g)` hai. `+ 1` zaroori hai kyunki `range` apni end value se pehle ruk jaata hai.

Jab loop par bharosa ho jaaye, tum seedha `L / g + 1` bhi chhap sakte ho. Phir bhi yahan loop likhna faayde ka hai: ye dikhata hai ki `+ 1` kahan se aata hai.

**Ek galat mod: `L / g`.** "12 metre, har 3 metre par khamba, to 4 khambe." Ye gap ginta hai. Sample 5 ki jagah 4 chhapta hai. Ye har ek test par galat hai, jo kismat ki baat hai: tum ise jaldi pakad lete ho.

**Ek aur galat mod: `pos < L`.** C++ me bahut se loops `i < n` likhe jaate hain, isliye haath aadat se `<` type karta hai. Tab `pos = L` wala round kabhi nahi chalta. 0, 3, 6 aur 9 ke khambe gine jaate hain, aur aakhri khamba kho jaata hai. `10 10` ke liye ye 1 chhapta hai.

> **Note:** Koi bhi loop chalane se pehle lesson ke do sawaal poochho. `pos` ki pehli value kya hai? 0. Aakhri value kya hai? `L`. Ab apni condition padho: kya wo `pos = L` ko andar aane deti hai? `pos < L` nahi deti.

## Code likho

Submit se pehle ye check karo:

- Kya `pos` 0 se shuru hota hai, `g` se nahi?
- Kya condition `pos <= L` hai, taaki aakhri khamba gina jaaye?
- Kya `pos` har round `g` se badhta hai, 1 se nahi?
- Kya counter loop ke baad chhapta hai, sirf ek baar?
- Python me kya range `range(0, L + 1, g)` hai, `+ 1` ke saath?
- Kya `10 10` se 2 aata hai, aur `1 1` se 2?

[[code-tabs]]

Saare 5 tabs wahi loop use karte hain. `int` type har jagah kaafi hai, kyunki ginti zyada se zyada 1000001 hai aur `pos` zyada se zyada 10^6.

## Jaancho aur seekho

Chalo code ko pehle sample, `12 3`, par dry-run karte hain.

[[visual:fence-dry-run]]

| Round | pos | pos <= 12? | baad me posts |
|---|---|---|---|
| 1 | 0 | haan | 1 |
| 2 | 3 | haan | 2 |
| 3 | 6 | haan | 3 |
| 4 | 9 | haan | 4 |
| 5 | 12 | haan | 5 |
| – | 15 | nahi: ruko | 5 |

Aakhri row wo check hai jo loop khatam karta hai. `pos` 15 ban jaata hai, aur 15 12 se zyada hai. Program 5 chhapta hai.

> **Note:** Is loop ka invariant hai: "`posts` ab tak dekhi gayi positions ki ginti hai". Shuruaat me ye sach hai, kyunki 0 positions dekhi gayi aur `posts` 0 hai. Har round 1 position dekhta hai aur 1 jodta hai. Isliye ant me `posts` positions ki ginti hai, yaani khambon ki ginti.

**Time complexity (samay) kya hai?** O(L / g): loop `L / g + 1` round chalta hai, aur har round 1 jod karta hai. Brute force O(L) hai, kyunki wo har metre dekhta hai. Formula `L / g + 1` O(1) hai.

**Space complexity kya hai?** O(1). Hum sirf `pos` aur `posts` rakhte hain.

**Dilchasp observations.**

- Khambon ki ginti gap ki ginti plus 1 hoti hai. Ye har seedhi baad ke liye sach hai, gap kuch bhi ho.
- Agar baad ek band khet ke chaaron taraf ghoomti, to pehla aur aakhri khamba ek hi hota. Tab khambe aur gap barabar hote. Jab sire mil jaayein, dhyaan se gino.
- Yahi idea bahut kuch ginta hai: lift me paar hone wali manzilein, Monday se Friday tak ke din, 12 se 20 tak ke pages.

**Aam galtiyan.**

- `L / g` chhapna, jo gap ginta hai.
- `pos < L` likhna, jo aakhri khamba chhod deta hai.
- `pos` ko `g` se shuru karna, jo shuruaat ka khamba chhod deta hai.
- Python me `range(0, L, g)` likhna, jo `L` se pehle ruk jaata hai.
- `pos` ko `g` ki jagah 1 se badhana, jo khambe nahi, metre ginta hai.

**Related problems.** `inclusive-seat-range` `f` se `l` tak seats ginta hai dono sire shamil karke, doosri kahani me wahi `+ 1`. `every-kth-number` positions `k`, `2k`, … `n` tak chhapta hai, aur wahan bhi aakhri value hi sabse aasaani se chhootti hai.

**Interview follow-up.** Agar `g` `L` ko divide na kare, aur aakhri gap chhota ho sakta ho, to? Tab khambe 0, `g`, `2g`, … par hain jab tak wo zyada se zyada `L` rahein, aur agar `L` `g` ka multiple nahi hai to `L` par 1 extra khamba. `10 3` ko haath se trace karo: khambe 0, 3, 6, 9 aur 10 par, yaani 5 khambe.

**Khambe gap plus 1 hote hain: `pos` ko 0 se `pos <= L` tak chalao, `g` ka kadam lo, aur har round gino.**
