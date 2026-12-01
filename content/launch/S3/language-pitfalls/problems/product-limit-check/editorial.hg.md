## Samasya

**Ek limit `L` aur `n` trades diye hain, har trade me ek price move `a` aur ek position `b`. Har us trade ke liye `YES` print karo jisme `a · b ≤ L` ho, baaki ke liye `NO`, aur phir print karo ki kitne trades ko `YES` mila.**

```
Input:
6 100
10 10
11 10
-50 3
-7 -20
0 2000000000
-4 -25

Output:
YES
NO
YES
NO
YES
YES
4
```

6 profits hain 100, 110, -150, 140, 0 aur 100. Limit 100 hai, to 100 chalega (barabar theek hai), 110 aur 140 nahi chalenge, aur -150 ka loss aur 0 limit se bahut neeche hain. 4 trades ko `YES` milta hai.

## Samasya samjho

Turant code par mat koodo. Pehle statement dheere padhte hain aur har zaroori baat nikaalte hain.

Statement ko tod kar dekho:

- **Profit ek product hai.** Har trade ke liye decide karna hai ki `a · b ≤ L` hai ya nahi. Bas itna: na sum, na sorting, na purane trades ki yaad.
- **Barabar allowed hai.** Test "zyaada se zyaada `L`" hai, isliye jo profit theek `L` ke barabar ho wo `YES` print karta hai.
- **Signs har jagah hain.** `a` negative ho sakta hai (price giri), `b` negative ho sakta hai (short sale), aur `L` khud bhi negative ho sakta hai. 2 negatives milkar positive profit banate hain: `-7 · -20 = 140`.
- **Aakhri line ek count hai.** `n` jawabon ke baad hum `YES` lines ki ginti print karte hain.

Hal pata nahi, par dhaancha pata hai:

```
read n and L -> for each trade: multiply, compare, print YES or NO -> print the count
```

Har trade par 1 multiplication aur 1 comparison. Poori mushkil "multiply" shabd me chhupi hai.

> **Note:** Ye chapter language ke jaalon ke baare me hai, algorithm ke nahi. Yahan ka algorithm 1 line me aa jaata hai. Saare lalchaane wale galat solutions ka idea sahi hai, phir bhi wo galat jawab print karte hain, kyunki koi number fit nahi hua, round ho gaya, ya galat tareeke se divide hua.

### Input ke sawaal

- `a` aur `b` kitne bade? **-2·10^9 se 2·10^9 tak.** 32-bit `int` -2147483648 se 2147483647 tak rakhta hai, to 1 value `int` me aa jaati hai, lagbhag 1.47·10^8 bach ke.
- `a · b` kitna bada? Size me 2·10^9 · 2·10^9 = 4·10^18 tak. Ye `int` range se bahut aage hai. 64-bit `long long` (C++) ya `long` (Java) 9223372036854775807 tak rakhta hai, lagbhag 9.22·10^18, to product fit hota hai, 2 guna se zyaada jagah bach ke.
- `L` kitna bada? **-4·10^18 se 4·10^18 tak.** Ise shuru se hi 64 bits chahiye.
- Kitne trades? **40000 tak.** Slow language bhi 40000 multiplications palak jhapakte kar leti hai. Yahan sawaal speed ka nahi hai; sahi hone ka hai.

### Output ke sawaal

- Kitni lines? **`n + 1`:** har trade ka 1 jawab, phir count.
- Kya count kabhi gayab hota hai? Nahi. Agar koi trade pass nahi hota, to aakhri line `0` hai.

Ab kaam pata hai. Chalo hal dhoondhte hain.

## Hal tak pahuncho

Chalo kuch chhote cases haath se hal karte hain, aur dekhte hain hamare haath kya karte hain.

**Example 1:** upar wala sample, `L = 100` ke saath → `YES`, `NO`, `YES`, `NO`, `YES`, `YES`, `4`.

**Kyun ye example?** Isme ek profit theek limit ke barabar hai (10 · 10 = 100), 1 usse thoda upar (110), ek negative profit, 2 negatives se bana ek positive profit (-7 · -20 = 140), aur sabse bade `b` se bana ek 0. Har sign ka case ek baar aata hai, aur saare numbers itne chhote hain ki dimaag me check ho jaayein.

