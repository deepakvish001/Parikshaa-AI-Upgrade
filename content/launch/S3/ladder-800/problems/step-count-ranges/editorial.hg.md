## Samasya

**7 din ki values `a_1 ... a_7` ka walking plan hamesha dohraata hai: day 1 `a_1` use karta hai, day 8 phir se `a_1`. `q` sawaalon me se har ek ke liye day `l` se day `r` tak ke kul kadam print karo, dono shaamil.**

```
Input:
3000 5000 0 8000 6000 0 10000
3
3 4
6 9
10 24

Output:
8000
18000
64000
```

Is plan ke ek hafte me 32000 kadam hain. Days 3 aur 4 dete hain 0 + 8000 = 8000. Days 6 se 9 dete hain 0 + 10000, aur phir agla hafta 3000 + 5000 se shuru hota hai: kul 18000. Days 10 se 24 tak 15 din hain: 32000 ke 2 poore hafte, aur phir day 24, jo 0 kadam wala 3rd plan day hai. To jawab 64000 hai.

## Samasya samjho

Kahaani: Pune ki Anjali 7 numbers ke plan se chalti hai jo har hafte dohraata hai. Rest days par 0 kadam. App dinon ke ek stretch ka total poochta hai. Kahaani ke bina: 7 numbers ko dohraakar ek anant list banti hai. Bahut saare sawaalon ka jawab do "list ka sum position `l` se position `r` tak".

Is chapter me topic tags nahi hain, to statement ko hi tool batana hoga.

**Statement me clue.** 3 phrases method tay karte hain.

- **"Repeats every week" aur "never stops".** Dohraane wala pattern sabse mazboot clue hai. Koi bhi lamba stretch pattern ki poori copies plus ek chhota bacha hua tukda hota hai. Poori copies loop ke bajaay 1 division se gini ja sakti hain.
- **"From day `l` to day `r`, both included".** Ye range sawaal hai. Range sum ka classic tareeka 2 prefix totals ka difference hai: "`r` tak sab kuch" minus "`l` se pehle sab kuch". "Both included" shabd batate hain ki theek kaun sa prefix minus karna hai.
- **`r ≤ 10^12`.** Dinon par koi loop ye nahi jhel sakta. 1 sawaal bhi `10^12` din cover kar sakta hai, aur computer ek second me lagbhag `10^8` se `10^9` simple steps karta hai. Har sawaal O(1) chahiye. Limit ka matlab ye bhi hai ki totals lagbhag `10^12 · 10^5 = 10^17` ho sakte hain, 32-bit integers se bahut aage.

> **Note:** "Both included" sajaawat nahi hai. Dono sire shaamil wali range `[l, r]` me `r - l + 1` din hain, `r - l` nahi. Range problems ka har off-by-one bug us `+ 1` ko bhoolne se shuru hota hai.

Din plan values se kaise judte hain: day `d` plan day `((d - 1) mod 7) + 1` use karta hai. Day 1 plan day 1 use karta hai, day 7 plan day 7, day 8 phir se plan day 1, aur day 24 plan day `(23 mod 7) + 1 = 3`.

Hal ka dhaancha:

```
read the 7 values -> prefix sums of 1 week -> for each question: steps(r) - steps(l - 1) -> print
```

## Hal tak pahuncho

**Step 1: ek aasaan sawaal ka jawab do.** Abhi `l` ko bhool jao. Day 1 se day `x` tak kitne kadam? Ise `steps(x)` kaho.

Day 1 se day `x` tak `x div 7` poore hafte hain, aur phir 1 aur hafte ke pehle `x mod 7` din. Ek poore hafte ki keemat `week = a_1 + a_2 + ... + a_7` hai. Hafte ke pehle `j` dinon ki keemat `pre[j] = a_1 + ... + a_j` hai, `pre[0] = 0` ke saath. To:

```
steps(x) = (x div 7) * week + pre[x mod 7]
```

**Example 1:** sample 1, `x = 24`.

