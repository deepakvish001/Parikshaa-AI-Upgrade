## Samasya

**Shelf par `n` jars ki prices aur `q` sawaal diye hain. Har sawaal `1 p` ke liye jar `p` ki price print karo, aur har sawaal `2 l r` ke liye jars `l` se `r` tak ki kul price print karo.**

```
Input:
5 5
40 15 70 25 50
2 1 5
1 5
2 2 4
1 1
2 3 3

Output:
200
50
110
40
70
```

Saare 5 jars milkar 40 + 15 + 70 + 25 + 50 = 200 ke hain. Jar 5 50 ka hai. Jars 2, 3 aur 4 15 + 70 + 25 = 110 ke hain. Jar 1 40 ka hai. Jar 3 se jar 3 tak ki range sirf jar 3 hai, jo 70 ka hai.

## Samasya samjho

Turant code par mat koodo. Pehle statement dheere padhte hain aur har zaroori baat nikaalte hain.

Statement ko tod kar dekho:

- **Jars 1 se numbered hain.** Input ki pehli price jar 1 hai, aakhri jar `n`. C++, Java aur Python me arrays index 0 se shuru hote hain. Yahi farak is problem ka dil hai.
- **Sawaal 2 tarah ke hain.** `1 p` 1 price poochta hai. `2 l r` jars ke ek hisse ka total poochta hai, dono sire shaamil.
- **Range sirf 1 jar ki ho sakti hai.** Jab `l = r`, jawab us jar ki price hai.
- **Range shelf ke dono siron ko chhoo sakti hai.** `l = 1` aur `r = n` allowed hain, aur off-by-one bugs theek yahin rehte hain.
- **Shelf kabhi nahi badalti.** Koi sawaal jar jodta, hatata ya badalta nahi. To shuru me ek baar kiya gaya kaam har sawaal ke liye sahi rehta hai.

Hal pata nahi, par dhaancha pata hai:

```
read the prices -> do some work once -> answer each question fast
```

> **Note:** Ye chapter apni machine par kaam karne ke baare me hai: compile karna, `< in.txt` ke saath chalana, aur aise tools use karna jo judge se pehle bugs pakad lein. Ye problem jaan-boojhkar simple hai. Iske lalchaane wale galat solutions me theek wahi bugs hain jinke liye ye tools bane hain.

### Input ke sawaal

- Kitne jars aur sawaal? **Dono 2 · 10^5 tak.**
- 1 price kitni badi? **1 se 10^9 tak.** Ek price `int` me aati hai, jo 2147483647 tak rakhta hai.
- Ek total kitna bada? Ye pehla jaal hai. 10^9 ke 2 · 10^5 jars 2 · 10^14 banate hain. 10^9 ke 3 jars bhi 3 · 10^9 banate hain, jo pehle hi `int` ki limit ke paar hai. To totals ko C++ me `long long` aur Java me `long` chahiye.

### Output ke sawaal

- Kitni lines? **`q`.** Har sawaal ki 1 line, sawaalon ke order me.
- Kya print hota hai? **Har line me 1 poora number**: ek price, ya ek total.

Ab kaam pata hai. Chalo hal dhoondhte hain.

## Hal tak pahuncho

Chalo kuch chhote cases haath se hal karte hain, aur dekhte hain hamare haath kya karte hain.

**Example 1:** 5 jars `40 15 70 25 50` aur upar ke 5 sawaal → `200 50 110 40 70`.

**Kyun ye example?** Isme dono tarah ke sawaal hain. Isme poori shelf ki range `2 1 5` hai, jo ek saath jar 1 aur jar `n` ko chhooti hai. Isme length 1 ki range `2 3 3` hai, aur dono siron par point sawaal `1 1` aur `1 5` hain.

**Example 2:** 1000000000 ke 3 jars, sawaal `2 1 3`, `2 2 3`, `1 2` → `3000000000 2000000000 1000000000`.

**Kyun ye example?** Har price `int` me aati hai, par saare 3 ka total nahi. Jo program `int` me jodta hai use yahan kachra milta hai, aur neeche dikhega ki ye ajeeb tarah ka kachra hai: ek jawab galat hai aur doosra kismat se sahi.

**Example 3:** 4 jars `9 9 9 9`, sawaal `2 4 4`, `2 1 4`, `1 4`, `2 1 1` → `9 36 9 9`.