**Example 2:** `L = 1000000000000000000` (yaani 10^18) aur trades `1000000000 1000000000`, `2000000000 1000000000`, `-2000000000 2000000000` aur `100000 100000` → `YES`, `NO`, `YES`, `YES`, `3`.

**Kyun ye example?** Har ek number `int` me aata hai, par yahan ka har product nahi aata. 10^9 · 10^9 = 10^18 theek limit hai, 2·10^9 · 10^9 = 2·10^18 usse upar hai, aur -2·10^9 · 2·10^9 = -4·10^18 wo sabse chhota product hai jo constraints allow karte hain. 100000 · 100000 = 10^10 bhi 32 bits me fit nahi hota.

**Example 3:** `L = 3999999996000000000` aur trades `1999999999 1999999999`, `-1999999999 -1999999999`, `1999999999 -1999999999` aur `2000000000 1999999998` → `NO`, `NO`, `YES`, `YES`, `2`.

**Kyun ye example?** 1999999999 · 1999999999 = 3999999996000000001. Ye `L + 1` hai: limit se theek 1 upar. Aur 2000000000 · 1999999998 = 3999999996000000000, theek `L`. 2 products sirf aakhri digit me alag hain, isliye koi bhi "lagbhag exact" tareeka inhe alag nahi pehchaan sakta.

Hamare haathon ne kya kiya? Har trade ke liye humne 2 numbers ko exact multiply kiya, har digit ke saath, aur sign sahi rakha. Phir `L` se milaaya. Hume kuch clever nahi chahiye tha. Bas har digit sahi chahiye tha.

Observations:

- Ek trade ka jawab sirf us trade aur `L` par depend karta hai. Har line independent hai.
- Worst case me product ko 63 bits plus ek sign chahiye, aur 64-bit integers ke paas theek itna hai.
- Comparison exact hona chahiye. "`L` ke kareeb" kaafi nahi hai, kyunki 1 ka fark jawab badal deta hai.

### Brute force

Chalo pehle kuch aisa likhte hain jiske sahi hone par hume poora bharosa ho, bina kisi fixed-size type par bharosa kiye. Hum multiplication school wale tareeke se karte hain, digit by digit, `|a|` aur `|b|` ki decimal strings par, aur phir sign theek karte hain.

```
for each trade (a, b):
    p = schoolbook product of the digits of |a| and |b|
    if a and b have different signs: p = -p
    print YES if p <= L else NO
print the number of YES
```

Ye saaf taur par sahi hai: ye wahi multiplication hai jo tumne school me seekha, aur Python integers koi bhi size rakhte hain. Ye har trade par lagbhag 10 · 10 = 100 chhote steps karta hai, jo Python me slow hai par chhote tests ke liye theek hai. Hum ise independent checker ki tarah rakhte hain: agar 64-bit solution aur digit-by-digit solution hazaaron chhote tests par match karein, to hum 64-bit wale par bharosa karte hain.

### Optimal

Plan khud definition hai, bas aise type me jo kaafi chauda ho:

```
read n and L as 64-bit integers
yes = 0
for each trade:
    read a and b as 64-bit integers
    p = a * b              (a 64-bit multiply)
    if p <= L: print YES and add 1 to yes
    else:      print NO
print yes
```

Ye sahi kyun hai? Hume sirf ye prove karna hai ki `a * b` kabhi overflow nahi karta. Product ka size `|a| · |b| ≤ 2·10^9 · 2·10^9 = 4·10^18` hai. Sabse badi 64-bit value 2^63 - 1 = 9223372036854775807 hai, 9.2·10^18 se zyaada. To har product fit hota hai, aur 64-bit result exact product hai. 2 exact 64-bit integers ka comparison exact hai. Har trade O(1) kaam hai.

Itna simple lagta hai ki galat ho hi nahi sakta. Chalo dekhte hain ye kaise galat hota hai.

**Jaal 1: product `int` me banta hai.** Ek Java programmer statement padhta hai, dekhta hai "`a` aur `b` `int` me aate hain", aur likhta hai:

```
int a = Integer.parseInt(next());
int b = Integer.parseInt(next());
long p = a * b;
```

