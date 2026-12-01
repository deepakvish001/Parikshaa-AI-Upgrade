## Samasya

**`n` dino ka paisa diya hai, `a[1..n]` (kharch ke liye negative, aane wale paise ke liye positive). Sabse chhota positive poora shuruaati amount `S` dhoondho jisse har din ke ant me batue me kam se kam 1 rupaya rahe.**

```
Input:
6
-300 200 -500 100 400 -250

Output:
601
```

Running totals -300, -100, -600, -500, -100 aur -350 hain. Sabse bura pal din 3 ka ant hai, jab Tanvi shuruaat se 600 rupaye neeche hai. Us pal bhi 1 rupaya bachane ke liye use 600 + 1 = 601 se shuru karna hoga.

## Samasya samjho

Turant code par mat koodo. Abhi dhyaan se padhna baad ke galat jawab se bachata hai.

Har din batue ko `a[i]` se badalta hai. To din `i` ke baad batue me hai:

```
balance(i) = S + a[1] + a[2] + ... + a[i]
```

`S` ke baad wala hissa theek ek **prefix sum** hai. Ise `pre[i]` kehte hain, aur din 1 se pehle ke pal ke liye `pre[0] = 0`. Tab **`balance(i) = S + pre[i]`**. Poori samasya isi ek line ke baare me hai.

Ab wo details jo jawab tay karti hain:

- **Kam se kam 1, kam se kam 0 nahi.** Kisi din ke ant me batua khaali nahi hona chahiye. Theek 0 ka balance bhi niyam todta hai. Ye detail sabse aasaani se chhoot jaati hai.
- **`S` khud kam se kam 1 hona chahiye.** Ye ek positive poora number hai. Agar har din paisa aaye, tab bhi jawab 1 hai, kabhi 0 nahi.
- **Har din ginti hai, sirf aakhri nahi.** Beech ka bada kharch baad me wapas kamaya ja sakta hai, par us beech wale din batua pehle hi 1 se neeche tha.
- **Koi din 0 ho sakta hai.** Us din kuch nahi badalta, aur use koi khaas dhyaan nahi chahiye.

Hal ka dhaancha, hal jaanne se pehle:

```
read the days -> running total after each day -> find the worst day -> turn it into S -> print S
```

> **Note:** Interview me code se pehle niyam apne shabdon me dohrao: "har din ke baad balance kam se kam 1 ho, aur S kam se kam 1 ho". Interviewer tab jaldi sudhaar sakta hai, aur tumne wo 2 shartein likh li jo test karni hain.

### Input ke baare me sawaal

- Kitne din? **1 se 5 · 10^4 tak.** Hamesha kam se kam 1 din hai.
- Ek din kitna bada? **-10^9 se 10^9 tak.** Dono sign, aur 0 bhi.
- Running total kitna door ja sakta hai? **Neeche 5 · 10^4 · (-10^9) = -5 · 10^13 tak,** aur upar 5 · 10^13 tak. Ye 32-bit `int` me nahi aata, jiski limit 2,147,483,647 hai, lagbhag 2.1 · 10^9. Sirf 3 kharch 10^9 ke hi use paar kar dete hain. **C++ me `long long` aur Java me `long` chahiye.**

### Output ke baare me sawaal

- Kya hamesha jawab hai? **Haan.** Kaafi bada `S` har din ko 1 se upar utha deta hai.
- Kya kai jawab sahi ho sakte hain? **Nahi.** Hum sabse chhota print karte hain, to output tay hai.
- Kitna bada ho sakta hai? **1 + 5 · 10^13 tak,** to jawab ko bhi 64-bit type chahiye.
- Sabse chhota mumkin jawab kya hai? **1,** jab koi din shuruaat se neeche nahi jaata.

Chhote sawaal, par har jawab code badalta hai: 64-bit type, "+1", aur 1 ka floor.

Ab task pata hai. Chalo hal dhoondhte hain.

## Hal tak pahuncho

Chalo pehle kuch cases haath se nikaalte hain.

**Example 1:** `-300 200 -500 100 400 -250` → `601`.

