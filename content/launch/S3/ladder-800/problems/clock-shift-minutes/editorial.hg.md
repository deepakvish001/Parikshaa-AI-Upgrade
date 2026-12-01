## Samasya

**Ek 24-hour clock time `HH:MM` dikhata hai. `t` commands me se har ek ke liye use `d` minutes se ghumao, `d` positive ho to aage aur negative ho to peeche, aur naya time `HH:MM` ki tarah print karo, har hissa 2 digits ka. `d` size me 10^18 tak ho sakta hai.**

```
Input:
4
10:00 -30
23:45 30
07:05 1440
18:20 1000000000000000000

Output:
09:30
00:15
07:05
05:00
```

10:00 se 30 minutes pehle 09:30 hai. 23:45 ke 30 minutes baad clock midnight paar karke 00:15 dikhata hai. 1440 minutes theek 1 din hai, to 07:05, 07:05 hi rehta hai. Aakhri command bahut bada hai, par sirf poore dinon ke baad bacha hissa maayne rakhta hai, aur wo 18:20 ko 05:00 par le jaata hai.

## Samasya samjho

Apne shabdon me: Itarsi junction ke platform 1 ki badi ghadi test ho rahi hai. Wo hours 00 se 23 aur minutes 00 se 59 tak dikhati hai. Test command kehta hai "`d` minutes se ghumao". Hum print karte hain ki uske baad ghadi kya dikhati hai. Har command apne khud ke time se shuru hota hai; commands jud kar nahi chalte.

Jo phrases maayne rakhte hain:

- **"24-hour clock".** 23:59 ke baad 00:00 aata hai. 00:00 se pehle 23:59 aata hai. Ghadi 24 · 60 = 1440 minutes ke ek gol chakkar me ghoomti hai.
- **"`d` negative ho to peeche".** Ghadi peeche bhi ghumayi ja sakti hai, midnight paar karke pichhle din me. 00:10 ko -20 se ghumane par 23:50 dikhta hai.
- **"size me 10^18 tak".** Ye 2 · 10^9 se zyaada hai, to `d` 32-bit `int` me nahi aata. C++ me ise `long long` chahiye, Java me `long`. JavaScript me saadha `Number` sirf lagbhag 16 sahi digits rakhta hai, to `BigInt` chahiye.
- **"`HH:MM`, har hissa 2 digits ka".** 7 ghante 5 minute `07:05` print hota hai, `7:5` nahi. Midnight `00:00` hai. Checker text ko bilkul exact compare karta hai.
- **Input line `HH:MM d`.** Time colon aur aage ke zeros ke saath aata hai, jaise `07:05`, aur 1 space ke baad `d` aata hai. To hume time ko colon par todna hoga, ya aise format se padhna hoga jo colon ko chhod de. `07:05` ko 1 number ki tarah padhna kaam nahi karta.

**Statement me clue.** Ghadi "ghoomti hai", aur "23:59 ke baad 00:00 aata hai". Jab statement kisi aisi cheez ki baat kare jo gol chakkar me lautti hai, tool hai remainder operator `%`. Time ko midnight se minutes me badlo, `d` jodo, aur 1440 se remainder lo. `d` ki limit, 10^18 tak, zor se kehti hai ki ghadi ko 1 minute karke nahi ghuma sakte; aur "negative" shabd chetawani deta hai ki kuch languages me remainder negative ho sakta hai.

> **Note:** Gol chakkar me lautna hamesha `%` hai. Us `%` ke andar negative number ka matlab hamesha ye hai ki tumhe check karna hai ki tumhari language sign ke saath kya karti hai.

## Hal tak pahuncho

**Pehla sawaal:** ghadi ko ek aise number me kaise badlein jise `%` sambhal sake?

Midnight se minutes gino. `HH:MM` ban jaata hai `now = HH · 60 + MM`, 0 se 1439 tak ka number. Us range ke number `x` se wapas: hour `x / 60` hai (poora division) aur minute `x % 60`. Ab ghadi ghumana jodna hai: nayi reading `now + d` hai, jise poore din hata kar 0 se 1439 ki range me wapas laate hain.

Chalo ise chhote cases par check karte hain.

**Example 1:** `23:45` aur `d = 30`.

