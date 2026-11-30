## Samasya

**IST time `hh:mm` hai (0 ≤ hh ≤ 23, 0 ≤ mm ≤ 59). `d` minute jodo (−720 ≤ d ≤ 840), din ke chakkar me ghumao, aur naya time `hh:mm` ki tarah, dono 2 digits ke, chhapo.**

```text
Input:  2 15 -330
Output: 20:45
```

Ghadi wale problems tab aasaan ho jaate hain jab time ek hi number ho: midnight ke baad ke minute. Tab offset jodna ek `+` hai, din ke chakkar me ghumana `%` hai, aur wapas badalna `/ 60` aur `% 60` hai. 2 chhote jaal hamara intezaar karte hain: negative number ka `%`, aur gayab aage ka zero.

## Samasya samjho

**Input.** Ek line me 3 poore numbers: `hh`, `mm` aur `d`. Starter ne inhe pehle hi `int` variables me padh liya hai.

- Kya `d` negative ho sakta hai? **Haan.** Shehar IST se peeche hai, aur naya time pichhle din par pad sakta hai.
- Kya naya time aage jaate hue midnight paar kar sakta hai? **Haan.** `22 45 150` agle din `01:15` par pahunchta hai.
- Kya `d` 0 ho sakta hai? **Haan.** Tab hum IST time hi chhaapte hain, padding ke saath, jaise `09:05`.
- Numbers kitne bade hain? `hh × 60 + mm + d` −720 se 2279 tak hai. Sab kuch `int` me fit hota hai.

**Output.** `20:45` jaisi ek line. Ghante aur minute me hamesha 2 digits.

**Process.** Time ko minutes me badlo, `d` jodo, result ko 0 se 1439 me laao, aur wapas ghante aur minute me baanto.

> **Note:** Ek din me 24 × 60 = 1440 minute hote hain. Har clock time 0 (00:00) se 1439 (23:59) tak ka ek number hai. Us ek number me kaam karna ghante aur minute alag-alag sambhalne se kahin aasaan hai.

## Hal tak pahuncho

Chalo kuch time haath se badalte hain.

**Udaharan 1:** `2 15 -330` → `20:45`

Kyun ye example? Ye pehla sample hai, aur ye midnight ke peeche jaata hai. 2 × 60 + 15 = 135, aur 135 − 330 = −195. Ye midnight se 195 minute pehle hai, isliye pichhle din ke 1440 − 195 = 1245 minute. 1245 / 60 = 20 aur 1245 % 60 = 45, isliye `20:45`.

**Udaharan 2:** `22 45 150` → `01:15`

Kyun ye example? Ye doosra sample hai, aur ye midnight ke aage jaata hai. 22 × 60 + 45 = 1365, aur 1365 + 150 = 1515. 1515 % 1440 = 75, jo 1 ghanta aur 15 minute hai. Ghante ko aage zero chahiye: `01:15`.

**Udaharan 3:** `0 30 -45` → `23:45`

Kyun ye example? Total −15 hai, 0 se zara neeche. C, C++, Java aur JavaScript me `-15 % 1440` `-15` hai. Isliye saadha `%` negative time dega. Safe formula (−15 + 1440) % 1440 = 1425 deta hai, jo `23:45` hai.

**Udaharan 4:** `9 5 0` → `09:05`

Kyun ye example? Na offset, na chakkar. Dono hisse ek digit ke hain, isliye dono ko aage zero chahiye. Ye sirf print ko jaanchta hai.

**Observations.**

- Ghumane ke baad `y` 0 se 1439 tak hai. Isliye `y / 60` 0 se 23 tak aur `y % 60` 0 se 59 tak hai, jo hamesha sahi clock hisse hain.
- Pehla `% 1440` `x` ko −1439 se 1439 me laata hai. 1440 jodne se ye 1 se 2879 ho jaata hai, kabhi negative nahi. Aakhri `% 1440` ise 0 se 1439 me laata hai.
- Aakhri `% 1440` zaroori hai. Iske bina 75 jaisa positive `x` 75 + 1440 = 1515 ban jaata, jo din ke khatam hone ke baad hai.

> **Note:** Python ka `%` positive divisor ke saath hamesha 0 se divisor tak ka result deta hai, isliye Python me `-195 % 1440` pehle se 1245 hai. C, C++, Java aur JavaScript left number ka sign rakhte hain. Formula `((x % 1440) + 1440) % 1440` sabhi 5 languages me sahi hai, isliye ye achhi aadat hai.

### Brute force

Date-and-time library ko ghadi ka kaam karne do. Python me:

```text
start <- some date at hh:mm
later <- start + d minutes
PRINT later as "HH:MM"
```