**Kyun ye example?** Isme dono hisse chahiye. Plan ka `pre = 0 3000 8000 8000 16000 22000 22000 32000` hai, aur `week = 32000`. Phir `24 div 7 = 3` poore hafte, keemat 96000, aur `24 mod 7 = 3` bache din, keemat `pre[3] = 8000`. To `steps(24) = 104000`. Bacha hissa check karo: days 22, 23 aur 24 plan days 1, 2 aur 3 hain, keemat 3000 + 5000 + 0 = 8000. Match karta hai.

**Step 2: prefix se range tak.** `l` se `r` tak ke din "days 1 se `r`" me se "days 1 se `l - 1`" hataane par milte hain. To:

```
answer = steps(r) - steps(l - 1)
```

`l - 1` kyun, `l` kyun nahi? Kyunki day `l` khud jawab me rehna chahiye. `steps(l)` day `l` ko bhi hata dega.

**Example 2:** sample 1 ka sawaal `10 24`.

**Kyun ye example?** Ye 2 hafte ki seemayein paar karta hai aur rest day par khatm hota hai. `steps(24) = 104000`, aur `steps(9) = 1 · 32000 + pre[2] = 40000`. Jawab `104000 - 40000 = 64000` hai. Seedha gino: days 10 se 16 ek poora hafta hain (32000), days 17 se 23 doosra (32000), aur day 24 0 jodta hai. Kul 64000. Dhyaan do ki "poora hafta" plan day 1 se shuru hona zaroori nahi; lagaatar koi bhi 7 din har plan day ko theek ek baar rakhte hain.

**Example 3:** plan `1 2 3 4 5 6 7`, sawaal `4 4`.

**Kyun ye example?** Ye 1 din ki range hai, to jawab bas us din ki value hai: day 4 plan day 4 use karta hai, jo 4 hai. Hamare formula se: `steps(4) = pre[4] = 10`, `steps(3) = pre[3] = 6`, aur `10 - 6 = 4`. Badhiya. Ab lalchane wala version `steps(4) - steps(4)` 0 deta hai. **Lekin ye galat jawab deta hai!** Ye wahi din hata deta hai jiske baare me poochha tha. 1 din ki range par bug saaf dikhta hai, isliye ye khud chalane ke liye shaandaar test hai.

**Example 4:** sample 2, sawaal `1 1000000000`.

**Kyun ye example?** Ye size dikhata hai. `10^9 div 7 = 142857142` poore hafte, har ek 60000 kadam, aur `10^9 mod 7 = 6` bache din jinki keemat `pre[6] = 60000`. Total 8571428580000 hai, lagbhag `8.6 · 10^12`. Ye pehle hi 32-bit limit 2147483647 se aage hai. `r` `10^12` tak aur din ke 100000 kadam ke saath totals `10^17` tak pahunchte hain.

**Example 5:** sample 2, sawaal `7 15`.

**Kyun ye example?** Ye 9 din lamba hai, lekin kisi seedhe tareeke se "1 hafta aur 2 din" nahi: range plan day 7 par shuru hoti hai aur plan day 1 par khatm. Plan `0 12000 12000 12000 12000 12000 0` hai, to `pre = 0 0 12000 24000 36000 48000 60000 60000` aur `week = 60000`. Phir `steps(15) = 2 · 60000 + pre[1] = 120000` aur `steps(6) = pre[6] = 60000`. Jawab 60000 hai. Seedha: day 7 rest day hai, days 8 se 14 60000 ka poora hafta hain, aur day 15 plan day 1 hai, ek rest day. Formula ko kabhi jaanna nahi pada ki range hafte me kahan shuru hoti hai; 2 prefixes ye sambhaal lete hain.

Ye raha poora sample 1 ek table me:

| `l` | `r` | `steps(r)` | `steps(l - 1)` | Jawab |
|---|---|---|---|---|
| 3 | 4 | 16000 | 8000 | 8000 |
| 6 | 9 | 40000 | 22000 | 18000 |
| 10 | 24 | 104000 | 40000 | 64000 |