**Kyun ye example?** Ye neeche jaata hai, upar, aur neeche, aur phir upar. Sabse bura din na pehla hai na aakhri, to jo hal sirf ek sire ko dekhta hai wo fail hota hai. Aakhri total -350 hai, jo 351 deta, wo bhi galat.

**Example 2:** `50 20 10 5` → `1`.

**Kyun ye example?** Paisa sirf aata hai, to koi din khatarnaak nahi. Ye floor check karta hai: `S` kam se kam 1 hona chahiye tab bhi jab dino ko kuch nahi chahiye. Jo formula ye bhoolta hai wo 0 ya negative number tak print karta hai.

**Example 3:** `-5 -5 100` → `11`.

**Kyun ye example?** Aakhri total +90 hai, jo safe lagta hai. Par din 2 ke baad batua 10 rupaye neeche hai. Sirf aakhri din dekhne se 1 milta hai, aur 1 rupaye ke saath din 1 ke baad batue me 1 - 5 = -4 hota hai.

Chalo Example 1 par index 0 se shuru karte hain aur har din ka niyam ek inequality ki tarah likhte hain. `S` abhi pata nahi, to use letter hi rehne do.

- Din 1: total `-300`. Chahiye `S - 300 ≥ 1`, to `S ≥ 301`.
- Din 2: total `-300 + 200 = -100`. Chahiye `S - 100 ≥ 1`, to `S ≥ 101`.
- Din 3: total `-100 - 500 = -600`. Chahiye `S - 600 ≥ 1`, to `S ≥ 601`.
- Din 4: total `-600 + 100 = -500`. Chahiye `S ≥ 501`.
- Din 5: total `-500 + 400 = -100`. Chahiye `S ≥ 101`.
- Din 6: total `-100 - 250 = -350`. Chahiye `S ≥ 351`.
- Aur `S ≥ 1`, kyunki `S` ek positive poora number hai.

Saari 7 shartein ek saath chalni chahiye, to `S` sabse badi right side jitna to hona hi chahiye: `max(301, 101, 601, 501, 101, 351, 1) = 601`. Aur 601 kaafi hai, kyunki wo har shart poori karta hai. To jawab 601 hai.

Chalo ise equation me likhte hain. Har din ke liye:

```
S + pre[i] >= 1   <=>   S >= 1 - pre[i]
```

Sabse bada `1 - pre[i]` **sabse chhote** `pre[i]` se aata hai. To:

```
S = max(1, 1 - min(pre[1], ..., pre[n]))
```

Observations:

- **Sirf sabse bura din maayne rakhta hai.** Sabse chhota running total cover ho gaya, to baaki har din bhi cover hai, kyunki uska total bada hai.
- **Jawab "1 minus sabse neecha point" hai.** 600 ka gaddha 601 maangta hai.
- **1 ka floor khud shuruaat hai.** Din 1 se pehle running total `pre[0] = 0` hai, aur niyam "`S + 0 ≥ 1`" theek "`S ≥ 1`" hai. To agar hum minimum `pre[0], pre[1], ..., pre[n]` par lein, to `max(1, ...)` muft me mil jaata hai.
- **Hume har running total chahiye, ek ke baad ek.** Ye prefix sum hai, 1 pass me banta hai.

### Brute force

2 seedhe idea hain.

Pehla hai **`S = 1, 2, 3, ...` aazmana** aur har `S` ke liye batua simulate karna jab tak koi chal na jaaye. Ye saaf sahi hai, par limits socho: jawab 5 · 10^13 ho sakta hai. 1 simulation per nanosecond par bhi ye bahut dheema hai. Ye idea turant chhodo.

Doosra inequality use karta hai, par har running total shuru se dobara nikaalta hai:

```
need = 1
for i = 1 to n:
    total = a[1] + a[2] + ... + a[i]      // a fresh loop of i steps
    need = max(need, 1 - total)
print need
```

Ye sahi hai: ye theek wahi `n + 1` shartein check karta hai jo humne haath se likhi. Par andar wala loop 1 + 2 + ... + n = n · (n + 1) / 2 baar chalta hai. n = 5 · 10^4 par ye lagbhag 1.25 · 10^9 jod hain. C++ me ye pehle hi ek second se upar hai, aur Python me minuton lagenge. Chhote tests ke liye ye accha checker hai, aur yahi hamara `brute.py` hai.

