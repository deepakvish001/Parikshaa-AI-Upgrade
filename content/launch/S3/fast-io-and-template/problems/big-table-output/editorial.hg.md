## Samasya

**`n` carton sizes aur packet ki `m` prices di hain. `n` lines ki ek table print karo jisme har line me `m` numbers hon, jahan line `i` aur column `j` ka cell size `i` guna price `j` ho.**

```
Input:
2 3
12 30
150 200 250

Output:
1800 2400 3000
4500 6000 7500
```

Line 1 har price par 12 packets wala carton hai: 12 × 150 = 1800, 12 × 200 = 2400 aur 12 × 250 = 3000. Line 2 30 packets wala carton hai: 30 × 150 = 4500, 30 × 200 = 6000 aur 30 × 250 = 7500.

## Samasya samjho

Turant code par mat koodo. Pehle statement dheere padhte hain aur har zaroori baat nikaalte hain.

Statement ko tod kar dekho:

- **Rows sizes hain, columns prices.** Line `i` size `i` ki hai, aur uske andar numbers diye gaye order me prices par chalte hain.
- **Har cell 1 multiplication hai.** Na search, na sorting, na koi chaalaak idea. Maths 1 line me ho jaata hai.
- **Layout jawab ka hissa hai.** Theek `n` lines, har ek par theek `m` numbers, padosiyon ke beech 1 space.
- **Output bada hai.** 60000 cells tak, aur har cell me 13 digits ho sakte hain.

Hal pata nahi, par dhaancha pata hai:

```
read the sizes and prices -> for each size, for each price: 1 product -> print the table once
```

> **Note:** Ye chapter us template ke baare me hai jo tum input aur output ke liye use karte ho. Zyaadatar problems kuch numbers print karte hain. Ye lagbhag 1 MB print karta hai, isliye ye tumhare template ka output wala aadha test karta hai: har value ka type, separator, row breaks, aur text judge tak kaise pahunchta hai.

### Input ke sawaal

- Kitne sizes aur prices? **`n` aur `m`, `n × m ≤ 60000` ke saath.** To table 200 × 300 ho sakti hai, ya 1 × 60000, ya 60000 × 1.
- 1 value kitni badi? **1 se 10^6 tak.** Ek value `int` me aati hai, jo 2147483647 tak rakhta hai.
- 1 cell kitna bada? 10^6 × 10^6 = 10^12 tak. Ye `int` ki limit se bahut aage hai, isliye cell ko C++ me `long long` aur Java me `long` chahiye. 46341 × 46341 bhi pehle hi `int` ke liye bahut bada hai.

### Output ke sawaal

- Ye kitna lamba ho sakta hai? Sabse bada cell, 1000000000000, 13 digits ka hai. Uske baad ek space ya newline ke saath ye 14 characters hai. 60000 cells × 14 = 840000 characters, lagbhag 840 KB. Judge program ko 1 MiB output par rok deta hai, to hum kareeb hain, par andar.
- Line ke end ke space ka kya? Hamara checker line ke end ke spaces aur bilkul aakhir ki khaali lines ignore karta hai. Humne check kiya: jo program har value ke baad space print karta hai, row ki aakhri value ke baad bhi, wo accept hota hai. Par line ke andar ke spaces, aur khud line breaks, exact hone chahiye.

Ab kaam pata hai. Chalo hal dhoondhte hain.

## Hal tak pahuncho

Chalo kuch chhote cases haath se hal karte hain, aur dekhte hain hamare haath kya karte hain.

**Example 1:** sizes `12 30`, prices `150 200 250` → `1800 2400 3000` aur `4500 6000 7500`.

**Kyun ye example?** Isme 2 rows aur 3 columns hain, isliye rows aur columns me confusion nahi ho sakta: jo program unhe ulat deta hai wo 2 numbers ki 3 lines print karta hai. Saare cells chhote hain, isliye yahan hum sirf layout test karte hain.

**Example 2:** size `1000000`, price `1000000` → `1000000000000`.

**Kyun ye example?** Dono factors `int` me aate hain, aur product nahi. Ye sabse chhota test hai jo dikhata hai ki multiplication sach me 64 bits me hota hai ya nahi.

**Example 3:** sizes `5 1 1000000`, price `999999` → `4999995`, `999999` aur `999999000000`, har ek apni line par.

**Kyun ye example?** Isme sirf 1 column hai. Jawab 3 lines hai, har ek me 1 number, 3 numbers ki 1 line nahi. Ye 6 digit ke cell ko 12 digit wale ke saath bhi milaata hai.

Haath se humne kya kiya? Har size ke liye hum prices par left se right chale, guna kiya, nateeja likha, aur agle se pehle ek space daala. Prices khatam hone par nayi line shuru ki. Ye 2 nested loops hain, bahar sizes aur andar prices.

Observations:

- Kaam theek `n × m` multiplications hai, zyada se zyada 60000. Time problem nahi hai.
- Product 64 bits me compute hona chahiye, sirf 64 bits me store nahi.
- Asli kaam 840 KB exact text print karna hai.

### Brute force

Pehle kuch aisa likhte hain jiske sahi hone par hame poora bharosa ho. Python me ye 2 lines hai.

```
for each size x:
    print(*[x * y for y in prices])
```

`print(*list)` values ke beech 1 space aur end me ek newline daalta hai, jo theek layout hai. Python integers kabhi overflow nahi hote. Ye O(n × m) hai aur Python me sabse bade test ke liye bhi kaafi fast hai. Hum ise chhote tests ke checker ki tarah rakhte hain.

> **Note:** Is problem me brute force aur optimal solution wahi arithmetic karte hain. Sahi aur galat submission ka poora fark output ki details me hai. Isiliye ye problem input aur output wale chapter me hai.

### Optimal

C++ ke liye plan ye raha.

```
read n, m
read sizes into vector<long long> a, prices into vector<long long> b
string out
for i in 0..n-1:
    for j in 0..m-1:
        if j > 0: out += ' '
        out += to_string(a[i] * b[j])
    out += '\n'
cout << out
```

Ye sahi kyun hai? Bahar ka loop har size ki 1 line banata hai, order me. Andar ka loop har price ka 1 number banata hai, order me, pehle ko chhod kar har number se pehle ek space ke saath. Andar ke loop ke baad theek 1 newline aati hai. To string me `n` lines hain, har ek me `m` numbers, aur har number wahi product hai jo hame chahiye.

Ab lalchaane wala galat mod. Koi sizes aur prices `int` me rakhta hai, kyunki har value aati hai, aur `long long v = a[i] * b[j];` likhta hai, kyunki use pata hai product bada hai. Safe lagta hai: nateeja `long long` me jaata hai. **Lekin ye galat jawab deta hai!** C++ `a[i] * b[j]` pehle compute karta hai, apne operands ke type me, jo `int` hai. Overflow multiplication ke dauraan hi ho jaata hai. Sirf pehle se toota hua nateeja phir `long long` me copy hota hai. Example 2 par program `1000000000000` ki jagah `-727379968` print karta hai. Practice me sahi product 2^32 ke ek multiple se ghoom jaata hai: 1000000000000 - 233 × 4294967296 = -727379968. C++ me signed overflow undefined behaviour bhi hai, isliye wrap par kabhi bharosa mat karo.

3 fixes hain. Values `long long` me rakho, jaise reference karta hai. Ya 1 factor cast karo: `1LL * a[i] * b[j]` ya `(long long)a[i] * b[j]`. Java me theek yahi jaal hai: `int[]` arrays ke saath `long v = a[i] * b[j];` pehle overflow hota hai. Wahan fix hai `long[]` arrays, ya `(long) a[i] * b[j]`.

Doosra galat mod Java ka hai, aur ye separator ke andar chhupa hai. Har value ke baad space daalne ke liye koi `out.append(v + ' ');` likhta hai. Ye "value, phir ek space" jaisa padhta hai. Par `' '` ek `char` hai, aur Java me `char` ek chhota number hai: space 32 hai. Isliye `v + ' '` `long + char` hai, jo number `v + 32` hai. Example 1 par pehli row `183224323032` ban jaati hai: values 1832, 2432 aur 3032 bina kisi space ke chipki hui. Fix hai do baar append karna, `out.append(v).append(' ')`, ya string use karna, `v + " "`. C++ me `cout << v + ' '` ke saath yahi jaal hai, jo bhi number `v + 32` print karta hai.

Teesra galat mod khud layout hai. Agar bahar ka loop prices par aur andar ka sizes par chale, to har value sahi hai par table karwat le leti hai: `n` values ki `m` lines. Example 3 par ye 3 lines ki jagah 1 line print karta hai, `4999995 999999 999999000000`. Aur jo program har value ke baad space daalta hai par bilkul end me sirf 1 newline print karta hai, wo saare cells 1 line par daal deta hai. Uska trailing space maaf ho jaata; uske gaayab row breaks nahi.

Ab printing ki speed. Har fast template kehta hai: `endl` kabhi nahi, hamesha `'\n'`. `endl` newline likhta hai aur phir flush karta hai, yaani 1 system call jo text abhi ke abhi judge ko de deta hai. Hum jaanna chahte the ki kya ye problem `endl` ko time limit se saza de sakta hai, isliye humne apne judge par naapa. Jo C++ program har row ke baad `endl` use karta hai, `sync_with_stdio(false)` ke bina, use 60000 × 1 table par lagbhag 80 ms lage, jisme 60000 rows hain. Jo program har ek value ke baad flush karta hai use lagbhag 110 se 130 ms lage. Reference ne, 1 string aur 1 write ke saath, lagbhag 10 se 20 ms liye. Pehle, 500000 one-digit values aur har ek ke baad `endl` ke saath, humne lagbhag 640 ms naape. Ye sab dheeme hain, par sab 1 second ki limit ke andar.