**`steps(x)` sahi kyun hai?** Days 1 se `x` ko 7 ke blocks me baanto: days 1 se 7, days 8 se 14, aur aage. `x div 7` poore blocks hain, aur har ek plan days 1 se 7 ek baar rakhta hai, to har ek ki keemat `week` hai. Jo bachta hai wo aakhri `x mod 7` din hain, aur wo ek poore block ke theek baad shuru hote hain, to wo plan days 1, 2, ..., `x mod 7` hain, keemat `pre[x mod 7]`. Har din theek 1 hisse me hai, to sum sahi hai. `x = 0` ke liye dono hisse 0 hain, jo `l = 1` par hume chahiye.

**Doosra lalchane wala galat mod: dinon ko `r - l` gino.** Koi sochta hai "range `r - l` din lambi hai, to usme `(r - l) div 7` poore hafte hain, aur phir main bache din jodta hoon". Range 1 se 7 ke liye ye 6 din aur 0 poore hafte kehta hai, aur phir day 1 se shuru karke 6 bache din jodta hai. Isse day 7 chhoot jaata hai. **Lekin ye galat jawab deta hai!** Range 1 se 7 me 7 din hain, 6 nahi. Agar din ginne hain, to `r - l + 1` use karo. Prefix difference `steps(r) - steps(l - 1)` is ginti se poori tarah bachta hai, isliye hum use pasand karte hain.

### Brute force

`l` se `r` tak har din par chalo aur uski value jodo:

```
total = 0
for d = l .. r:
    total = total + a[(d - 1) mod 7]     // a is 0-indexed here
print total
```

Loop `r - l + 1` baar chalta hai, dono sire shaamil, aur har din ki value upar wali mapping se aati hai, to ye saaf sahi hai. Chhote cases haath se check karne ke liye perfect. Lekin `l = 1` aur `r = 10^12` wale 1 sawaal ko `10^12` steps chahiye. Python me ye dinon ka kaam hai; C++ me bhi kai minute. `2 · 10^4` sawaalon tak ke saath ye bekaar hai.

### Optimal

`pre` ek baar banao, phir har sawaal ka jawab `steps` ki 2 calls se do:

```
pre[0] = 0
for j = 1 .. 7: pre[j] = pre[j-1] + a_j
week = pre[7]
steps(x) = (x div 7) * week + pre[x mod 7]
for each question: print steps(r) - steps(l - 1)
```

`pre` banana 7 steps hai. Har sawaal kuch divisions aur multiplications hai: O(1).

> **Note:** Ye prefix-sum array wala hi idea hai, ek twist ke saath. Normal prefix array har `x` ke liye `pre[x]` store karta hai. Yahan `x` `10^12` tak jaata hai, to hum use store nahi kar sakte, lekin dohraav hume kisi bhi `pre[x]` ko 8 stored numbers se nikaalne deta hai.

**Teesra jaal: day se plan ki mapping.** Din 1 se gine jaate hain, lekin `x mod 7` 0 se 6 tak ka number hai. `steps(x)` me ye bilkul sahi hai, kyunki `pre[x mod 7]` ka matlab hai "pehle `x mod 7` din", aur 0 bache din ek asli case hai. Khatra tab hai jab tum ek akele din `d` ki value dhoondhte ho. 0-indexed array ke saath `a[d mod 7]` likhna day 1 ko `a[1]`, yaani doosri plan value, par bhejta hai, aur day 7 ko `a[0]` par. Poora hafta 1 se khisak jaata hai. Sahi lookup `a[(d - 1) mod 7]` hai. Hamare formula ko single-day lookups sirf brute force me chahiye, lekin agar tum hybrid likho ("poore hafte formula se, bache din loop se"), to yahi jagah tootti hai. Jaldi check: day 1 ko `a_1` use karna chahiye, aur day 7 ko `a_7`.

**Har language me types.** `l`, `r` aur har total ko 64 bits chahiye.

**C++.** `long long l, r;` aur `long long pre[8]`. Har beech wali value dekho. `int weeks = x / 7;` bina ek shabd ke compile hota hai, tab bhi jab `x` `long long` ho, aur chupchaap value kaat deta hai. `x` `10^12` ke paas ho to hafton ki ginti lagbhag `1.4 · 10^11` hai, jo `int` me fit nahi hoti. Ise `long long` rakho. `ios::sync_with_stdio(false)` ke baad `cin` se padho; `scanf("%lld")` bhi chalta hai.