Brute force kya barbaad karta hai? Din 2 aur 3 dekho. Din 2 `-300 + 200` jodta hai. Din 3 `-300 + 200 - 500` jodta hai: wahi 2 number phir se, plus 1 naya. Har din pichhle din ka poora kaam dohraata hai.

### Optimal

Ilaaj is chapter ka idea hai: **din `i` ka running total din `i - 1` ka running total plus `a[i]` hai.**

```
pre[i] = pre[i - 1] + a[i]
```

To hum dino par ek baar chalte hain, running total 1 variable `pre` me rakhte hain, aur uski ab tak ki sabse chhoti value doosre variable `low` me. Hume poora prefix array bhi nahi chahiye, sirf uska minimum.

```
pre = 0
low = 0                 // the start, before day 1, counts as a running total of 0
for i = 1 to n:
    pre = pre + a[i]
    if pre < low: low = pre
print 1 - low
```

Chalo is code ke saath Example 1 chalaate hain:

- Shuruaat: `pre = 0`, `low = 0`.
- Din 1: `pre = 0 + (-300) = -300`. Ye 0 se neeche hai, to `low = -300`.
- Din 2: `pre = -300 + 200 = -100`. -300 se neeche nahi.
- Din 3: `pre = -100 + (-500) = -600`. -300 se neeche, to `low = -600`.
- Din 4: `pre = -500`. Din 5: `pre = -100`. Din 6: `pre = -350`. Koi bhi -600 se neeche nahi.
- Jawab: `1 - (-600) = 601`.

Example 2 kabhi 0 se neeche nahi jaata: running totals 50, 70, 80, 85 hain. `low` 0 hi rehta hai, aur jawab `1 - 0 = 1` hai. Floor bina kisi extra `if` ke aa gaya.

Example 3: `pre` -5, -10, 90 chalta hai. `low = -10`, aur jawab 11 hai.

Example 1 par self-check: `S = 601` ke saath 6 dino ke baad batue me 301, 501, 1, 101, 501, 251 hain. Sabse chhota theek 1 hai, aur "sabse chhota `S`" ka yahi matlab hai: 1 rupaya kam, aur din 3 0 par khatam hota.

**Ye sahi kyun hai?** Din `i` ke baad variable `pre` `a[1] + ... + a[i]` ke barabar hai, kyunki har kadam theek agla din jodta hai. `low` `pre[0] = 0` aur ab tak dekhe saare `pre[i]` ka minimum hai, kyunki hum har kadam ke baad compare karte hain. Niyam `i = 0..n` ke liye `S + pre[i] ≥ 1` hain (`i = 0` wala niyam `S ≥ 1` hai). Ye sab tabhi chalte hain jab `S + low ≥ 1`, yaani `S ≥ 1 - low`. To `1 - low` chalta hai, aur usse chhota kuch nahi chalta.

Ab lalchaane wale galat raaste.

Pehla hai "kam se kam 1" ki jagah "kabhi udhaar nahi" padhna. Tab shart `S + pre[i] ≥ 0` hai, aur code `-low` print karta hai. Example 1 par ye 600 print karta hai. **Lekin ye galat jawab hai!** 600 rupaye ke saath din 3 ke baad batue me theek 0 hai, aur niyam kehta hai kam se kam 1. Example 2 par ye 0 print karta hai, jo positive amount bhi nahi. Seekh: jab niyam "kam se kam 1" kahe, to wo 1 formula me jaata hai. Pehle inequality likho, phir use `S` ke liye hal karo.

Doosra galat raasta `low` ko pehle din ke total se, ya kisi bahut bade number se shuru karta hai, jaise kai minimum loops karte hain. Example 1 par ye phir bhi 601 deta hai. Par Example 2 par sabse chhota running total 50 hai, aur code `1 - 50 = -49` print karta hai. Shuruaat, `pre[0] = 0`, bhi din ka ek pal hai: din 1 se pehle batue me `S` hai. Use chhodne se shart `S ≥ 1` gir jaati hai. `low` ko 0 se shuru karo, ya `max(1, 1 - low)` likho. Dono sahi hain; 0 se shuru karna batata hai kyun.