Java bhi waisa hi behave karta hai, bas zyada. Har value ke liye `System.out.print` aur har row ke baad `System.out.println` ne hamari sabse badi tables par lagbhag 340 se 450 ms liye, jabki `StringBuilder` aur `PrintWriter` wale reference ne lagbhag 90 se 150 ms. 500000 values ke saath ye lagbhag 1.8 s tha, 2 second ki limit ke bahut kareeb, par 1 MiB output cap yahan itna bada test allow nahi karta.

> **Note:** To ye problem dheemi printing pakadne ke liye time limit use nahi karta. Busy judge par "dheema" aur "bahut dheema" ke beech ka fark itna chauda nahi tha ki ek fair, baar-baar same verdict mile. Yahan har galat solution ek saaf wrong answer se fail hota hai. Phir bhi dheemi printing asli barbaadi hai: reference ke time ka 3 se 8 guna. Badi output limit wale problem par ye sach me time limit hai.

1 bada write itna sasta kyun hai? Screen, file ya judge ke pipe par likhna operating system karta hai. Har request, jise system call kehte hain, ki ek fixed keemat hai, chahe wo 1 byte le jaaye ya 64 KB. Buffered stream tumhara text memory me jama karta hai aur buffer bharne par 1 request karta hai. `endl` aur har value ke baad flush har baar request karwaate hain, isliye 60000 values 60000 requests ban jaati hain. Poori table 1 string me banana ek kadam aage jaata hai: program kul milakar bas kuch hi requests karta hai.

**C++.** Reference `a` aur `b` ko `vector<long long>` rakhta hai, isliye har product 64-bit hai. Ye 1 `string` me har cell ke liye lagbhag 14 bytes reserve karta hai, `' '` aur `'\n'` ke saath `to_string(v)` jodta hai, aur `ios::sync_with_stdio(false); cin.tie(nullptr);` ke baad use 1 `cout << out` se print karta hai.

**Java.** Reference `BufferedReader` aur `StringTokenizer` se padhta hai, `long[]` arrays rakhta hai, `append(v)` aur `append(' ')` ke saath 1 `StringBuilder` me jodta hai, aur aakhir me `flush()` ke saath ek `PrintWriter` se print karta hai. Bhoola hua `flush()` kuch bhi print nahi karta.

**Python.** Ye har row `" ".join(...)` se banata hai, rows ek list me rakhta hai, aur sab kuch 1 `sys.stdout.write` se likhta hai. Python integers kabhi overflow nahi hote.

**JavaScript.** Ek cell zyada se zyada 10^12 hai, 2^53 se neeche, isliye plain numbers exact guna hote hain. Rows ek baar judti hain aur ek baar likhi jaati hain.

**C.** Wahi plan `long long`, `sprintf` se bhare 1 bade buffer, aur 1 `fwrite` ke saath.

## Code likho

Agar plan saaf hai, to code chhota hai. Pehle sanity checks:

- Kya product 64 bits me compute hota hai, sirf wahan store nahi?
- Kya values ke beech theek 1 space aur har row ke baad theek 1 newline hai?
- Kya rows sizes aur columns prices hain?
- Kya separator ek `char` hai jo alag se append hota hai, kabhi kisi number me joda nahi jaata?
- Kya output ek baar bana aur ek baar print hua, `'\n'` ke saath aur bina `endl`?

[[code-tabs]]

C++ code har cell ke liye 2 `long long` values guna karta hai, unhe spaces aur newlines ke saath 1 string me jodta hai, aur string ek baar print karta hai. Java code yahi `long[]`, ek `StringBuilder` aur ek `PrintWriter` ke saath karta hai. Python version har row ki 1 judi hui string banata hai aur saari rows ek saath likhta hai.

## Jaancho aur seekho

Chalo code ko sample 1 par chalaate hain aur dekhte hain cells har row ko kaise bharte hain.

[[visual:chart-dry-run]]

Row 1 size 12 leti hai. Column 1 12 × 150 = 1800 deta hai, column 2 12 × 200 = 2400 deta hai, column 3 12 × 250 = 3000 deta hai, aur row line `1800 2400 3000` ban jaati hai. Row 2 size 30 leti hai aur 4500, 6000 aur 7500 deti hai. Table me 2 lines hain, har ek me 3 numbers, aur wo 1 baar me likhi jaati hai.

Dekho program kya kabhi nahi karta. Wo table ko numbers ke grid ki tarah kabhi nahi rakhta, aur kisi cell ko taiyaar hote hi print nahi karta. Har number turant text banta hai aur row me judta hai, har row output me judti hai, aur output program se bilkul aakhir me hi nikalta hai. Yahi order bade output ka poora template hai.