**Kyun ye example?** Har sawaal shelf ke ek sire ko chhoota hai. `2 4 4` aur `1 4` aakhri jar use karte hain. `2 1 4` aur `2 1 1` pehle jar se shuru hote hain. Agar kahin bhi index 1 se gadbad hai, to in 4 jawabon me se kam se kam 1 toot jaata hai.

Example 1 ke liye humne haath se kya kiya? `2 2 4` ke liye humne 15, 70 aur 25 jode. Par `2 1 5` ke liye hum raaste me 40, 15, 70 aur 25 pehle hi jod chuke the. Dukaandaar jaldi hi har jar ke neeche running total likh dega: 40, 55, 125, 150, 200. Tab "jars 2 se 4" ka matlab hai "jar 4 tak ka total, minus jar 1 tak ka total": 150 - 40 = 110. Bilkul bhi jodna nahi.

Observations:

- Jars 1 se `i` tak ka total har `i` ke liye 1 pass me nikal sakta hai.
- Jars `l` se `r` tak ka total (1 se `r` tak ka total) minus (1 se `l - 1` tak ka total) hai.
- Jab `l = 1`, hume "0 jars ka total" chahiye, jo 0 hai. Wo 0 array me rakhne se ek `if` bach jaata hai.

### Brute force

Pehle kuch aisa likhte hain jiske sahi hone par hume poora bharosa ho. Ye definition ko shabd-ba-shabd follow karta hai.

```
for each question:
    if it is "1 p": print a[p]
    if it is "2 l r":
        total = 0
        for jar = l to r: total += a[jar]
        print total
```

Ye saaf sahi hai. Par ek range sawaal saare `n` jars ko cover kar sakta hai. Hamare anti tests me 2 · 10^5 jars aur 5 · 10^4 sawaal hain jo har ek lagbhag poori shelf cover karte hain. Ye lagbhag 10^10 additions hain. Humne C++ me is version ko 1 second ki limit ke saamne lagbhag 4 seconds naapa. Hum ise Python me chhote tests ke checker ki tarah rakhte hain.

> **Note:** Brute force har sawaal ke liye wahi jars dobara jodta hai. Jars 1 se 4 `2 1 5` ke liye jude, phir `2 2 4` ke liye, phir agle sawaal ke liye. Unhe ek baar jodna aur running totals rakh lena hi prefix sum ka poora idea hai.

### Optimal

Ye raha plan.

```
pre[0] = 0
for i = 1 to n: pre[i] = pre[i - 1] + a[i]
question "1 p":   print a[p]
question "2 l r": print pre[r] - pre[l - 1]
```

Ye sahi kyun hai? Loop se `pre[i]` = `a[1] + a[2] + ... + a[i]` hai. `pre[r]` aur `pre[l - 1]` ko ek ke upar ek likho:

```
pre[r]     = a[1] + ... + a[l - 1] + a[l] + ... + a[r]
pre[l - 1] = a[1] + ... + a[l - 1]
```

`l` se pehle ka har jar dono me aata hai, isliye subtraction me kat jaata hai. Jo bachta hai wo `a[l] + ... + a[r]` hai, theek jawab. Jab `l = 1`, `pre[l - 1]` = `pre[0] = 0` hai, to formula tab bhi chalta hai.

Ab slots ginte hain, kyunki zyaadatar log yahin phisalte hain. `pre` me `i = 0, 1, 2, ..., n` ke liye entry hai. Ye **`n + 1` entries** hain, `n` nahi. Prices ke 1-based array ke saath bhi yahi hai: `a[1]` se `a[n]` ko `n` tak ke indexes chahiye, isliye array ko `n + 1` slots chahiye, aur slot 0 khaali rehta hai.

Ye raha lalchaane wala galat mod. Koi aadat se `vector<long long> a(n), pre(n);` likh deta hai, kyunki "`n` jars hain". Wo prices `a[0..n-1]` me padhta hai, `i` 1 se `n - 1` tak `pre[i] = pre[i - 1] + a[i - 1]` banata hai, aur `pre[r] - pre[l - 1]` jawab deta hai. Wo dimaag me sample 1 se test karta hai, dekhta hai ki `2 2 4` `pre[4] - pre[1] = 150 - 40 = 110` deta hai, aur submit kar deta hai. **Lekin ye galat jawab deta hai!** Sawaal `2 1 5` `pre[5]` padhta hai, aur `pre` me sirf slots 0 se 4 hain. `pre[5]` vector ke end ke 1 slot baad hai.