> **Note:** Jab tum prefix sums par minimum ya maximum lete ho, to poochho "kya khaali prefix ginta hai?". Yahan ginta hai: din 1 se pehle total 0 hai. Kai prefix problems me isi ek sawaal ka jawab sahi aur galat ka farq hota hai.

Teesra galat raasta sirf aakhri total dekhta hai. Ye sochna natural hai ki "wo 90 par khatam karti hai, to theek hai", par niyam har din ke baare me hai. Example 3 farq dikhata hai: aakhri total 1 deta hai, sahi jawab 11 hai.

Chautha galat raasta type ka hai. Java me `int pre` maasoom lagta hai, aur har chhota test pass hota hai. 10^9 ke 3 kharch ke saath asli total -3 · 10^9 hai, par `int` -2,147,483,648 se neeche nahi ja sakta. Din 2 ke baad total -2,000,000,000 hai, jo abhi bhi aata hai. Din 3 ke baad wo ghoom kar 1,294,967,296 ban jaata hai, ek bada positive number, aur sabse gehra gaddha gayab ho jaata hai. Program 3,000,000,001 ki jagah 2,000,000,001 print karta hai: 1 billion rupaye kam.

> **Note:** Type chunne se pehle sabse bade running total ka andaaza lagao: n guna sabse badi value. Yahan 5 · 10^4 · 10^9 = 5 · 10^13. Lagbhag 2 · 10^9 se upar kuch bhi ho to `long long` ya `long` chahiye.

**C++: `long long` ke saath 1 pass.**

```cpp
long long pre = 0, low = 0;
for (int i = 0; i < n; i++) {
    pre += a[i];
    if (pre < low) low = pre;
}
cout << 1 - low << "\n";
```

Code me array `a` 0-based hai, to kahani ka din `i + 1` `a[i]` hai. Loop wahi hai.

**Java: wahi, `long` ke saath.**

```java
long pre = 0, low = 0;
for (int i = 0; i < n; i++) {
    pre += a[i];
    if (pre < low) low = pre;
}
System.out.println(1 - low);
```

Values ko `in.nextLong()` se `long[]` me padho, ya kam se kam unhe `long` me jodo. `int x = in.nextInt(); pre += x;` likhna theek hai, kyunki har akeli value `int` me aati hai; sirf jod ko 64 bits chahiye.

## Code likho

Agar example aur pseudocode saaf hain, to ye hissa chhota hai. Pehle sanity checks:

- Kya `pre` 64-bit type hai, aur `low` bhi?
- Kya `low` 0 se shuru hota hai, taaki shuruaat ginti me aaye aur jawab kabhi 1 se neeche na ho?
- Kya `low` din jodne ke baad update hota hai, pehle nahi?
- Kya jawab `1 - low` hai, `-low` nahi?
- Kya har din padha jaata hai, 0 wale din bhi?
- Kya input tez padha jaata hai? 5 · 10^4 number kam hain, par Java phir bhi `In` reader use karta hai, `Scanner` nahi.

[[code-tabs]]

Saare 5 programs wahi 1 pass karte hain: din ko `pre` me jodo, zaroorat ho to `low` neeche karo, aur ant me `1 - low` print karo. C++, Java aur C 64-bit integers use karte hain. JavaScript normal number use karta hai, jo 2^53 tak exact hai, lagbhag 9 · 10^15, to 5 · 10^13 wahan safe hai. Python ke integers kabhi overflow nahi hote.

## Jaancho aur seekho

Chalo code ko Example 1 par chalaate hain aur running total aur sabse neecha point dekhte hain.

[[visual:wallet-dry-run]]

Running total -300 tak girta hai, -100 tak sambhalta hai, aur din 3 par -600 tak girta hai. Uske baad wo kabhi aur neeche nahi jaata, to `low` -600 rehta hai, aur program 601 print karta hai.

**Time complexity:** O(n). Har din ek baar padha, ek baar joda aur ek baar compare hota hai. n = 5 · 10^4 par ye lagbhag 10^5 simple kadam hain, brute force ke 1.25 · 10^9 ki jagah.

