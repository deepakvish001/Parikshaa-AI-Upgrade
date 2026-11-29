## Samasya

**Nyima ke game me 2 dice hain: pehla 1 se `a` tak dikhata hai, doosra 1 se `b` tak (dono zyada se zyada 1000). Wo ordered jodiyan `(x, y)` gino jinme `x + y = s` ho. 2 loops use karo: bahar har `x`, andar har `y`.**

```text
Input:  3 4 5
Output: 3
```

Pichhli problem ne `i × j` ka poora grid chhapa tha. Ye problem usi tarah ke poore grid se guzarti hai, `a` rows aur `b` columns, par uske andar kuch chhapti nahi. Ye sirf match hone wale cells ginti hai.

## Samasya samjho

**Input.** 3 poore numbers `a`, `b` aur `s`, aapke liye pehle se padhe hue.

- Jodi kya hai? Pehle die ka ek face `x` aur doosre die ka ek face `y`.
- Kya kram maayne rakhta hai? **Haan.** Dice alag hain, to `(1, 4)` aur `(4, 1)` 2 results hain, jab tak dono fit hon. 2 six-sided dice aur `s = 7` ke saath, saare 6 results `(1, 6)`, `(2, 5)`, ..., `(6, 1)` gine jaate hain.
- Kya `x` aur `y` barabar ho sakte hain? **Haan.** 12 ke liye `(6, 6)` bilkul theek result hai.
- Kya jawab 0 ho sakta hai? **Haan**, jaise jab `s = 1` ho, ya jab `s`, `a + b` se bada ho.

**Output.** Ek number: ginti.

> **Note:** "2 alag cheezon ki jodiyan" aur "2 alag dice se jodiyan" ek sawaal nahi hain. Pehle wale me `(2, 5)` aur `(5, 2)` ek jodi hain. Yahan wo 2 results hain. Isiliye andar wala loop `x` se nahi, 1 se shuru hota hai.

## Hal tak pahuncho

Ek table socho jisme `a` rows (pehla die) aur `b` columns (doosra die) hain. Har cell `(x, y)` ek mumkin result hai. Hum har cell par jaate hain aur jab `x + y = s` ho to counter me 1 jodte hain.

**Udaharan 1:** `3 4 5` → `3`

Kyun ye example? Ye pehla sample hai. Results hain `(1, 4)`, `(2, 3)` aur `(3, 2)`. Dice ke size alag hain, to aap check kar sakte ho ki `y` kabhi 4 se aage nahi jaata.

**Udaharan 2:** `6 6 12` → `1`

Kyun ye example? Ye doosra sample hai. Akela result `(6, 6)` hai, jo dono dice ka aakhri face use karta hai. `< a` ya `< b` se likha loop ise chhod deta hai aur 0 chhapta hai.

**Udaharan 3:** `6 6 7` → `6`

Kyun ye example? 1 se 6 tak har `x` ka ek saathi `y = 7 − x` hai. Agar andar wala loop `y = x` se shuru ho, to wo sirf `(1, 6)`, `(2, 5)` aur `(3, 4)` dhoondhta hai, yaani 3.

**Udaharan 4:** `5 3 20` → `0`

Kyun ye example? Sabse bada total 5 + 3 = 8 hai, to 20 kabhi nahi ban sakta. Counter 0 hi rehta hai, aur use phir bhi chhapna hai.

| a b s | Results | Ginti |
|---|---|---|
| 3 4 5 | (1, 4), (2, 3), (3, 2) | 3 |
| 6 6 12 | (6, 6) | 1 |
| 6 6 7 | (1, 6) se (6, 1) | 6 |
| 5 3 20 | koi nahi | 0 |

**Observations.**

- Har `x` ke liye zyada se zyada ek `y` chal sakta hai: `y = s − x`. To ginti kabhi `a` se zyada nahi hoti.
- Counter dono loops se pehle ek baar set hota hai. Agar wo bahar wale loop ke andar set hota, to har naya `x` pehle ki mili jodiyan mita deta.
- Kaam `a × b` checks ka hai, zyada se zyada 10^6. Ye chhota hai.

### Brute force

Table ke har cell par jao: yahi nested loop hai, aur yahan hum yahi code submit karte hain.

```text
READ a, b, s
count ← 0
FOR x FROM 1 TO a:
    FOR y FROM 1 TO b:
        IF x + y = s THEN count ← count + 1
PRINT count
```

Andar ki line `a × b` baar chalti hai. Har die par 1000 faces ke saath ye 10^6 checks hain, jo Python me bhi pal bhar ka kaam hai. Is chapter ke liye yahi sahi auzaar hai: chhota hai, aur aap is par bharosa kar sakte ho.

