## Samasya

**Numbers ek ke baad ek aate hain, ek ya zyada lines par, aur aakhri number 0 hota hai. 0 se pehle wale numbers ka sum aur unki ginti chhapo. 0 khud nahi gina jaata.**

```text
Input:  250 -80 1200
        0
Output: 1370 3
```

Ye pehli problem hai jisme tumhe pata nahi ki kitne numbers aayenge. Shuru me koi `n` nahi hai. Input bas ek khaas value, 0, par ruk jaata hai. Aisi value, jiska matlab hai "data khatam", **sentinel** kehlaati hai. Yahan poori skill ye hai ki numbers ko `while` loop me padho aur sentinel par ruk jao, bina use jawab me ghusne diye.

## Samasya samjho

**Input.** Spaces aur line breaks se alag poore numbers. Aakhri number 0 hai, aur koi doosra number 0 nahi hai. 0 se pehle zyada se zyada 100000 numbers hain, aur har ek −1000000000 aur 1000000000 ke beech hai.

- Kya input sirf `0` ho sakta hai? **Haan.** Tab usse pehle koi number nahi, aur tum `0 0` chhapte ho.
- Kya numbers negative ho sakte hain? **Haan.** Negative number matlab paisa bahar gaya, isliye sum 0 se neeche ja sakta hai.
- Kya line breaks se fark padta hai? **Nahi.** `cin >> x`, `scanf` aur `In` box spaces aur line breaks ko ek jaisa skip karte hain. Number by number padho, kabhi line by line nahi.
- Sum kitna bada ho sakta hai? 100000 × 1000000000 = 10^14 tak. Ye 2^31 − 1 se bahut aage hai, isliye `total` C aur C++ me `long long` aur Java me `long` hona chahiye.

**Output.** Ek line: sum, ek space, aur ginti.

**Process.** Ek number padho. Jab tak wo 0 nahi hai, use jodo, gino, aur agla padho.

> **Note:** Starter tumhe variables deta hai par loop nahi. Sentinel tak padhna hi wo hissa hai jiski tum practice kar rahe ho, isliye read tumhare loop ke andar rehta hai.

## Hal tak pahuncho

Chalo Kunal ki cash book haath se chalate hain. Ek chalta hua `total` aur ek chalta hua `count` rakho, aur har number ko aate hi dekho.

**Udaharan 1:** `250 -80 1200 0` → `1370 3`

Kyun ye example? Ye pehla sample hai. 250, phir 170, phir 1370. Teen numbers jude, phir 0 ne loop rok diya. 0 ko ginti 4 tak nahi badhaani chahiye.

**Udaharan 2:** `-500 -1500 / 700 / -300 0` → `-1600 4`

Yahan har / input ki ek nayi line dikhata hai.

Kyun ye example? Ye doosra sample hai. Numbers 3 lines par faile hain, aur zyaadatar negative hain. Sum −500, −2000, −1300, −1600 chalta hai, yaani end me 0 se neeche hai. Line breaks kuch nahi badalte.

**Udaharan 3:** `0` → `0 0`

Kyun ye example? Din me koi entry hi nahi thi. Sabse pehla number hi sentinel hai, isliye loop body ko zero baar chalna chahiye. Dono jawab 0 se shuru hote hain aur 0 hi rehte hain.

**Udaharan 4:** `1000000000 1000000000 1000000000 0` → `3000000000 3`

Kyun ye example? Sum 3000000000 hai, jo 2147483647, sabse bade `int`, se bada hai. `int` total ke saath ye galat, yahan tak ki negative, number chhapta hai.

**Observations.**

- Kitne rounds chalenge ye data tay karta hai, counter nahi. Bilkul yahi wo jagah hai jahan `while` sahi loop hai.
- Test `x != 0` number padhne ke **baad** aur use use karne se **pehle** hona chahiye.
- Isliye ek read loop se pehle jaata hai, aur agla read loop body ke end me.
- Sum ko 64 bits chahiye; ginti zyada se zyada 100000 hai, par use bhi `long long` rakhne me kuch kharch nahi.

### Brute force

Input ke saare words ek list me padho. `"0"` ki position dhoondo. Usse pehle sab kuch data hai:

```text
words ← all words of the input
stop ← position of "0" in words
PRINT sum of words[0 .. stop-1], stop
```

Ye sahi hai aur accha checker banta hai. Par ye saare numbers ek saath memory me rakhta hai, aur lists use karta hai, jo course me baad me aati hain. Usse bhi zaroori, ye loop ko chhupa deta hai. Is chapter ka asli sawaal ye hai ki ek ek number karke sahi pal par kaise ruke.

### Optimal

```text
total ← 0
count ← 0
READ x
WHILE x ≠ 0:
    total ← total + x
    count ← count + 1
    READ x
PRINT total, count
```

