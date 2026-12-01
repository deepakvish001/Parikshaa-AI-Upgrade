## Samasya

**`t` lines diye hain, har ek non-negative integers se bani jo `+`, `-` aur `*` se kitne bhi spaces ke saath jude hain; har line ki value print karo: har `*` pehle, phir `+` aur `-` left se right.**

```
Input:
2
3*45 + 2*120 - 50
7-2*5

Output:
325
-3
```

Pehle bill me `+` aur `-` se jude 3 hisse hain: `3*45 = 135`, `2*120 = 240` aur `50`. To total `135 + 240 - 50 = 325` hai. Doosre bill me koi space nahi; `2*5 = 10` pehle hota hai, aur `7 - 10 = -3`.

## Samasya samjho

Ye ek chhota **parser** hai. Input text hai, aur jawab us text me chhupa ek number hai. Code se pehle, chalo hisson ke naam rakhte hain.

- **Number** digits ka ek run hai, jaise `120`. Wo akele kabhi negative nahi hota, aur uske andar space nahi hota.
- **Operator** `+`, `-` ya `*` hai.
- **Term** `*` se jude numbers ka run hai, jaise `2*120` ya `7`. Term wahan khatam hota hai jahan `+` ya `-` aaye, ya line khatam ho.
- **Spaces** hisson ke beech kahin bhi ho sakte hain, kitne bhi, zero bhi, aur line ke shuru aur ant me bhi. Unka koi matlab nahi.

In naamon ke saath statement ka niyam aasaan ho jaata hai: **line ki value uske terms ka jod hai, har term apne aage wale sign ke saath.** Pehle term ka sign `+` hai. Ye raha Sample 3, `10 - 2 * 3 * 4 + 6 * 0 + 1`, terms me kata hua:

| term | sign | value |
|---|---|---|
| `10` | + | 10 |
| `2 * 3 * 4` | - | 24 |
| `6 * 0` | + | 0 |
| `1` | + | 1 |

Total `10 - 24 + 0 + 1 = -13` hai.

**Term hi sahi unit kyun hai?** Kyunki `*` `+` aur `-` se zyada kas ke judta hai. `10 - 2 * 3` me `2` pehle product `2 * 3` ka hissa hai, aur tabhi wo product ghataya jaata hai. To `-` sign poore term `2 * 3 = 6` par lagta hai, sirf `2` par nahi. Jab har term multiply ho jaata hai, sirf `+` aur `-` bachte hain, aur wo left se right hote hain, jo terms ko unke sign ke saath jodne jaisa hi hai.

> **Note:** Term ko bill ki ek item line samjho: "120 ke 2 packet" 1 term hai. Item lines ke beech ke `+` aur `-` tay karte hain ki line bill me judti hai ya usse kat-ti hai. Ye tasveer batati hai ki `*` pehle kyun hota hai, bina koi niyam ratte.

Hal ka dhaancha, hal jaane se pehle:

```
read t -> for each of the t lines: read the whole line -> walk it once, left to right -> print 1 number
```

### Input ke sawaal

- Lines kaise di hain? **Har line me 1 bill, aur line me spaces ho sakte hain.** To humein poori lines padhni hain: C++ me `getline`, Java me `readLine`, Python aur JavaScript me input ko `\n` par todna. `cin >> s` se words padhna pehle space par ruk jaayega.
- Kaun se characters aa sakte hain? **Sirf digits, `+`, `-`, `*` aur spaces.** Koi bracket nahi, letter nahi, decimal point nahi.
- Kya line `-` se shuru ho sakti hai? **Nahi.** Line number se shuru hoti hai (spaces ke baad), aur numbers aur operators baari baari aate hain.
- Number kitna bada? **0 se `10^9` tak,** bina leading zeros.
- Line kitni lambi? **`6 · 10^5` characters tak,** aur saari lines milkar bhi utne hi.

### Output ke sawaal