### Optimal

Andar wala loop zaroorat se zyada kaam kar raha hai. Jab `x` tay ho gaya, to `y` ko `s − x` hi hona hai. To hum andar wala loop hata sakte hain aur bas check kar sakte hain ki wo ek `y` asli face hai ya nahi.

```text
READ a, b, s
count ← 0
FOR x FROM 1 TO a:
    y ← s - x
    IF y ≥ 1 AND y ≤ b THEN count ← count + 1
PRINT count
```

Ye `a × b` ki jagah `a` steps hain. Ye idea aapko `two-coin-ways` me phir milega, jahan 2 poore loops bahut zyada dheeme honge.

**Ek galat mod: `y` ko `x` se shuru karna.** Lesson me `i < j` wali jodiyan `j = i + 1` se aayi thi, aur `i ≤ j` wali `j = i` se. Wo aadat yahan copy karne se aadha jawab gayab ho jaata hai, kyunki `(5, 2)` kabhi try nahi hota. Pehle poochho: kya 2 cheezein ek hi list se hain, ya 2 alag lists se?

**Ek aur galat mod: bahar wala header copy karna.** `for (int y = 1; y <= a; y++)` likh dena, kyunki upar wali line me `a` tha, ek aasaan chook hai. Ye sirf tab sahi hai jab 2 dice ka size ek jaisa ho.

> **Note:** Har loop header zor se padho: "x 1 se a tak", "y 1 se b tak". Har hissa (start, check aur step) apna variable aur apni limit bataye.

## Code likho

Submit karne se pehle ye check karo:

- Kya `count` bahar wale loop se pehle ek baar 0 set hota hai?
- Kya `x` 1 se `a` tak aur `y` 1 se `b` tak jaata hai, dono `<=` ke saath?
- Kya andar wala loop `x` se nahi, 1 se shuru hota hai?
- Kya ginti dono loops ke baad ek baar chhapti hai, 0 hone par bhi?
- Kya `3 4 5` aur `6 6 12` par 3 aur 1 chhapta hai?

[[code-tabs]]

## Jaancho aur seekho

Chalo pehle sample `3 4 5` par code ka dry run karte hain.

[[visual:dice-dry-run]]

| x | Try kiye y | Match | Row ke baad count |
|---|---|---|---|
| 1 | 1, 2, 3, 4 | y = 4 | 1 |
| 2 | 1, 2, 3, 4 | y = 3 | 2 |
| 3 | 1, 2, 3, 4 | y = 2 | 3 |

Har row doosre die ke saare 4 faces try karti hai, kyunki andar wala loop har `x` ke liye poora chalta hai. Kul 12 checks hote hain aur 3 match karte hain.

**Time complexity (samay) kya hai?** Check `a × b` baar chalta hai: O(a × b), zyada se zyada 10^6. Ek loop wala version O(a) hai.

**Space complexity kya hai?** O(1): bas `a`, `b`, `s`, `x`, `y` aur counter.

**Dilchasp observations.**

- 2 dice ki jagah badal do to bhi jawab wahi rehta hai: `a b s` aur `b a s` ki ginti same hai.
- 1000 faces wale 2 dice ke liye sabse badi ginti 1000 hai, `s = 1001` par.

**Aam galtiyan.**

- Andar wala loop `x` se, jo sirf `x ≤ y` ginta hai.
- `< a` ya `< b`, jo aakhri face gira deta hai.
- Andar wale loop me `y <= a`, bahar wale se copy kiya hua.
- Counter bahar wale loop ke andar reset.

> **Note:** Alag size ke 2 dice wala test, barabar dice wale test se zyada galtiyan pakadta hai. Hamesha ek aisa try karo, jaise `4 9 10`.

**Related problems.** `product-grid-print` usi poore grid se guzarta hai aur har cell chhapta hai. `two-coin-ways` "sirf ek saathi chalta hai" wala idea use karke 2 loops ko 1 bana deta hai.

**Interview follow-up.** Agar `x + y ≤ s` wali jodiyan ginni hon to? Wahi 2 loops use karo aur `==` ko `<=` kar do. Ek loop wale idea se, har `x` ke liye gino ki 1 se `min(b, s − x)` tak kitne `y` hain, jab wo kam se kam 1 ho.

**2 loops se har jodi par jao jo dono 1 se shuru hon, matches ko unse pehle ek baar set kiye counter me gino, aur yaad rakho ki tay `x` ke liye sirf `y = s − x` chal sakta hai.**