**Kyun ye example?** Ye midnight ko aage ki taraf paar karta hai. `now = 23 · 60 + 45 = 1425`. `1425 + 30 = 1455`. `1455 % 1440 = 15`. Hour `15 / 60 = 0`, minute `15 % 60 = 15`. 2 digits ke saath print: `00:15`. Chakkar ka kaam remainder ne kar diya.

**Example 2:** `07:05` aur `d = 1440`.

**Kyun ye example?** 1440 poora din hai. `425 + 1440 = 1865`, aur `1865 % 1440 = 425`, jo phir se `07:05` hai. Ye format bhi dikhata hai: hour 7 ko `07` print karna hai, aur minute 5 ko `05`.

**Example 3:** `00:10` aur `d = -20`.

**Kyun ye example?** Ye midnight ko peeche ki taraf paar karta hai. `now = 10`. `10 + (-20) = -10`. Sahi jawab midnight se 10 minutes pehle hai, yaani `23:50`, reading `1430`. Maths me -10 ka 1440 se remainder 1430 hai, kyunki `-10 = 1440 · (-1) + 1430`. To hume 0 se 1439 tak ka remainder chahiye, tab bhi jab left side negative ho.

**Example 4:** `18:20` aur `d = 10^18`.

**Kyun ye example?** Ye sample 1 ki 4th line hai. 10^18 minutes ek-ek karke chalne ke liye bahut zyaada hain, par poore din kuch nahi badalte, to sirf `d % 1440` maayne rakhta hai. 10^18 ko 1440 se divide karne par 640 bachta hai, aur `1100 + 640 = 1740`, jisse `1740 % 1440 = 300` milta hai: `05:00`.

**Example 5:** `00:00` aur `d = -10^18`.

**Kyun ye example?** Ye sabse negative case hai. `now + d` -10^18 hai. 0 se 1439 tak ka remainder ab bhi saaf tay hai: wo 800 hai, to ghadi `13:20` dikhati hai. Sahi solution ise bina overflow ke sambhaalna chahiye: `now + d` -10^18 aur 10^18 + 1439 ke beech rehta hai, `long long` ke kaafi andar.

**Example 6:** `23:59` aur `d = 1`, phir `00:00` aur `d = -1`.

**Kyun ye example?** Ye midnight ke paar ke 2 sabse chhote steps hain, har direction me 1. `1439 + 1 = 1440`, aur `1440 % 1440 = 0`, to ghadi `00:00` dikhati hai, `24:00` kabhi nahi. Peeche jaate hue, `0 + (-1) = -1`, sahi remainder 1439 hai, aur ghadi `23:59` dikhati hai. Agar tumhara code ye 2 lines sahi karta hai, to chakkar ke dono edges kaam karte hain. Inhe kisi bhi clock problem ke pehle 2 tests ki tarah rakho.

**Lalchaane wala galat raasta.** C++ ya Java me `r = (now + d) % 1440` likho aur `r / 60` aur `r % 60` print karo. Samples try karo. Sample 1 me pehli line `10:00 -30` hai: `600 - 30 = 570`, positive, to `570 % 1440 = 570` aur output `09:30` sahi hai. Dono samples ki har baaki line me bhi `now + d >= 0` hai. Saare samples pass. **Lekin ye galat jawab deta hai!** Example 3 par `now + d = -10`. C++ aur Java me `-10 % 1440` `-10` hai, 1430 nahi: remainder left side ka sign leta hai. Phir `-10 / 60` 0 hai aur `-10 % 60` -10 hai, to program `00:-10` print karta hai. `now + d = -90` ke saath wo `-1:-30` print karta hai. Hidden tests me bahut saare commands midnight ke peeche jaate hain, aur un me se har ek fail hota hai.

### Brute force

Wo karo jo asli ghadi karti hai: 1 minute karke tick karo. 1 minute peeche jaana 1439 minutes aage jaane jaisa hai, to `d` minutes ghumana `d mod 1440` minutes aage ghumane jaisa hai, 0 se 1439 tak ka number. Python ka `%` theek yahi number deta hai. Phir utni baar aage tick karo: minute 1 badhta hai; 60 par wo 0 ho jaata hai aur hour badhta hai; hour 24 par hour 0 ho jaata hai.