- Kitni lines? **`t`, har bill line ka 1 total.**
- Kya total negative ho sakta hai? **Haan,** jaise `7-2*5 = -3`. Ye 0 bhi ho sakta hai.
- Total kitna bada ho sakta hai? Ek term `10^18` jitna bada ho sakta hai, jaise `10^9 * 10^9`. Ek line ke saare terms, bina sign, milkar zyada se zyada `4 · 10^18` hain, to har running sum `-4 · 10^18` aur `4 · 10^18` ke beech rehta hai. 64-bit integer lagbhag `9.2 · 10^18` tak rakhta hai, to **64 bits kaafi hain, aur 32 bits nahi:** C++ me `long long`, Java me `long`. JavaScript ko `BigInt` chahiye, kyunki uske saadhe numbers sirf `2^53` tak exact hain, lagbhag `9 · 10^15`.

Ab task pata hai. Chalo hal dhoondhte hain.

## Hal tak pahuncho

Chalo kuch bills haath se nikaalte hain.

**Example 1:** Sample 1, `3*45 + 2*120 - 50` → `325`, aur `7-2*5` → `-3`.

**Kyun ye example?** Pehla bill aam shape ka hai: products jude aur ek chhoot ghatai, spaces sirf `+` aur `-` ke aas paas. Doosre bill me koi space nahi aur total negative hai, aur uska `-` sign poore product `2*5` ka hai.

**Example 2:** Sample 2, `1000000000*1000000000` → `1000000000000000000`, aur `  4 + 5 *0* 1000000000 - 0  ` → `4`.

**Kyun ye example?** Pehli line `10^18` ka akela term hai, 32-bit `int` ke liye bahut bada. Doosri line spaces se shuru aur khatam hoti hai, andar spaces asmaan hain, aur ek term me 0 hai, jo poore term ko 0 bana deta hai chahe wo aur kuch bhi multiply kare.

**Example 3:** Sample 3, `10 - 2 * 3 * 4 + 6 * 0 + 1` → `-13`.

**Kyun ye example?** Isme 2 multiplications wala term hai, aur ye aise bana hai ki basic calculator ki tarah sakhti se left se right chalna alag number deta hai: `((10 - 2) * 3 * 4 + 6) * 0 + 1 = 1`.

**Example 4:** `1-2-3-4` → `-8`.

**Kyun ye example?** Ye check karta hai ki `-` left se right hota hai: `((1 - 2) - 3) - 4 = -8`. Jo `1 - (2 - 3 - 4)` padhta hai use alag jawab milta hai. Terms aur signs ke saath ye bas `1 - 2 - 3 - 4` hai, bina kisi shak ke.

Chalo `3*45 + 2*120 - 50` ke index 0 se shuru karke haath se chalte hain, 2 numbers rakhte hue: pehle se poore hue terms ka **total**, aur jo **term** ban raha hai.

- `3`: pehla number. Term `3` hai. Total `0` hai.
- `*`, phir `45`: term abhi ban raha hai; wo `3 * 45 = 135` ban jaata hai.
- spaces: skip.
- `+`, phir `2`: `+` ka matlab term `135` poora hua. Use total me jodo: `0 + 135 = 135`. Naya term `2` se shuru hota hai.
- `*`, phir `120`: term `2 * 120 = 240` ban jaata hai.
- `-`, phir `50`: term `240` poora hua; total `135 + 240 = 375` ban jaata hai. Naya term `-50` se shuru hota hai, kyunki uska sign `-` hai.
- line ka ant: aakhri term bhi poora hua. Jawab `375 + (-50) = 325` hai.

Observations:

- **2 numbers kaafi hain.** Poore hue terms ka total aur abhi ka term apne sign ke saath. Humein kabhi peeche dekhne ki zaroorat nahi.
- **Sign term ka hai, aur hum use term ke andar hi rakhte hain.** Term ko `50` ki jagah `-50` se shuru karne ka matlab hai ki baad ke `*` sign sahi rakhte hain: `7-2*5` me term `-2` se shuru hota hai aur `-2 * 5 = -10` banta hai.
- **Term agle `+` ya `-` se, ya line ke ant se poora hota hai.** Line ka ant bhoolna classic bug hai: aakhri term kabhi total tak nahi pahunchta.
- **Spaces kuch nahi karte.** Wo jahan bhi hon unhe skip karo.

**Pehle ek galat mod.** Sabse jaldi wala code ek number padhta hai, phir operator, phir number, aur har operator ko dikhte hi laga deta hai, pocket calculator ki tarah. `3*45 + 2*120 - 50` par ye `3 * 45 = 135`, phir `135 + 2 = 137`, phir `137 * 120 = 16440`, phir `16440 - 50 = 16390` nikaalta hai. **Par ye galat jawab deta hai!** Jawab 325 hai. `2*120` ka `*` us `+` se pehle hona chahiye jo use 135 se jodta hai. **Seekh: zyada priority wala operator tumhe intezaar karwa sakta hai. Adhoore term ko poore total se alag rakho, aur term ko tabhi jodo jab kam priority wala operator (ya ant) aaye.**

**Doosra galat mod.** Koi logic sahi rakhta hai par har bill C++ me `cin >> s` se, ya Java me `in.next()` se padhta hai, kyunki wo hamesha input aise hi padhta hai. `3*45 + 2*120 - 50` par pehla read sirf `3*45` deta hai, agla read (jo agle bill ke liye tha) `+` deta hai, aur aise hi. **Par ye galat jawab deta hai!** Pehla print hua total 135 hai, aur baad ki har line khisak jaati hai. **Seekh: jab line me spaces ho sakte hain, poori line padho. Token reading har space ko item ka ant maanti hai.** Yahi jaal Python ke `input().split()` me chhupa hai agar tum line tod kar laparwaahi se dobara jodo; yahan hum line jaisi hai waisi padhte hain aur chalte hue spaces skip karte hain.

### Brute force

Ek natural pehla version school ka niyam shabdash maanta hai: pehle saare multiplications, phir jod aur ghata.

```
cut the line into nums = [n0, n1, ...] and ops = [o1, o2, ...]
while some op is '*':
    p = position of the first '*'
    nums[p] = nums[p] * nums[p + 1]
    erase nums[p + 1] and ops[p]
total = nums[0]
for each remaining op and its number: add or subtract
```

Ye saaf taur par sahi hai: har step `a * b` ko uski value se badalta hai, jo line ki value nahi badalta, aur jab koi `*` nahi bachta, sirf `+` aur `-` bachte hain, left se right.

Ye kitna slow hai? `vector` (ya `ArrayList`, ya Python list) ke beech se erase karna uske baad ke har element ko 1 jagah left khiskaata hai. Agar line me `m` numbers hain aur zyadatar operators `*` hain, to har erase `m` tak elements khiskaata hai, aur lagbhag `m` erases hain: lagbhag `m² / 2` moves. Hamari sabse lambi line `1*1*1*...*1` hai jisme `m = 3 · 10^5` numbers hain, to lagbhag `4.5 · 10^10` moves. C++ version us par 1 second limit ke saamne 10 seconds se zyada chalta hai. Har multiplication ke baad string dobara banana bhi isi wajah se utna hi slow hai. Chhoti lines ke liye ye achha checker hai.

Barbaadi kahan hai? Pehla `*` hone ke baad, usi term ke agle `*` ke liye sirf uska result maayne rakhta hai. Uske baad ka sab erase karke khiskaana aisa kaam hai jiski aakhri jawab ko kabhi zaroorat nahi thi. Hum multiplication **ek variable me** kar sakte hain, number padhte hi, aur baaki line ko kabhi chhoona nahi.

### Optimal