Tab kya hota hai? C++ me `vector` par `operator[]` index check nahi karta. Ye bas memory me aakhri element ke baad ke 8 bytes padh leta hai. Wo bytes kisi aur ke hain: heap ka apna hisaab-kitaab, ya koi doosra vector. Hamari machine par us program ne `2 1 5` ke liye `101537` print kiya. Na crash hua, na warning aayi. Doosri machine par, ya doosre `n` ke saath, ye koi aur kachra number print karta hai. Ye sabse buri tarah ka bug hai: program chalta hua dikhta hai, aur jawab sirf un sawaalon ke liye galat hai jo jar `n` par khatam hote hain.

> **Note:** C++ array ya `vector` ke end ke paar `[]` se padhna undefined behaviour hai. Aksar ye padosi ke bytes padh kar chupchaap aage badh jaata hai. Crash tabhi hota hai jab address itna door ho ki program ki apni memory se bahar chala jaaye. "Crash nahi hua" kuch saabit nahi karta.

Doosra jaal type ka hai. Har price `int` me aati hai, isliye `vector<int> pre(n + 1)` likhna natural lagta hai. Example 2 par totals 1000000000, 2000000000 aur 3000000000 hone chahiye. Teesra 2147483647 ke paar hai. Practice me ye 2^32 = 4294967296 se ghoom jaata hai aur 3000000000 - 4294967296 = -1294967296 ban jaata hai. To `2 1 3` `-1294967296` print karta hai.

Ab ajeeb hissa. Sawaal `2 2 3` `int` me `pre[3] - pre[1]` = -1294967296 - 1000000000 nikaalta hai. Ye bhi overflow hota hai, aur doosri disha me 2^32 se ghoomta hai: -2294967296 + 4294967296 = 2000000000. Ye sahi jawab hai! Jab asli jawab `int` me aata hai, to 2 wrap-arounds ek doosre ko kaat dete hain. Jab nahi aata, to kuch nahi bacha sakta. Isliye `int` prefix bahut se chhote tests paas karta hai aur sirf tab fail hota hai jab ek jawab 2147483647 ke paar jaaye. Isiliye hamare tests me badi prices ki lambi ranges hain. C++ me signed overflow undefined behaviour bhi hai, to compiler wrap se bhi ajeeb kuch kar sakta hai; wrap par kabhi bharosa mat karo.

**C++.** Reference `vector<long long> a(n + 1, 0), pre(n + 1, 0);` use karta hai, prices `a[1..n]` me padhta hai aur usi loop me `pre` banata hai. Range `pre[r] - pre[l - 1]` hai, `long long` me nikali gayi. Output 1 `string` me jaata hai aur ek baar print hota hai.

**Java.** Wahi plan `long[] a = new long[n + 1]` aur `long[] pre = new long[n + 1]` ke saath. Java arrays zeros se bhare shuru hote hain, to `pre[0] = 0` muft hai. Java indexes check karta hai: length `n` ke array se `pre[n]` padhna turant `ArrayIndexOutOfBoundsException` phenkta hai, to Java me size wala bug runtime error hai, chupa hua kachra number nahi. Java me `int` overflow undefined nahi: ye hamesha wrap hota hai, jo `int` total ko C++ ke theek unhi cases me chupchaap galat bana deta hai. Reference `DataInputStream` par ek chhote reader se numbers padhta hai aur output `StringBuilder` me banata hai.

**Python.** Integers kabhi overflow nahi hote, aur end ke paar list index `IndexError` deta hai. Reference phir bhi length `n + 1` ki 1-based lists use karta hai, taaki code C++ aur Java code se line-ba-line mile.

**JavaScript.** Sabse bada total 2 · 10^14 hai, jo 2^53 se neeche hai, JavaScript `number` me exact poore numbers ki limit. To plain numbers kaafi hain aur `BigInt` nahi chahiye.

**C.** Wahi plan `calloc` se `n + 1` `long long` ke 2 arrays ke saath, jo unhe zeros se bhar deta hai.

## Code likho