**Java.** `long l, r;` aur `long[] pre`. Array index `int` hona chahiye, to `pre[(int) (x % 7)]` likho: value 0 se 6 ke beech hai, to wahan cast safe hai, aur sirf wahan. Fast reader use karo, `Scanner` nahi, aur output 1 `StringBuilder` me banao.

**Python.** Python integers par `r // 7` aur `r % 7` kisi bhi size par exact hain. `/` mat use karo, wo float lautaata hai.

**JavaScript.** `10^12` khud `double` me exact fit hota hai, lekin `10^17` nahi, to totals ko `BigInt` chahiye. `BigInt` ke saath division `x / 7n` pehle se neeche round karta hai, aur `x % 7n` ek `BigInt` deta hai jise `pre` array index karne se pehle `Number` banana padta hai.

Yahan saari values non-negative hain, to `div` aur `mod` har language me ek jaisa bartaav karte hain. Negative numbers ke saath C++ aur Java 0 ki taraf round karte, jo ek alag jaal hai.

## Code likho

Type karne se pehle check karo:

- Kya `pre[0] = 0` hai, taaki `l = 1` par `steps(0) = 0` ho?
- Kya jawab `steps(r) - steps(l - 1)` hai, `- 1` ke saath?
- Kya `l`, `r`, hafton ki ginti aur saare totals 64-bit hain?
- Kya `pre` plan ka apna order use karta hai, day 1 pehle?
- Kya har sawaal ki theek 1 line hai?

[[code-tabs]]

Saare 5 versions 8 prefix values ek baar banate hain. Har sawaal ke liye wo poore hafte plus ek prefix se `r` tak ka total aur `l - 1` tak ka total nikaalte hain, minus karte hain, aur output me 1 line jodte hain, jo aakhir me ek baar print hota hai.

## Jaancho aur seekho

Chalo sample 1 par Python version dekhte hain.

[[visual:week-dry-run]]

Sawaal 1: `steps(4) = 16000` aur `steps(2) = 8000`, to jawab 8000 hai. Sawaal 2: `steps(9) = 40000` aur `steps(5) = 22000`: 18000. Sawaal 3: `steps(24) = 104000` aur `steps(9) = 40000`: 64000. Dhyaan do ki har sawaal `l - 1` ko dekhta hai, kabhi `l` ko nahi.

Edge cases haath se:

- `l = r`: jawab us 1 din ki value hai. Ise working day par try karo, rest day par nahi.
- `l = 1`: `steps(0) = 0`, to jawab `steps(r)` hai.
- Kahin bhi theek 7 din ki range: jawab `week` hai.
- Hafte ki seema paar karti range, jaise days 7 aur 8: plan day 7 plus plan day 1.
- Saari values 0: har jawab 0.
- Saari values `10^5`, `l = 1`, `r = 10^12`: sabse bada jawab, `10^17`.

Is problem ke liye ek achcha haath se bana test plan `1 2 3 4 5 6 7` use karta hai. Har value alag hai aur koi 0 nahi, to khoya din, do baar gina din ya khiska hafta, sab total badal dete hain, aur error ke size se dikh jaata hai ki kaun sa din galat hua. Jaise, range 4 se 5 ko 4 + 5 = 9 dena chahiye; agar 5 mile, to day 4 kho gaya, aur agar 11 mile, to mapping 1 din khiski hai. 7 din ki range kamzor test hai: wo khiski mapping ke saath bhi 28 deti hai, kyunki lagaatar koi bhi 7 din har plan day ko ek baar rakhte hain.

Phir brute force ke khilaaf stress test:

```
for i in $(seq 1 300); do
  echo "$i 0 small" | python3 gen.py > t.in
  python3 brute.py < t.in > a.out
  ./ref < t.in > b.out
  cmp -s a.out b.out || { echo "differ on seed $i"; cat t.in; break; }
done
```

