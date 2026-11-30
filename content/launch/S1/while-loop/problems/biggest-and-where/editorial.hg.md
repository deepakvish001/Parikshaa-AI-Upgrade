## Samasya

**-10^9 se 10^9 tak ke `n` poore numbers, ek-ek karke padhe hue. Sabse badi value aur wo pehla din (1 se ginte hue) chhapo jis din wo aayi.**

```text
Input:  5
        3 -2 7 7 1
Output: 7 3
```

Ye "ab tak ka best" pattern hai, poori programming ke sabse zyaada use hone wale loops me se ek. Tum values par ek baar chalte ho aur dimaag me sirf 2 cheezein rakhte ho: ab tak dekhi sabse achhi value, aur wo kahan dekhi. 2 jaal chhote par aam hain: best kis value se **shuru** ho, aur **barabari** par kya karna hai.

## Samasya samjho

**Input.** Pehle `n`, phir agli line par `n` values. Starter `n` padhta hai. Values tum apne loop ke andar padhte ho, har round me ek.

- Kya values negative ho sakti hain? **Haan**, aur **saari** negative ho sakti hain. Karamjit ka hafta bura ho sakta hai.
- Kya sabse badi value repeat ho sakti hai? **Haan.** Tab humein wo **pehla** din chahiye jab wo aayi.
- Kya `n` 1 ho sakta hai? **Haan.** Tab akela din hi best din hai.
- Kya values `int` me aati hain? **Haan**: wo size me zyaada se zyaada 10^9 hain, aur hum unhe jodte nahi.

**Output.** Ek line par 2 numbers: sabse badi value, ek space, aur uska pehla din.

**Process.** Din 1 padho aur use best kaho. Har agle din uski value padho. Agar wo best se pakka badi hai, to wo naya best banti hai, aur hum uska din yaad rakhte hain. Aakhir me dono chhapo.

> **Note:** Values store karne ki zaroorat nahi. Har value ek baar dekhi jaati hai, compare hoti hai, aur phir bhula di jaati hai. Isliye 50000 dinon ke liye bhi memory chhoti rehti hai.

## Hal tak pahuncho

Chalo Karamjit ka register haath se padhte hain.

**Udaharan 1:** `3 -2 7 7 1` → `7 3`

Kyun ye example? Ye pehla sample hai. Best ek baar badalta hai (3 se 7), aur phir din 4 par barabari aati hai. Barabari jawab ko **nahi** hilaani chahiye, isliye din 3 hi rehta hai.

**Udaharan 2:** `-8 -3 -5 -3` → `-3 2`

Kyun ye example? Ye doosra sample hai, aur har value loss hai. Agar tum `best` ko 0 se shuru karo, to koi value kabhi badi nahi hoti, aur tum `0 0` chhapte ho: aisi value jo list me hai hi nahi.

**Udaharan 3:** `1 2 3 10` → `10 4`

Kyun ye example? Best bilkul aakhri din par hai. `while (i < n)` chalne wala loop 1 round pehle ruk jaata hai aur 10 kabhi nahi padhta.

**Udaharan 4:** `5 5 5` → `5 1`

Kyun ye example? Saare din barabar hain. `>` ke saath best din 1 ke baad kabhi nahi hilta, jo bilkul sahi hai. `>=` ke saath wo har din hilta hai aur din 3 par khatam hota hai.

**Observations.**

- Best ko list ki ek asli value se shuru hona chahiye. Din 1 natural choice hai, kyunki hamesha kam se kam 1 din hota hai.
- "Pehli baar aana" comparison ka sign tay karta hai. `>` pehla rakhta hai, `>=` aakhri.
- Din ka number bas loop counter `i` hai, us pal jab best badalta hai.

### Brute force

Har value ek list me rakho. Library ke `max` se sabse badi nikaalo. Phir list me shuru se wo value dhoondho, aur uski jagah plus 1 chhapo:

```text
READ n and all n values into a list
best ← max of the list
where ← first index of best in the list, plus 1
PRINT best, where
```

Is par bharosa karna aasaan hai, isliye hum ise checker ki tarah use karte hain. Par isse list chahiye (jo hum baad me seekhenge), ye saari 50000 values memory me rakhta hai, aur unpar 2 baar chalta hai.

### Optimal

```text
READ n
READ best            (the value of day 1)
where ← 1
i ← 2
WHILE i ≤ n:
    READ x
    IF x > best:
        best ← x
        where ← i
    i ← i + 1
PRINT best, where
```

