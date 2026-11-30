## Samasya

**Ek number `d` −10 se 20 tak. `switch` use karke 1 se 7 ke liye `Monday` se `Sunday` chhapo. Kisi bhi aur number ke liye `INVALID` chhapo.**

```text
Input:  3
Output: Wednesday
```

Yahan hum **ek** value ko **exact** options se compare karte hain: kya ye 1 hai? kya 2 hai? ... kya 7 hai? Else-if ladder bhi ye kar sakti hai, par `switch` ise zyada saaf kehta hai. Asli sabak wo 2 chhote shabd hain jo switch ko safe banate hain: har case ke end me `break`, aur baaki sab ke liye `default`.

## Samasya samjho

**Input.** Ek poora number `d`. Starter ne use pehle se `d` naam ke `int` me padh liya hai.

- Kya `d` 0 ya negative ho sakta hai? **Haan.** Sheet me 0 ya −3 jaisa typo ho sakta hai. Ye din nahi hain, isliye ye `INVALID` chhapte hain.
- Kya `d` 7 se bada ho sakta hai? **Haan**, 20 tak. Phir se `INVALID`.
- Kaunsa number Sunday hai? **7.** Hafta Monday ke liye 1 se shuru hota hai, isliye Sunday ke liye 7 par khatam hota hai. Koi din 0 nahi hai.

**Output.** Bilkul 1 shabd 1 line par. Din ke naamon me pehla letter capital aur baaki chhote hote hain, jaise `Wednesday`. `INVALID` poora capital hai.

**Process.** Jo case `d` se match kare us par kood jao, uska naam chhapo, aur ruk jao.

> **Note:** `switch` ladder ki tarah cases ek ek karke test nahi karta. Wo match karne wale `case` label par **kood** jaata hai aur wahan se chalna shuru karta hai. Isiliye `break` shabd itna zaroori hai.

## Hal tak pahuncho

Chalo booking sheet ki kuch entries haath se padhte hain.

**Udaharan 1:** `3` → `Wednesday`

Kyun ye example? Ye pehla sample hai. Switch `case 3:` par koodta hai, `Wednesday` chhapta hai, aur `break` switch ko khatam kar deta hai. Agar har `break` gayab ho, to program chalta rehta hai aur `Thursday`, `Friday`, `Saturday`, `Sunday` aur `INVALID` bhi chhapta hai.

**Udaharan 2:** `9` → `INVALID`

Kyun ye example? Ye doosra sample hai. Koi case 9 nahi hai, isliye switch `default:` par koodta hai. Agar tum `default` bhool jao, to kuch bhi nahi chalta aur output khaali rehta hai.

**Udaharan 3:** `6` → `Saturday`

Kyun ye example? Ye ek akela gayab `break` test karta hai. Agar `case 6:` me `break` nahi hai, to program `case 7:` me gir jaata hai aur `Sunday` bhi chhapta hai. Tab jawab me 2 lines hoti hain.

**Udaharan 4:** `7` → `Sunday`

Kyun ye example? Ye aakhri case hai, aur theek uske neeche `default` baitha hai. `case 7:` ke baad gayab `break` program se `Sunday` aur phir `INVALID` chhapwata hai.

**Observations.**

- 1 se 7 tak har value ka apna case hai. Baaki sab `default` me jaata hai.
- Har case 2 kaam karta hai: apna naam chhapta hai, aur `break` se rukta hai.
- Yahan cases ka order jawab nahi badalta, kyunki switch value se koodta hai. Par unhe 1 se 7 tak likhne se code check karna aasaan hota hai.
- Aakhri block, `default`, ko `break` nahi chahiye, kyunki uske baad kuch nahi aata. Bahut log aadat se phir bhi ek laga dete hain, aur wo theek hai.

### Brute force

7 naam ek list me order se rakho. Din 1 jagah 0 par hai, isliye din `d` jagah `d - 1` par hai:

```text
names ← [Monday, Tuesday, Wednesday, Thursday, Friday, Saturday, Sunday]
READ d
IF 1 <= d AND d <= 7: PRINT names[d - 1]
ELSE: PRINT "INVALID"
```

Ye chhota hai, par isme list lagti hai, jo course me baad me aati hai, aur `d - 1` me galti karna aasaan hai. Ye accha checker hai, kyunki ye switch se bilkul alag tarah kaam karta hai.

### Optimal

```text
READ d
SWITCH d:
    CASE 1: PRINT "Monday";    BREAK
    CASE 2: PRINT "Tuesday";   BREAK
    CASE 3: PRINT "Wednesday"; BREAK
    CASE 4: PRINT "Thursday";  BREAK
    CASE 5: PRINT "Friday";    BREAK
    CASE 6: PRINT "Saturday";  BREAK
    CASE 7: PRINT "Sunday";    BREAK
    DEFAULT: PRINT "INVALID"
```

