## Samasya

**`n` dino ka register diya hai, har din `P` (aayi), `A` (nahi aayi) ya `L` (class nahi hui). 1 se `n` tak wo din `d` gino jinke liye din 1 se `d` me jitne `P` hain utne hi `A`. `L` din ignore hote hain.**

```
Input:
7
PALAPPA

Output:
4
```

Har din ke baad "ab tak P" aur "ab tak A" dekho. Din 2 (`PA`) ke baad ye 1 aur 1 hai. Din 3 (`PAL`) ke baad bhi 1 aur 1, kyunki `L` gina nahi jaata. Din 5 (`PALAP`) ke baad 2 aur 2, aur din 7 ke baad 3 aur 3. Ye 4 din hain, to hum 4 print karte hain.

Ye ek checkpoint problem hai. Statement koi technique ka naam nahi leta. Tumhe dekhna hai ki is module ka kaunsa tool fit hota hai.

## Samasya samjho

Turant code par mat koodo. Pehle niyam ka har shabd padho, kyunki 1 letter ka fark jawab badal deta hai.

Sawaal **prefixes** ke baare me hai: din 1 se `d`, hamesha din 1 se shuru. Hum dino ka koi aur block nahi dekhte, jaise din 3 se 6. Har `d` ke liye 1 se `n` tak hum 1 haan/na sawaal poochte hain, "kya ginti barabar hai?", aur haan wale jawab ginte hain.

Wo details jo output tay karti hain:

- **`L` na `P` hai na `A`.** Ye kisi ginti ko nahi badalta. Ye absence nahi hai.
- **Sirf `L` dino wala prefix barabar hai.** Usme 0 `P` aur 0 `A` hain, aur 0 barabar 0. To `LL` se 2 barabar din milte hain.
- **`d` 1 se shuru hota hai.** Khaali shuruaat, din 1 se pehle, koi din nahi hai aur kabhi gini nahi jaati.
- **`d` `n` par khatam hota hai.** Poora register bhi un prefixes me se 1 hai jo check karne hain.
- **Hum ek ginti print karte hain,** din khud nahi. Ye 0 ho sakti hai.

Hal ka dhaancha, hal jaanne se pehle:

```
read n and s -> for every d in 1..n: is (P in s[1..d]) == (A in s[1..d])? -> count the yes answers -> print
```

> **Note:** Timed round me un shabdon ko underline karo jo batate hain ki sawaal **array ke kis hisse** ke baare me hai. "Din 1 se `d`" matlab prefixes. "Koi bhi `k` lagaatar din" matlab windows. "Koi bhi 2 din" matlab pairs. Hissa hi tool tay karta hai.

### Input ke baare me sawaal

- Kitne din? **1 se 8 · 10^5 tak.**
- Kaunse letters? **Sirf `P`, `A` aur `L`, capitals me.** String ke andar koi space nahi.
- Kya register me koi `P` aur koi `A` na ho, aisa ho sakta hai? **Haan.** Sab `L` allowed hai, aur tab har din barabar hai.
- Input 1 string hai ya `n` alag letters? **1 string** doosri line par. Use ek word ki tarah padho, spaces wale letter-letter ki tarah nahi.

### Output ke baare me sawaal

- Sabse chhota jawab kya hai? **0,** jab ginti kabhi barabar na ho (jaise `PPPP`).
- Sabse bada? **`n`,** jab har din `L` ho.
- Kya jawab `int` me samaata hai? **Haan,** ye zyada se zyada 8 · 10^5 hai.

Ab task pata hai. Chalo hal dhoondhte hain.

## Hal tak pahuncho

Pehle kuch cases haath se nikaalte hain.

**Example 1:** `PALAPPA` → 4.

**Kyun ye example?** Isme saare 3 letters hain, ginti 4 baar barabar hoti hai, `L` barabar register ko barabar rakhta hai, aur aakhri din khud barabar hai. Jo program din `n` kabhi check nahi karta, wo yahan 1 kho deta hai.

**Example 2:** `LLPA` → 3.

