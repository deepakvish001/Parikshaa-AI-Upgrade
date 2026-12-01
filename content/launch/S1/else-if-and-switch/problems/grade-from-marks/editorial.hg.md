## Samasya

**Marks `m` 0 se 100 tak. Grade chhapo: 90 se 100 `A` hai, 75 se 89 `B` hai, 60 se 74 `C` hai, 33 se 59 `D` hai, aur 33 se neeche `F` hai.**

```text
Input:  95
Output: A
```

Ye else-if ladder ka classic kaam hai. 5 bands hain, aur har mark bilkul ek band me girta hai. Ladder apne sawaal upar se, ek ek karke, poochhti hai aur pehle "haan" par ruk jaati hai. Isliye yahan asli skill comparisons nahi hai. Asli skill hai rungs ka **order**, aur har line par sahi sign (`>=` ya `>`).

## Samasya samjho

**Input.** Ek poora number `m`. Starter ne use pehle se `m` naam ke `int` me padh liya hai.

- Kya `m` 0 ho sakta hai? **Haan.** 0, 33 se neeche hai, isliye `F` hai.
- Kya `m` 100 ho sakta hai? **Haan.** 100 sabse upar wale band me hai, isliye `A` hai.
- Jo mark bilkul line par baitha hai, wo kahan jaata hai? Table dekho: 90 "90 se 100" me hai, isliye `A` hai. 75 `B` hai, 60 `C` hai aur 33 `D` hai. **Line par pada mark hamesha upar wale band ka hota hai.**
- Kya bands ke beech koi gap ya overlap hai? **Nahi.** 89 `B` hai aur 90 `A`; 32 `F` hai aur 33 `D`. Har mark ka bilkul ek grade hai.

**Output.** Ek capital letter: `A`, `B`, `C`, `D` ya `F`. Line par aur kuch nahi.

**Process.** Wo band dhoondo jisme `m` hai, aur uska letter chhapo.

> **Note:** Har band 2 ends ke saath likha hai, jaise "75 se 89". Ladder me tumhe sirf neeche wala end chahiye. Jab program `B` wale rung par pahunchta hai, use pehle se pata hai ki `m >= 90` false tha, yaani `m` zyada se zyada 89 hai.

## Hal tak pahuncho

Chalo kuch report cards haath se grade karte hain. Har ek ke liye upar se sawaal poochho: "kya kam se kam 90 hai? kam se kam 75? kam se kam 60? kam se kam 33?" aur pehle haan par ruk jao.

**Udaharan 1:** `95` → `A`

Kyun ye example? Ye pehla sample hai. Sabse pehla sawaal, 95 >= 90, pehle hi haan hai. Jo ladder neeche se shuru hoti hai wo pehle 95 >= 33 poochhti hai, use bhi haan milta hai, aur galti se `D` chhapti hai.

**Udaharan 2:** `74` → `C`

Kyun ye example? Ye doosra sample hai, aur `B` ki line se 1 mark neeche hai. 74 >= 90 nahi, 74 >= 75 nahi, aur 74 >= 60 haan. Ye check karta hai ki `B` ki line off by one nahi hai.

**Udaharan 3:** `90` → `A`

Kyun ye example? Ye bilkul sabse upar wali line par hai. `m >= 90` ke saath ye `A` hai, jo sahi hai. `m > 90` ke saath pehla sawaal nahi ho jaata, aur mark fisal kar `B` par aa jaata hai.

**Udaharan 4:** `33` → `D`

Kyun ye example? Ye bilkul pass mark hai. `m >= 33` ke saath student `D` ke saath pass hota hai. `m > 33` ke saath student `F` ke saath fail hota hai, jo asli report card par bahut na-insaafi wala bug hai.

**Observations.**

- Bands "kam se kam" wale rules hain: kam se kam 90, kam se kam 75, kam se kam 60, kam se kam 33.
- "Kam se kam" wale rules me sabse badi line pehle aati hai. Tab har rung bharosa kar sakta hai ki upar ka har rung false tha.
- Line apne upar wale band ki hai, isliye har test `>=` hai.
- Aakhri `else` ko koi test nahi chahiye. Agar saare 4 sawaal nahi the, to `m` 33 se neeche hai.

### Brute force

Har band ko alag se check karo, uske dono ends likh kar, bilkul jaisa table kehta hai. Yahan order se fark nahi padta, kyunki bands kabhi overlap nahi karte:

```text
READ m
IF 90 <= m AND m <= 100: PRINT "A"
IF 75 <= m AND m <= 89:  PRINT "B"
IF 60 <= m AND m <= 74:  PRINT "C"
IF 33 <= m AND m <= 59:  PRINT "D"
IF 0 <= m AND m <= 32:   PRINT "F"
```

Ye chalta hai, aur ye accha checker hai, kyunki ye table ki line by line copy hai. Par isme har number 2 baar likhna padta hai, aur jawab milne ke baad bhi ye saare 5 sawaal poochhta hai. Agar ek jagah 89 ki jagah 88 type ho gaya, to ek mark kisi band me nahi girega.

### Optimal

```text
READ m
IF m >= 90:       grade ← "A"
ELSE IF m >= 75:  grade ← "B"
ELSE IF m >= 60:  grade ← "C"
ELSE IF m >= 33:  grade ← "D"
ELSE:             grade ← "F"
PRINT grade
```