```
k = d mod 1440            # 0..1439, also for negative d
repeat k times:
    mm += 1
    if mm == 60: mm = 0; hh += 1
    if hh == 24: hh = 0
print hh:mm with 2 digits each
```

Ye bas thoda sa dheema hai, har command par zyaada se zyaada 1439 ticks. Iski keemat ye hai ki ye saaf sahi hai: ye ghadi ko ghadi ki tarah ghumata hai. Hum ise bahut saare random commands par tez solution check karne ke liye use karte hain.

### Optimal

Reading seedha nikaalo:

```
now = HH * 60 + MM
r = (now + d) % 1440
if r < 0: r = r + 1440       # C++, Java, C, JavaScript
print (r / 60) and (r % 60), 2 digits each
```

Ye sahi kyun hai? Poora din, 1440 minutes, jodne se ghadi jo dikhati hai wo nahi badalta. To 2 readings jinme 1440 ke multiple ka fark hai, same time hain. Value `now + d` aur 1440 se uska sahi remainder 1440 ke multiple se alag hain, to wo same time dikhate hain, aur sahi remainder 0 se 1439 me hai, jahan har number theek 1 reading hai.

Ab language ki baat. C++, Java, C aur JavaScript me negative `x` ke liye `x % 1440` -1439 se 0 ki range me hota hai. Jab wo 0 nahi hota, sahi remainder se theek 1440 alag hota hai. To negative hone par ek baar 1440 jodna sahi remainder deta hai. Ek aam one-line form `((x % 1440) + 1440) % 1440` hai; ye dono signs ke liye chalta hai. Java me `Math.floorMod(x, 1440)` bhi hai, jo sahi remainder seedha deta hai. Python me `x % 1440` har `x` ke liye pehle se 0 se 1439 tak hai.

Har command par kuch hi operations, to poora input `O(t)` hai.

**`((x % m) + m) % m` har sign ke liye kyun chalta hai.** `m = 1440` lo aur `x` ki 3 values dekho.

- `x = 1455`, positive. `1455 % 1440 = 15`. Phir `15 + 1440 = 1455`, aur `1455 % 1440 = 15` phir se. Doosra `%` extra 1440 ko hata deta hai, to positive values nahi badalti.
- `x = -10`, negative. C++ me `-10 % 1440 = -10`. Phir `-10 + 1440 = 1430`, aur `1430 % 1440 = 1430`. Yahi sahi remainder hai.
- `x = -1440`, poore dinon jitna peeche. `-1440 % 1440 = 0`. Phir `0 + 1440 = 1440`, aur `1440 % 1440 = 0`. Doosre `%` ke bina hume 1440 milta, jo reading "24:00" hai, aur ghadi ye kabhi nahi dikhati. Isiliye aakhri `% m` zaroori hai, aur isiliye sirf "1440 jodo" tabhi safe hai jab wo `if r < 0` ke andar ho.

Yahi remainder hamari languages me, saath-saath:

| expression | C++ / Java / C | JavaScript | Python |
|---|---|---|---|
| `-10 % 1440` | -10 | -10 | 1430 |
| `-90 / 60` | -1 | -1.5 | -1.5 |
| `-90 // 60` | (nahi) | (nahi) | -2 |

Division wali row bhi maayne rakhti hai. C++, Java aur C whole-number division ko 0 ki taraf round karte hain, to `-90 / 60` -1 hai, -2 nahi. Isiliye toota program -90 ke liye `-1:-30` print karta hai: hour aur minute dono ek negative number se nikalte hain. Divide karne se pehle reading ko 0 se 1439 me le aao, to saari languages sahmat hoti hain, kyunki tab kuch bhi negative nahi.

> **Note:** C++ aur Java me `a % m` ka sign `a` wala hota hai. Jab `a` negative ho sakta hai, `((a % m) + m) % m` likho, ya Java me `Math.floorMod(a, m)`. Python ka `%` pehle se 0 se `m - 1` tak ki value deta hai.