Library jaanti hai ki 23:59 plus 1 minute agle din ka 00:00 hai, aur 00:00 minus 1 minute pichhle din ka 23:59. Ye ek achha alag check hai. Par ye idea chhupa deta hai, aur contest me aapko ise haath se karna aana chahiye.

### Optimal

```text
READ hh, mm, d
x  <- hh * 60 + mm + d
y  <- ((x % 1440) + 1440) % 1440
nh <- y / 60
nm <- y % 60
PRINT nh with 2 digits, ":", nm with 2 digits
```

**Ek galat mod.** Akela `y = x % 1440`. `2 15 -330` ke liye `x` −195 hai, aur C++ me `-195 % 1440` `-195` hai. Tab `y / 60` −3 hai aur `y % 60` −15, aur program `-3:-15` chhaapta hai. Koi ghadi aisa nahi dikhati.

**Ek aur galat mod.** `%d:%d` se chhapna. `22 45 150` ke liye ye `1:15` chhaapta hai. Insaan ise padh leta hai, par judge text compare karta hai, aur `1:15` `01:15` nahi hai. `5 5 0` ke liye ye `5:5` chhaapta hai, jo padhne me aur bhi mushkil hai.

## Code likho

Submit se pehle ye check karo:

- Kya `x` minutes me `hh × 60 + mm + d` ki tarah nikla hai?
- Kya chakkar `((x % 1440) + 1440) % 1440` hai, aakhri `% 1440` ke saath?
- Kya ghante `y / 60` aur minute `y % 60` hain?
- Kya dono 2 digits me chhapte hain? C++ me `setw(2)` **har** hisse se pehle aana chahiye, kyunki `setw` sirf ek value tak chalta hai.
- Kya `2 15 -330` `20:45` chhaapta hai, aur `0 0 -1` `23:59`?

[[code-tabs]]

## Jaancho aur seekho

Chalo code ko sample `2 15 -330` par dry-run karte hain.

[[visual:time-zone-dry-run]]

| Step | x | x % 1440 | y | nh | nm |
|---|---|---|---|---|---|
| total | −195 | – | – | – | – |
| wrap | −195 | −195 | 1245 | – | – |
| split | −195 | −195 | 1245 | 20 | 45 |

Phir `20:45` chhapta hai. Check karo: 20:45 plus 330 minute, yaani 5 ghante aur 30 minute, agle din ka 2:15 hai.

**Time complexity (samay) kya hai?** O(1). Kuch additions, products aur remainders. Space O(1) hai: 7 `int` boxes.

**Dilchasp observations.**

- Yahi idea kisi bhi chakkar ke liye chalta hai: hafte ke din 7 ke saath, mahine 12 ke saath, gol ghere ki seats `n` ke saath. Position ko ek number banao, jodo, aur safe `%` se ghumao.
- Is problem me `x` kabhi −720 se neeche nahi jaata, isliye `(x + 1440) % 1440` bhi chal jaata. Poora formula phir bhi behtar hai, kyunki limits badalne par bhi sahi rehta hai.
- C++ me `setfill('0')` laga rehta hai, par `setw(2)` har value ke baad reset ho jaata hai. Isiliye reference `setw(2)` do baar likhta hai.

**Aam galtiyan.**

- Akela `x % 1440`, jo shehar peeche hone par negative time deta hai.
- Aise problem me `(x + 1440) % 1440` jahan `x` −1440 se neeche ja sakta hai.
- Padding nahi, jo `1:15` ya `5:5` chhaapta hai.
- Ghante aur minute alag-alag ghumana, jaise `(hh + d / 60) % 24`, jo ghante me jaane wale minute bhool jaata hai.

> **Note:** Kisi bhi chakkar wale problem ke liye, har sire se 1 step aage test karo: yahan `23 59 1` ko `00:00` aur `0 0 -1` ko `23:59` chhaapna chahiye.

**Related problems.** `electricity-bill-rupees` paise ke liye yahi zero padding use karta hai. `distance-time-minutes` minutes wale time ko isi `/ 60` aur `% 60` jodi se ghante aur minute me badalta hai.

**Interview follow-up.** Ye bhi kaise chhapoge ki naya time pichhle din, usi din, ya agle din hai? `x` par neeche round karne wala poore number ka division lo: −1440 se 2879 tak ke `x` ke liye, `(x + 1440) / 1440 − 1` −1, 0 ya 1 hai. Isse bina `if` ke din ka badlav mil jaata hai.

**Ghadi ko minutes me badlo, jodo, `((x % 1440) + 1440) % 1440` se ghumao, aur dono hisse 2 digits me chhapo.**
