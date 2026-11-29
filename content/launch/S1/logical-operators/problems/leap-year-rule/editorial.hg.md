## Samasya

**Ek saal `y` padho (1 se 10^9). Agar wo 4 se divisible hai aur 100 se nahi, ya agar wo 400 se divisible hai, to `LEAP` chhapo. Warna `NOT LEAP` chhapo.**

```text
Input:  2024
Output: LEAP
```

Is chapter ke pichhle problems ne sirf `&&` ya sirf `||` use kiya. Leap year rule ko ek hi condition me **dono** chahiye. Jaise hi aap inhe milaate ho, ek naya sawaal aata hai: pehle kaunsa hota hai? Ye problem usi order ke baare me hai, jise precedence kehte hain, aur un brackets ke baare me jo har padhne wale ko order saaf dikha dete hain.

## Samasya samjho

**Input.** Ek line me 1 poora number, saal `y`. Starter ne use pehle se ek `int` me padh liya hai.

- Kya `int` kaafi hai? **Haan.** `y` zyada se zyada 10^9 hai, aur remainders usse bhi chhote hain.
- Kya 400 se divisible saal 100 se bhi divisible hai? **Haan**, aur 4 se bhi. 2000 saare 3 tests pass karta hai. 400 wala rule aakhri faisla hai: wo leap year hai.
- Kya 100 se divisible har saal non-leap hai? **Nahi.** Sirf wo jo 400 se divisible nahi. 1900 leap year nahi hai, par 2000 hai.
- Code me "4 se divisible" kaisa dikhta hai? `y % 4 == 0`: 4 se bhaag dene ke baad remainder 0 hai.

**Output.** Bilkul 1 line: `LEAP` ya `NOT LEAP`, 1 space ke saath.

**Process.** 3 baatein pata karo: kya `y` 4 se, 100 se, 400 se divisible hai? Phir unhe waise jodo jaise rule kehta hai.

> **Note:** Operators ke baare me sochne se pehle rule ko chhote tests me badlo. Yahan tests hain `y % 4 == 0`, `y % 100 != 0` aur `y % 400 == 0`. Doosra `!=` use karta hai, kyunki rule kehta hai "100 se divisible **nahi**".

## Hal tak pahuncho

Chalo Selvi ke saath kuch calendars check karte hain.

**Udaharan 1:** `2024` → `LEAP`

Kyun ye example? Ye pehla sample hai, ek aam leap year. 2024 % 4 0 hai aur 2024 % 100 24 hai. To "4 se divisible aur 100 se nahi" true hai. OR ki ek true side kaafi hai.

**Udaharan 2:** `1900` → `NOT LEAP`

Kyun ye example? Ye doosra sample hai, mashhoor jaal. 1900 4 se divisible hai, to jaldi wala check leap kehta hai. Par ye 100 se bhi divisible hai, jo use cancel kar deta hai. Aur 1900 % 400 300 hai, to 400 wala rule ise nahi bachata.

**Udaharan 3:** `2000` → `LEAP`

Kyun ye example? Ye 4, 100 aur 400 teeno se divisible hai. Bracket wala hissa false hai, kyunki 2000 % 100 0 hai. Par 400 wala hissa true hai. Yahi saal dikhata hai ki teesra rule kyun hai.

**Udaharan 4:** `2023` → `NOT LEAP`

Kyun ye example? Ek aam saal. 2023 % 4 3 hai. Bracket false hai, aur 2023 % 400 23 hai, to 400 wala hissa bhi false hai. Jo code 4 wala test bhool jaata hai, ya precedence me kho deta hai, wo yahan `LEAP` chhapta hai.

Ye rahe 4 tarah ke saal ek saath:

| y | y % 4 == 0 | y % 100 != 0 | y % 400 == 0 | answer |
|---|---|---|---|---|
| 2024 | true | true | false | LEAP |
| 1900 | true | false | false | NOT LEAP |
| 2000 | true | false | true | LEAP |
| 2023 | false | true | false | NOT LEAP |

**Observations.**

- "4 se divisible" aur "100 se nahi" **saath me** sach hone chahiye: wo jodi AND se judi hai.
- "400 se divisible" andar aane ka alag raasta hai: wo jodi se OR se juda hai.
- To shape `(A && B) || C` hai.

### Brute force

Sawaal ek-ek karke poochho, sabse khaas case se neeche ki taraf, nested `if` ke saath:

```text
READ y
IF y mod 400 = 0:
    PRINT "LEAP"
ELSE:
    IF y mod 100 = 0:
        PRINT "NOT LEAP"
    ELSE:
        IF y mod 4 = 0:
            PRINT "LEAP"
        ELSE:
            PRINT "NOT LEAP"
```

Ye sahi hai, aur order maayne rakhta hai: 400 wala test pehle aana chahiye, warna 2000 100 wale test par ruk jaata. Ye 3 levels use karta hai aur 4 jagah se chhapta hai. Agle chapter ka `else if` ise sapaat banata hai, par yahan ek akeli condition aur bhi saaf hai.

### Optimal

```text
READ y
IF (y mod 4 = 0 AND y mod 100 ≠ 0) OR y mod 400 = 0:
    word ← "LEAP"
ELSE:
    word ← "NOT LEAP"
PRINT word
```

Pehle sample par bracket true hai, isliye `word` `LEAP` hai. Doosre sample par bracket false hai aur 400 wala hissa false hai, isliye `else` block `word` ko `NOT LEAP` set karta hai.

**Kya brackets chahiye?** Nahi. `&&` `||` se pehle hota hai, jaise `*` `+` se pehle hota hai. To `y % 4 == 0 && y % 100 != 0 || y % 400 == 0` ka matlab pehle se hi `(y % 4 == 0 && y % 100 != 0) || y % 400 == 0` hai. Ye jaisa hai waisa sahi hai. Hum phir bhi brackets likhte hain, kyunki tab line padhne ke liye kisi ko rule yaad nahi rakhna padta.