**C++ details.** Har line `scanf("%d:%d %lld", &hh, &mm, &d)` se padho: format string ka colon input ke `:` ko chhod deta hai. `d` `long long` hona chahiye. `"%02lld:%02lld"` se print karo: `02` ka matlab "kam se kam 2 digits, zeros se bhara". Jawab chhota hai, to `printf` aur `snprintf` theek hain; 10^4 lines ke liye phir bhi output 1 string me jodte hain.

**Java details.** Line padho, todo, hour aur minute `substring` se lo, aur `d` `Long.parseLong` se padho. `Integer.parseInt` 18-digit number par exception phenkega. `Math.floorMod(now + d, 1440L)` use karo aur `String.format("%02d:%02d", ...)` se format karo.

**JavaScript details.** `Number("1000000000000000123")` 128 ke kisi paas wale multiple par round ho jaata hai, to 1440 se uska remainder galat ho sakta hai. `d` ko `BigInt` ki tarah padho, aur yaad rakho ki `BigInt` ka `%` bhi left side ka sign rakhta hai.

## Code likho

Type karne se pehle statement se ek checklist:

- Kya `d` 64-bit type me padha gaya hai, ya JavaScript me `BigInt` me?
- Kya negative `now + d` ke liye remainder 0 se 1439 me laaya gaya hai?
- Kya hour aur minute dono 2 digits ke saath print hote hain?
- Kya har command apne khud ke time se shuru hota hai?

[[code-tabs]]

Python version Python ke `%` par bharosa karta hai. C++ aur C versions `(now + d) % 1440` nikaalte hain, phir 1440 jodte hain aur phir se `% 1440` lete hain. Java version `Math.floorMod` use karta hai. JavaScript version yahi hisaab `BigInt` ke saath karta hai. Saare 5 hour aur minute ke liye 2 digits print karte hain.

**Har language me 2 digits print karna.** Format is problem ka doosra aadha hai, to yahan har language ka exact tool hai:

- C++ aur C: `printf("%02d:%02d", h, m)`, ya `long long` ke liye `%02lld`. `0` zeros maangta hai, `2` width 2.
- Java: `String.format("%02d:%02d", h, m)`, wahi codes.
- Python: `:02d` wala f-string, jaise `f"{h:02d}:{m:02d}"`.
- JavaScript: `String(h).padStart(2, "0")`, jo left me tab tak zeros jodta hai jab tak text 2 characters lamba na ho.

Saare 4 tools tabhi bharte hain jab number 1 digit ka ho. 2 digits wala number, jaise 23, waisa hi rehta hai. Ghadi ko theek yahi chahiye, kyunki fix ke baad hour kabhi 23 se zyaada nahi aur minute kabhi 59 se zyaada nahi.

Jab jawab galat lage, ek chhoti aadat madad karti hai: format karne se pehle reading `r` khud print karo. Agar `r` 0 se 1439 ke bahar hai, bug remainder me hai. Agar `r` sahi hai par text galat, bug format me hai. Problem ke 2 aadhe alag tareeke se fail hote hain, to unhe alag-alag test karo.

## Jaancho aur seekho

Chalo sample 1 par code ko chalte hue dekhte hain.

[[visual:clock-shift-dry-run]]

`10:00 -30` reading 570 deta hai, jo `09:30` hai. `23:45 30` 1455 deta hai, aur remainder 15 `00:15` hai. `07:05 1440` wapas 425 deta hai, `07:05`. `18:20` 10^18 ke saath 300 deta hai, `05:00`. 4 lines match karti hain.

Pehle 2 samples chalao. Phir wo cases jo galat ideas todte hain:

- `00:10 -20`: expected `23:50`. Bina fix wala version `00:-10` print karta hai.
- `00:00 -1`: expected `23:59`. Midnight ke peeche ka sabse chhota step.
- `00:00 -1000000000000000000`: expected `13:20`. Sabse negative `d`.
- `07:00 5`: expected `07:05`. Saadhe numbers print karne wala version `7:5` deta hai.
- `12:34 999999999999999999`: `Number` wala JavaScript version `d` ke aakhri digits kho deta hai aur galat time print karta hai.

Phir stress test: brute force ko solution ke against bahut saare random commands par chalao, `d` -3000 se 3000 tak, taaki dono directions aur dono midnights aksar aayein.

