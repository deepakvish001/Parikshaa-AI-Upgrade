## Samasya

**Bus tickets ke 000000 se 999999 tak 6 digit wale numbers hain. Ticket lucky hai jab uske pehle 3 digits ka jod aakhri 3 digits ke jod ke barabar ho. Agla ticket `n` ek normal number ki tarah padho. `n` ya uske baad ka pehla lucky ticket chhapo, bilkul 6 digits me, aage ke zeros ke saath.**

```text
Input:  123401
Output: 123402
```

Ye problem is module ke 4 ideas jodti hai. Pehla, ek number ko `/ 1000` aur `% 1000` se 2 hisson me kaata ja sakta hai. Doosra, digit loop har hisse ke digits jodta hai. Teesra, ek search `n`, `n + 1`, `n + 2`, … aazmati hai aur pehle paas hone wale ticket par rukti hai. Chautha, jawab ek tay width me, baayein taraf zeros ke saath, chhapta hai. Inme se koi bhi akela mushkil nahi hai. Challenge ye hai ki saare 4 ek saath sahi rahen, khaas kar 5 jaise chhote numbers ke liye, jo asal me 000005 jaise tickets hain.

## Samasya samjho

**Input.** 0 se 999999 tak ek poora number `n`. Starter ne use padh liya hai.

- 000042 jaisa ticket kaise diya jaata hai? Saade number 42 ki tarah. Input me aage ke zeros nahi hote, par ticket me phir bhi 6 digits hain: 0, 0, 0, 0, 4, 2.
- Kya `n` khud ginta hai? **Haan.** "`n` ya uske baad" ka matlab hai ki `n` hi pehla aazmaya jaane wala ticket hai. Agar wo lucky hai, to wahi jawab hai.
- Kya koi lucky ticket na ho, aisa ho sakta hai? **Nahi.** 999999 lucky hai, kyunki dono taraf 9 + 9 + 9 = 27. `n` kuch bhi ho, search sabse der me 999999 tak pahunch jaati hai. Isliye "none" chhapne wala koi case nahi hai.
- Kya 64 bits chahiye? **Nahi.** Har number zyada se zyada 999999 hai, 2^31 − 1 se bahut neeche.

**Output.** Bilkul 6 digits. Ticket 1001 `001001` chhapna chahiye, `1001` nahi. Judge text compare karta hai, isliye ek chhoota hua zero galat jawab hai.

**2 aadhe.** Ticket ko 6 digits me `abcdef` likho. Pehla aadha `abc` hai, doosra aadha `def`.

- `m / 1000` aakhri 3 digits hata deta hai, isliye `abc` ek number ki tarah deta hai. 123402 ke liye wo 123 hai. 002011 (yaani 2011) ke liye wo 2 hai.
- `m % 1000` aakhri 3 digits rakhta hai, isliye `def` ek number ki tarah deta hai. 123402 ke liye wo 402 hai. 002011 ke liye wo 11 hai.

Ab case 002011 dekho. Pehla aadha asal me `002` hai, par `m / 1000` number 2 deta hai. Kya ye dikkat hai? Nahi. `002` ka digit sum 0 + 0 + 2 = 2 hai, aur number 2 ka digit sum bhi 2 hai. Aage ke zeros jod me 0 jodte hain, isliye wo use kabhi nahi badalte. Doosre aadhe ke liye bhi yahi sach hai: `011` aur 11 dono ka digit sum 2 hai.

> **Note:** `m / 1000` aur `m % 1000` hamesha 6 digit wale ticket ke 2 aadhe dete hain, tab bhi jab `m` kam digits me likha ho. Chhoote hue aage ke zeros sums me sirf 0 jodte, isliye saade numbers par digit loop sahi sums deta hai.

## Hal tak pahuncho

Chalo kuch tickets par search haath se chalate hain. Har koshish ke liye 2 aadhe aur unke digit sums likhte hain.

**Udaharan 1:** `123401` → `123402`

Kyun ye example? Ye pehla sample hai aur sabse aam tarah ki search: bas kuch koshishen. Ticket 123401 ke aadhe 123 aur 401 hain, sums 6 aur 5. Lucky nahi. Ticket 123402 ke aadhe 123 aur 402 hain, sums 6 aur 6. Lucky. Search 2 koshishon ke baad rukti hai.