Loop ke 3 hisse: start `i ← 2` hai (din 1 loop se pehle padh liya), condition `i ≤ n` hai, aur change `i ← i + 1` hai. Andar ka `if` hi poora idea hai.

**Ek galat mod: 0 se shuru karna.** "Best 0 se shuru hota hai, aur jo bhi bada ho wo use badal deta hai" theek lagta hai, aur zyaadatar profit lists par chalta bhi hai. Ye tab tootta hai jab har din loss ho: 0 kabhi nahi haarta, aur program `0 0` chhapta hai.

**Ek aur galat mod: `>=`.** Ye maasoom lagta hai, kyunki barabari me value to wahi hai. Par din bhi hil jaata hai, isliye tumhe **aakhri** best din milta hai. `3 -2 7 7 1` `7 4` chhapta hai.

**Teesra galat mod: `i < n`.** Agar tum `i` ko 2 se shuru karo aur `i < n` tak loop karo, to tum sirf `n - 2` aur values padhte ho, isliye aakhri din chhoot jaata hai.

> **Note:** "Ab tak ka best" loop me best ko pehli asli value se shuru karo, 0 ya 1000 jaise andaaze se nahi. Andaaza ya to kisi se nahi haarta, ya sabko hara deta hai.

## Code likho

Submit karne se pehle ye check karo:

- Kya tum din 1 loop se **pehle** padhte ho aur `where = 1` set karte ho?
- Kya `i` 2 se shuru hota hai, condition `i <= n` ke saath?
- Kya tum har round theek 1 value padhte ho?
- Kya comparison `x > best` hai, pakka bada?
- Kya tum usi `if` ke andar `where = i` update karte ho?
- Kya `i` har round 1 badhta hai, `if` ke bahar?
- Kya tum `best`, ek space, phir `where` chhapte ho?

[[code-tabs]]

Python aur JavaScript me starter saare words ek saath padhta hai, isliye din `i` ki value `data[i]` hai: din 1 `data[1]` hai, kyunki `data[0]` `n` hai.

## Jaancho aur seekho

Chalo pehle sample `3 -2 7 7 1` par code ka dry run karte hain.

[[visual:biggest-and-where-dry-run]]

| Din i | x | x > best? | best | where |
|---|---|---|---|---|
| 1 | 3 | (start) | 3 | 1 |
| 2 | -2 | nahi | 3 | 1 |
| 3 | 7 | haan | 7 | 3 |
| 4 | 7 | nahi (barabar) | 7 | 3 |
| 5 | 1 | nahi | 7 | 3 |

Phir `i` 6 ho jaata hai, loop rukta hai, aur `7 3` chhapta hai.

**Time complexity (samay) kya hai?** O(n): har din ka 1 round, har round me 1 comparison. Brute force bhi O(n) hai, par 2 passes ke saath.

**Space complexity kya hai?** O(1): `n`, `i`, `x`, `best` aur `where`. Brute force ko list ke liye O(n) chahiye.

**Dilchasp observations.**

- Yahi loop sign ko `x < best` karne par **sabse chhoti** value dhoondhta hai.
- Jaan-boojh kar **aakhri** best din chahiye ho, to `>=` hi sahi sign hai. Sign ek choice hai, isliye statement me barabari ka rule padho.

**Aam galtiyan.**

- Shuru me `best = 0`, jo saari values negative hone par fail hota hai.
- `>` ki jagah `>=`, jo barabari ka aakhri din deta hai.
- `while (i < n)`, jo aakhri din chhod deta hai.
- `where = i` bhool jaana, isliye din 1 hi reh jaata hai.
- `i++` ko `if` ke andar rakhna, isliye loop aise din par atak jaata hai jo behtar nahi hai.

> **Note:** "Ab tak ka best" loop ko hamesha 3 chhoti lists se test karo: saari values barabar, saari values negative, aur best aakhri din par. Ye 3 yahan lagbhag har bug pakad leti hain.

**Related problems.** `gcd-by-remainder` bhi har round me 2 variables ek saath update karta hai. `fibonacci-mod` pichhle rounds ki 2 values rakhta hai, "ab tak ka best" rakhne ka kareebi rishtedaar.

**Interview follow-up.** Sabse badi **aur** doosri sabse badi value chhapo. `best` aur `second` rakho. Jab koi value `best` ko hara de, to purana `best` `second` ban jaata hai. Warna, agar wo `second` ko hara de, to wo `second` ban jaati hai. Poochho ki kya sabse badi value ka repeat doosri sabse badi gina jaayega.

**Best ko din 1 se shuru karo, use sirf pakki badi value par badlo, din yaad rakho, aur `i <= n` se har din padho.**