Variable `p` ek `long` hai, isliye safe lagta hai. **Lekin ye galat jawab deta hai!** Example 2 par ye program trade `2000000000 1000000000` ke liye `YES` print karta hai. Java (aur C++) ka rule hai ki `a * b` ka type sirf `a` aur `b` ke types par depend karta hai. Dono `int` hain, isliye multiplication 32 bits me chalta hai. Asli product, 2·10^18, apne sabse neeche ke 32 bits tak kat jaata hai, aur wo wrapped number, 1321730048, `long` me copy hota hai. Phir 1321730048 ≤ 10^18 true hai, isliye program `YES` kehta hai. Left side ka `long` bahut der se aata hai: value pahunchne se pehle hi nuksaan ho chuka hai.

C++ me bhi `int a, b; long long p = a * b;` ke saath yahi hota hai. Hamari machine par GCC ne bhi 1321730048 print kiya. C++ me ye wrap se bhi bura hai: signed overflow undefined behaviour hai, isliye compiler maan sakta hai ki ye kabhi nahi hota aur kuch bhi bana sakta hai. `-fsanitize=undefined` ke saath build karne par program rukkar kehta hai `runtime error: signed integer overflow: 2000000000 * 1000000000 cannot be represented in type 'int'`. `-Wall -Wextra` ke saath build karne par usne kuch nahi kaha: compiler compile time par nahi jaan sakta ki tum kya padhoge.

Fix hai multiplication se pehle 1 side ko chauda karna, baad me nahi: C++ me `1LL * a * b`, Java me `(long) a * b`. Brackets ka dhyaan rakho: `(long) (a * b)` multiply ke baad chauda karta hai aur pehle jitna hi toota hua hai. Sabse aasaan: `a` aur `b` ko seedha `long long` / `long` me padho, jaise hamare references karte hain. Phir overflow karne ke liye koi `int` bacha hi nahi.

> **Note:** Inputs ka size type decide nahi karta; results ka size karta hai. Yahan har input `int` me aata hai, phir bhi lagbhag har product nahi aata. Type chunne se pehle wo sabse badi value likho jo koi bhi expression pahunch sakta hai, sirf wo nahi jo tum padhte ho.

**Jaal 2: product `double` me banta hai.** Kisi aur ko yaad hai ki `double` lagbhag 1.8·10^308 tak jaata hai, to "ye overflow nahi ho sakta". Wo `double p = (double) a * b;` likhta hai aur `p <= L` compare karta hai. **Lekin ye galat jawab deta hai!** Example 3 par ye `NO`, `NO`, `YES`, `YES`, `2` ki jagah `YES`, `YES`, `YES`, `YES`, `4` print karta hai.

`double` ki range bahut badi hai par precision sirf 53 bits ki: lagbhag 15 se 16 sahi decimal digits. Hamare products me 19 digits hain. 4·10^18 ke paas 2 padosi `double` values 512 ke fark par hain. To 3999999996000000001 store nahi ho sakta. Ye us sabse paas wali value par round hota hai jo `double` rakh sakta hai, yaani 3999999996000000000, theek `L`. Phir comparison `p <= L` (jahan `L` bhi `double` ban jaata hai) 2 barabar numbers dekhta hai aur `YES` kehta hai. Sahi jawab `NO` hai: profit limit se 1 paisa upar hai.

Ise epsilon se fix nahi kar sakte. Epsilon 2 kareeb numbers ko barabar gin leta hai, aur yahan hume ulta chahiye: hume 1 ka fark dekhna hai. Ek hi fix hai exact integer arithmetic. `double` ko un cheezon ke liye rakho jo sach me fractions hain, aur wahan bhi dhyaan se compare karo.

**Jaal 3: multiply ki jagah divide.** Teesre programmer ne suna hai ki divide karke overflow se bach sakte hain: `a * b <= L` ki jagah `a <= L / b` test karo (aur `b = 0` alag se). **Lekin ye galat jawab deta hai!** Example 1 par trade `-7 -20` `YES` print karta hai. Dekhte hain kyun. `L / b = 100 / -20 = -5`, aur `-7 <= -5` true hai. Par profit 140 hai, 100 se upar. Inequality ki dono sides ko negative number se divide karne par wo palat jaati hai, aur code use nahi palatta.