**Udaharan 2:** `5` → `001001`

Kyun ye example? Ye doosra sample hai, aur jaalon se bhara hai. Ticket 000005 hai. Uska pehla aadha 000 hai, sum 0. Ticket lucky ho, iske liye doosre aadhe ka sum bhi 0 hona chahiye, aur sirf 000 ka sum 0 hai. Par 000 005 se neeche hai. Isliye 000005 se 000999 tak har ticket fail hota hai: lagataar 995 koshishen. Phir 001000 ke sums 1 aur 0 hain, isliye wo bhi fail. Phir 001001 ke sums 1 aur 1 hain, aur wo lucky hai. Jawab aage ke zeros ke saath chhapna hai: `001001`.

**Udaharan 3:** `2011` → `002011`

Kyun ye example? `n` khud lucky hai, isliye jawab `n` hai. Ticket 002011 hai: aadhe 002 aur 011, sums 2 aur 2. Jo search `n + 1` se shuru ho, wo ise chhod degi. Ye example "likhe hue digits" wali galti bhi pakadta hai, jo hum neeche dekhenge.

**Udaharan 4:** `999000` → `999999`

Kyun ye example? Ye sabse lambi searches me se ek hai. Pehle aadhe 999 ka sum 27 hai, sabse bada mumkin sum. Sum 27 wala doosra aadha sirf 999 hai. Isliye search ko 999000 se 999999 tak poora chalna padta hai: 1000 koshishen.

**Observations.**

- 1000 tickets ke ek block ke andar pehla aadha same rehta hai. Tickets 123000 se 123999 tak wo hamesha 123 hai. Sirf doosra aadha 000 se 999 tak badalta hai.
- Doosre aadhe 000 se 999 tak 0 (sirf 000) se 27 (sirf 999) tak har sum dete hain. Isliye har block me kam se kam ek lucky ticket hai: pehle aadhe ka 0 se 27 tak koi sum hai, aur kisi doosre aadhe ka wahi sum hai.
- Isse ek aasaan seema milti hai. Search ya to usi block me khatam hoti hai jahan shuru hui, ya agle block me. Isliye use kabhi lagbhag 2000 se zyada koshishen nahi chahiye.
- Asli sabse bura case aur bhi chhota hai. Agar har shuru, 0 se 999999, se search chalao, to sabse lambi 1001 koshishon ki hai: 998999 se 999999 tak, aur 1 se 1001 tak bhi. Problem hal karne ke liye ye jaanna zaroori nahi hai. 10^6 koshishen bhi tez hongi.
- Kul milakar 10^6 numbers me 55252 lucky tickets hain, isliye lagbhag har 18 me 1 ticket lucky hai.

> **Note:** Search likhne se pehle 2 sawaal poochho. Kya ye hamesha khatam hoti hai? Yahan haan, kyunki 999999 lucky hai. Ye kitni der chal sakti hai? Yahan zyada se zyada lagbhag 1000 koshishen, aur har koshish sirf lagbhag 6 digit steps, isliye program bahut tez hai.

### Brute force

Sabse seedha idea har ticket ko text ki tarah dekhna hai:

```text
FOR m FROM n TO 999999:
    s ← m written as 6 characters, with leading zeros
    IF (s[0] + s[1] + s[2]) == (s[3] + s[4] + s[5]):
        PRINT s
        stop
```

Python me `str(m).zfill(6)` 6 characters deta hai, aur `int(c)` har character ko digit banata hai. Is version par bharosa karna aasaan hai, kyunki ye ticket ko bilkul waise dekhta hai jaise Savio dekhta hai, zeros ke saath. Hamara test tool ise reference check karne ke liye use karta hai. Par ye strings aur `break` jaisa rukna use karta hai, jo ye chapter use nahi karta, aur ye wo `/` aur `%` wala todna nahi sikhata jo lesson sikhata hai. Isliye hum wahi search sirf numbers se likhte hain.

### Optimal

Optimal solution wahi search karta hai, par aadhe aur unke sums hisaab se nikaalta hai:

```text
READ n
m ← n
found ← false
WHILE NOT found:
    left ← m / 1000
    right ← m % 1000
    sl ← digit sum of left       (digit loop)
    sr ← digit sum of right      (digit loop)
    IF sl == sr: found ← true
    ELSE: m ← m + 1
PRINT m with width 6, filled with zeros
```