Agar plan saaf hai, to code chhota hai. Pehle sanity checks:

- Kya `a` aur `pre` dono ke `n + 1` slots hain, indexes 0 se `n`?
- Kya loop se pehle `pre[0]` 0 hai?
- Kya totals `long long` (C++) ya `long` (Java) hain, aur kya subtraction usi type me hota hai?
- Kya `2 1 r` `pre[0]` use karta hai, aur kya `2 l n` `pre[n]` use karta hai?
- Kya sawaal ka type pehle padha jaata hai, ye tay karne se pehle ki uske baad kitne numbers aate hain?

[[code-tabs]]

C++ code prices ko `n + 1` slots wale 1-based `vector<long long>` me padhta hai aur usi loop me running total banata hai. Har sawaal 1 line ka kaam hai: `a[p]`, ya `pre[r] - pre[l - 1]`. Java code 2 `long[]` arrays aur ek `StringBuilder` ke saath yahi karta hai. Python version lists ke saath wahi plan hai.

## Jaancho aur seekho

Chalo code ko sample 1 par chalate hain aur dekhte hain running totals kaise badhte hain aur sawaal unhe kaise padhte hain.

[[visual:shelf-dry-run]]

Loop `pre` ko 0, 40, 55, 125, 150, 200 se bharta hai. Sawaal `2 1 5` `pre[5] - pre[0]` = 200 - 0 = 200 padhta hai: aakhri slot aur pehla slot ek saath, wo 2 jagah jahan galat size tootta hai. Sawaal `1 5` `a[5]` = 50 padhta hai. Sawaal `2 2 4` `pre[4] - pre[1]` = 150 - 40 = 110 padhta hai. Sawaal `1 1` `a[1]` = 40 padhta hai. Sawaal `2 3 3` `pre[3] - pre[2]` = 125 - 55 = 70 padhta hai, jo sirf jar 3 hai.

### Tools ise kaise pakadte hain

Upar ke dono galat programs sarsari nazar me paas ho jaate hain, aur dono plain run par chupchaap fail hote hain. Ye raha tareeka jisse aapki apni machine unhe judge se pehle dhoondhti hai. Sample 1 ka input `in1.txt` me save karo, aur sample 2 ka `in2.txt` me.

Pehle, warnings. `g++ -Wall -Wextra main.cpp` kisi bhi bug ke liye kuch print nahi karta. Warning flag code padhta hai; use pata nahi chal sakta ki run time par `r` 5 hoga. To warnings zaroori hain, par kaafi nahi.

Doosra, AddressSanitizer. Galat size wale program ko `-g -fsanitize=address,undefined` ke saath compile karo aur sample 1 par chalao:

```
g++ -std=c++17 -g -Wall -Wextra -fsanitize=address,undefined main.cpp -o main
./main < in1.txt
```

Ye pehli galat read par ruk jaata hai aur print karta hai (chhaant kar):

```
ERROR: AddressSanitizer: heap-buffer-overflow on address 0x504000000078
READ of size 8 at 0x504000000078 thread T0
    #0 in main main.cpp:26
0x504000000078 is located 0 bytes after 40-byte region
```

Dheere padho. "READ of size 8" 1 `long long` hai. "0 bytes after 40-byte region" ka matlab 40 bytes ke block ke theek baad, jo 5 `long long` hai: 5 slots wala `pre` vector. Line 26 `out += to_string(pre[r] - pre[l - 1]);` hai. Yahi poori bug report hai.

Teesra, C++ library ka debug mode. Iske bajaay `-D_GLIBCXX_DEBUG` ke saath compile karo, aur `operator[]` har index check karta hai:

```
Error: attempt to subscript container with out-of-bounds index 5, but
container only holds 5 elements.
```

Ye to index aur size dono ka naam leta hai.

Chautha, `int` wale program aur sample 2 par wahi sanitizer flags overflow ko usi line par report karte hain jahan wo hota hai:

```
main.cpp:14:29: runtime error: signed integer overflow: 2000000000 + 1000000000 cannot be represented in type 'int'
```

Ye line `pre[i] = pre[i - 1] + a[i];` hai, theek us pal jab 3rd total banta hai.