Chhote tests `r ≤ 60` rakhte hain, to brute force har din par chalta hai. Lambi ranges ke liye hamara `brute.py` har plan day ke liye ginta hai ki wo `[l, r]` me kitni baar aata hai, jo usi total tak pahunchne ka teesra tareeka hai. Hamara reference har jagah match hua. `steps(l)` wala version hamare 36 me se 32 tests par fail hua; wo sirf samples par pass hua, jahan har sawaal rest day se shuru hota hai, aur kuch tests par jahan day `l` sanyog se rest day tha.

**Time complexity:** har sawaal O(1), total O(`q`), plus `pre` ke liye 7 steps.

**Space complexity:** O(1): 8 prefix values, plus output.

Dilchasp observations:

- **Dohraav anant ko 8 numbers me badal deta hai.** Dohraane wale pattern par koi bhi total "poore periods guna period total, plus period ka ek prefix" hai.
- **Ranges prefixes ke difference hain.** "`l` se `r` tak" ban jaata hai "`r` tak" minus "`l - 1` tak". Ye kisi bhi prefix ke liye chalta hai jo tum nikaal sako, stored ho ya nahi.
- **Rest days bugs chhupaate hain.** 0 kadam wala din kuch nahi jodta, to jo solution wo din kho deta hai wo bhi sahi total print karta hai. Bina zero wale plan se test karo.

Aam galtiyan:

- `steps(l - 1)` ki jagah `steps(l)` minus karna.
- `[l, r]` ke dinon ko `r - l` ginna.
- Day `d` ko plan day `d mod 7` se jodna, jo day 7 ko plan day 0 par bhejta hai aur poora hafta khiska deta hai.
- Hafton ki ginti ya total ke liye `int`.
- Dinon par loop, jo sahi hai lekin `10^12` steps tak maangta hai.

**Is problem ka jaal: inclusive range ke siron par off-by-one.** Range `[l, r]` dono sire shaamil karti hai. `steps(r) - steps(l)` days `l + 1` se `r` ginta hai, to day `l` kho deta hai. Is problem me bug har sample par pass hua, kyunki har sample sawaal rest day se shuru hota hai, aur hidden tests par fail hua, jahan day `l` par kadam hain. Har submit se pehle apna range code non-zero value wale 1 din ki range `l = r` par test karo: jawab theek wahi value hona chahiye. Agar din gin rahe ho, to ginti `r - l + 1` hai.

Related problems: is chapter ka `savings-target-day`, aur pehle virtual contest ka `range-rainfall-queries`, jo stored prefix array se range totals nikaalta hai aur usme bhi wahi `l - 1` rule hai.

Interview follow-ups:

- **Agar plan me 7 ki jagah `k` din hon, `k` `10^5` tak?** 7 ke alaava kuch nahi badalta: `steps(x) = (x div k) · cycle + pre[x mod k]`, `k + 1` length ke prefix array ke saath.
- **Agar Anjali `[l, r]` me rest days ki ginti bhi chahe?** Ek doosra plan banao jahan rest day 1 hai aur walking day 0, aur us par wahi formula use karo.
- **Agar sawaal ho "pehla din jab tak usne kul kam se kam `s` kadam chal liye"?** `steps(x)` sirf badhta hai, to `x` par binary search karo; ya poore hafte seedha `(s - 1) div week` se nikaalo (jab `week > 0`) aur phir zyaada se zyaada 7 din scan karo.
- **Agar ginti ka day 1 plan day 1 nahi, ek Thursday ho?** Dinon ko khiskao: day `d` plan day `((d - 1 + shift) mod 7) + 1` use karta hai, aur `steps` 2 khiske prefixes ka difference ban jaata hai.

**Revision card:** `steps(x) = (x div 7) · week + pre[x mod 7]`, aur days `l` se `r` ka jawab `steps(r) - steps(l - 1)` hai. Working day wale `l = r` par test karo. Totals `10^17` tak: har jagah 64-bit, JavaScript me `BigInt`.

**Dono sire shaamil wali range ke liye `l - 1` par khatm hone wala prefix minus karo, aur submit se pehle 1 din ki range test karo.**
