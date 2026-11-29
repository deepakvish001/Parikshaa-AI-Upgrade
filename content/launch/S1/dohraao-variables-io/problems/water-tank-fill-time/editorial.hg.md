## Samasya

**Ek storage tank `C` litre rakhta hai (1 ≤ C ≤ 10^12) aur khaali shuru hota hai. Har minute `a` litre andar aata hai aur `b` litre bahar jaata hai (0 ≤ b < a ≤ 10^6). Tank bharne tak ke poore minutes chhapo, aur phir wahi time `h:mm` ki tarah, ghante aur minute, jahan minute hamesha 2 digits me likhe hon.**

```text
Input:  1000 7 2
Output: 200
        3:20
```

Ye revision problem module ke 4 ideas jodta hai: 2 rates se bana net rate, poore numbers se ceil division, 64-bit values, aur zero-padded print. Akele me inme se koi mushkil nahi. Ek chhote program me saare 4 ko sahi karna hi asli test hai.

## Samasya samjho

Chalo statement dheere padhte hain aur wo sawaal poochte hain jo ek dhyaan rakhne wala programmer code likhne se pehle poochta hai.

**Input.** Ek line me 3 poore numbers: capacity `C`, inflow `a` aur outflow `b`. Starter ne inhe pehle hi `long long` (C, C++) ya `long` (Java) me padh liya hai.

- Kya `b` 0 ho sakta hai? **Haan.** Tab kuch bahar nahi rista, aur sirf `a` maayne rakhta hai.
- Kya `b` `a` ke barabar ya usse zyada ho sakta hai? **Nahi.** Statement `b < a` ka vaada karta hai. Isliye tank hamesha paani paata hai aur aakhir me hamesha bharta hai. Is vaade ke bina humein "never" chhaapne ke liye `if` chahiye hota, aur `if` agle module ka hai.
- Kya `C` `int` ki limit se bada ho sakta hai? **Haan.** `C` 10^12 tak ho sakta hai, jabki `int` 2147483647 par, lagbhag 2.1·10^9 par, ruk jaata hai. Isliye `C` ko 64-bit box me padhna hoga. Starter ye aapke liye karta hai, par baad me use `int` me copy mat karna.
- Jawab kitna bada ho sakta hai? Jab `a − b = 1` aur `C = 10^12`, tank ko 10^12 minute chahiye. Ye bhi `int` ki limit se bahut aage hai.

**Output.** 2 lines. Line 1: poore minutes, ek seedha number. Line 2: ghante, ek colon, aur bache hue minute, 2 digits me, jaise `3:20`, `0:05` ya `16666666666:40`. Ghante pad nahi hote aur unki koi upper limit nahi; sirf minute wale hisse ki width fixed 2 hai.

**Process.** Pata karo tank ek minute me sach me kitne litre paata hai. Capacity ko usse divide karo, **upar** round karke. Minutes ko ghanton aur bache hue minutes me todo.

> **Note:** "Bharne tak ke poore minutes" ka matlab hai hum ek minute ko ginte hain chahe tank us minute ke beech me hi bhar jaaye. Operator har minute ke aakhir me tank check karta hai, isliye jo tank 14.3 minute par bharta hai, wo minute 15 par bhara hua report hota hai. Isiliye hum upar round karte hain, kabhi neeche nahi.

## Hal tak pahuncho

Kisi bhi formula se pehle, chalo ek chhote tank ko minute dar minute bharte dekhte hain. Chhote cases niyam dikhaate hain; formula bas use likh deta hai.

**Udaharan 1:** `10 3 1` → `5` aur `0:05`

Kyun ye example? Ye itna chhota hai ki har minute haath se follow ho sake, aur ye dikhata hai ki net rate kahan se aata hai. Har minute 3 litre aate hain aur 1 litre jaata hai.

| Minute | Ab tak andar | Ab tak bahar | Tank me |
|---|---|---|---|
| 1 | 3 | 1 | 2 |
| 2 | 6 | 2 | 4 |
| 3 | 9 | 3 | 6 |
| 4 | 12 | 4 | 8 |
| 5 | 15 | 5 | 10 |

Har minute ke baad tank 2 litre zyada rakhta hai. Ye 2 bas `a − b` hai. Isliye `m` minute ke baad tank `(a − b) × m` litre rakhta hai. Ye minute 5 par bharta hai, kyunki 2 × 5 = 10. Jawab `0:05` padding ka niyam dikhata hai: 5 minute `05` likha jaata hai.

**Udaharan 2:** `1000 7 2` → `200` aur `3:20`