Aakhir me, debugger. `-g` ke saath compile karo, `gdb ./main` shuru karo, `break 26` aur `run < in1.txt` type karo. Jab ye pehle range sawaal par rukta hai, `print r` `5` dikhata hai, `print pre.size()` `5` dikhata hai, aur `print pre` `{0, 40, 55, 125, 150}` dikhata hai. Ye dekhna ki `r` size ke barabar hai, yahi bug hai, 3 commands me mila.

> **Note:** Sanitizers program ko dheema karte hain aur zyada memory lete hain, isliye wo aapki machine ke liye hain, submit karne ke liye nahi. Is poore module ke liye achhi aadat: submit karne se pehle har sample ko ek baar `-fsanitize=address,undefined` ke saath chalao.

**Time complexity:** O(n + q). Running totals banana `n` jars par 1 pass hai. Har sawaal 1 array read ya 1 subtraction hai, O(1).

**Space complexity:** O(n), `n + 1` numbers ke 2 arrays ke liye.

Dilchasp observations:

- **`n` items par prefix array me `n + 1` entries hoti hain.** Extra slot `pre[0] = 0` hai, koi jar nahi ka total.
- **2 sire khatra hain.** `l = 1` slot 0 use karta hai, aur `r = n` aakhri slot. Dono ko har baar test karo.
- **`int` total kismat se sahi ho sakta hai.** Wrap hue totals tab bhi sahi difference dete hain jab jawab khud `int` me aata ho. 1 bahut bade jawab wala test hi ise pakadta hai.
- **C++ `[]` check nahi karta; Java aur Python karte hain.** Wahi size bug C++ me kachra hai, Java aur Python me exception.

Humne kaise test kiya:

- Brute force, jo har range ko jar-ba-jar jodta hai, ne har chhota test check kiya.
- Har generated test me kam se kam 1 range sawaal jar `n` par khatam hota hai, jo `n`-slot vector ko pakadta hai.
- 10^9 ke paas ki prices aur lambi ranges totals ko 2147483647 aur 2^32 ke paar le jaati hain.
- 2 · 10^5 chhoti prices aur 5 · 10^4 lambi ranges har sawaal wale loop ko pakadti hain.
- 10^9 ke 90000 jars ki shelf wo sabse bade totals deti hai jo 1 MiB input me aate hain.

Aam galtiyan:

- `pre(n + 1)` ki jagah `vector<long long> pre(n)`.
- 0-based storage ko 1-based formula `pre[r] - pre[l - 1]` ke saath milaana.
- Totals ko `int` me rakhna, ya difference `int` me nikaalna.
- Bhool jaana ki `l = r` allowed hai.
- Har sawaal ke liye range dobara jodna.

Is chapter ki related problems: `reset-per-case-tally` (ek array jise test cases ke beech saaf karna padta hai) aur `overflowing-area-total` (aur totals jo `int` ki limit paar karte hain).

Interview follow-ups:

- **Agar sawaal 1 jar ki price badal bhi sake to?** Tab us jar se aage ka har `pre[i]` badalta hai, to dobara banana har badlaav par O(n) hai. Fenwick tree ya segment tree badlaav aur range total dono O(log n) me karta hai.
- **Agar shelf `n × m` boxes ka grid ho aur sawaal ek rectangle maange to?** Extra row 0 aur column 0 ke saath 2D prefix use karo, yaani `(n + 1) × (m + 1)` slots. Rectangle 4 lookups hai: `P[r2][c2] - P[r1 - 1][c2] - P[r2][c1 - 1] + P[r1 - 1][c1 - 1]`.
- **Agar slot 0 se bachna ho to?** Bach sakte ho, size `n` ke 0-based `pre` aur `if (l == 1)` branches ke saath. Extra slot zyada simple hai aur off-by-one ke liye kam jagah chhodta hai.

**Revision card:** "`p` par price" aur "`l..r` ka total" ke liye `pre[0..n]` ek baar banao, `n + 1` slots aur `pre[0] = 0` ke saath, `long long` ya `long` me. Range `pre[r] - pre[l - 1]` hai. Submit karne se pehle samples ko `-fsanitize=address,undefined` ya `-D_GLIBCXX_DEBUG` ke saath chalao, aur `l = 1` aur `r = n` test karo.

**Prefix array ko `n + 1` slots do, totals 64 bits me rakho, aur sanitizer ko shelf ke dono sire tumhare liye test karne do.**