Digit sum lesson wala loop hai:

```text
sum ← 0
t ← part
WHILE t > 0:
    sum ← sum + t % 10
    t ← t / 10
```

0 wale hisse ke liye loop nahi chalta aur sum 0 rehta hai, jo sahi hai: aadhe `000` ka sum 0 hai. Isliye 000 aur 0 wale aadhon ko koi alag case nahi chahiye.

Hum ek `found` flag se rukte hain, kyunki is chapter me `break` nahi hai. Jab check paas hota hai, `found` true ho jaata hai aur `m` nahi badalta, isliye loop ke baad `m` hi lucky ticket hai. Jab check fail hota hai, `m` 1 aage badhta hai.

**Ek galat mod: `m` ko saade number ki tarah chhapna.** Search bilkul sahi ho sakti hai, par agar aakhri line `print(m)` hai, to ticket 001001 `1001` dikhta hai. 100000 ya usse bade har jawab ke liye output sahi hai, isliye bade numbers wale tests paas ho jaate hain. Sample 2 ise turant pakadta hai. Ilaaj hai width 6 aur zeros ke saath chhapna: C aur Java me `%06d`, Python me `f"{m:06d}"`.

**Ek aur galat mod: likhe hue number ke "pehle 3 digits".** Kuch log number ko waise sochte hain jaise wo likha hai, bina aage ke zeros ke. 2011 ke liye wo "pehle 3 digits" 2, 0, 1 aur "aakhri 3" 0, 1, 1 lete hain. Ye ek doosre par chadhe hue hain, aur ticket ke aadhe nahi hain. Ticket 002011 hai, aadhe 002 aur 011. Likhe-hue-digits wala idea 3 aur 2 kehta hai, lucky nahi, aur ek lucky ticket ke aage nikal jaata hai. 3 ya usse kam digits wale number ke liye aur bura hai: "pehle 3" aur "aakhri 3" wahi digits hain, isliye har aisa number lucky dikhta hai. `300` ke liye wo 000300 chhapega, par ticket 000300 ke sums 0 aur 3 hain. Ilaaj aasaan hai: hamesha `/ 1000` aur `% 1000` se todo. Ye todna is baat ki parwaah nahi karta ki number likhne par kitne digits ka hai.

**Ek aur jaal: `n` ke baad se shuru karna.** Shabd "baad" tumhe `n + 1` se shuru karne ke liye lalcha sakta hai. Problem kehti hai "`n` ya uske baad", isliye `n` khud pehli koshish hai. `0` ke liye sahi jawab `000000` hai, jo lucky hai (0 aur 0). 1 se shuru karne par `001001` aata hai.

> **Note:** 6 digit wale ticket ke aadhe hamesha `m / 1000` aur `m % 1000` hain. Aadhe kahan hain ye tay karne ke liye `m` ke likhe hue digits mat gino: ticket me 6 digits hain tab bhi jab number me kam hon.

## Code likho

Submit se pehle ye check karo:

- Kya search `m = n` se shuru hoti hai, `n + 1` se nahi?
- Kya aadhe `m / 1000` aur `m % 1000` hain?
- Kya har digit sum 0 se shuru hota hai aur ek copy `t` use karta hai, taaki `left` aur `right` na badlen?
- Kya 0 wale aadhe ka sum 0 hai? (Loop nahi chalta, isliye haan.)
- Kya `m` sirf check fail hone par badhta hai?
- Kya jawab bilkul 6 digits aur aage ke zeros ke saath chhapta hai?
- Kya jawab ek baar, loop ke baad, chhapta hai?

[[code-tabs]]

Har language 6 digits zeros ke saath kaise chhapti hai:

- C aur Java: `printf("%06d\n", m)` aur `System.out.printf("%06d%n", m)`. `0` ka matlab "zeros se bharo" hai, aur `6` width hai.
- C++: `cout << setw(6) << setfill('0') << m`, `#include <iomanip>` ke saath. `setw` sirf ek value ke liye rehta hai; `setfill` bana rehta hai, par hum sirf ek number chhapte hain.
- Python: `print(f"{m:06d}")`.
- JavaScript: `String(m).padStart(6, "0")`, aur integer division ke liye `Math.floor`.

