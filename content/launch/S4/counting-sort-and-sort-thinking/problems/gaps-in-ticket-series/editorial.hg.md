## Samasya

**`n` ticket stubs diye hain jinke numbers 10^9 tak hain (dohraav ho sakta hai). Sabse chhote stub se sabse bade stub tak ka har wo number print karo jo kisi stub par nahi, badhte order me, ya `NONE` agar kuch gaayab nahi.**

```
Input:
6
14 9 11 9 16 12

Output:
10 13 15
```

Sabse chhota stub 9 hai aur sabse bada 16, to series 9, 10, ..., 16 hai. Stubs 9, 11, 12, 14 aur 16 ko dhakte hain (9 do baar). Numbers 10, 13 aur 15 ka koi stub nahi. Ye badhte order me print hote hain.

## Samasya samjho

Turant code par mat koodo. Pehle theek se samjho ki yahan "gaayab" ka matlab kya hai.

Series hai **`min(t)` se `max(t)` tak ka har poora number**, dono sire shaamil. Series ka koi number **gaayab** hai agar kisi stub par wo nahi. Sabse chhota aur sabse bada stub kabhi gaayab nahi hote, paribhasha se hi: wo stubs hain. To sirf unke strictly beech ke numbers gaayab ho sakte hain.

Ab wo details jo output tay karti hain:

- **Dohraav allowed hai.** 2 volunteers ek hi ticket ka stub la sakte hain. Dohraaya gaya number bas maujood hai. Wo kabhi gap nahi banaata, aur use print nahi karna.
- **Input sorted nahi hai.** Stubs us order me aate hain jis order me volunteers ne diye.
- **Output badhte order me hai,** 1 line par.
- **Agar kuch gaayab nahi, to `NONE` print karo.** Ye tab hota hai jab stubs poori series dhak lein, aur `n = 1` par hamesha.
- **Zyada se zyada 10^5 numbers gaayab hain.** Statement ye vaada karta hai, to output kabhi bahut bada nahi hota.

Hal ka dhaancha, hal jaanne se pehle:

```
read n stubs -> find every number between min and max that no stub has -> print them in order, or NONE
```

### Input ke baare me sawaal

- Kitne stubs? **1 se 2 · 10^5 tak.**
- Number kitna bada? **1 se 10^9 tak.** To hum 1 se 10^9 tak har sambhav number ke liye ek box wala array nahi bana sakte: wo 10^9 boxes hain, `int` me lagbhag 4 GB.
- Kya numbers dohra sakte hain? **Haan.**
- Sabse chhota aur sabse bada stub kitna door ho sakte hain? Guarantee iska jawab deti hai. Series me `max - min + 1` numbers hain. Har ek ya to maujood hai, aur alag maujood numbers zyada se zyada `n` hain, ya gaayab hai, aur aise zyada se zyada 10^5 hain. To **`max - min + 1 ≤ 2 · 10^5 + 10^5 = 3 · 10^5`**. Ise yaad rakho; aage kaam aayega.

### Output ke baare me sawaal

- Kya jawab unique hai? **Haan.** Gaayab numbers ka set tay hai, aur order bhi tay hai (badhta hua).
- Kya jawab khaali ho sakta hai? **Haan,** aur tab hum shabd `NONE` print karte hain, khaali line nahi.
- Line kitni lambi ho sakti hai? **10^5 numbers tak.**

> **Note:** Loop likhne se pehle dekho ki kya statement kisi aisi cheez ko bhi seemit karta hai jiski tumne ummeed nahi ki thi. Yahan "zyada se zyada 10^5 gaayab" span `max - min` ko bhi lagbhag 3 · 10^5 tak seemit karta hai. Output par di gayi guarantee aksar input ko chhupe tareeke se seemit karti hai.

Ab task pata hai. Chalo hal dhoondhte hain.

## Hal tak pahuncho

Chalo pehle kuch cases haath se nikaalte hain.

**Example 1:** stubs `14 9 11 9 16 12` → `10 13 15`.