**Space complexity:** input ke alawa O(1): 2 variables, `pre` aur `low`. References array sirf isliye rakhte hain kyunki wo pehle use padhte hain; ek hi loop me padhna aur jodna bina array ke chalta hai, jaise C reference dikhata hai.

Dilchasp observations:

- **Har prefix ka niyam sabse bure prefix ka niyam hai.** "Har din, S + pre[i] ≥ 1" `min pre[i]` ki 1 inequality ban jaata hai.
- **Khaali prefix floor uthata hai.** `pre[0] = 0` `max(1, ...)` ko bekaar kar deta hai.
- **Hume prefix array kabhi nahi chahiye tha.** Sirf uska running minimum. Jab ek pass kaafi ho, prefix ideas aksar 1 ya 2 variables tak simat jaate hain.
- **Jawab sabse gehre gaddhe ko naapta hai,** aakhri balance ko nahi. Ye 2 bahut alag ho sakte hain, jaise Example 3 dikhata hai.

Humne kaise test kiya:

- Brute force, jo har total shuru se nikaalta hai, ne har chhota test check kiya.
- Jin tests me har din positive hai (jawab 1), wo pehle din se shuru hue `low` ko pakadte hain.
- Jin tests me running total theek 0 chhoota hai, wo "kam se kam 1" ki jagah "kam se kam 0" ko pakadte hain.
- Jo tests aadhe din kharch aur aadhe din kamaai karte hain, wo sirf aakhri total dekhne ko pakadte hain.
- 10^9 ke kharch, 5 · 10^4 dino par aur sirf 3 dino par, 32-bit total ko pakadte hain.
- Ek din wale tests sabse chhote input check karte hain: -1 se 2, 0 aur 7 se 1.

Aam galtiyan:

- `-low` print karna (0 balance ko allow karna).
- `low` ko pehle total ya infinity se shuru karna, aur isliye kuch na girne par 0 ya kam print karna.
- Sirf aakhri din ke baad ka total use karna.
- Running total ko `int` me rakhna.
- Din jodne se pehle compare karna, jisse aakhri din kabhi check nahi hota.

Is chapter ke related problems: `peak-score-until-day` (prefix sums ka running maximum, iska ulta roop), `equal-weight-split-point` (prefix sums ka total se mukabla), aur `rainfall-range-totals` (`pre[r] - pre[l - 1]` ke saath basic range sum).

Interview follow-ups:

- **Agar batue me kam se kam `m` rupaye chahiye, 1 nahi?** Wahi kadam `S = m - low` dete hain, `low` 0 se shuru aur `S ≥ m` andar hi. 1 bas `m` ki ek value tha.
- **Agar `S` 0 ya negative ho sakta hai?** Tab floor gayab hai, aur jawab `1 - min(pre[1..n])` hai, `low` pehle din se shuru. Ye theek upar wala "galat" version hai, aur sirf us badli hui problem ke liye sahi hai.
- **Agar din ek-ek karke aate hain, aur har din ke baad ab tak ka sabse chhota `S` print karna hai?** Har update ke baad `1 - low` print karo. Jawab kabhi neeche nahi jaata.
- **Agar Tanvi zyada se zyada 1 kharch chhod sakti hai?** Tab wo din dhoondho jise hatane se sabse neecha point sabse zyada uthe. Din `j` hatane se din `j` se aage ka har running total `-a[j]` se upar uthta hai, to tumhe `j` se pehle ke prefix ka minimum aur `j` ke baad ka minimum chahiye. Ye prefix minimum aur suffix minimum hai, dono 1 pass me bante hain.
- **Agar sawaal ho "sabse bura din kaunsa hai"?** Wo index yaad rakho jahan `low` aakhri baar neeche hua. Interviewer ke saath tay karo ki tie par pehla din jaaye ya aakhri.

**Revision card:** balance(i) = S + pre[i]; har din ka niyam → sabse chhote pre ka niyam; `low = 0` se shuru (shuruaat ginti hai); jawab `1 - low`; O(n), 64-bit; kabhi 0 allow mat karo, shuruaat mat chhodo, sirf aakhri din mat dekho.

**Har prefix par shart uske minimum par shart hai: inequality likho, use anjaan ke liye hal karo, aur floor khaali prefix ko uthane do.**