**Kyun ye example?** Pehle 2 din `L` hain. Bahut log bhool jaate hain ki "0 `P` aur 0 `A`" barabar hai. Aur agar `L` ko absence maano, to din 1 par hi 1 `A` aur 0 `P` ho jaata hai, aur din 1 aur 2 chhoot jaate hain.

**Example 3:** `PPPAA` → 0.

**Kyun ye example?** Koi din kaam nahi karta. Jawab 0 ek asli jawab hai, aur ye us program ko pakadta hai jo khaali shuruaat ginta hai: wo program yahan 1 print karta hai.

Example 1 par index 0 se shuru karke har prefix ke `P` aur `A` gino, har baar shuru se:

- `d = 1`, `P`: 1 `P`, 0 `A`. Barabar nahi.
- `d = 2`, `PA`: 1 aur 1. Barabar. Count 1.
- `d = 3`, `PAL`: 1 aur 1. Barabar. Count 2.
- `d = 4`, `PALA`: 1 aur 2. Barabar nahi.
- `d = 5`, `PALAP`: 2 aur 2. Barabar. Count 3.
- `d = 6`, `PALAPP`: 3 aur 2. Barabar nahi.
- `d = 7`, `PALAPPA`: 3 aur 3. Barabar. Count 4.

Jawab 4 hai. Shabdon me yahi brute force hai: har `d` ke liye phir se gino.

Ab pehchaan ka kadam. Kaunse shabd kis tool ki taraf ishaara karte hain?

- **"din 1 se `d`", har `d` ke liye**: har **prefix** ke baare me sawaal. Prefixes ka tool hai **prefix sum**, ek running total jo baayen se daayen saath le chalte ho.
- **"jitne `P` utne `A`"**: 2 ginti, barabari ke liye compare. Barabar ginti matlab unka **fark 0**. To 2 numbers nahi chahiye, sirf 1: `P - A`.
- **"`L` ignore hota hai"**: ye fark me 0 jodta hai.

Sab milaakar: har din ko ek value do, `P` ke liye `+1`, `A` ke liye `-1`, `L` ke liye `0`. Tab din 1 se `d` tak `P - A` bas **in values ka prefix sum** hai. Register din `d` tak theek tab barabar hai jab wo prefix sum 0 ho.

Observations:

- **Padosi prefixes me 1 din ka fark hai.** Din 1 se `d` = din 1 se `d - 1` plus din `d`. Din 1 se phir ginna saara purana kaam dohraata hai.
- **Sirf fark chahiye, dono ginti nahi.** `P = A` wahi hai jo `P - A = 0`.
- **Agar `L` na ho to sirf even lengths kaam ki hain.** `L` dino ke saath odd lengths bhi kaam kar sakti hain (`PAL` 3 din ke baad barabar hai). To odd `d` mat chhodo.

### Brute force

Seedha tareeka har prefix ko shuru se ginta hai.

```
count = 0
for d = 1 to n:
    p = 0, a = 0
    for j = 1 to d:
        if s[j] == 'P': p = p + 1
        if s[j] == 'A': a = a + 1
    if p == a: count = count + 1
print count
```

Ye saaf sahi hai: 1 se `n` tak har `d` ko theek waise check karta hai jaise statement kehta hai.

Kitna dheema hai? `d` ke liye ye `d` letters dekhta hai, to kul `1 + 2 + ... + n = n (n + 1) / 2`. `n = 8 · 10^5` par ye lagbhag **3.2 · 10^11 letter checks** hain. 10^9 simple kadam per second par bhi ye 5 minute hai, aur limit 1 second hai. Hamare tests me `n = 8 · 10^5` hai, to ye sach me time out hota hai. Chhote tests par ye accha checker hai; yahi hamara `brute.py` hai.

> **Note:** "Har prefix ke liye shuru se dobara nikalo" classic O(n^2) shakal hai. Jab `d` par loop ke andar `1..d` par loop dikhe, poochho: "`d - 1` se mujhe pehle se kya pata hai?" Aksar jawab hota hai "lagbhag sab kuch".