Kyun ye example? Ye pehla sample hai. Net rate 7 − 2 = 5 litre per minute hai, aur 1000 / 5 = 200 bilkul. Koi rounding nahi chahiye. Phir 200 minute 3 ghante (180 minute) aur 20 minute aur hai: `3:20`. Jo program outflow ko nazarandaaz karta hai wo 7 se divide karke 143 paata hai, jo bahut jaldi hai.

**Udaharan 3:** `100 7 0` → `15` aur `0:15`

Kyun ye example? Ye pehla case hai jahan division exact nahi hai. Tank har minute 7 litre paata hai. 14 minute ke baad usme 98 litre hain: bhara nahi. Minute 15 ke dauraan wo 100 tak pahunchta hai. Isliye jawab 15 hai, chahe 100 / 7 = 14.28… ho. Poore number wala division 14 deta hai, jo galat hai. Aakhri, aadha bhara minute bhi ginta hai.

**Udaharan 4:** `5000000001 3000 500` → `2000001` aur `33333:21`

Kyun ye example? Ye doosra sample hai, aur ye ek saath 2 cheezein todta hai. `C` lagbhag 5·10^9 hai, isliye `int` me padhna galat jaata hai. Aur net rate 2500 5000000000 me bilkul 2000000 baar jaata hai, 1 litre bachta hai. Us 1 litre ko ek aur minute chahiye: 2000001. Phir 2000001 = 33333 × 60 + 21, isliye clock wala roop `33333:21` hai.

**Observations.**

- `m` minute ke baad tank ka level `(a − b) × m` hai. Inflow aur outflow ko alag track karne ki kabhi zaroorat nahi. `net = a − b` kaho.
- Humein sabse chhota poora `m` chahiye jisme `net × m ≥ C`. Wo sabse chhota `m` `C / net` ka **ceil** hai: upar round kiya hua division.
- Jab `net` `C` ko bilkul divide karta hai, ceil bas `C / net` hai. Jab nahi karta, ceil cut se ek zyada hai.
- Clock wala roop wahi purana todna hai: `h = T / 60` aur `mm = T % 60`. Kyunki `mm` hamesha 0 se 59 tak hai, wo 2 digits me fit hota hai, isliye zero fill ke saath width 2 hamesha chalti hai.

> **Note:** Poore numbers se ceil `(C + net − 1) / net` hai. Ye kyun chalta hai? `net − 1` jodne se har non-exact value `net` ke agle multiple ke paar chali jaati hai, isliye cut ek upar girta hai. Par exact value sirf agle multiple se thoda neeche tak dhakelti hai, isliye cut wahin rehta hai. C = 100, net = 7 ke liye: (100 + 6) / 7 = 106 / 7 = 15. C = 1000, net = 5 ke liye: (1000 + 4) / 5 = 1004 / 5 = 200.

Chalo check karte hain ki `− 1` maayne rakhta hai, kyunki ise bhoolna sabse aasaan hai. Agar hum `(C + net) / net` likhte, to C = 1000, net = 5 ke liye 1005 / 5 = 201 milta: har exact case par ek minute zyada. Aur `C / net + 1` me bhi yahi dikkat hai: ye 100 7 0 ke liye sahi hai (14 + 1 = 15) par 1000 7 2 ke liye galat (200 + 1 = 201). Dono ideas kuch tests pass karte hain aur kuch fail, jo sabse bura bug hai. Sirf `(C + net − 1) / net` dono tarah ke cases par sahi hai.

**Size ka kya?** Sabse badi beech ki value `C + net − 1` hai, zyada se zyada 10^12 + 10^6 − 1. Ye lagbhag 10^12 hai, isliye 64 bits me aaram se fit hota hai (64-bit limit lagbhag 9.2·10^18 hai). Ye 2^53 − 1, lagbhag 9·10^15, se bhi neeche hai, isliye JavaScript me seedha `Number` har value exact rakhta hai.

**`double` kyun nahi?** Tum `ceil((double) C / net)` likh sakte ho. Chhote numbers par ye chalta hai, par ye ek risky aadat hai. Ek `double` lagbhag 15 se 16 digits rakhta hai. Asli quotient ek poora number plus ek chhota sa hissa ho sakta hai, jaise doosre sample me 2000000.0004. In limits ke saath `double` us hisse ko abhi bhi rakhta hai, par 10^16 ke paas ki values ke saath wo kho jaata, ya ek poora number 1999999.99999 ban kar nikal sakta, aur tab `ceil` galat taraf chala jaata hai. Poore number wale ceil me aisa koi risk nahi: wo 64 bits me fit hone wale har input ke liye exact hai. Is module me hum decimals tabhi chhaapte hain jab jawab me sach me decimals hon; yahan jawab minutes ki ginti hai, isliye poore numbers hi sahi tool hain.