Line par ek baar, left se right, 3 variables ke saath chalo:

- `total`: pehle se poore hue terms ka jod, unke signs ke saath.
- `term`: jo term ban raha hai, apne sign ke saath.
- `op`: aakhri dekha operator, jo agle number se theek pehle hai.

`total = 0`, `term = 0` aur `op = '+'` se shuru karo. `op = '+'` aur `term = 0` se shuru karna aisa hai jaise line `0 +` se shuru hoti ho, jo uski value nahi badalta, aur iska matlab hai ki pehle number ko koi khaas case nahi chahiye.

Har character ke liye:

- **space**: skip karo.
- **operator**: use `op` me yaad rakho.
- **digit**: poora number `x` padho (digits padhte raho, `x = x * 10 + digit`). Phir:
  - agar `op` `*` hai: `term = term * x`. Term badhta hai.
  - agar `op` `+` hai: `total += term`, phir `term = x`. Purana term poora, naya shuru.
  - agar `op` `-` hai: `total += term`, phir `term = -x`.

Line ke ant me aakhri term bhi poora hota hai: jawab `total + term` hai.

Chalo Sample 3, `10 - 2 * 3 * 4 + 6 * 0 + 1`, chalate hain:

| padha | usse pehle op | kaam | term | total |
|---|---|---|---|---|
| 10 | + (shuru) | naya term | 10 | 0 |
| 2 | - | 10 band, naya term -2 | -2 | 10 |
| 3 | * | multiply | -6 | 10 |
| 4 | * | multiply | -24 | 10 |
| 6 | + | -24 band, naya term 6 | 6 | -14 |
| 0 | * | multiply | 0 | -14 |
| 1 | + | 0 band, naya term 1 | 1 | -14 |

Ant me: `total + term = -14 + 1 = -13`. Ye match karta hai.

Ab ajeeb spaces wali line, Sample 2 ki `  4 + 5 *0* 1000000000 - 0  `. Shuru ke 2 spaces skip hote hain. `4` pehla term shuru karta hai. Space, `+` aur agla space: space skip, `+` `op` me jaata hai, space skip. `5` term 4 ko band karta hai (total 4) aur term 5 shuru karta hai. Space skip, `*` yaad, `0` uske theek baad bina space aata hai aur term ko `5 * 0 = 0` banata hai. Agla `*` left wale `0` se chipka hai; wo yaad hota hai, space skip, aur `1000000000` term ko `0 * 10^9 = 0` banata hai. Phir `-` aur `0` term 0 ko band karte hain (total abhi bhi 4) aur term `-0 = 0` shuru karte hain. Ant ke 2 spaces skip hote hain, aur jawab `4 + 0 = 4` hai. Code ki 1 bhi line ko nahi jaanna pada ki spaces kahan the: walk ek baar me 1 character dekhta hai, aur space bas kuch nahi karta.

**Seedha `eval` kyun nahi?** Python aur JavaScript `3*45 + 2*120 - 50` jaisi string ko built-in `eval` se nikaal sakte hain. Contest me ye lubhata hai, par yahan iski 3 dikkatein hain. Pehli, `3 · 10^5` numbers ki line ek bahut gehre nested tree me parse hoti hai, aur Python ka compiler us size se bahut pehle recursion error se ruk jaata hai. Doosri, JavaScript ka `eval` saadhe numbers use karta hai, to `10^9 * 10^9` apne aakhri digits kho deta hai. Teesri, asli software me kisi aur ke type kiye text par `eval` wo sab chala deta hai jo text kehta hai, jo security ka chhed hai. Aur interview me sawaal ka point hi parsing hai. Running term wala walk chhota, tez aur safe hai.

**C++.**