Har rung sirf 1 number likhta hai. Har band ka upar wala end, upar wale rung se muft me mil jaata hai.

**Ek galat mod: neeche se shuru karna.** Bahut se beginners ladder usi order me likhte hain jisme wo sochte hain: pehle pass, phir behtar grades.

```text
IF m >= 33:       "D"
ELSE IF m >= 60:  "C"     (never reached)
ELSE IF m >= 75:  "B"     (never reached)
ELSE IF m >= 90:  "A"     (never reached)
ELSE:             "F"
```

95 ke liye pehla rung `m >= 33` true hai, isliye program `D` chhapta hai aur baaki sab ke paar kood jaata hai. Asal me 33 se 100 tak har mark ko `D` milta hai. `C`, `B` aur `A` wale rungs kabhi chal hi nahi sakte, kyunki jo bhi unpar pahunchta hai wo pehle se 33 se neeche hai.

**Ek aur galat mod: plain `if`s.** Agar tum `else` shabd hata do, to har check chalta hai. 95 ke liye `A`, `B`, `C` aur `D` wale checks sab true hain, aur 4 lines nikalti hain. Ladder pehle true rung par rukti hai; alag alag `if`s nahi rukte.

> **Note:** "Kam se kam" wale rules ke liye sabse oonchi line se neeche jao. "Zyada se zyada" wale rules ke liye, jaise bijli bill ke slabs, sabse neechi line se upar jao. Pehla rung likhne se pehle khud se poochho ki tumhare paas kaunsa rule hai.

## Code likho

Submit se pehle ye check karo:

- Kya pehla rung `m >= 90` hai, sabse oonchi line?
- Kya rungs order me neeche jaate hain: 90, 75, 60, 33?
- Kya har rung `>=` use karta hai, `>` nahi?
- Kya rungs `else if` se jude hain, plain `if` se nahi?
- Kya `F` ke liye aakhri `else` hai, bina condition ke?
- Kya tum 1 capital letter chhapte ho aur kuch nahi?

[[code-tabs]]

## Jaancho aur seekho

Chalo code ko pehle sample, `95`, par dry-run karte hain.

[[visual:grade-dry-run]]

| Step | m | grade | kya hota hai |
|---|---|---|---|
| read | 95 | – | marks padhe gaye |
| top | 95 | – | 95 >= 90 true hai |
| pick | 95 | A | baaki ladder chhoot jaati hai |
| print | 95 | A | `A` chhapta hai |

Sirf 1 sawaal poochha gaya. Doosre sample, 74, ke liye program 3 sawaal poochhta hai: 74 >= 90 (nahi), 74 >= 75 (nahi), 74 >= 60 (haan).

**Time complexity (samay) kya hai?** O(1): zyada se zyada 4 comparisons, mark kuch bhi ho. Brute force hamesha 5 checks karta hai, har ek me 2 comparisons, jo phir bhi O(1) hai.

**Space complexity kya hai?** O(1): 1 number aur 1 chhoti string.

**Dilchasp observations.**

- Sabse acche tests lines par aur unse 1 neeche hote hain: 90 aur 89, 75 aur 74, 60 aur 59, 33 aur 32. 0 aur 100 ke saath ye 10 marks hain, aur ye har boundary bug pakad lete hain.
- `switch` ye kaam nahi kar sakta. Ek `case` ek exact value hona chahiye, aur "75 se 89" ek range hai. Ranges ladder me jaati hain.
- Ladder kabhi `m <= 100` check nahi karti. Statement iska vaada karta hai, isliye code us par bharosa karta hai.

**Aam galtiyan.**

- Rungs neeche se upar likhna, jisse oonche grades kabhi nahi milte.
- Line par `>` use karna, jisse 90 ya 33 galat band me girta hai.
- Plain `if`s use karna, jisse ek mark kai grades chhapta hai.
- Har rung me dono ends dohrana, jaise `m >= 75 && m < 90`. Ye chalta hai, par har extra number typo ki ek aur jagah hai.
- Aakhri `else` bhool jaana, jisse 33 se neeche ke marks kuch nahi chhapte.

> **Note:** Aakhri `else` wali ladder hamesha bilkul 1 block chalati hai. Aakhri `else` ke bina wo zyada se zyada 1 block chalati hai, aur kuch inputs kuch bhi nahi chhaap sakte.

**Related problems.** `day-name-switch` bhi kai outputs me se ek chunta hai, par exact values se, isliye wo `switch` use karta hai. `sign-of-number-ladder` ek chhoti ladder hai jisme 3 nateeje hain aur bade 64-bit numbers.

**Interview follow-up.** Agar school har saal lines badal de to? Lines ko ek jagah rakho, naam wali values ki tarah jaise `A_LINE = 90`, taaki ladder me magic numbers chhupe na rahein. Course me aage, arrays aur loops ke saath, tum lines ko ek list me rakh kar upar se chal sakte ho.

**"Kam se kam" wale bands ke liye sabse oonchi line pehle rakho, har line par `>=` likho, rungs ko `else if` se jodo, aur aakhri `else` ko baaki sab pakadne do.**