**Clock wale roop ko check karna.** Ghanton aur minutes me todna wahi hai jo pehle ke problems me seconds aur minutes ke liye tha, par 3 chhote cases haath se karna faayde ka hai kyunki har ek alag hissa test karta hai. 59 minute: `59 / 60 = 0` aur `59 % 60 = 59`, isliye `0:59`. 60 minute: `60 / 60 = 1` aur `60 % 60 = 0`, isliye `1:00`; minute wale hisse ko 2 zeros dikhane chahiye. 61 minute: `1:01`; yahan padding 1 ke aage ek zero jodti hai. Agar tumhara program in 3 ko sahi karta hai, to clock wali line har `T` ke liye sahi hai.

### Brute force

Sabse seedha tareeka Udaharan 1 wali table hai: ek ek minute paani daalo aur tank bharte hi ruk jao.

```text
level ← 0, T ← 0
REPEAT while level < C:
    level ← level + a − b
    T ← T + 1
PRINT T, then T / 60 ":" T % 60 with 2 digits
```

Ye pakka sahi hai, kyunki ye bilkul wahi karta hai jo kahani kehti hai. Par isme loop chahiye, jo agle module me aata hai, aur ye bahut dheema hai: `C = 10^12` aur `net = 1` ke liye ye 10^12 baar chalega, ghanton ka kaam. Humara Python checker iski jagah ek sasta exact tareeka use karta hai: wo `C / net` ko `Fraction` ki tarah rakhta hai aur `math.ceil` se upar round karta hai. Ye phir bhi usi jawab tak ek alag raasta hai, isliye formula ki galtiyan pakad sakta hai.

### Optimal

```text
READ C, a, b                 (64-bit)
net ← a − b
T   ← (C + net − 1) / net    (whole-number division: this is the ceil)
h   ← T / 60
mm  ← T % 60
PRINT T
PRINT h ":" mm               (mm with width 2, zero fill)
```

`1000 7 2` ke liye: net = 5, T = 1004 / 5 = 200, h = 3, mm = 20. `5000000001 3000 500` ke liye: net = 2500, T = 5000002500 / 2500 = 2000001 (cut 0.9996 ko gira deta hai), h = 33333, mm = 21.

Har language me zero-padded print:

- C aur Java `printf`: `"%lld:%02lld"` aur `"%d:%02d%n"`.
- C++: `h << ":" << setw(2) << setfill('0') << mm`.
- Python: `f"{h}:{mm:02d}"`.
- JavaScript: `h + ":" + String(mm).padStart(2, "0")`.

**Ek galat mod: outflow ko bhool jaana.** `(C + a − 1) / a` sahaj lagta hai: "capacity bata inflow". Par outflow kabhi nahi rukta. `1000 7 2` ke liye ye 200 ki jagah 143 chhaapta hai. Tank bhara hua report ho jaata jabki usme sirf 715 litre hote.

**Ek aur galat mod: ceil ki jagah floor.** `C / (a − b)` tab sahi hai jab division exact ho, isliye ye pehla sample pass karta hai. `100 7 0` ke liye ye 14 chhaapta hai, par 14 minute ke baad tank me sirf 98 litre hain. Doosre sample ke liye ye 2000001 ki jagah 2000000 chhaapta hai.

**Teesra galat mod: `C` ko `int` me padhna.** `scanf("%d")` ya `cin >>` ke saath `int C;` 5000000001 nahi rakh sakta. C me ye ghoom kar kisi aur number me badal jaata hai, aur poora jawab galat hota hai. Java me `in.nextInt()` program ko error ke saath rok deta hai. `C` ko `long long` / `long` me padho.

**Chautha galat mod: padding nahi.** `h:mm` ko `h + ":" + mm` ki tarah chhaapne se 185 minute ke liye `3:5` aata hai. Clock wale roop ko `3:05` chahiye.

## Code likho

Submit se pehle ye check karo:

- Kya `C`, net rate aur jawab sab 64-bit boxes me hain?
- Kya main outflow ghataata hoon: `net = a − b`?
- Kya mera division ek **ceil** hai, `(C + net − 1) / net`, seedha cut nahi?
- Kya `1000 7 2` bilkul 200 chhaapta hai, 201 nahi? (Ye `C / net + 1` pakadta hai.)
- Kya `100 7 0` 15 chhaapta hai, 14 nahi?
- Kya doosri line `h:mm` hai jisme `mm` hamesha 2 digits ho, jaise `0:05`?
- Kya bilkul 2 lines hain, pehle minutes?

[[code-tabs]]

## Jaancho aur seekho

Chalo code ko pehle sample `1000 7 2` par dry-run karte hain.