### Optimal

Fark ko din se din saath le chalo. Ise `bal` kaho, **balance**:

```
bal = 0                     // before day 1: 0 P, 0 A
for each day d = 1..n:
    if s[d] == 'P': bal = bal + 1
    if s[d] == 'A': bal = bal - 1
    // L: no change
    if bal == 0: count = count + 1
```

Din `d` ke update ke baad, `bal` theek (din 1 se `d` me `P`) minus (din 1 se `d` me `A`) hai. Ye `+1 / -1 / 0` values ka prefix sum hai. Ek pass, har din constant kaam.

Example 1 par index 0 se chalte hain. Balance 0 se shuru hota hai.

- Din 1, `P`: `bal = 0 + 1 = 1`. 0 nahi.
- Din 2, `A`: `bal = 1 - 1 = 0`. Zero, count 1.
- Din 3, `L`: `bal` 0 hi rehta hai. Zero, count 2.
- Din 4, `A`: `bal = 0 - 1 = -1`. 0 nahi.
- Din 5, `P`: `bal = -1 + 1 = 0`. Zero, count 3.
- Din 6, `P`: `bal = 0 + 1 = 1`. 0 nahi.
- Din 7, `A`: `bal = 1 - 1 = 0`. Zero, count 4.

Hum 4 print karte hain, brute force jaisa hi. Balances `1 0 0 -1 0 1 0` values `+1 -1 0 -1 +1 +1 -1` ke prefix sums hain.

Example 2, `LLPA`: balances `0 0 1 0` hain. Pehle 2 zero `L` dino se aate hain, jo kuch nahi jodte. Count 3.

Example 3, `PPPAA`: balances `1 2 3 2 1` hain. Koi zero nahi. Count 0.

Yahan ek tasveer madad karti hai. Balance ko number line par chalte ek insaan ki tarah socho: `P` par 1 kadam daayen, `A` par 1 kadam baayen, `L` par khada rehta hai. Chaal din 1 se pehle 0 se shuru hoti hai. Sawaal "kitne barabar din?" ban jaata hai "kitne dino ke baad chalne wala 0 par khada hai?". 0 par khade rehna bhi ginta hai, aur isi wajah se barabar din ke baad ke `L` din bhi barabar hain. Example 1 ke liye chaal `0 → 1 → 0 → 0 → -1 → 0 → 1 → 0` hai, aur shuruaati jagah ko chhod kar ye 0 par chaar baar khada hota hai.

Yahi tasveer hamare tests ke edge case `PLAPL` ko samjhaati hai. Chaal `1 1 0 1 1` hai: din 2 ek `L` hai jab chalne wala 1 par khada hai, to din 2 barabar **nahi** hai, chahe ab tak ke register `PL` me 2 letters hain. Sirf din 3 barabar hai, aur jawab 1 hai. Agar tumne `L` ko absence gina hota, to chaal `1 0 -1 0 -1` hoti, 2 zeros ke saath, aur tum 2 print karte.

Ye ye bhi dikhata hai ki prefix-sum array store karte to kaisa dikhta. `pre[0] = 0` aur `pre[d] = pre[d - 1] + value(s[d])` ke saath, Example 1 ka array `0 1 0 0 -1 0 1 0` hai. Jawab `pre[1..n]` me zeros ki ginti hai, `pre[0]` ko chhod kar. Poora array kabhi nahi chahiye, kyunki har sawaal sirf `pre[d]` use karta hai, to 1 variable kaafi hai. "Prefix array" se "running value" tak ka yahi aam kadam hai: agar har sawaal sirf abhi ka prefix dekhta hai, to array hata do.

**Ye sahi kyun hai?** Loop ke hisaab se, din `d` ke baad balance din 1 se `d` me `P` ki ginti minus `A` ki ginti ke barabar hai, kyunki har `P` ne 1 joda, har `A` ne 1 ghataaya, aur kisi aur cheez ne ise nahi badla. Register din `d` tak barabar tabhi aur sirf tabhi hai jab ye 2 ginti barabar hon, yaani jab balance 0 ho. Loop 1 se `n` tak har `d` ko ek baar check karta hai, uske update ke theek baad. To ye theek barabar dino ko ginta hai.