### Ghar par check karo

Bada output aankh se check karna mushkil hai, isliye machine ko ginne do. Ek bada test `big.txt` me save karo, phir chalao:

```
./main < big.txt > out.txt
wc -l out.txt
wc -c out.txt
head -c 300 out.txt
```

`wc -l` lines ginta hai: ye `n` hona chahiye. `wc -c` bytes ginta hai: 10^6 × 10^6 cells wali sabse badi table ke liye ye 840000 hai. `head -c 300` shuruaat dikhata hai, jahan `183224323032` jaisi chipki row ya ek negative number aasaani se dikh jaata hai. Time naapne ke liye `./main` ke aage `time` lagao. Ek baar `endl` ke saath aur ek baar `'\n'` ke saath try karo aur apni machine par fark dekho.

**Time complexity:** O(n × m). Har cell par 1 multiplication aur 1 number conversion hai.

**Space complexity:** Output string ke liye O(n × m), zyada se zyada lagbhag 840 KB, aur values ke liye O(n + m).

Dilchasp observations:

- **Product ka type uske factors ka type hai.** `int * int` ko `long long` me store karna bahut der hai.
- **Java me `char` ek number hai.** `v + ' '` arithmetic hai, `v + " "` text hai.
- **Checker trailing spaces maaf karta hai, par gaayab line breaks nahi.** Bharosa karne se pehle jaano ki tumhara judge kya maaf karta hai; bahut se judges yahi maaf karte hain, kuch nahi.
- **`endl` aur har value par print dheeme hain, par hamesha jaanleva nahi.** Yahan unki keemat reference time ka 3 se 8 guna thi aur phir bhi pass hue. Saaf aadat ki koi keemat nahi: ek baar banao, ek baar print karo.

Humne kaise test kiya:

- Brute force ne, `print(*row)` ke saath, har chhota test check kiya.
- 10^12 ke kareeb products, aur edge cases 46341 × 46340 aur 65536 × 32768 = 2^31, `int` multiplication ko pakadte hain.
- `n ≠ m` wali tables, jisme 1 row, 1 column, 60000 × 1 aur 1 × 60000 bhi hain, ulte loops aur gaayab row breaks pakadti hain.
- 13 digits ke 60000 cells wali tables sabse lamba output deti hain, 840000 bytes, 1 MiB cap se neeche.

Aam galtiyan:

- `int` values ke saath `long long v = a[i] * b[j];`.
- Java me `out.append(v + ' ')`, ya C++ me `cout << v + ' '`.
- Galat order me loops: bahar prices, andar sizes.
- Bilkul end me sirf 1 newline.
- Har value ya row ke baad `endl`, ya har value par `System.out.print`, jo dheema hai par yahan pass hua.

Is chapter ke related problems: `many-cases-template` (kai test cases ke liye ek template, har case par reset aur output ek baar me jodkar) aur `scattered-number-tokens` (lines me ajeeb jagahon par bikhre numbers, token reader se padhe gaye).

Interview follow-ups:

- **Agar har cell rupayon me 2 decimals ke saath print karna ho, jaise `18.00`?** Product ko paise me integer ki tarah rakho aur `v / 100`, ek dot, aur 2 digits ke saath `v % 100` print karo. `100.0` se divide karke `cout` se `double` print mat karo: default me ye sirf 6 significant digits dikhata hai, isliye bada value scientific notation me aata hai.
- **Agar table output limit se 10 guna badi ho sakti ho?** Tab wo print hi nahi ho sakti, aur task ko kuch chhota maangna chahiye, jaise har row ka sum ya har sawaal par 1 cell.
- **Agar memory tight ho aur 840 KB ki string bhi zyada ho?** Row by row ek buffered stream me print karo: har row ke liye `'\n'` ke saath 1 `cout << rowString`, phir bhi `endl` nahi. Buffer batching tumhare liye kar deta hai.
- **Agar judge ek strict checker se output compare kare jo trailing spaces maaf nahi karta?** Tab har space se pehle `if (j > 0)`, jaisa reference me hai, safe aadat hai. Iski koi keemat nahi aur ye har judge par chalti hai.

**Revision card:** badi table ke liye har cell 64 bits me compute karo (`long long` values, ya `1LL *`), values ke beech theek 1 `' '` aur har row ke baad 1 `'\n'` daalo, sab kuch 1 `string` ya `StringBuilder` me banao, aur ek baar print karo. Java me `v + ' '` kabhi mat likho. Hamara checker trailing spaces maaf karta hai, gaayab row breaks nahi.

**Product ko compute hone se pehle 64-bit banao, separator ko text ki tarah jodo, aur poori table 1 write me print karo.**