Sentinel tak padhne ka ye classic shape hai: **padho, phir "sentinel nahi hai" par loop chalao, aur body ki aakhri line me dobara padho.** Har number use hone se pehle check hota hai.

**Ek galat mod: loop ke upar padhna.** Bahut se beginners ye likhte hain:

```text
x ← 1          (just to enter the loop)
WHILE x ≠ 0:
    READ x
    total ← total + x
    count ← count + 1
```

Ye theek dikhta hai, par check read se pehle chalta hai. Jab 0 aata hai, wo jud jaata hai (jisse nuksaan nahi) aur gina jaata hai (jisse hai). Pehle sample ke liye ye `1370 4` chhapta hai. `while` ki condition har round ke sirf upar check hoti hai, beech me kabhi nahi.

**Ek aur galat mod: do baar padhna.** Agar tum ek baar loop se pehle aur dobara body ke **upar** padho, to pehla number padh kar jodne se pehle hi phenk diya jaata hai. Pehle sample me 250 kho jaata hai aur 0 gina jaata hai: `1120 3`.

> **Note:** Poochho "check kahan hai, aur read kahan hai?" Check hamesha ek read aur us value ke use ke beech baitha hona chahiye, har ek baar.

## Code likho

Submit se pehle ye check karo:

- Kya loop se pehle bilkul ek read hai?
- Kya condition `x != 0` hai, taaki 0 loop khatam kare?
- Kya doosra read loop body ki **aakhri** line hai?
- Kya `total` `long long` (C, C++) ya `long` (Java) hai?
- Sirf `0` ke liye kya tum `0 0` chhapte ho?
- Kya tum pehle sum, phir 1 space, phir ginti chhapte ho?

[[code-tabs]]

## Jaancho aur seekho

Chalo code ko pehle sample, `250 -80 1200 0`, par dry-run karte hain.

[[visual:sum-zero-dry-run]]

| Round | x | total | count | kya hota hai |
|---|---|---|---|---|
| pehle | 250 | 0 | 0 | pehla number padha gaya |
| 1 | 250 | 250 | 1 | 250 0 nahi hai: jodo, gino, -80 padho |
| 2 | -80 | 170 | 2 | jodo, gino, 1200 padho |
| 3 | 1200 | 1370 | 3 | jodo, gino, 0 padho |
| ruko | 0 | 1370 | 3 | 0 loop khatam karta hai; `1370 3` chhapo |

Loop body 3 numbers ke liye 3 baar chali, aur sentinel padha gaya par kabhi use nahi hua.

**Time complexity (samay) kya hai?** O(k), jahan k 0 se pehle ki entries ki ginti hai: har ek ek baar padhi, jodi aur gini jaati hai. Space O(1) hai, sirf 3 variables, kyunki jodne ke baad koi number rakha nahi jaata. Brute force bhi O(k) time leta hai, par list ke liye O(k) space.

**Dilchasp observations.**

- Sentinel aisi value honi chahiye jo asli data kabhi na le. Yahan koi entry 0 nahi hai, kyunki 0 rupaye ki entry ka matlab hai kuch hua hi nahi. Agar 0 asli data ho sakta, to tumhe doosra sentinel chahiye hota, jaise ek word `END`.
- Yahi loop har "is value par ruko" wale input ke liye chalta hai: −1 tak marks padho, `STOP` tak naam padho.
- Agar data bina sentinel ke khatam ho sakta, to tum read ko hi check karte, jaise `while (cin >> x)`. Wo baad ka topic hai.

**Aam galtiyan.**

- Sentinel ko ginna, jisse ginti 1 zyada aati hai.
- Loop ke upar padhna, jisse pehla number kho jaata hai.
- Sum ko `int` me rakhna, jisse 3 bade numbers overflow karte hain.
- `total` ko loop ke andar shuru karna, jisse wo har round 0 ho jaata hai.
- Line by line padhna, jo tab toot jaata hai jab kai numbers ek line share karein.

> **Note:** Khaali din, yaani input `0`, ke liye loop zero baar chalta hai. Accha loop "koi data nahi" ko bina extra `if` ke sambhal leta hai.

**Related problems.** `count-digits-while` ek aur loop hai jiske rounds data tay karta hai, counter nahi. `halve-to-one` ek number ko tab tak badalta rehta hai jab tak wo rukne wali value tak na pahunche.

**Interview follow-up.** Sabse badi entry bhi kaise chhapoge? Ek `best` variable rakho, use pehle number se set karo, aur loop ke andar compare karo. Dhyaan rakho: agar input sirf `0` hai, to koi sabse badi entry nahi hai, isliye tumhe tay karna hoga ki kya chhapna hai.

**Loop se pehle ek baar padho, condition me sentinel test karo, body ki aakhri line me dobara padho, aur sum ko 64 bits me rakho.**