[[visual:tank-fill-dry-run]]

| Step | C | a | b | net | T | h | mm |
|---|---|---|---|---|---|---|---|
| read | 1000 | 7 | 2 | – | – | – | – |
| net | 1000 | 7 | 2 | 5 | – | – | – |
| ceil | 1000 | 7 | 2 | 5 | 200 | – | – |
| split | 1000 | 7 | 2 | 5 | 200 | 3 | 20 |

Phir 200 aur `3:20` chhapte hain. Ab doosre sample ko dimaag me trace karo: net = 2500, T = (5000000001 + 2499) / 2500 = 5000002500 / 2500 = 2000001, h = 33333, mm = 21. Agar tumhara program 2000000 chhaapta hai, to ceil gayab hai. Agar wo negative ya bahut chhota number chhaapta hai, to `C` kisi `int` se guzra.

**Tests kaise bane hain.** Hidden tests ek ek karke jaalon ke peeche chalte hain. Kuch division exact hain aur kuch nahi, isliye seedha cut aur `C / net + 1` dono kahin na kahin fail hote hain. Kuch me `b = 0` hai aur kuch me `b = a − 1`, sabse dheema bharna. Kuch capacities 2^31 aur 2^32 ke thoda paar hain, isliye `int` read toot jaata hai. Kuch jawabon me ghanton ke baad 10 se kam minute hain, isliye gayab padding dikh jaati hai. Aur sabse bade test ko 10^12 minute chahiye, jo sirf 64-bit jawab rakh sakta hai.

**Time complexity (samay) kya hai?** O(1). Ek subtraction, ek addition, 3 division ya remainder aur 2 prints, tank chahe kitna bhi bada ho. Minute dar minute wala brute force O(T) hai, 10^12 steps tak, isiliye hum ise bade tests par kabhi use nahi karte.

**Space complexity kya hai?** O(1): 7 number boxes.

**Dilchasp observations.**

- Ceil trick `(x + y − 1) / y` wahi hai jo school trip ki buses ya aamon ke boxes me use hoti hai. Yahan "boxes" minutes hain, aur har ek `net` litre rakhta hai.
- Minutes `mm` kabhi 60 ya zyada nahi ho sakte, kyunki `% 60` hamesha 0 se 59 deta hai. Isliye `h:mm` kabhi `3:60` nahi dikhata; wo `4:00` dikhata hai.
- Ghante bahut bade ho sakte hain: 10^12 minute 16666666666 ghante hain, 1.9 million saal se zyada. Format ghanton ko cap nahi karta, isliye unhe pad ya limit mat karo.
- Agar tank me pehle se kuch paani hota, maan lo `W` litre, to hum bas `C` ko `C − W` se badal dete. Baaki program waisa hi rehta.

**Aam galtiyan.**

- `a` se divide karna aur `b` bhool jaana.
- Upar round karne ki jagah neeche kaatna.
- `C / net + 1` se upar round karna, jo division exact hone par ek extra minute jod deta hai.
- `C` ko `int` me padhna, ya 64-bit division ke baad `T` ko `int` me rakhna.
- `3:05` ki jagah `3:5` chhaapna.
- C++ me `setfill('0')` lagaakar baad me aur numbers chhaapna: fill laga rehta hai. Yahan hum `T` pehle chhaapte hain, isliye ye safe hai.

> **Note:** Kisi bhi ceil division ke liye hamesha dono tarah ke input test karo: ek jahan division exact ho (`1000 7 2`) aur ek jahan na ho (`100 7 0`). Kai galat formulas ek tarah pass karte hain aur doosri tarah fail.

**Related problems.** `simple-interest-total` 64-bit products aur `*` aur `/` ke order ka revision karta hai. `clock-hands-angle` ghante aur minute me time use karta hai, aur decimals se bachne ke liye poore numbers me kaam karta hai.

**Interview follow-up.** Agar `b` `a` se bada ya barabar ho sakta to kya badalta? Tab level kabhi nahi badhta, isliye tank kabhi nahi bharta, aur program ko 0 ya usse kam value se divide karne ki jagah `never` jaisa message chhaapna hoga. Iske liye `if` chahiye, agle module ka topic. Doosra follow-up: agar tank sirf har `k` minute par check ho sakta to? Tab `T` ko `k` ke agle multiple tak upar round karo, jo ek aur ceil hai: `(T + k − 1) / k × k`.

**Net rate nikaalo, 64 bits me `(C + net − 1) / net` se upar round karo, aur minutes ko 2-digit minutes wale `h:mm` ki tarah chhapo: tab aakhri, aadha bhara minute bhi gina jaata hai.**
