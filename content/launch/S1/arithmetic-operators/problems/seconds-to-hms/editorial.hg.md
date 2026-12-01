## Samasya

**Ek stopwatch net practice ka time `s` seconds me dikhati hai, 0 se 10^6 tak. Ise poore hours, poore minutes aur seconds me chhapo: `h m s`, jahan minutes aur seconds dono 60 se kam hon.**

```text
Input:  7384
Output: 2 3 4
```

Ye is chapter ke 2 naye operators ka classic kaam hai. `/` batata hai ki kitne poore group fit hote hain. `%` batata hai ki kitna bacha.

## Samasya samjho

**Input.** Ek poora number `s`. Starter ne ise pehle hi padh liya hai.

- `s` kitna bada ho sakta hai? 10^6 = 1000000 tak. Ye `int` ki limit 2147483647 se bahut neeche hai, isliye har jagah `int` kaafi hai.
- Kya `s` 0 ho sakta hai? **Haan.** Tab jawab `0 0 0` hai.
- Kya `s` 1 hour se kam ho sakta hai? **Haan.** Tab hours 0 hain, aur wo 0 bhi chhapna hai.

**Output.** Ek line me 3 numbers aur single spaces: hours, minutes, seconds. Koi shabd nahi, koi colon nahi, aage zero nahi.

**Process.** Ek unit ko 3 units me badalna hai. 1 hour = 60 minutes = 3600 seconds, aur 1 minute = 60 seconds.

Socho coach ke paas seconds ka ek bada dher hai. Pehle wo unhe 3600 wale boxes me bharte hain. Har bhara box 1 hour hai. Jo khule seconds box nahi bhar paate, unhe 60 wale chhote boxes me bharte hain. Har chhota box 1 minute hai. Jo ab bhi khula bacha, wahi seconds hain.

> **Note:** "Minutes 60 se kam" hi asli niyam hai. Agar aap 60 minutes likh sakte, to aapko uski jagah 1 hour aur likhna chahiye tha. Isliye minutes hours ke **baad** bache hisse se aane chahiye.

## Hal tak pahuncho

Chalo kuch inputs haath se karte hain.

**Udaharan 1:** `7384` → `2 3 4`

Kyun ye example? Ye pehla sample hai. 7384 / 3600 = 2 (2 hours 7200 seconds lete hain). Bacha 7384 % 3600 = 184. Phir 184 / 60 = 3 minutes, aur 184 % 60 = 4 seconds. Check: 2 × 3600 + 3 × 60 + 4 = 7384.

**Udaharan 2:** `3600` → `1 0 0`

Kyun ye example? Ye doosra sample hai. Time bilkul 1 hour hai, aur kuch nahi bacha. Jo program minutes ko seedha `s` se ginta hai, wo yahan `1 60 0` chhaapta hai, jo "60 se kam" wala niyam todta hai.

**Udaharan 3:** `3599` → `0 59 59`

Kyun ye example? Ye 1 hour se 1 second kam hai. Hours 0 hain, aur baaki dono hisse apni sabse badi value, 59, par hain. Ye dikhata hai ki hour 0 ho tab bhi chhapta hai.

**Udaharan 4:** `0` → `0 0 0`

Kyun ye example? Ye sabse chhota input hai. 0 ka division aur remainder dono 0 hain, isliye koi alag case nahi chahiye.

**Observations.**

- `s / 3600` hours hai, kyunki har hour 3600 ka ek poora box hai.
- `s % 3600` wo seconds hain jo ek hour nahi bhar paaye. Ye hamesha 0 se 3599 hota hai.
- Unke andar `/ 60` minutes deta hai (0 se 59).
- Seconds `s % 60` hain. Yahan bache hisse ki jagah `s` kyun chal jaata hai? Kyunki 3600 khud 60 ka multiple hai. Poore hours hataane se aakhri "60-group" kabhi nahi badalta. Isliye `s % 60` aur `s % 3600 % 60` ek hi number hain.

### Brute force

Dheema, seedha tareeka, jaise haath se sikke ginte hain:

```text
h ← 0
WHILE s ≥ 3600: s ← s − 3600, h ← h + 1
m ← 0
WHILE s ≥ 60: s ← s − 60, m ← m + 1
PRINT h, m, s
```

Ye saaf taur par sahi hai, kyunki ye hour aur minute ke matlab ko hi follow karta hai. Isme loops chahiye, jo aap baad me seekhoge, aur ye bahut steps leta hai. Hum ise sirf apne tez jawab ke checker ki tarah rakhte hain.

### Optimal

`/` bilkul "main kitni baar 3600 ghata sakta hoon" hai. `%` bilkul "uske baad kitna bacha" hai. To 2 loops 3 lines ban jaate hain:

```text
READ s
h   ← s / 3600
m   ← (s % 3600) / 60
sec ← s % 60
PRINT h, " ", m, " ", sec
```

**Precedence check.** `s % 3600 / 60` me brackets nahi hain. `%` aur `/` ek hi level par hain, isliye left se right chalte hain: pehle `s % 3600`, phir `/ 60`. Humein yahi chahiye. Padhne me aasaan banane ke liye aap phir bhi brackets laga sakte ho.

**Ek galat mod.** "Minutes yaani seconds ko 60 se divide karo, to `m = s / 60`." Ye **total** minutes deta hai, har hour ke andar ke 60 minutes bhi. `3600` par ye `1 60 0` chhaapta hai. `7384` par ye `2 123 4` chhaapta hai. Hours do baar gine gaye: ek baar hours ki tarah aur phir minutes ke andar.

**Ek aur galat mod.** "Bache seconds wo hain jo hours ke baad bache, to `sec = s % 3600`." Par poore minutes abhi bhi us number ke andar hain. `7384` par ye `2 3 184` chhaapta hai. Seconds 60 se kam hone chahiye.

> **Note:** Python me `/` decimal jawab deta hai: `7384 / 3600` `2.05...` hai. Poore number ke division ke liye `//` use karo. JavaScript me `Math.floor(s / 3600)` use karo. C, C++ aur Java me 2 `int` values ke beech `/` pehle se decimal hissa kaat deta hai.

## Code likho

Submit se pehle ye check karo:

- Kya hours `/ 3600` (Python me `// 3600`) use karte hain?
- Kya minutes `/ 60` se pehle hours ke baad bacha hissa, `s % 3600`, use karte hain?
- Kya seconds `s % 60` hain, 0 se 59 ka number?
- Kya order hours, minutes, seconds hai, beech me ek space ke saath?
- Kya maine seedhe numbers chhape, `5` aur `05` nahi?

[[code-tabs]]

## Jaancho aur seekho

Chalo code ko sample `7384` par dry-run karte hain.

[[visual:stopwatch-split-dry-run]]

| Step | s | h | m | sec | printed |
|---|---|---|---|---|---|
| read | 7384 | – | – | – | – |
| hours | 7384 | 2 | – | – | – |
| minutes | 7384 | 2 | 3 | – | – |
| seconds | 7384 | 2 | 3 | 4 | – |
| print | 7384 | 2 | 3 | 4 | `2 3 4` |

Dhyan do ki `s` kabhi nahi badalta. Hum use sirf 3 baar padhte hain aur 3 naye jawab rakhte hain. Ye brute force se alag hai, jo `s` ko ghisata jaata hai.

Ab sabse bada input kaagaz par try karo: `1000000`. 1000000 / 3600 = 277, aur 277 × 3600 = 997200. Bacha 2800. 2800 / 60 = 46, aur 1000000 % 60 = 40. To jawab `277 46 40` hai. Check: 997200 + 2760 + 40 = 1000000.

**Time complexity (samay) kya hai?** O(1). Kisi bhi `s` ke liye 3 divisions ya remainders aur ek print.

**Space complexity kya hai?** O(1): 4 chhote boxes, `s`, `h`, `m` aur `sec`.

**Dilchasp observations.**

- Check `h * 3600 + m * 60 + sec == s` ek badhiya aadat hai. Is tarah ki problem me ye lagbhag har galti pakad leta hai.
- Yahi pattern kisi bhi "badi unit, chhoti unit" jodi par chalta hai: rupees aur paise, kilometres aur metres, weeks aur days.
- `%` divisor se chhota number deta hai. Isiliye `s % 60` kabhi 60 ya zyada nahi ho sakta.

**Aam galtiyan.**

- `m = s / 60` (total minutes, bache minutes nahi).
- `sec = s % 3600` (minutes nikalna bhool gaye).
- Python me `/` use karke `2.05...` chhapna.
- `2 3 4` ki jagah `2:3:4` ya `2h 3m 4s` chhapna.

> **Note:** Jab problem kahe "60 se kam", use hint samjho. Jo value kisi number `k` se neeche rehni chahiye, wo lagbhag hamesha `% k` se aati hai.

**Related problems.** `minutes-to-hours` yahi todna sirf 2 units ke saath karta hai. `days-to-weeks-days` days ko 7 ke weeks me bharta hai.

**Interview follow-up.** Agar input me poore days bhi hote, 1 day = 86400 seconds ke saath? Tab upar ek aur box lagao: `d = s / 86400`, aur hours ban jaate hain `s % 86400 / 3600`. Har unit hai "badi unit ke baad jo bacha, use meri size se divide karo".

**Pehle badi unit `/` se, phir `%` jo chhode us par kaam: aise ek number hours, minutes aur seconds ban jaata hai.**