Python me classic `switch` nahi hai, isliye Python code `d == 1`, `d == 2` wagairah ke saath `if` / `elif` ladder use karta hai. Ye wahi jawab deta hai, aur isme fall-through ki koi chinta nahi.

**Ek galat mod: `break` bhool jaana.** Ye tukda dekho:

```text
CASE 6: PRINT "Saturday"
CASE 7: PRINT "Sunday";    BREAK
```

6 ke liye switch `CASE 6` par koodta hai, `Saturday` chhapta hai, aur phir seedha agli line me chala jaata hai. Wo check nahi karta ki 6, 7 ke barabar hai ya nahi. `case` label sirf koodne ki ek jagah hai, sawaal nahi. Isliye `Sunday` bhi chhapta hai. Ise **fall-through** kehte hain.

**Ek aur galat mod: `default` nahi.** `default` ke bina number 9 kisi label se match nahi karta, isliye switch apni poori body chhod deta hai. Program bina kuch chhape khatam ho jaata hai, aur khaali jawab galat hai.

> **Note:** Fall-through hamesha bug nahi hota. `case 6: case 7:` jinke baad jaan-boojh kar ek print ho, dono din ko ek hi kaam dete hain, jaise `Weekend`. Bug wo fall-through hai jo tumne socha nahi tha.

## Code likho

Submit se pehle ye check karo:

- Kya 7 cases hain, `case 1:` se `case 7:` tak?
- Kya har case apna naam apne print se chhapta hai?
- Kya 7 me se har case `break` se khatam hota hai?
- Kya ek `default:` hai jo `INVALID` chhapta hai?
- Kya naam bilkul sahi likhe hain, sirf pehla letter capital?

[[code-tabs]]

## Jaancho aur seekho

Chalo code ko pehle sample, `3`, par dry-run karte hain.

[[visual:day-dry-run]]

| Step | d | kya hota hai |
|---|---|---|
| read | 3 | din ka number padha gaya |
| jump | 3 | switch `case 3:` dhoondta hai |
| print | 3 | `Wednesday` chhapta hai, phir `break` switch khatam karta hai |

Ab dimaag me ise bina breaks ke chalao. `Wednesday` ke baad program 4 aur cases aur `default` me girta hai, isliye 6 lines nikalti hain. Ek gayab shabd poora output badal deta hai.

**Time complexity (samay) kya hai?** O(1): ek jump aur ek print, `d` kuch bhi ho. Compiler aksar aise switch ko jump table bana deta hai, isliye wo 7 values ek ke baad ek test bhi nahi karta.

**Space complexity kya hai?** O(1): bas number `d`. Brute force 7 naamon ki list rakhta hai, phir bhi O(1).

**Dilchasp observations.**

- `switch` sirf exact values ke liye kaam karta hai. "Din 1 se 5 weekday hai" ko phir bhi 5 case labels ek line me likh kar ek print ke saath likha ja sakta hai, par 75 se 89 marks jaisi range ko ladder chahiye.
- C, C++ aur JavaScript me fall-through ek hi tarah hota hai. Classic `case 1:` form ke saath Java bhi waisa hi karta hai.
- Acche compilers warning de sakte hain. g++ me `-Wimplicit-fallthrough` hai, aur Java me `-Xlint`.

**Aam galtiyan.**

- Ek case ke baad `break` bhool jaana, jisse 2 naam chhapte hain.
- Har jagah `break` bhool jaana, jisse match ke neeche ka har case chalta hai.
- `default` chhod dena, jisse galat numbers kuch nahi chhapte.
- Hafta `case 1:` ki jagah `case 0:` se shuru karna.
- Naam galat case me likhna, jaise `wednesday` ya `WEDNESDAY`.

> **Note:** Switch test karte waqt pehla case, aakhri case, aur dono taraf bas bahar ki ek value test karo: yahan 1, 7, 0 aur 8. Gayab `break` sabse zyada aakhri case me chhupta hai, kyunki `default` theek uske neeche baitha hai.

**Related problems.** `grade-from-marks` bhi kai jawabon me se ek chunta hai, par ranges se, isliye use else-if ladder chahiye. `traffic-light-char` phir se switch hai, is baar ek `char` par, wahi `break` aur `default` ke rules ke saath.

**Interview follow-up.** Kisi bhi din number ke liye din ka naam kaise chhapoge, jaise din 10 phir se Wednesday ho? Pehle number ko `%` se 1 se 7 me laao: positive `d` ke liye `(d - 1) % 7 + 1`, aur phir wahi switch chalao. Negative numbers ke saath `%` me extra dhyan chahiye.

**Switch me har case ko apna `break` do, baaki sab ke liye `default` jodo, aur pehla case, aakhri case aur bas bahar ki values test karo.**