`b > 0` ke saath bhi ek doosri problem hai. C++ aur Java integer division ko 0 ki taraf round karte hain. `L = -7` aur `b = 2` ke liye asli quotient -3.5 hai, aur code ko -3 milta hai, jo upar ki taraf rounding hai, neeche ki taraf nahi. Phir `a = -3` test `-3 <= -3` pass kar leta hai, jabki asli profit -6, -7 se upar hai. Division wali trick floor division aur `b` ke har sign ke liye ek case ke saath sahi ki ja sakti hai, par wo sahi karne ke liye 4 cases hain, jabki 64-bit multiplication ki 1 line bas fit ho jaati hai.

> **Note:** "Overflow se bachne ke liye divide karo" ek asli technique hai, par ise tabhi use karo jab product sach me 64 bits me fit na ho. Jab fit hota hai, to 64 bits me multiply karna chhota hai aur usme koi sign cases nahi.

**C++.** `a`, `b` aur `L` ko `long long` me padho. `cin >> a` negative numbers bina kisi extra kaam ke padhta hai. Phir product `a * b` ek 64-bit multiply hai. Output 1 `string` me banao aur `ios::sync_with_stdio(false)` aur `cin.tie(nullptr)` ke baad ek baar print karo.

**Java.** `BufferedReader` aur `StringTokenizer` se padho, `Long.parseLong` se parse karo, aur 2 `long` multiply karo. Agar kabhi chaho ki Java wrap karne ki jagah ruk jaaye, to `Math.multiplyExact(a, b)` overflow par exception phenkta hai. 2 `int` ke saath hamari machine par ye `java.lang.ArithmeticException: integer overflow` ke saath ruka, jo ek chupchaap galat jawab ko ek zor ke crash me badal deta hai jise tum dhoondh sakte ho.

**Python.** `int(a) * int(b)` kisi bhi size ke liye exact hai. Python me yahan overflow ka jaal nahi hai. Sirf double wala jaal bachta hai: `float(a) * b` bilkul C++ ki tarah round hoga.

**JavaScript.** Plain `number` ek `double` hai, to usme jaal 2 pehle se bana hai: 1999999999 · 1999999999 3999999996000000000 print hoga. Values ko `BigInt` me padho aur 2 `BigInt` compare karo.

**C.** `scanf` me `%lld` ke saath `long long`, bilkul C++ ki tarah.

## Code likho

Agar plan saaf hai, to code chhota hai. Pehle sanity checks:

- Kya `a`, `b` aur `L` multiplication se pehle 64-bit hain, baad me nahi?
- Kya test `<=` hai, taaki `L` ke barabar profit `YES` print kare?
- Kya input se jawab tak ke raaste me kahin bhi `double` nahi hai?
- Kya count apni aakhri line par print hota hai, tab bhi jab wo `0` ho?
- JavaScript: kya values `BigInt` hain?

[[code-tabs]]

C++ code har number `long long` me padhta hai, isliye `a * b` ek 64-bit multiply hai jo hamesha fit hota hai. Ye `YES` ya `NO` ko 1 output string me jodta hai aur `YES` lines ginta hai. Java code `long` aur `StringBuilder` ke saath yahi karta hai. Python code ko types ki koi fikr nahi chahiye.

## Jaancho aur seekho

Chalo code ko sample 1 par chalaate hain aur dekhte hain har product limit se kaise milta hai.

[[visual:limit-dry-run]]

Trade 1 hai 10 · 10 = 100. Ye limit ke barabar hai, isliye `YES`, aur count 1. Trade 2 hai 11 · 10 = 110, 100 se upar: `NO`. Trade 3 hai -50 · 3 = -150, ek loss, limit se bahut neeche: `YES`, count 2. Trade 4 hai -7 · -20 = 140: 2 negatives ek positive banate hain, 100 se upar, isliye `NO`. Trade 5 hai 0 · 2000000000 = 0: `YES`, count 3. Trade 6 hai -4 · -25 = 100, phir barabar: `YES`, count 4. Aakhri line 4 print karti hai.

### Apni machine par kaise pakdo

`int` wala jaal chhote tests par chhup jaata hai. Sample 1 usse pass ho jaata hai. To jaan-boojhkar sabse badi values se test karo: ek file banao `1 0` aur `65536 65536` ke saath. Asli product 4294967296 hai, 0 se upar, to jawab `NO` hai aur count `0`. `int a, b` ke saath product 65536 · 65536 = 2^32 wrap hokar theek 0 ban jaata hai, aur program `YES` print karta hai. Phir apna C++ program `g++ -fsanitize=undefined` se build karo aur bade tests chalao: ye pehle overflow ki line aur uske 2 numbers bata deta hai. Java me, testing ke dauraan `a * b` ko `Math.multiplyExact(a, b)` se badalna ek jaldi wala check hai.