```
for i in $(seq 1 300); do
  echo "$i 100 small" | python3 gen.py > t.in
  python3 brute.py < t.in > a.out
  python3 solution.py < t.in > b.out
  cmp -s a.out b.out || { echo "differ on seed $i"; break; }
done
```

Saare 300 rounds match hue. Bina fix wale C++ version ke saath loop round 1 me ruk gaya: 3 me se 1 se zyaada command midnight ke peeche jaata hai.

Time ke liye: 10^4 commands Python me lagbhag 0.02 seconds lete hain aur C++ me usse bhi bahut kam.

**Time complexity:** har command par O(1), kul O(t).

**Space complexity:** output text ke liye O(t).

Dilchasp baatein:

- **Midnight se minutes ghadi ko 1 number bana dete hain.** Saara kaam 1 addition aur 1 remainder ban jaata hai.
- **Poore din kabhi maayne nahi rakhte.** Isiliye 10^18-minute wala command 30-minute wale jitna hi sasta hai.
- **Bug sirf negative left side par dikhta hai.** Saadhe `%` wala C++ code `now + d >= 0` wale har command ke liye sahi hai, 1 aise ke liye bhi jo kai din aage jaata hai. Isiliye wo samples pass karta hai.
- **10^18 wala sample chetawani hai, speed ka test nahi.** Wo tumse 64-bit type chunwane ke liye hai. JavaScript me wo `Number` version ko pehle hi tod deta hai, kyunki `1100 + 10^18` exact store nahi ho sakta; C++ aur Java me wo `int` version todta hai.

Aam galtiyan:

- `d` ko 32-bit `int` me padhna: 10^18 fit nahi hota, aur C++ me `scanf("%d")` galat value deta hai.
- 18-digit values ke liye JavaScript `Number` use karna.
- `07:05` ki jagah `7:5` print karna.
- **Is problem ka trap: negative `%`.** C++, Java, C aur JavaScript me remainder left side ka sign rakhta hai: `-10 % 1440` -10 hai. To midnight ke peeche ghumayi gayi ghadi negative hour ya minute dikhati hai, jaise `00:-10`. Python alag hai: `-10 % 1440` 1430 hai. Yahan samples kabhi midnight ke peeche nahi jaate, to saadha `%` saare pass kar leta hai. Har submit se pehle apne code ka har `%` dekho aur poocho: kya left side negative ho sakti hai? Agar haan, to `((x % m) + m) % m` ya `Math.floorMod` likho, aur 1 aisa case test karo jo 0 ko peeche ki taraf paar kare, jaise `00:10 -20`.

Related problems: is chapter me `balance-sign-check` (aise running total ka remainder jo negative ho sakta hai) aur language pitfalls wale chapter me `clock-wrap-modulo` (ring par pointer jo bahut bade positive aur negative steps se hilta hai).

Interview follow-ups:

- **Agar ghadi AM aur PM wali 12-hour clock ho?** 0 se 1439 tak wahi reading nikaalo, phir hour `h = r / 60` `12` ban jaata hai jab `h % 12` 0 ho, warna `h % 12`, aur `h < 12` ke liye `AM`, baaki ke liye `PM`.
- **Agar ye bhi print karna ho ki ghadi kitni baar midnight paar karti hai?** Wo `(now + d) / 1440` ka floor hai: Python me `(now + d) // 1440`, C++ me tumhe khud minus infinity ki taraf round karna hoga, kyunki `/` 0 ki taraf round karta hai.
- **Agar commands jud kar chalein, har ek wahan se shuru ho jahan pichhla khatam hua?** `now` ko command se command tak rakho aur har baar wahi formula lagao; reading hamesha 0 se 1439 me rehti hai, to wo kabhi nahi badhti.
- **Agar ghadi seconds bhi dikhaye, aur `d` seconds me ho?** Ab chakkar 24 · 60 · 60 = 86400 seconds ka hai. Reading `HH · 3600 + MM · 60 + SS` hai, remainder 86400 se liya jaata hai, aur jawab `HH:MM:SS` ki tarah print hota hai, phir se har hisse ke liye 2 digits.

**C++, Java aur JavaScript me har `%` jiski left side negative ho sakti hai use fix chahiye: `((x % m) + m) % m` likho, aur ghadi 2 digits ke saath print karo.**