**Kyun ye example?** Isme ek dohraav hai (9 do baar), 3 alag gaps hain jinme har ek me 1 number hai, aur stubs mile-jule hain. Input order me 14 aur 9 paas-paas khade hain, aur 9 aur 16 bhi. Koi bhi joda gap ke baare me sach nahi batata.

**Example 2:** stubs `5 3 4 3` → `NONE`.

**Kyun ye example?** 3 se 5 tak har number maujood hai, to kuch gaayab nahi. Jo program gaayab numbers ko spaces se jod kar print kare, wo yahan khaali line print karega. Statement `NONE` maangta hai.

**Example 3:** stubs `999999990 1000000000 999999995` → `999999991 999999992 999999993 999999994 999999996 999999997 999999998 999999999`.

**Kyun ye example?** Numbers 10^9 ke paas hain, to turant dikh jaata hai ki ticket number se index hone wala array sawaal se bahar hai. Isme 2 gaps bhi hain, har ek me 4 numbers, to ek gap me 1 se zyada number ho sakte hain.

Chalo Example 1 ko haath se hal karte hain, jaise pandal ka volunteer karta. Random order me stubs ka dher check karna mushkil hai. To numbered stubs ke dher ke saath koi bhi sabse pehle jo karta hai wo hai **unhe order me lagaana**:

```
sorted: 9 9 11 12 14 16
index:  0 1  2  3  4  5
```

Ab index 0 se chalo aur har padosi joda dekho:

- index 0 aur 1: 9 aur 9. Beech me kuch nahi.
- index 1 aur 2: 9 aur 11. Beech me 10 hai. Kisi stub par nahi, kyunki har stub is sorted line me hai, aur 10 ko 9 aur 11 ke beech khada hona padta. To **10 gaayab hai**.
- index 2 aur 3: 11 aur 12. Beech me kuch nahi.
- index 3 aur 4: 12 aur 14. **13 gaayab hai**.
- index 4 aur 5: 14 aur 16. **15 gaayab hai**.

Humne `10 13 15` paaya, pehle se badhte order me, kyunki hum sorted list par baayen se daayen chale.

Observations:

- **Sort ke baad gaayab number sirf 2 padosiyon ke strictly beech ho sakta hai.** Agar `x` gaayab hai aur `min < x < max`, to sorted list me `x` se chhota ek aakhri stub hai aur `x` se bada ek pehla stub, aur wo 2 padosi hain.
- **Padosi `a` aur `b` ke beech, `a + 1, ..., b - 1` sab gaayab hain.** In me se kisi number wala stub sorted list me `a` aur `b` ke beech khada hota, par koi nahi hai.
- **Dohraav ke liye alag case nahi chahiye.** `a = b` ke liye range `a + 1 .. b - 1` khaali hai. `b = a + 1` par bhi yahi.
- **Baayen se daayen chalne par badhta order muft milta hai.** Har gap pichle ke baad aata hai aur bade numbers rakhta hai.

### Brute force

Sabse seedha idea paribhasha ko shabd dar shabd maanta hai: `min` se `max` tak har number `x` ke liye saare stubs dekho aur check karo ki kya kisi ka number `x` hai.

```
lo = min(t), hi = max(t)
for x = lo to hi:
    found = false
    for each stub s:
        if s == x: found = true
    if not found: print x
if nothing printed: print NONE
```

Ye saaf sahi hai, aur badhte order me bhi print karta hai, kyunki `x` badhta hai. Ye kitna dheema hai? Baahri loop `hi - lo + 1` baar chalta hai, jo yahan lagbhag 3 · 10^5 ho sakta hai. Andar ka loop `n` baar chalta hai, 2 · 10^5 tak. Ye lagbhag **6 · 10^10 comparisons** hain, 1 second ke liye bahut zyada.

Ek aasaan sudhaar hai: stubs ko ek **set** me rakho (`unordered_set`, `HashSet`, Python `set`), taaki check "kya `x` ek stub hai?" O(1) ho. Tab kaam O(n + span) hai, aur guarantee ki wajah se span zyada se zyada 3 · 10^5 hai. Ye pass hota hai. Yahi hamara `brute.py` hai, aur ye har chhota test check karta hai.