`double` wale jaal ke liye test ko limit ko kuch units ke andar hit karna chahiye, jaise Example 3 me. Random test lagbhag kabhi aisa nahi karta, isliye hamare tests me `L + 1`, `L + 2`, se `L + 20` tak ke products hain.

**Time complexity:** O(n). Har trade 1 multiplication aur 1 comparison hai.

**Space complexity:** output ke alaawa O(1). Trades store nahi hote; output O(n) characters ka hai.

Dilchasp observations:

- **`a * b` ka type `a` aur `b` decide karte hain, wo variable nahi jo use leta hai.** Ye ek rule `long long p = a * b` ko samjha deta hai.
- **`double` range ke badle precision deta hai.** Yahan ye kabhi overflow nahi karta, phir bhi galat hai, kyunki ye 19-digit number ke sirf lagbhag 16 digits rakhta hai.
- **Har jaal ko sahi test chahiye.** `int` wala version zyaadatar bade tests par fail hota hai. `double` wala tabhi fail hota hai jab koi product `L` se 512 ke andar ho. Division wala tabhi fail hota hai jab koi sign ya rounding maayne rakhe. Har ek ko apni tarah ka test chahiye.

Humne ise kaise test kiya:

- Digit-by-digit brute force ne har chhota test check kiya.
- `|a|, |b| ≥ 1.9·10^9` wale tests `int` product ko pakadte hain.
- `L` ko kisi product se theek neeche, 1 se 20 tak, rakhne wale tests `double` product ko pakadte hain.
- Kai negative `b` aur negative `L` wale tests division trick ko pakadte hain.
- Edge tests kone use karte hain: theek `4·10^18` aur `-4·10^18` ke products, 46341 · 46341 jo 2147483647 se thoda upar hai, aur 65536 · 65536 jo wrap hokar theek 0 banta hai.

Aam galtiyan:

- `int a, b` ke saath `long long p = a * b` (ya Java me `long p = a * b`).
- `(long) a * b` ki jagah `(long) (a * b)`.
- `double` me compare karna, ya numbers ko "safe rehne ke liye" `double` me padhna.
- Negative `b` aur division ki rounding sambhaale bina `a <= L / b`.
- `<=` ki jagah `<` use karna, jo `L` ke theek barabar profit par fail hota hai.

Is chapter ke related problems: `cents-not-floats` (paisa `double` ki jagah integers me) aur `abs-of-minimum` (wo 1 value jiska size apne hi type me fit nahi hota).

Interview follow-ups:

- **Agar `|a|` aur `|b|` 10^10 tak ja sakein, to product 10^20 tak jaaye?** Ab ye 64 bits me fit nahi hota. C++ me product ke liye `__int128` use karo: `(__int128) a * b <= L`. Java me upar ke 64 bits ke liye `Math.multiplyHigh(a, b)` use karo, ya `BigInteger`. Ya division trick use karo, par sahi tareeke se: `b > 0` ke liye test `a <= floor(L / b)` hai, aur `b < 0` ke liye wo palatkar `a >= ceil(L / b)` ho jaata hai.
- **Agar product bhi print karna ho?** Wahi 64-bit value seedha print hoti hai; wo exact hai.
- **Agar sirf jaanna ho ki product 64 bits me overflow karta hai ya nahi?** C++ me `__builtin_mul_overflow(a, b, &p)` overflow par true return karta hai. Java me `Math.multiplyExact` exception phenkta hai.

**Revision card:** jab 2 values 10^5 ya usse zyaada tak ja sakein, to unka product `int` me fit nahi hota. Multiply karne se pehle chauda karo: `long long` / `long` me padho, ya `1LL * a * b` / `(long) a * b` likho. Bade integers ko kabhi `double` me compare mat karo: 4·10^18 ke paas padosi doubles 512 ke fark par hain. Divide tabhi karo jab product sach me fit na ho, aur tab signs sambhaalo.

**Compare karne se pehle product 64 bits me banao: `a * b` ka type `a` aur `b` decide karte hain, left wala variable nahi.**