Ab lalchaane wale galat raaste.

Pehla hai har us letter ko absence maanna jo `P` nahi hai: `bal += (ch == 'P') ? 1 : -1`. Jab tumne bahut se "present / absent" problems dekhe hon to ye natural shortcut lagta hai. Ye `PAPA` paas karta hai. **Lekin ye galat jawab deta hai!** Example 2, `LLPA`, par ye `-1 -2 -1 -2` nikalta hai, kabhi 0 nahi, aur 3 ki jagah 0 print karta hai. `PL` par ye din 2 ko barabar kehta hai, jabki 1 `P` aur 0 `A` hai. Seekh: jab input me teesri tarah ka item ho, to likho ki wo kya jodta hai. Yahan `L` 0 jodta hai.

Doosra galat raasta hai **check kahan baitha hai**. Agar tum `bal == 0` din `d` padhne se **pehle** check karte ho, to asal me din `d - 1` check kar rahe ho. Tab loop khaali shuruaat (din 0) test karta hai, jo hamesha 0 hai aur gin liya jaata hai, aur din `n` kabhi test nahi hota. Example 1 par ye 2 galtiyan ek doosre ko kaat deti hain (din 0 galat gina, din 7 galat chhoota), to output sahi dikhta hai. Example 3 par program 0 ki jagah 1 print karta hai. Jo galtiyan 1 example par kat jaayein wo sabse khatarnaak hain, isliye hum kai examples test karte hain.

Teesra hai `n - 1` par rukne wala loop, jaise `for (i = 0; i < n - 1; i++)`. Ye poora register kabhi check nahi karta. Example 1 par ye 3 print karta hai, kyunki din 7 barabar hai.

> **Note:** Prefix sawaal ke liye loop ke andar kram hai **update, phir check**. Pehle update taaki balance din `d` ko dhake; phir check taaki tum din `d` ka jawab do. Ise `n = 1` se test karo: `L` ke liye jawab 1 hona chahiye, `P` ke liye 0.

**C++: `int` balance ke saath ek pass.**

```cpp
int bal = 0, count = 0;
for (int i = 0; i < n; i++) {
    if (s[i] == 'P') bal++;
    else if (s[i] == 'A') bal--;
    if (bal == 0) count++;
}
cout << count << "\n";
```

String 0-based hai, to index `i` din `i + 1` hai. Balance `-n` aur `n` ke beech hai, jo `int` me samaata hai.

**Java: wahi `charAt` ke saath.**

```java
int bal = 0, count = 0;
for (int i = 0; i < n; i++) {
    char ch = s.charAt(i);
    if (ch == 'P') bal++;
    else if (ch == 'A') bal--;
    if (bal == 0) count++;
}
System.out.println(count);
```

String ko `BufferedReader` se padho, `Scanner` se nahi: line 8 · 10^5 characters lambi ho sakti hai.

## Code likho

Code chhota hai, to checks chhote faislon ke baare me hain:

- Kya `L` balance ko waisa hi chhodta hai?
- Kya balance check hone se **pehle** update hota hai?
- Kya loop saare `n` din dhakta hai, aakhri bhi?
- Kya khaali shuruaat count se bahar hai?
- Kya register 1 string ki tarah, tez reader se padha jaata hai?

[[code-tabs]]

Saare 5 programs `n` aur register padhte hain, 1 balance saath le chalte hain, aur un dino ko ginte hain jinke baad wo 0 hai. C string ko 8 · 10^5 + 5 characters ke ek fixed buffer me padhta hai. Balance aur count 32-bit integer me samaate hain.

## Jaancho aur seekho

Example 1 par code chalaate hain aur balance ko hilte dekhte hain.

[[visual:register-dry-run]]

Balance `1 0 0 -1 0 1 0` chalta hai. Ye din 2, 3, 5 aur 7 par 0 chhoota hai, aur count 4 par khatam hota hai.