Par dhyaan do ki ye **kyun** pass hota hai: sirf isliye ki statement zyada se zyada 10^5 gaayab numbers ka vaada karta hai. Us vaade ke bina stubs `1` aur `1000000000` ho sakte the, aur poori range par chalna 10^9 kadam hai, chahe tum sirf gaayab numbers gin na chaaho. Sorting wale idea me ye kamzori nahi: uski mukhya keemat, sort, span par bilkul nirbhar nahi.

> **Note:** "Ye guarantee ki wajah se pass hota hai" theek hai, par jaano ki tum kis guarantee par tike ho. Agar follow-up sawaal use hata de (jaise, "ab sirf ye print karo ki kitne gaayab hain"), to range par chalna toot jaata hai aur padosiyon par chalna ab bhi kaam karta hai.

### Optimal

Sort karo, phir padosiyon par chalo:

1. Stubs sort karo.
2. `i` ko 1 se `n - 1` tak chalao, `a = t[i - 1]` aur `b = t[i]` lo. Har `x` print karo jiske liye `a < x < b`.
3. Agar kuch print nahi hua, to `NONE` print karo.

Chalo isse Example 3 chalaate hain. Sort karne par stubs `999999990 999999995 1000000000` hain.

- `i = 1`: `a = 999999990`, `b = 999999995`. 999999991, 999999992, 999999993, 999999994 print karo.
- `i = 2`: `a = 999999995`, `b = 1000000000`. 999999996, 999999997, 999999998, 999999999 print karo.

8 numbers, order me. Ab Example 2. Sorted: `3 3 4 5`. Jode (3, 3), (3, 4) aur (4, 5) hain. Har range `a + 1 .. b - 1` khaali hai: (3, 3) ke liye 4 se 2, (3, 4) ke liye 4 se 3, (4, 5) ke liye 5 se 4. Kuch print nahi hota, to hum `NONE` print karte hain.

**Ye sahi kyun hai?** Jo bhi number hum print karte hain wo gaayab hai: wo sorted list ke 2 padosiyon ke strictly beech hai, to kisi stub par nahi ho sakta. Har gaayab number print hota hai: jaisa upar dikhaya, wo apne neeche ke aakhri stub aur upar ke pehle stub ke beech hai, aur wo 2 padosi hain, to loop un tak pahunchta hai. Aur order badhta hua hai, kyunki gaps baayen se daayen dekhe jaate hain aur har gap chhote se bade tak print hota hai.

Ab lalchaane wale galat mod.

Pehla hai sort chhod dena. Input ke padosi padosi jaise dikhte hain, aur loop "`t[i - 1]` aur `t[i]` ke beech sab print karo" pehle se likha hai. Example 1 me input order `14 9 11 9 16 12` hai. Joda (9, 11) 10 deta hai, jo sanyog se sahi hai. Joda (9, 16) 10, 11, 12, 13, 14, 15 deta hai, jisme 11, 12 aur 14 hain, jo stubs hain. **Par isse galat jawab milta hai!** Gaps ka matlab sirf **sorted order** ke padosiyon ke beech hai. Seekh: "padosi" sorted order ka idea hai. Pehle sort, phir padosi.

Doosra galat mod gap loop me off-by-one hai: `for x = a + 1; x <= b`. Ye `b` print karta hai, jo ek stub hai. Example 1 par ye `10 11 13 14 15 16` print karta hai. Gap `a` aur `b` ke **strictly** beech hai: `a + 1` se `b - 1` tak. `a = 9`, `b = 11` ke saath check karo: strictly beech sirf 10 hai, aur `a + 1 = b - 1 = 10`.

Teesra galat mod khaali case hai. Agar tum gaayab numbers ek list me jamaa karke spaces se jod kar print karo, to khaali list khaali line print karti hai. Example 2 ko `NONE` print karna hai. Hamesha statement me padho ki jab print karne ko kuch na ho to kya print karna hai.

