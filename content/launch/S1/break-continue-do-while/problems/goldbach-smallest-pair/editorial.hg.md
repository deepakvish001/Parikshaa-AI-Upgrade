## Samasya

**Damodar ke paas even number `n` paudhe hain (4 ≤ n ≤ 10^6). 2 primes `p ≤ q` chhapo jinme `p + q = n` ho aur `p` jitna ho sake chhota ho. `p = 2, 3, ...` try karo, `p` aur `n − p` ko prime ke liye test karo, aur pehli chalne wali jodi par ruk jao.**

```text
Input:  28
Output: 5 23
```

Ye is chapter ki sabse mushkil search hai. Bahar wale loop ka har round `p` par ek prime test chalata hai, aur shayad `q` par doosra. Har test ka apna flag aur apna `break` hai. Phir bahar wale loop ko apna khud ka `break` chahiye. Gino to: 3 alag loops me 3 tak breaks. Yahan loop ke andar loop chalega; nested loops ka asli chapter agla hai.

## Samasya samjho

**Input.** Ek even poora number `n`, aapke liye pehle se padha hua.

- Kya `p` aur `q` ek jaise ho sakte hain? **Haan.** 4 ka jawab `2 2` hai, aur 6 ka `3 3`.
- `p ≤ n / 2` kyun? Kyunki `p ≤ q` aur `p + q = n`, to `2p ≤ n`. `n / 2` ke aage har jodi bas pehle wali jodi ulti hui hai.
- Kya jodi hamesha hoti hai? 4 se 10^6 tak ke har even `n` ke liye, **haan**. (Ki 2 se bada har even number chalta hai, ye ek mashhoor andaaza hai jise Goldbach's conjecture kehte hain. Kisi ne ise prove nahi kiya, par 10^6 se bahut aage tak check kiya ja chuka hai.)
- Search kitni door jaati hai? Kabhi `p = 523` se aage nahi, jo `n = 503222` ke liye chahiye. Zyada tar `n` ke liye jawab `p` 20 se neeche hota hai.

**Output.** Ek line: `p`, ek space, `q`.

> **Note:** "Sabse chhota `p`" tay karta hai ki kaunsi jodi chhapni hai. 28 ke liye `5 23` aur `11 17` dono prime jodiyan hain, par sirf `5 23` maani jaati hai, kyunki search pehle 5 tak pahunchti hai.

## Hal tak pahuncho

Search loop `p` ko 2 se upar badhata hai. Har `p` ke liye hum 2 sawaal poochhte hain: kya `p` prime hai, aur kya `q = n − p` prime hai? Pehla `p` jahan dono jawab haan hon, wahi jawab hai, kyunki hum kram se upar jaate hain.

Har sawaal lesson wala prime test hai: flag true rakho, `d = 2, 3, ...` tab tak try karo jab tak `d × d` us number se zyada na ho, aur agar `d` use divide kare, to flag false karo aur `break` karo.

**Udaharan 1:** `28` → `5 23`

Kyun ye example? Ye pehla sample hai, aur isme har tarah ka round dikhta hai. `p = 2` aur `p = 3` par `p` prime hai par `q` (26 aur 25) nahi. `p = 4` par `p` khud prime nahi, to hum `q` test kiye bina `continue` karte hain. `p = 5` par dono pass hote hain, aur hum break karte hain.

**Udaharan 2:** `4` → `2 2`

Kyun ye example? Ye doosra sample hai. Loop sirf `p = 2` ke liye chalta hai, kyunki `4 / 2 = 2`. Ye dikhata hai ki `p` aur `q` barabar ho sakte hain, isliye loop ko `<=` ke saath `n / 2` tak jaana chahiye.

**Udaharan 3:** `12` → `5 7`

Kyun ye example? `p = 3` par `q = 9 = 3 × 3` milta hai. Jo prime test `d × d < 9` use kare, wo kabhi `d = 3` try nahi karta, 9 ko prime kehta hai, aur `3 9` chhapta hai.

**Udaharan 4:** `100` → `3 97`

Kyun ye example? 100 ki 6 prime jodiyan hain: 3 97, 11 89, 17 83, 29 71, 41 59 aur 47 53. Jis program me breaks sirf prime tests ke andar hon, wo saari 6 lines chhapta hai.

| n | Try kiye p | Har pehle wala p kyun fail hua | Jawab |
|---|---|---|---|
| 28 | 2, 3, 4, 5 | 26 prime nahi, 25 prime nahi, 4 prime nahi | 5 23 |
| 4 | 2 | koi nahi | 2 2 |
| 12 | 2, 3, 4, 5 | 10 prime nahi, 9 prime nahi, 4 prime nahi | 5 7 |
| 100 | 2, 3 | 98 prime nahi | 3 97 |

**Observations.**

- Jab `p` prime nahi hai, to `q` test karna bekaar kaam hai. `continue` use 1 shabd me chhod deta hai.
- Prime test ke andar ka `break` sirf us test ke baare me hai. Wo search nahi rok sakta, isliye bahar wale loop ko apna `break` chahiye.
- Dono flags sirf abhi wale `p` ke baare me hain, isliye har round me dono phir se true set hote hain.

### Brute force

Sieve se 0 se `n` tak har number ko prime ya non-prime mark karo: shuru me sabko "prime" mark karo, aur har prime `i` ke liye `i × i`, `i × i + i`, aur aage kaat do. Phir 2 se `n / 2` tak har `p` check karo aur pehli jodi rakh lo.

```text
READ n
mark 0 and 1 as not prime, all others as prime
FOR i FROM 2 TO n:
    IF i is marked prime THEN cross out i*i, i*i + i, ... up to n
FOR p FROM 2 TO n / 2:
    IF p and n - p are marked prime and no pair kept yet THEN keep (p, n - p)
PRINT the kept pair
```

Ye achha check hai, kyunki ye "prime" bilkul alag tareeke se tay karta hai, bina trial division, flag ya `break` ke. Par isme `n + 1` marks ki list chahiye. Lists arrays chapter me aati hain, aur is problem ke liye unki zaroorat nahi.

### Optimal

```text
READ n
FOR p FROM 2 TO n / 2:
    q ← n - p
    pPrime ← true
    FOR d FROM 2 WHILE d × d ≤ p:
        IF p MOD d = 0 THEN pPrime ← false, BREAK      (leaves the d loop)
    IF NOT pPrime THEN CONTINUE                        (next p)
    qPrime ← true
    FOR d FROM 2 WHILE d × d ≤ q:
        IF q MOD d = 0 THEN qPrime ← false, BREAK      (leaves the d loop)
    IF qPrime THEN BREAK                               (leaves the p loop)
PRINT p, q
```

C, C++, Java aur JavaScript me `p` aur `q` ko `for` loop se pehle declare karo, taaki `break` ke baad bhi unme jawab rahe.

**Ek galat mod: bahar ka break nahi.** "Maine `break` to likh diya" sochkar ruk jaana aasaan hai. Par wo dono breaks `d` loops ke andar hain. `p` loop chalta rehta hai, aur har agli jodi bhi chhap jaati hai. 28 ke liye 2 lines aati hain: `5 23` aur `11 17`.

**Ek aur galat mod: `p` ko `n / 2` se aage jaane dena.** Agar bahar wala loop `n − 2` tak chale aur usme bahar ka break bhi na ho, to jodiyan 2 baar aati hain, dono taraf se ek-ek baar: `5 23` aur baad me `23 5`. Bound `n / 2` `p ≤ q` banaye rakhta hai.

> **Note:** Prime test ek baar likho, use 2, 9, 25 aur 23 par check karo, aur phir naam badalkar `q` ke liye copy karo. Functions ke bina (wo baad ka chapter hai), dhyan se kiya copy sabse saaf tareeka hai.

## Code likho

Submit karne se pehle ye check karo:

- Kya `p` 2 se shuru hota hai aur `<=` ke saath `n / 2` par rukta hai?
- Kya `pPrime` aur `qPrime` `p` loop ke andar true set hote hain?
- Kya dono prime tests `d * d <= x` use karte hain, `<=` ke saath?
- Jab `p` prime nahi hai, kya `continue` hai?
- Jab dono flags true hon, kya `p` loop ke liye `break` hai?
- Kya `28`, `4` aur `12` par `5 23`, `2 2` aur `5 7` chhapta hai?

[[code-tabs]]

## Jaancho aur seekho

Chalo pehle sample `28` par code ka dry run karte hain.

[[visual:goldbach-dry-run]]

| p | q | p prime? | q prime? | Kya hota hai |
|---|---|---|---|---|
| 2 | 26 | haan | nahi, 2 divide karta hai | agla p |
| 3 | 25 | haan | nahi, 5 divide karta hai | agla p |
| 4 | 24 | nahi, 2 divide karta hai | test nahi hua | continue |
| 5 | 23 | haan | haan | bahar ka break |

Program `5 23` chhapta hai.

**Time complexity (samay) kya hai?** Agar jawab `P` hai, to hum zyada se zyada `P` rounds chalate hain, aur har round me `q` test ka kharcha lagbhag √n tak hai. `P ≤ 523` aur √n ≤ 1000 ke saath, ye zyada se zyada lagbhag 5 × 10^5 steps hain, aur aam taur par bahut kam.

**Space complexity kya hai?** O(1): bas `n`, `p`, `q`, `d` aur 2 flags.

**Dilchasp observations.**

- Jawab `p`, `n` ke muqable bahut chhota hai. Primes itne aam hain ki jodi lagbhag turant mil jaati hai.
- `p = 2` sirf `n = 4` ke liye chalta hai, kyunki kisi bhi bade even `n` ke liye `q = n − 2` even hai aur 2 se bada hai.

**Aam galtiyan.**

- Bahar wale loop ke liye `break` nahi, to kai jodiyan chhap jaati hain.
- Flags sirf ek baar, bahar wale loop se pehle, set karna, to ek hi failure hamesha ke liye chipak jaata hai.
- `d * d < x`, to 9, 25 aur 49 jaise squares prime ban kar pass ho jaate hain.
- `<=` ki jagah `<` ke saath `n / 2` tak jaana, jo 4 ke liye `2 2` aur 6 ke liye `3 3` chhod deta hai.
- `p` ko 1 se shuru karna, jo prime nahi hai.

> **Note:** Jo search 1 line chhapni chahiye, uske liye aisa test jisme kai jawab hon, chhoote hue `break` ka sabse achha jaal hai. Yahan 1000 ki 28 prime jodiyan hain.

**Related problems.** `prime-check-flag` akela prime test hai. `next-prime-after` ek search ke andar 1 prime test rakhta hai; yahan 2 hain, saath me ek `continue`.

**Interview follow-up.** Pehli jodi chhapne ki jagah `n` ki saari prime jodiyan kaise ginoge? Bahar ka `break` hata do, ek counter rakho, aur jis jodi ke dono flags true hon uske liye 1 jodo. 1000 ke liye ginti 28 hai.

**Har `p` ke liye dono flags reset karo, `p` prime na ho to `continue` karo, aur bahar wale loop ko uska apna `break` do, kyunki prime tests ke andar ke breaks sirf unke loops chhodte hain.**
