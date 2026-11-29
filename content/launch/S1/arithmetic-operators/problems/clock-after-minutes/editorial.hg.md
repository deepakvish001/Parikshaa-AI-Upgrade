## Samasya

**Ek 24-hour wall clock ghanta `h` aur minute `m` dikhati hai. `k` minute baad wo kya dikhayegi, ye chhapo. `k` 10^6 tak ho sakta hai, isliye clock kai baar ghoom sakti hai.**

```text
Input:  22 45 100
Output: 0 25
```

Minute jodna aasaan lagta hai. Mushkil hissa ye hai ki clock ek normal number nahi hai. Ye ghoomti hai. 59 minute ke baad naya ghanta aata hai, aur ghanta 23 ke baad ghanta 0.

## Samasya samjho

**Input.** Ek line me 3 poore numbers: `h` (0 se 23), `m` (0 se 59) aur `k` (0 se 10^6). Starter ne inhe pehle hi `int` variables me padh liya hai.

- Kya `k` 0 ho sakta hai? **Haan.** Tab clock hilti nahi.
- Kya `k` ek din se bada ho sakta hai? **Haan.** Ek din me 24 × 60 = 1440 minute hote hain, aur 10^6 minute lagbhag 2 saal hain. Clock sirf din ka time dikhati hai, isliye wo saare poore din jawab se gayab hone chahiye.
- Kya koi number `int` ko overflow karega? Sabse bada total 23 × 60 + 59 + 10^6 = 1001439 hai. Ye 2147483647 se bahut neeche hai, isliye `int` safe hai.

**Output.** Ek line par 2 numbers: naya ghanta, ek space, naya minute. Aage zero nahi: `0 25` chhapo, `00:25` nahi.

**Process.** Hume do baar "carry" karna hai, column addition ki tarah. Minute 60 par ghanton me carry hote hain. Ghante 24 par wapas 0 ho jaate hain.

> **Note:** Clock time ke 2 hisse hain aur dono ki 2 alag limits. Ise sambhalne ka sabse simple tareeka hai: time ko sabse chhoti unit (minute) me ek number bana do, jodo, aur phir wapas tod do.

## Hal tak pahuncho

Chalo kuch time haath se try karte hain. Har ek ke liye hum "midnight ke baad ke minute" ginenge, kyunki isse clock ek normal number line ban jaati hai.

**Udaharan 1:** `22 45 100` → `0 25`

Kyun ye example? Ye pehla sample hai. 22 × 60 + 45 = 1365 minute midnight ke baad. 100 jodo to 1465 milta hai. Ye 24 poore ghante (24 × 60 = 1440) aur 25 minute hain. Ghanta 24 clock par hota hi nahi: ye agle din ka ghanta 0 hai.

**Udaharan 2:** `10 50 20` → `11 10`

Kyun ye example? Ye chhota hai, aur midnight ko nahi chhoota. Par 50 + 20 = 70 minute, jo 59 se zyada hai. Extra 60 minute ko 1 aur ghanta banna chahiye. Jo solution minute aur ghante alag-alag jodta hai, wo ye ghanta kho sakta hai.

**Udaharan 3:** `12 0 1440` → `12 0`

Kyun ye example? 1440 minute theek 1 din hai. Poore din ke baad clock wahi time dikhati hai. Ye achha check hai ki `% 24` sach me lagaya hai.

**Udaharan 4:** `9 30 1000000` → `20 10`

Kyun ye example? Ye doosra sample hai aur sabse bade type ka intezaar. 540 + 30 + 1000000 = 1000570 minute. 1000570 / 60 = 16676 ghante, aur 10 minute bache. 16676 % 24 = 20. Ye koi ungli se clock ghuma kar nahi kar sakta.

**Observations.**

- `total / 60` midnight se poore ghante ginta hai. `total % 60` jo bacha wo hai: minute.
- Poore ghante kitne bhi bade ho sakte hain. `% 24` poore din phenk deta hai aur sirf din ka ghanta rakhta hai.
- Lesson ka niyam yahan bhi chalta hai: total = 60 × (total / 60) + (total % 60). Isse apna haath ka kaam check karo.

### Brute force

Sabse seedha tareeka hai clock ki nakal karna. Use 1 minute aage badhao, `k` baar:

```text
REPEAT k times:
    m ← m + 1
    IF m = 60: m ← 0, h ← h + 1
    IF h = 24: h ← 0
PRINT h, m
```

Ye sahi hai, aur chhote `k` ke liye achha checker hai. Par isme loop aur `if` chahiye, jo aapne abhi nahi dekhe, aur ye 10^6 tak steps karta hai. Arithmetic 1 step me jawab tak kood sakta hai.

### Optimal

Clock ko ek number me badlo, jodo, phir wapas todo:

```text
READ h, m, k
total ← h × 60 + m + k
new hour ← (total / 60) % 24
new minute ← total % 60
PRINT new hour, new minute
```

Code me `total / 60 % 24` ko brackets nahi chahiye. `/` aur `%` ek hi level par hain, isliye left se right chalte hain: pehle `/ 60`, phir `% 24`.

**Ek galat mod.** "Main minute `m` me aur ghante `h` me alag-alag jodunga": ghanta = `(h + k / 60) % 24` aur minute = `(m + k) % 60`. `10 50 20` par ye `10 10` chhaapta hai. Minute wala hissa sahi hai, par 70 minute ne ek naya ghanta banaya tha, aur wo ghanta kabhi `h` tak pahuncha hi nahi. Ek unit me kaam karne se ye bug nahi aata.

**Ek aur galat mod.** `% 24` bhool jaana. `22 45 100` par program `24 25` chhaapta hai. Ye lagbhag sahi dikhta hai, par koi clock ghanta 24 nahi dikhati. Judge Wrong Answer kehta hai.

> **Note:** Ek hi level ke andar bhi order maayne rakhta hai. `total / 60 % 24` ka matlab `(total / 60) % 24` hai. Agar aap `total % 24 / 60` likhte ho, to `%` pehle minutes par chalta hai, result zyada se zyada 23 hota hai, aur `/ 60` use 0 bana deta hai.

## Code likho

Kaam 3 chhoti lines ka hai. Submit se pehle ye check karo:

- Kya maine time ko `h * 60 + m` se minutes me badla, aur phir `k` joda?
- Kya ghanta `total / 60 % 24` hai, pehle `/` aur uske baad `% 24`?
- Kya minute `total % 60` hai?
- JavaScript me kya maine `Math.floor(total / 60)` use kiya? JS ka `/` fraction rakhta hai.
- Kya main 2 saade numbers ek space ke saath chhaap raha hoon, aur kuch nahi?

[[code-tabs]]

## Jaancho aur seekho

Chalo code ko sample `22 45 100` par dry-run karte hain.

[[visual:cold-storage-clock-dry-run]]

| Step | h | m | k | total | nh | nm | printed |
|---|---|---|---|---|---|---|---|
| read | 22 | 45 | 100 | – | – | – | – |
| total | 22 | 45 | 100 | 1465 | – | – | – |
| hour | 22 | 45 | 100 | 1465 | 0 | – | – |
| minute | 22 | 45 | 100 | 1465 | 0 | 25 | – |
| print | 22 | 45 | 100 | 1465 | 0 | 25 | `0 25` |

Ab kaagaz par `23 59 1` try karo. total = 1380 + 59 + 1 = 1440. 1440 / 60 = 24, aur 24 % 24 = 0. 1440 % 60 = 0. Clock `0 0` dikhati hai: midnight, jaisa hona chahiye.

**Time complexity (samay) kya hai?** O(1). Kuch guna, bhaag aur remainder, `k` chahe jo ho. Brute force O(k) hai.

**Space complexity kya hai?** O(1): kuch `int` boxes.

**Dilchasp observations.**

- Yahi trick kisi bhi "pahiye" par chalti hai: minute me seconds, hafte me din, saal me mahine. Sab kuch sabse chhoti unit me badlo, jodo, phir `/` aur `%` se todo.
- Jawab sirf `total % 1440` par nirbhar hai. Aap pehle `total % 1440` le kar bhi wahi result paa sakte ho.
- Agar clock 12-hour wali hoti, to sirf number 24 badalta.

**Aam galtiyan.**

- `% 24` nahi, isliye ghanta 23 se aage chala jaata hai.
- Minute aur ghante alag-alag jodna aur carry kho dena.
- `total / 60 % 24` ki jagah `total % 24 / 60` likhna.
- `0 5` ki jagah `00 05` ya `0:5` chhapna.

> **Note:** Hamesha 2 "kone" wale time haath se try karo: `23 59 1` (midnight) aur theek 1440 ka intezaar (ek poora din). Agar dono chalein, to aapka wrap sahi hai.

**Related problems.** `seconds-to-hms` seconds ko ghante, minute aur seconds me unhi `/` aur `%` steps se todta hai. `day-of-week-after` ghanton ko `% 24` ki jagah dinon ko `% 7` se wrap karta hai.

**Interview follow-up.** Agar `k` negative ho sakta, yaani "`k` minute pehle clock kaisi dikhti thi"? Tab `total` negative ho sakta hai, aur C++ aur Java me `%` negative remainder deta hai. Aap todne se pehle `((total % 1440) + 1440) % 1440` se, ya Java me `Math.floorMod` se, ise theek karte.

**Clock ko minutes me badlo, jodo, phir wapas todo: ghante ke liye `/ 60 % 24` aur minute ke liye `% 60`.**