Is chapter ka ginti wala idea bhi yahan kaam karta hai, aur ye dekhna faaydemand hai ki kyun. Ticket number se index hone wale count array ko 10^9 boxes chahiye: bahut bada. Par guarantee span ko 3 · 10^5 tak seemit karti hai, to tum **khiska** sakte ho: box `t[i]` ki jagah box `t[i] - min` use karo. Size `max - min + 1` ke boolean array me har stub mark karo, phir har `min + j` print karo jiska box khaali hai. Ye O(n + span) hai, bina sort ke. Ye offset ke saath counting sort ka idea hai. Ye sirf isliye kaam karta hai kyunki span chhota hai; sort karke chalna kisi bhi span par kaam karta hai.

> **Note:** Count array ko **values ki chhoti range** chahiye, chhoti values nahi. 999999990 se 1000000000 tak ki values bahut bade numbers hain par range 11 ki hai. Minimum se khiskaao, aur boxes 0 se `max - min` tak jaate hain.

**C++: sort karo, phir padosiyon par chalo.**

```cpp
sort(t.begin(), t.end());
string out;
for (int i = 1; i < n; i++) {
    int a = t[i - 1], b = t[i];
    for (int x = a + 1; x < b; x++) {
        if (!out.empty()) out += ' ';
        out += to_string(x);
    }
}
if (out.empty()) out = "NONE";
cout << out << "\n";
```

Tickets zyada se zyada 10^9 hain, aur `a + 1` zyada se zyada 10^9 + 1 hai, jo 2^31 - 1, lagbhag 2.1 · 10^9, se neeche hai. To yahan `int` surakshit hai.

**Java: wahi, `int[]` par `Arrays.sort` ke saath.**

```java
Arrays.sort(t);
StringBuilder out = new StringBuilder();
for (int i = 1; i < n; i++) {
    int a = t[i - 1], b = t[i];
    for (int x = a + 1; x < b; x++) {
        if (out.length() > 0) out.append(' ');
        out.append(x);
    }
}
if (out.length() == 0) out.append("NONE");
System.out.println(out);
```

`int[]` par `Arrays.sort` tez hai. `Integer[]` sort karna bhi sahi hota par dheema, kyunki har number ek alag object hai.

## Code likho

Code se pehle sanity checks:

- Kya tum padosiyon ko dekhne se pehle sort karte ho?
- Kya gap `a + 1` se `b - 1` tak chalta hai, aur `a` ya `b` ko shaamil nahi karta?
- Kya dohraav (`a = b`) bina alag case ke kuch print nahi karte?
- Kya kuch print na hone par tum `NONE` print karte ho, `n = 1` samet?
- Kya output 1 buffer me banta hai, kyunki usme 10^5 numbers ho sakte hain?
- Kya Java me tum `int[]` sort karte ho, `Integer[]` nahi?

[[code-tabs]]

Saare 5 programs sort karte hain, padosiyon par ek baar chalte hain aur har jode ke strictly beech ke numbers print karte hain. C `qsort` ko ek comparison function ke saath use karta hai jo `(a > b) - (a < b)` lautaata hai, jo `a - b` ke overflow se bachaata hai. JavaScript stubs ko `Int32Array` me rakhta hai, jiska `sort` numbers compare karta hai; saadharan array ka `sort()` unhe text ki tarah compare karke 10 ko 9 se pehle rakh deta.

## Jaancho aur seekho

Chalo code ko Example 1 par chalaate hain aur sorted padosiyon ka har joda dekhte hain.

[[visual:ticket-gaps-dry-run]]

Sorted stubs `9 9 11 12 14 16` hain. 5 jode check hote hain. Joda (9, 9) aur joda (11, 12) kuch nahi dete; baaki 3 jode 10, 13 aur 15 dete hain, har ek 1 number.

**Time complexity:** O(n log n + m), jahan `m` gaayab numbers ki sankhya hai. 2 · 10^5 stubs sort karna lagbhag 3.6 · 10^6 comparisons hai, chalna `n - 1` jode hai, aur print karna `m ≤ 10^5` numbers hai. Khiskaaya hua count array O(n + span) hai, yahan wo bhi tez hai, aur list-scan wala brute force lagbhag 6 · 10^10 hai.

**Space complexity:** stubs ke liye O(n), saath me output.

Dilchasp observations:

- **"Padosi" ka matlab sirf sort ke baad hai.** Gaps, sabse paas ke jode aur dohraav, sab list order me aane ke baad ek hi walk ban jaate hain.
- **Padosi `a` aur `b` ke beech ka gap `a + 1 .. b - 1` hai.** Dohraav aur lagaatar numbers ke liye ye khaali hai, to 1 loop saare cases sambhaalta hai.
- **Sorting output ka order muft deti hai.** Gaps baayen se daayen nikalte hain.
- **Output par guarantee input ko seemit kar sakti hai.** Zyada se zyada 10^5 gaayab ka matlab span zyada se zyada 3 · 10^5, aur isi se set walk aur khiskaaya count array pass hote hain.
- **Count array ko chhoti range chahiye, chhoti values nahi.** Minimum se khiskaao.

Humne ise kaise test kiya:

- Range par set walk ne har chhota test check kiya.
- Mile-jule inputs us program ko pakadte hain jo sort nahi karta.
- ek gaayab number wale, ya sirf 2 sire maujood wale inputs, gap ke saath `a` ya `b` print karne ko pakadte hain.
- Jo inputs poori series dhakte hain, bahut dohraav ke saath, unhe `NONE` print karna hai, khaali line nahi.
- Theek 10^5 gaayab numbers wala test, aur 10^9 ke paas 59999 gaayab wala test, output size aur sabse badi values check karte hain.
- 2 · 10^5 stubs wale tests sort ki speed check karte hain.

Aam galtiyan:

- Input order me gaps dhoondhna.
- Gap ke hisse ki tarah `b` (ya `a`) print karna.
- `NONE` ki jagah khaali line print karna.
- Stubs mark karne ke liye size 10^9 + 1 ka array banaana.
- JavaScript me numbers ke array ko text ki tarah sort karna.

Is chapter ki related problems: `exam-marks-counting-sort` (count array jab values khud chhoti hon), `widest-gap-between-posts` (wahi padosi walk, par beech ka print karne ki jagah sabse bada fark rakhna), aur `dense-rank-scoreboard` (sort karte hue yaad rakhna ki har value kahan se aayi).

Interview follow-ups:

- **Agar sirf ye chahiye ki kitne numbers gaayab hain, bina kisi seema ke?** Tab kuch print nahi karna. Jawab `(max - min + 1) - (number of distinct stubs)` hai, aur alag stubs ki ginti sort karke wahan gin kar milti hai jahan `t[i] ≠ t[i - 1]`. Ye 10^9 ke span par bhi kaam karta hai, aur aam taur par jawab ko 64 bits chahiye ho sakte hain.
- **Agar series tay ho, jaise 1 se `N`, `min` se `max` ki jagah?** Walk se pehle list me 2 sentinels, `0` aur `N + 1`, jodo. Tab pehle stub se pehle aur aakhri stub ke baad ke gaps usi loop se nikalte hain.
- **Agar har number ki jagah gaayab ranges chahiye, jaise `10-12`?** Har jode ke liye jahan `b - a ≥ 2`, `a + 1` aur `b - 1` print karo. Tab output zyada se zyada `n - 1` lines hai, span chahe jo ho.
- **Agar stubs ek-ek karke aayein aur har ek ke baad "ab tak kitne gaayab" batana ho?** Maujood numbers ka ek balanced tree ya set rakho aur ginti update karo jab naya number koi gap bhare ya siron ko badhaaye.
- **Agar numbers itne zyada hon ki memory me na samaayein?** Unhe disk par tukdon me sort karo (external sorting) aur merge karo, phir merged stream par chalo: padosi walk ko sirf pichla number chahiye.

**Revision card:** sort karo; padosi `a`, `b` ke liye `a + 1 .. b - 1` print karo; dohraav khaali range dete hain; kuch print nahi → `NONE`; O(n log n + missing); span chhota ho to khiskaaya count array bhi kaam karta hai.

**Jab sawaal values ke beech ki cheez ke baare me ho, to pehle sort karo: sorted order me har gap 2 padosiyon ke beech baitha hai, aur 1 walk un sabko dhoondh leta hai.**