```cpp
long long evaluate(const string& s) {
    long long total = 0, term = 0;
    char op = '+';
    size_t i = 0, n = s.size();
    while (i < n) {
        char c = s[i];
        if (c == ' ') {
            i++;
        } else if (c >= '0' && c <= '9') {
            long long x = 0;
            while (i < n && s[i] >= '0' && s[i] <= '9') {
                x = x * 10 + (s[i] - '0');
                i++;
            }
            if (op == '*') {
                term = term * x;
            } else {
                total += term;
                term = (op == '+') ? x : -x;
            }
        } else {
            op = c;
            i++;
        }
    }
    return total + term;
}
```

Lines `getline(cin, line)` se padhi jaati hain. Pehli line, `t`, bhi `getline` se padhi jaati hai aur `stoi` se number banti hai: `cin >> t` ko `getline` ke saath milana `t` ke baad ki newline stream me chhod deta hai, aur pehla `getline` khaali line lautata. Har variable jo term rakh sakta hai `long long` hai. Hum har number ke liye `stoll` call karne ki jagah digits khud parse karte hain, jo har number ke liye substring banane se bachata hai, aur numbers zyada se zyada `10^9` hain, to `x` kabhi overflow nahi hota.

**Java.**

```java
static long evaluate(String s) {
    long total = 0, term = 0;
    char op = '+';
    int i = 0, n = s.length();
    while (i < n) {
        char c = s.charAt(i);
        if (c == ' ') {
            i++;
        } else if (c >= '0' && c <= '9') {
            long x = 0;
            while (i < n && s.charAt(i) >= '0' && s.charAt(i) <= '9') {
                x = x * 10 + (s.charAt(i) - '0');
                i++;
            }
            if (op == '*') {
                term = term * x;
            } else {
                total += term;
                term = (op == '+') ? x : -x;
            }
        } else {
            op = c;
            i++;
        }
    }
    return total + term;
}
```

Java har bill `BufferedReader.readLine()` se padhta hai, jo poori line uske spaces ke saath lautata hai. `String` immutable hai, par hum use sirf `charAt` se padhte hain, to kuch copy nahi hota. Java me `int` overflow crash nahi karta: `int` me `1000000000 * 1000000000` chupchap `-1486618624` deta hai. Isiliye `term`, `total` aur `x` shuru se `long` hain.

**Ye sahi kyun hai?** Kisi bhi pal, `total` poore hue terms ka unke signs ke saath jod hai, aur `term` abhi ke term me ab tak padhe numbers ka product hai, term ke sign ke saath. `*` humein term ke andar rakhta hai, to hum multiply karte hain. `+` ya `-` term khatam karta hai, to hum use `total` me jodte hain aur agla term uske apne sign ke saath shuru karte hain. Signed term ko multiply karna sign sahi rakhta hai, kyunki `(-a) * b = -(a * b)`. Ant me `total + term` saare terms ka unke signs ke saath jod hai, jo line ki value hai.

**Term ke andar overflow ka kya?** Statement vaada karta hai ki term ke nonzero numbers ka product zyada se zyada `10^18` hai. Term ka har aadha product ya to 0 hai (jab 0 multiply ho chuka) ya un nonzero numbers me se kuch ka product, sab kam se kam 1, to wo bhi zyada se zyada `10^18` hai. Total aise terms ka jod hai jinke size milkar zyada se zyada `4 · 10^18` hain, to har aadha total bhi 64-bit range ke andar rehta hai.

**Complexity boxes.** Brute force worst case me har line par O(m²) hai. Kya humein stack chahiye, jaise brackets wale expressions nikaalne ke aam tareeke me? Nahi: sirf 2 priority levels aur bina brackets ke, stack me kabhi 1 poori value aur 1 adhoore term se zyada nahi hota, to 2 variables uski jagah le lete hain. Har character constant baar dekha jaata hai, to walk O(line ki lambai) hai, aur line padhne se behtar nahi kar sakte.

## Code likho

Agar running term saaf hai, to code chhota hai. Pehle sanity checks:

- Kya har bill **poori line** ki tarah padha jaata hai, spaces ke saath?
- Kya pehli line, `t`, aise padhi jaati hai ki peeche khaali line na chhute?
- Kya `op` `+` se aur `term` `0` se shuru hota hai, taaki pehle number ko khaas case na chahiye?
- Kya `-` naya term `-x` se shuru karta hai, taaki baad ke `*` sign rakhen?
- Kya ant me aakhri term joda jaata hai, `total + term`?
- Kya `term`, `total` aur `x` 64-bit hain (JavaScript me `BigInt`)?
- Kya line ke ant ka sambhavit `\r` ignore hota hai? Hamara walk C me use skip karta hai, aur C++ aur Python use hata dete hain.

**Padhne ke baare me.** Saari lines milkar zyada se zyada `6 · 10^5` characters hain, to har bhasha me line by line padhna tez hai. C me `fgets`, `6 · 10^5` se thode lambe buffer ke saath, ek baar me 1 line padhta hai. Python me `sys.stdin.read().split("\n")` saari lines ek saath deta hai; humein sirf `"\n"` par todna hai, saare whitespace par nahi, warna line ke andar ke spaces use tod dete.

**Python me walk ke baare me.** `6 · 10^5` characters par Python loop second ka ek hissa leta hai, limit se kaafi neeche. Python integers kabhi overflow nahi hote, to wahan 64-bit ka sawaal nahi uthta; wahi code C++ ya Java me 32-bit ints ke saath Sample 2 par fail hota.

**Brute force ke saath test karo.** Yahan brute force Python me chhota hai: spaces hatao, line ko har `+` aur `-` par kaato (signs rakhte hue), har tukda multiply karo, aur jodo. Har line me kuch numbers, 1 ya 2 digits, aur random spaces wala random test bhoola hua aakhri term, khoya sign, ya calculator jaisi galti kuch hi koshishon me pakad leta hai. Wo overflow nahi pakdega, kyunki chhote numbers chhote totals dete hain; uske liye jaan boojh kar `10^9 * 10^9` wale tests chahiye, isliye hidden tests me wo hain.

[[code-tabs]]

C++, Java, Python aur C versions wahi walk hain, wahi 3 variables ke saath. JavaScript version har number ko `BigInt` me badalta hai aur `term` aur `total` ko `BigInt` rakhta hai, kyunki `10^18` ka term us range se bahar hai jahan JavaScript ke saadhe numbers exact hain; 15 digits tak ke numbers ke liye wo pehle `Number` se parse karta hai, jo wahan exact aur thoda tez hai.

## Jaancho aur seekho

Chalo code ko Sample 1 par chalate hain. Hum dekhte hain ki running term har `*` ke saath badhta hai, aur total har `+` ya `-` par har poora hua term le leta hai.

[[visual:bill-expression-dry-run]]

Pehle bill me term `3`, `135` jaata hai, phir total 135 leta hai aur term dobara `2` se shuru hota hai, `240` banta hai, aur `-50` shuru hone par band hota hai; jawab `375 - 50 = 325` hai. Doosre bill me term `-2` `-10` banta hai, aur jawab `7 - 10 = -3` hai.

**Time complexity:** L characters ki line ke liye O(L), to O(input ki kul lambai), zyada se zyada `6 · 10^5` simple steps. Brute force ko sabse lambi line par `4.5 · 10^10` moves tak chahiye.

**Space complexity:** line ke alawa O(1): 3 variables aur padha ja raha number.

Dilchasp observations:

- **Priority ka matlab intezaar.** Kam priority wala operator tab tak nahi lag sakta jab tak uske baad ka zyada priority wala sab na ho jaaye. Adhoore term ko apne variable me rakhna intezaar ka sabse aasaan tareeka hai.
- **2 priority levels ko 2 variables chahiye.** Teesra level, jaise powers ke liye `^`, teesri running value maangta. Brackets ko stack chahiye, kyunki wo bina had ke nest ho sakte hain.
- **Signs terms ke saath chalte hain.** `-x` ko term ki shuruaat rakhne ka matlab hai `*` ko kabhi signs ke baare me jaanna nahi padta.
- **Numbers haath se parse karna sasta aur safe hai.** `x = x * 10 + digit` kisi bhi lambai ko padhta hai; numbers ki had type tay karti hai.
- **Spaces shor hain, par sirf tab jab tum poori line padho.** Input padhne ka tareeka tay karta hai ki spaces bekaar hain ya sab tod dete hain.

Humne ise kaise test kiya:

- Brute force, jo `+` aur `-` par kaat kar har tukda multiply karta hai, ne har chhota test check kiya.
- `a + b * c` aur `a - b * c` jaisi lines left se right nikaalna pakadti hain.
- `10^9 * 10^9` ke terms, aur theek `4 · 10^18` aur `-4 · 10^18` ke totals, 32-bit `int` pakadte hain.
- Har jagah spaces wali lines, aur bilkul bina spaces wali lines, word-by-word padhna pakadti hain.
- `1-2-3-4` aur `-` ke lambe runs ghatane ka left se right order aur negative totals check karte hain.
- `*` se jude `3 · 10^5` numbers ki line erase-and-shift brute force pakadti hai: wo limit se 10 guna se zyada chalta hai.
- 10^4 chhoti lines check karti hain ki bahut si lines padhna tez hai aur `t` saaf padha jaata hai.

Aam galtiyan:

- `*` ke niyam ke bina operators left se right lagana.
- Line ke ant me aakhri term jodna bhool jaana.
- Sign alag rakhna aur term multiply hone par use kho dena.
- Term ya total ke liye 32-bit `int`.
- Bill ko `cin >> s` ya `next()` se padhna, jo space par ruk jaata hai.
- `cin >> t` ke baad `getline`, jo pehli line khaali lautata hai.

Is chapter ke jude problems: `meter-reading-parser` (digits haath se padhna, ek had par nazar rakhte hue), `ledger-line-number-sum` (text ki line ke andar numbers dhoondhna) aur `app-version-compare` (string ko hisson me chalna aur unhe compare karna).

Interview follow-ups:

- **Agar `/` (poore number ka division) allowed ho?** Uski priority `*` jaisi hai, to wo bhi term par kaam karta hai: `term = term / x`. Interviewer ke saath tay karo ki negative numbers kaise round hon; C++ aur Java 0 ki taraf round karte hain.
- **Agar brackets allowed hon?** Stack use karo: `(` par abhi ke `total`, `term` aur `op` push karo aur naye sire se shuru karo; `)` par andar ki value poori karo aur use bahar wale level ka number `x` banao.
- **Agar number ke aage minus sign ho sakta ho, jaise `5 * -3`?** Tab operator ke theek baad, ya shuru me, aaya `-` sign hai, operator nahi. Track karo ki aakhri padhi cheez number thi ya nahi.
- **Agar result `10^9 + 7` modulo chahiye?** Har multiplication aur addition ke baad modulus lo, aur subtraction ke baad modulus jodo taaki value non-negative rahe.
- **Agar line memory me rakhne ke liye bahut lambi stream ho?** Walk kabhi peeche nahi dekhta, to wo ek baar me 1 character padh kar O(1) memory use kar sakta hai.

**Revision card:** ek baar chalo; `total` = poore terms, `term` = abhi ka term apne sign ke saath; `*` ke baad: `term *= x`; `+`/`-` ke baad: `total += term`, `term = ±x`; jawab `total + term`; poori lines padho; spaces skip karo; 64-bit (ya `BigInt`).

**Jab kuch operators ko doosron ka intezaar karna pade, adhoore hisse ko apne variable me rakho aur use tabhi jodo jab kuch kamzor, ya ant, aaye.**