## Jaancho aur seekho

Chalo code ko pehle sample, `123401`, par dry-run karte hain.

[[visual:lucky-ticket-dry-run]]

| Koshish | m | left | right | sl | sr | lucky? |
|---|---|---|---|---|---|---|
| 1 | 123401 | 123 | 401 | 6 | 5 | nahi |
| 2 | 123402 | 123 | 402 | 6 | 6 | haan |

Koshish 2 ke baad `found` true hai, aur loop rukta hai. Program `123402` chhapta hai, jisme pehle se 6 digits hain.

Ab doosra sample, `5`, chhote me. 999 tak har koshish me pehla aadha 0 hai, isliye har baar `sl` 0 hai, jabki `sr` 5, 6, 7, …, 999 ka digit sum hai, jo kabhi 0 nahi hota. `m` = 1000 par aadhe 1 aur 0 hain, sums 1 aur 0. `m` = 1001 par aadhe 1 aur 1 hain, sums 1 aur 1: lucky. Loop rukta hai, aur `%06d` `001001` chhapta hai.

**Time complexity (samay) kya hai?** Har koshish zyada se zyada 3 round wale 2 digit loops karti hai, yaani lagbhag 6 steps. Koshishon ki ginti `g` zyada se zyada 1001 hai. Isliye time O(g) hai, zyada se zyada kuch hazaar steps. Agar tum ye seema na jaante aur poore 10^6 tickets ki ijaazat dete, to bhi wo lagbhag 6 × 10^6 steps hote, phir bhi ek second se kaafi kam. **Space** O(1) hai: kuch poore numbers.

**Dilchasp observations.**

- 1000 tickets ke har block me ek lucky ticket hai, kyunki doosre aadhe 0 se 27 tak saare sums dete hain. Isiliye search chhoti hai.
- Sabse aam sum 13 ya 14 hai. Sum 13 wale 75 doosre aadhe hain aur sum 14 wale 75, par sum 0 wala sirf 1 aur sum 27 wala sirf 1. Isliye 000 ya 999 jaise pehle aadhe se searches lambi hoti hain.
- Saare lucky tickets ki ginti, 0 se 27 tak har s ke liye, (kitne aadhon ka sum s hai) ke square ka jod hai. Wo 55252 deta hai.
- Ek ticket aur uska "mirror" (aadhe badlo) saath me lucky hote hain: 123402 lucky hai, aur 402123 bhi.

**Aam galtiyan.**

- Bina aage ke zeros ke chhapna, jisse 001001 1001 ban jaata hai.
- Aadhe `m / 1000` aur `m % 1000` ki jagah `m` ke likhe hue digits se lena.
- Search `n + 1` se shuru karna, jisse lucky `n` chhoot jaata hai.
- Digit loop khud `left` par chalana, phir `left` dobara use karna: tab tak wo 0 hai. Copy use karo.
- Har naye ticket ke liye sum ko 0 par reset karna bhoolna, jisse purane digits jamaa hote jaate hain.
- Match ke baad bhi `m` aage badhana, jisse jawab 1 zyada aata hai.
- "None" output jodna: yahan wo kabhi nahi ho sakta, kyunki 999999 lucky hai.

> **Note:** Jab jawab ek tay roop me chhapna ho, jaise 6 digits, to sabse chhote inputs test karo. Chhote numbers me hi aage ke zeros aate hain, aur wahin zyada tar format bugs chhupe hote hain.

**Related problems.** `next-palindrome-number` bhi digit test ke saath aage ki taraf aisi hi search hai, par wahan test ek reverse hai. `ones-in-binary-total` 1 se `n` tak har number ke liye base 2 me digit loop chalata hai, aur pehle match par rukne ki jagah nateeje jodta hai.

**Interview follow-up.** Saare 10^6 test kiye bina kul kitne lucky tickets hain? Hint: pehle 000 se 999 par ek loop se gino ki 0 se 27 tak har sum wale kitne 3 digit ke aadhe hain. Phir ticket tab lucky hai jab dono aadhon ka sum same ho, isliye un ginti ke squares jodo.

**Har ticket ko `m / 1000` aur `m % 1000` se todo, aadhon ke digit sums compare karo, search khud `n` se shuru karo, aur jawab `%06d` se bilkul 6 digits me chhapo.**