> **Note:** Conditions me precedence: pehle `!`, phir `==` aur `<` jaise comparisons, phir `&&`, phir `||`. Jab ek condition me `&&` aur `||` milen, to brackets lagao, chahe wo kuch na badlen.

**Ek galat mod: bracket kho dena.** Koi rule ko doosri taraf se sochta hai: "century nahi, ya 400 wala saal; aur har haal me 4 se divisible". Ye theek idea hai, aur brackets ke saath sahi hai:

```text
(y % 100 != 0 || y % 400 == 0) && y % 4 == 0
```

Ab brackets hatao aur 4 wala test aakhir me rakho, precedence ke baare me soche bina:

```text
y % 100 != 0 || y % 400 == 0 && y % 4 == 0
```

`&&` pehle hota hai, isliye iska matlab `y % 100 != 0 || (y % 400 == 0 && y % 4 == 0)` hai. 4 wala test ab 400 wale hisse ke andar phans gaya hai. 2023 ke liye `y % 100 != 0` true hai, aur OR wahin ruk jaata hai: `LEAP`. Brackets sajaawat nahi the. Wahi matlab the.

**Ek aur galat mod: sirf `y % 4`.** Ye 2024, 2023 aur 2000 pass kar leta hai. Ye 1900, 2100 aur 1700 par fail hota hai. Ye century saal asli zindagi me kam aate hain, isiliye ye bug itne lambe samay tak bacha rehta hai. Yahan ke tests unhe jaan-boojhkar shaamil karte hain.

**Ek chhota galat mod: 4 wala test hi nahi.** `y % 100 != 0 || y % 400 == 0` 2 exceptions yaad rakhta hai aur main rule bhool jaata hai. Lagbhag har saal me `y % 100 != 0` hota hai, isliye lagbhag har saal `LEAP` chhapta hai.

> **Note:** De Morgan aapka kaam check karne me madad karta hai. `(A && B) || C` ka ulta `(!A || !B) && !C` hai. Non-leap saal ke liye ye padhta hai: (4 se divisible nahi, ya 100 se divisible) aur 400 se divisible nahi. Ise 1900 par try karo: true, aur true. To 1900 `NOT LEAP` hai, jaisa socha tha.

## Code likho

Submit se pehle ye check karo:

- Kya saare 3 tests hain: `y % 4 == 0`, `y % 100 != 0`, `y % 400 == 0`?
- Kya 100 wala test `!=` hai, `==` nahi?
- Kya 4 aur 100 wale tests `&&` se jude hain, aur 400 wala `||` se?
- Kya aapne `&&` wali jodi ke chaaron taraf brackets lagaye?
- Kya `NOT LEAP` me bilkul 1 space hai?

[[code-tabs]]

## Jaancho aur seekho

Chalo code ko sample `2024` par dry-run karte hain.

[[visual:leap-year-dry-run]]

| Step | y | r4 | r100 | r400 | word |
|---|---|---|---|---|---|
| read | 2024 | – | – | – | – |
| rems | 2024 | 0 | 24 | 24 | – |
| check | 2024 | 0 | 24 | 24 | – |
| leap | 2024 | 0 | 24 | 24 | LEAP |

Phir `LEAP` chhapta hai. Bracket true tha, isliye `r400 == 0` kabhi check nahi hua.

**Time complexity (samay) kya hai?** O(1). 3 remainders, zyada se zyada 3 comparisons aur 1 print. Brute force bhi O(1) hai.

**Space complexity kya hai?** O(1): saal, 3 remainders aur ek word.

**Dilchasp observations.**

- `y % 4 == 0 && (y % 100 != 0 || y % 400 == 0)` bhi sahi hai. Ye isliye chalta hai kyunki 400 se divisible har saal 4 se bhi divisible hai.
- 400 saalon me bilkul 97 leap years hote hain: 4 se divisible 100 saal, minus 4 centuries, plus 400 se divisible 1 saal.
- Hisson ka order ye badalta hai ki kitne tests chalte hain, jawab nahi. Pehle `y % 4` test karna 4 me se 3 saalon ko ek hi step me reject kar deta hai.

**Aam galtiyan.**

- Sirf `y % 4 == 0` test karna, jo 1900 ko leap year bana deta hai.
- 4 wala test bhool jaana, jo 2023 ko leap year bana deta hai.
- Bina brackets ke hisse idhar-udhar karna, jisse `&&` galat padosiyon ko pakad leta hai.
- Jahan rule "100 se divisible nahi" kahe wahan `y % 100 == 0` likhna.

> **Note:** Mile-jule `&&` aur `||` wale kisi bhi rule ke liye rule ki har row ka ek input test karo. Yahan wo 4 tarah ke saal hain: sirf 4 se, 100 se par 400 se nahi, 400 se, aur kisi se nahi. Har ek alag hisse ki raksha karta hai.

**Related problems.** `vowel-or-consonant` sirf `||` se 5 comparisons jodta hai. `valid-date-check` yahi leap year rule use karta hai ye tay karne ke liye ki 29 February jaisi date asli hai ya nahi.

**Interview follow-up.** Saal `y` ke February me kitne din hain? Agar leap condition true hai to 29 chhapo, warna 28. Aur poore saal me kitne din hain? 366 ya 365. Wahi condition dono ka jawab deti hai, isliye use ek baar bilkul sahi karna faayde ka hai.

**Jab `&&` aur `||` milen, `&&` pehle jaata hai: brackets lagao taaki sabko dikhe.**