**Time complexity:** O(n). Har din 1 comparison aur zyada se zyada 1 jod. `n = 8 · 10^5` par ye 2 · 10^6 kadam se kam hai, jabki brute force ke 3.2 · 10^11.

**Space complexity:** string ke liye O(n), extra O(1): bas balance aur count.

Dilchasp observations:

- **"Barabar ginti" matlab "fark 0".** 2 ginti ko 1 fark me badalna ek trick hai jo tum phir use karoge, jaise course me aage sabse lamba barabar block dhoondhne ke liye.
- **Balance bhes badla hua prefix sum hai.** Har item ko value do (`+1`, `-1`, `0`) aur running total har prefix sawaal ka jawab deta hai.
- **Neutral item bhi maayne rakhta hai.** `L` koi ginti nahi badalta, par ek naya prefix jodta hai jo barabar ho sakta hai.
- **Loop ke andar kram logic ka hissa hai.** Update, phir check.
- **Kat-ne wale bugs chhup jaate hain.** Din 0 ginna aur din `n` chhodna kuch inputs par kat jaate hain, isliye tests me aise register chahiye jo bina barabari ke khatam hon.

Humne kaise test kiya:

- Brute force, jo har prefix dobara ginta hai, ne har chhota test check kiya.
- Shuru, beech aur aakhir me `L` wale register "L ek absence hai" ko pakadte hain.
- Jo register bina barabari ke khatam hote hain, aur jawab-0 wale cases, khaali shuruaat ginne ko pakadte hain.
- Jo register barabari par khatam hote hain wo din `n` chhodne wale loop ko pakadte hain.
- Sab `L` (jawab `n`) aur sab `P` (jawab 0) output ke dono sire dhakte hain.
- `n = 8 · 10^5` dobara ginne wale hal se lagbhag 3.2 · 10^11 checks karwaata hai.

Aam galtiyan:

- `L` ko `A` maanna.
- Balance update karne se pehle check karna.
- Aakhri din se pehle loop rok dena.
- Sirf even lengths ginna, jo `PAL` chhod deta hai.
- Register ko `Scanner` se letter-letter padhna, jo dheema hai.

Is chapter ke related problems: `cheapest-k-day-pass` (prefixes ki jagah fixed-length windows), `longest-mountain-stretch` (ek pass jo ek run ko track karta hai), aur `farthest-cheaper-earlier-day` (prefix minimums, baayen se saath chalne wali ek aur running value).

Interview follow-ups:

- **Agar wo poochhein ki kahin bhi, jitne `P` utne `A` wala sabse lamba block kaunsa hai?** Same balance wale 2 prefixes ek barabar block gherte hain. Har balance pehli baar kis din aaya, ye yaad rakho; iske liye map ya `n` se shift kiya array chahiye, jo baad ke module me aata hai.
- **Agar wo poochhein ki kitne blocks (sirf prefixes nahi) barabar hain?** Har balance value ke liye gino ki kitne prefixes me wo hai; barabar balances ka har jodaa 1 block hai.
- **Agar `P` 2 gina jaaye aur `A` 1?** Values `+1` aur `-2` use karo, ya `P` ko `2 · A` se compare karo; running-sum idea wahi hai.
- **Agar din ek-ek karke aayein aur har din ke baad jawab dena ho?** Wahi loop online kaam karta hai: `bal` aur `count` rakho, aur har din dono update karo.
- **Agar din khud chahiye?** Jab `bal == 0` ho to `i + 1` store karo. List me `n` tak entries ho sakti hain.

**Revision card:** values `P = +1`, `A = -1`, `L = 0`; `bal` = running sum; `d = 1..n` ke liye pehle update phir `bal == 0` check; O(n) time, O(1) extra; jaal: `L` ko `A` maanna, din 0 ginna, din `n` chhodna.

**Jab sawaal "har prefix" ke baare me ho, to baayen se 1 running value saath le chalo, aur "barabar ginti" ko "fark 0" me badlo.**
