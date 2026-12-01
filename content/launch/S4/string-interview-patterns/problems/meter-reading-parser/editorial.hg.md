## Samasya

**Har slip line ek fixed rule se padhi jaati hai: shuruaat ke spaces chhodo, zyada se zyada 1 sign (`+` ya `-`) padho, pehle non-digit tak lagaatar digits padho, digits na hon to 0 lo, aur result ko 32-bit range `[-2147483648, 2147483647]` me clamp karo. Har line ki reading print karo.**

```
Input:
4
   +0045 kWh
-12.5
kWh 77
- 8

Output:
45
-12
0
0
```

Line 1 3 spaces chhodti hai, sign `+` padhti hai, `0045` padhti hai aur space par rukti hai: `45`. Line 2 `-` padhti hai, phir `12`, aur dot par rukti hai: `-12`. Line 3 `k` se shuru hoti hai, jo na sign hai na digit, to kuch nahi padha jaata: `0`. Line 4 sign `-` padhti hai, par agla character space hai, digit nahi: `0`.

## Samasya samjho

Ye classic "string to integer" parser hai, jiske kinaare jaan boojh kar tez rakhe gaye hain. Rule ka har step simple hai. Mushkil ye hai ki har step ke galat hone ka ek tareeka hai, aur aakhri step, clamp, me ek asli jaal chhupa hai: **clamp karne se pehle number itna bada ho sakta hai ki kisi type me na aaye.**

Rule ko ek chhoti machine ki tarah dobara likhte hain jo line me index `i` chalati hai:

1. **Spaces.** Jab tak `line[i]` space hai, `i` aage badhao. Sirf shuruaat ke spaces chhode jaate hain.
2. **Sign.** Agar `line[i]` `+` ya `-` hai, sign yaad rakho aur `i` ek baar aage badhao. Kabhi bhi sirf 1 sign padha jaata hai.
3. **Digits.** Jab tak `line[i]` digit hai, use number me jodo aur `i` aage badhao. Pehla non-digit number khatam karta hai, aur line ka baaki hissa ignore hota hai.
4. **Result.** Koi digit nahi matlab 0. Warna sign guna number, 32-bit range me clamp.

Rule ko thos banane ke liye kuch readings:

| slip line | kya hota hai | reading |
|---|---|---|
| `   +0045 kWh` | 3 spaces, `+`, digits `0045`, space par ruko | `45` |
| `-12.5` | `-`, digits `12`, `.` par ruko | `-12` |
| `kWh 77` | `k` na space, na sign, na digit | `0` |
| `- 8` | `-`, phir space: koi digit nahi | `0` |
| `+-5` | `+`, phir `-` digit nahi | `0` |
| `  +7 8` | 2 spaces, `+`, digit `7`, space par ruko | `7` |
| `99999999999` | 11 digits, `2147483647` se upar | `2147483647` |

> **Note:** Spaces **sirf shuruaat me** chhode jaate hain. Sign ya pehla digit padhne ke baad space bas ek aur non-digit hai, aur wo padhna rok deta hai. `12 34` `12` padha jaata hai, `1234` nahi. Isiliye input **line by line** padhna zaroori hai: word-by-word reader `  +7 8` ko `+7` aur `8` me tod dega aur line ka structure kho dega.

Solution ka shape:

```
read n -> for each line: walk i past spaces, sign, digits -> clamp -> print
```

### Input ke baare me sawaal

- Slip kaise padhun? **Poori line ki tarah.** C++ me `getline`, Java me `BufferedReader.readLine`, Python aur JavaScript me poore input ko `"\n"` par todna. C++ me `cin >> n` se `n` padhne ke baad pehli line ka baaki hissa abhi bhi intezaar kar raha hai, isliye use phenkne ke liye ek baar `getline` call karo.
- Line me kaunse characters ho sakte hain? **Spaces aur `!` se `~` tak printable ASCII.** Digits, letters, `+`, `-`, `.`, `,`, `#` wagairah.
- Kya line khaali ho sakti hai, ya space par khatam? **Nahi.** Har line me kam se kam 1 character hai aur uska aakhri character space nahi hai. Ant ke spaces waise bhi kabhi reading nahi badalte.
- Line me kitne digits ho sakte hain? **Jitne input me aa sakein: lagbhag `8 · 10^5` tak.** Is problem ka yahi mukhya fact hai. Koi built-in integer type itna bada number nahi rakh sakta.
- Kya 2 signs ho sakte hain? **Haan, text me.** `+-5` aur `--1` aate hain. Rule sirf 1 sign padhta hai, aur doosra ek non-digit hai jo bina digits ke padhna khatam kar deta hai.

### Output ke baare me sawaal

- Reading ki range kya hai? **`-2147483648` se `2147483647` tak.** Dhyan do ki dono limits ek doosre ki parchhai nahi hain: positive se ek negative value zyada hai.
- `-0` ka kya? **Wo `0` hai.** `-0` print karna galat hoga. C++, Java aur Python me integer 0 ka koi sign nahi hota, to `-1 * 0` `0` print hota hai. JavaScript me `-1 * 0` `-0` hai, par `String(-0)` `"0"` hai, to wo bhi `0` print hota hai.
- Kitni lines? **Theek `n`, har slip line ki ek reading.**

Ab task pata hai. Chalo solution dhoondhte hain.

## Hal tak pahuncho

Kuch examples haath se karte hain, har ek ek alag laparwaah version todne ke liye chuna gaya.

**Example 1:** Sample 1: `   +0045 kWh`, `-12.5`, `kWh 77`, `- 8` → `45`, `-12`, `0`, `0`.

**Kyun ye example?** Isme rule ka har hissa ek baar hai: leading spaces, ek `+`, leading zeros, space par rukna, dot par rukna, ek line jo number hai hi nahi, aur sign ke baad space. Jo solution saare spaces hata deta hai wo `- 8` ko `-8` padhta hai. Jo solution line me kahin bhi pehla digit dhoondhta hai wo `kWh 77` ko `77` padhta hai.

**Example 2:** `99999999999`, `-2147483648`, `  -000000000002147483649xyz` → `2147483647`, `-2147483648`, `-2147483648`.

**Kyun ye example?** Ye poora clamp ke baare me hai. Pehli line upar ki had se upar hai. Doosri theek neeche ki had hai aur waisi hi rehni chahiye. Teesri me 11 leading zeros hain, to wo 21 digits lambi hai, phir bhi uski value neeche ki had se sirf 1 neeche hai. "Bahut bada" tay karne ke liye digits ginna galat hai; sirf value maayne rakhti hai.

**Example 3:** `+-5`, `-0`, `  +7 8`, `007` → `0`, `0`, `7`, `7`.

**Kyun ye example?** `+-5` check karta hai ki sirf 1 sign padha jaaye. `-0` check karta hai ki hum `0` print karein, `-0` nahi. `  +7 8` check karta hai ki digits ke baad ka space number rok de. `007` bina sign ke leading zeros check karta hai.

**Example 4:** `18446744073709551616` → `2147483647`.

**Kyun ye example?** Ye `2^64` hai. Agar number 64-bit unsigned type me banao to wo theek 0 par wrap hota hai; signed 64-bit type me bhi wrap hota hai, aur clamp tab galat value dekhta hai. Sahi jawab bas upar ki had hai. Ye ek example har "sab `long` me padho, phir clamp" solution ko khatam kar deta hai.

Example 1 ki line 1 ko index 0 se haath se chalate hain. Line `   +0045 kWh` hai.

- Indexes 0, 1, 2 spaces hain: chhodo. Ab `i = 3`.
- `line[3] = '+'`: sign `+1` hai. Ab `i = 4`.
- `line[4] = '0'`: value `= 0 * 10 + 0 = 0`. `i = 5`.
- `line[5] = '0'`: value `= 0`. `i = 6`.
- `line[6] = '4'`: value `= 0 * 10 + 4 = 4`. `i = 7`.
- `line[7] = '5'`: value `= 4 * 10 + 5 = 45`. `i = 8`.
- `line[8] = ' '`: digit nahi, ruko. Reading `+1 * 45 = 45` hai, range ke andar.

Observations:

- **Rule 3 phases wali left-to-right walk hai**: spaces, sign, digits. Har phase usi index ko aage badhata hai, aur koi phase peeche nahi dekhta.
- **Digits ke baad line ka baaki hissa kabhi maayne nahi rakhta.** Non-digit dikhte hi line padhna rok sakte hain.
- **Leading zeros value nahi badalte**, aur formula `value * 10 + digit` unhe khud sambhal leta hai: `0 * 10 + 0` 0 hi rehta hai.
- **Value `2^31` ke paar jaate hi jawab tay ho jaata hai.** Positive reading ke liye `2147483647`; negative ke liye `-2147483648`. Aur digits value ko sirf bada kar sakte hain, kabhi chhota nahi. To padhna rok sakte hain.

**Pehle ek galat mod.** "Bas number ko `long` me banao aur ant me clamp karo." Ye samples 1, 2 aur 3 par chalta hai: `99999999999` me 11 digits hain aur `long` me aaraam se aata hai, jo lagbhag `9.2 · 10^18` tak rakhta hai. Phir 25 digits ki slip aati hai. `long` 19th ya 20th digit par overflow hota hai. Java me, aur practice me C++ me, wo wrap hota hai: jo bits fit nahi hote wo gir jaate hain, aur jo bachta hai wo koi bhi value ho sakti hai, aksar negative. Clamp tab, maan lo, `-3 · 10^18` dekhta hai aur positive reading ke liye `-2147483648` print karta hai. **Par ye galat jawab deta hai!** **Seekh: ant ka clamp beech me ho chuke overflow ko theek nahi kar sakta. Check number bante waqt hi hona chahiye.** C++ me ye aur bura hai: signed overflow undefined behaviour hai, to compiler maan sakta hai ki ye kabhi hota hi nahi.

**Ek doosra galat mod.** "Range `±2147483647` hai." Koi likhta hai `if (value > MAX) value = MAX;` aur phir sign lagata hai, to negative readings `-2147483647` par ruk jaati hain. Sample 2 me `-2147483648` hai, jo bilkul valid 32-bit value hai, aur wo `-2147483647` nikalti hai. **Par ye galat jawab deta hai!** **Seekh: 32-bit range symmetric nahi hai. Wo `-2^31` se `2^31 - 1` tak jaati hai. Sign wale result ko dono limits se alag alag clamp karo.**

**Ek teesra galat mod.** "Spaces hatao, phir parse karo." `line.replace(" ", "")` `- 8` ko `-8` aur `12 34` ko `1234` bana deta hai. **Par ye galat jawab deta hai!** Rule sirf shuruaat ke spaces chhodta hai. **Seekh: jab rule kahe "shuruaat me", to index chalao; poori string edit mat karo.**

### Brute force

Sabse seedha sahi idea number ko exact maanta hai. Spaces ke aage jao, sign aur saare digits ko text ke tukde ki tarah lo, us text ko exact big number banao, aur clamp karo:

```
s = line without its leading spaces
sign_and_digits = optional sign, then all digits in a row
if there are no digits: reading = 0
else: reading = clamp(BigNumber(sign_and_digits))
```

Java me ye `new BigInteger(text)` aur 2 limits ke saath `compareTo` hai. Python me ye `int(text)` hai, kyunki Python integers ki koi had nahi. Ye sahi hai, kyunki big number asli value hai aur clamp ek baar, asli value par, hota hai.

Ye kitna slow hai? `d` digits ki string ko big number banana aam tareeke se lagbhag `d^2` steps leta hai: digits ka har naya block ab tak bane poore number ko 10 ki power se guna karta hai, aur wo number badhta jaata hai. `8 · 10^5` digits ki slip lagbhag `10^10` chhote operations banati hai. Is brute force ka hamara Java version aisi slip par lagbhag 20 seconds leta hai, 2 second limit ke saamne. Python me naye versions 4300 se lambi digit string par `int(text)` ko default se mana bhi kar dete hain, `ValueError` ke saath, theek isi slow conversion ko rokne ke liye. Chhoti lines ke liye ye achha checker hai.

Waste kahan hai? Hum ek vishaal exact number banate hain, aur phir clamp se uska lagbhag sab phenk dete hain. Value `2^31` ke paar jaate hi jawab pata hai. Uske baad ka har digit bekaar ka kaam hai.

### Optimal

Line me index `i` 3 phases me chalao, aur value ko 64-bit integer me **early stop** ke saath rakho.

1. Spaces chhodo: `while i < len and line[i] == ' ': i++`.
2. Sign: agar `line[i]` `+` ya `-` hai, `sign` ko `+1` ya `-1` set karo aur `i++` karo.
3. Digits: `while i < len and line[i]` digit hai:
   - `value = value * 10 + digit`
   - agar `value > 2147483648`, ruko: reading tay ho gayi.
   - `i++`
4. `ans = clamp(sign * value, -2147483648, 2147483647)`.

`value > 2147483647` ki jagah `value > 2147483648` par kyun rukein? Kyunki minus sign ke saath `2147483648` `-2147483648` hai, jo allowed hai aur waisa hi print hona chahiye. `value` ke `2147483648` paar karne par rukna us case ko exact rakhta hai. Jis bhi value par hum rukte hain wo size me dono limits se upar hai, to clamp use sahi kinaare par bhejta hai.

Value 64-bit integer me kabhi overflow kyun nahi hoti? Update se pehle `value ≤ 2147483648` (warna hum ruk chuke hote). Update ke baad `value ≤ 2147483648 · 10 + 9`, lagbhag `2.1 · 10^10`, 64-bit limit lagbhag `9.2 · 10^18` se bahut neeche. To check kuch bhi wrap hone se pehle chalta hai.

Example 2 ki line 1, `99999999999`, chalate hain:

| digit | value after the update | stop? |
|---|---|---|
| 1st 9 | 9 | no |
| ... | ... | no |
| 9th 9 | 999999999 | no |
| 10th 9 | 9999999999 | yes, `> 2147483648` |

Hum 11 me se 10 digits padhte hain aur rukte hain. Clamp `+9999999999` ko `2147483647` bana deta hai.

Aur line 3, `  -000000000002147483649xyz`: 2 spaces chhodo, sign `-1`, phir 11 zeros `value = 0` rakhte hain, phir `2147483649` ke digits value ko theek `2147483649` tak banate hain, jo `> 2147483648` hai, to hum wahin rukte hain. `-1 · 2147483649` `-2147483648` par clamp hota hai. 11 leading zeros ka koi kharcha nahi, aur digits ginna galat hota: 21 digits, par value had se sirf 1 paar.

Sample 3 bhi chalane layak hai, kyunki uski lines chhoti hain par har ek alag phase test karti hai. `+-5`: koi spaces nahi, sign `+` hai, aur phir `line[1] = '-'` digit nahi hai, to digit loop ek baar bhi nahi chalta; `value = 0` aur reading `0` hai. `-0`: sign `-1` hai, digit `0` `value = 0` deta hai, aur `-1 · 0 = 0`. `  +7 8`: 2 spaces, sign `+`, digit `7`, phir `line[4] = ' '` loop rok deta hai; `8` kabhi dekha hi nahi jaata. `007`: koi sign nahi, to `sign` `+1` rehta hai, aur digits `0`, `0`, `7` dete hain. Saari 4 lines me loop body zyada se zyada 3 baar chalti hai, aur index kabhi peeche nahi jaata.

**C++.**

```cpp
size_t i = 0;
while (i < line.size() && line[i] == ' ') i++;   // skip the leading spaces
long long sign = 1;
if (i < line.size() && (line[i] == '+' || line[i] == '-')) {
    if (line[i] == '-') sign = -1;
    i++;
}
long long value = 0;
while (i < line.size() && line[i] >= '0' && line[i] <= '9') {
    value = value * 10 + (line[i] - '0');
    if (value > 2147483648LL) break;   // already past every 32-bit value: the reading is clamped
    i++;
}
long long ans = max(LOW, min(HIGH, sign * value));
```

`LOW` aur `HIGH` `long long` constants `-2147483648LL` aur `2147483647LL` hain. `LL` ke bina `-2147483648` likhna ek mashhoor C++ jaal hai: literal `2147483648` `int` me fit nahi hota, to uska type platform ke hisaab se `long` ya `long long` ban jaata hai, aur minus sign baad me lagta hai. Har jagah `LL` ke saath koi shak nahi rehta. `line[i] >= '0' && line[i] <= '9'` ek safe digit test hai. `isdigit` bhi chalta hai, par use `unsigned char` dena padta hai.

**Java.**

```java
int i = 0;
while (i < line.length() && line.charAt(i) == ' ') i++;   // skip the leading spaces
long sign = 1;
if (i < line.length() && (line.charAt(i) == '+' || line.charAt(i) == '-')) {
    if (line.charAt(i) == '-') sign = -1;
    i++;
}
long value = 0;
while (i < line.length() && line.charAt(i) >= '0' && line.charAt(i) <= '9') {
    value = value * 10 + (line.charAt(i) - '0');
    if (value > 2147483648L) break;   // already past every 32-bit value: the reading is clamped
    i++;
}
long ans = Math.max(LOW, Math.min(HIGH, sign * value));
```

`Integer.parseInt` yahan option nahi hai: wo `+0045 kWh` ko `NumberFormatException` ke saath mana karta hai, aur `int` range se baahar ki kisi bhi value par clamp karne ki jagah exception phenkta hai. `Long.parseLong` ki bhi yahi dikkatein hain aur wo 19 digits ke baad bhi fail hota hai. Haath se likha loop simple bhi hai aur sahi bhi.

**Ye sahi kyun hai?** 3 phases rule ko step for step follow karte hain, to index theek wahin rukta hai jahan rule rukta hai. Agar digit loop early stop ke bina khatam hota hai, to `value` theek wahi number hai jo digits banate hain, aur clamp sahi reading deta hai. Agar early stop chalta hai, to asli number kam se kam `value` hai, jo pehle se `2147483648` se zyada hai, to asli reading upar ki had (`+` ke liye) ya neeche ki had (`-` ke liye) hai. `sign * value` ko clamp karna theek wahi had deta hai, kyunki `value` bhi had ke paar hai.

**Kya sirf `int` me kar sakte hain?** Haan, har update se pehle ek check ke saath: agar `value > (2147483647 - digit) / 10`, to agla step overflow karega, isliye ruko. Jab koi bada type na ho tab aise likhoge. Yahan 64-bit type muft hai, isliye hum check simple rakhte hain.

**Wahi check sirf `int` ke saath, karke dekha.** Maan lo ab tak value `214748364` hai aur agla digit `8` hai. Test `value > (2147483647 - 8) / 10` hai `214748364 > 214748363`, jo true hai, to agla step `2147483647` ke paar jaayega aur hum guna karne se pehle ruk jaate hain. Digit `7` ke saath test `214748364 > 214748364` hai, false, to hum step le sakte hain aur theek `2147483647` milta hai. C me ya aise interview me jo bade types mana kare, yahi version likhna hai; ye wahi early stop hai, 1 step pehle khiska hua, taaki kuch bhi kabhi overflow na ho.

## Code likho

Logic chhota hai; jaal input padhne me aur exact limits me hain. Sanity checks:

- Kya har slip **poori line** ki tarah padhi jaati hai, spaces samet?
- C++ me kya `cin >> n` ke baad ek `getline` se pehli line ka baaki hissa phenka jaata hai?
- Kya spaces **sirf** sign aur digits se **pehle** chhode jaate hain?
- Kya **zyada se zyada 1** sign padha jaata hai?
- Kya digit loop pehle non-digit par rukta hai?
- Kya value 64-bit hai, aur kya loop `value > 2147483648` hote hi rukta hai?
- Kya result `[-2147483648, 2147483647]` me clamp hota hai, neeche ki had allowed ke saath?
- Kya 0 `0` print hota hai, kabhi `-0` nahi?

**Input size ke baare me.** Input me `8 · 10^5` tak characters aur `10^5` tak lines hain. C++ me `ios::sync_with_stdio(false)` ke saath `getline` kaafi tez hai. Java me `BufferedReader.readLine` `8 · 10^5` characters ki line bina dikkat padhta hai. Saare jawab 1 output string me ikattha karo aur ek baar print karo.

**`stoi`, `stol` ya `atoi` kyun nahi?** C++ me `stoi` leading whitespace chhodta hai aur sign aur digits padhta hai, jo perfect lagta hai, par bade value par clamp karne ki jagah `out_of_range` **phenkta** hai, aur overflow par `atoi` ka behaviour undefined hai. Library parsers valid numbers ke liye bane hain; slip valid number nahi hai. Loop likho.

**Brute force ke against test karo.** Chhote alphabet se random lines banao: space, `+`, `-`, digits, ek letter, ek dot. 15 se 40 digits wali lines jodo, aur limits ke paas ki lines jaise `2147483648` aur `-2147483649`. Apne parser ko exact big-number brute force se hazaaron aisi lines par milao. Ye symmetric clamp, hataye gaye spaces aur 64-bit wrap ko seconds me pakad leta hai. Ye slow big-number conversion nahi pakadta, kyunki chhoti lines tez hain; uske liye laakhon digits ki slip chahiye, aur hidden tests me ek hai.

[[code-tabs]]

C++, Java aur Python versions line for line milte hain: `n` padho, phir har line ke liye `i` ko spaces aur sign ke aage le jao, early stop ke saath `value` banao, clamp karo, aur jawab append karo. C version poora input ek buffer me padhta hai aur usme pointer chalata hai, line by line, har reading ke baad agle `'\n'` tak koodta hai. JavaScript version input ko `"\n"` par todta hai; plain numbers `2^53` tak exact hain, aur early stop `value` ko usse bahut neeche rakhta hai.

## Jaancho aur seekho

Python code ko Sample 1 par chalate hain aur har digit ko value me judte, aur har line ko apni reading paate dekhte hain.

[[visual:meter-slip-dry-run]]

Line 1 value `0`, `0`, `4`, `45` banati hai, aur reading `45` hai. Line 2 `1`, `12` banati hai, aur sign `-` ke saath reading `-12` hai. Lines 3 aur 4 koi digit nahi padhti, to dono readings `0` hain.

**Time complexity:** O(L), jahan L input ke kul characters hain. Har character zyada se zyada ek baar dekha jaata hai, aur line ka digit loop zyada se zyada lagbhag 10 significant digits (plus koi bhi leading zeros) ke baad rukta hai. Big-number brute force d digits ki line ke liye O(d^2) hai: `8 · 10^5` digits ki 1 slip ke liye lagbhag `10^10` steps.

**Space complexity:** current line aur output ke alawa O(1): har line ke kuch integers.

Dilchasp observations:

- **Clamp ek faisla hai jo jaldi liya ja sakta hai.** Value had ke paar jaate hi koi baad ka digit use wapas nahi la sakta. Wahin rukna tez bhi hai aur safe bhi.
- **Overflow checks loop ke andar hone chahiye.** Loop ke baad ka koi bhi check der se hai, kyunki nuksaan ho chuka.
- **32-bit range tedhi hai.** `-2147483648` hai, `2147483648` nahi. Har parser ko neeche ki had dhyan se sambhalni padti hai.
- **"Spaces chhodo" ka matlab "shuruaat me" hai.** Index chalana iska samman karta hai; poori string edit karna nahi.
- **Library parsers ke apne rules hain.** `Integer.parseInt`, `stoi`, `atoi` aur Python ka `int` har ek signs, spaces, kachra aur overflow ko apne tareeke se sambhalta hai. Jab rule tumhara hai, to loop khud likho.

Humne kaise test kiya:

- Brute force ne, exact big number ke saath, har chhota test check kiya.
- Dono limits ke theek andar aur theek baahar ki lines, jaise `2147483647`, `2147483648`, `-2147483648` aur `-2147483649`, clamp me off-by-one aur symmetric clamp pakadti hain.
- Text ki tarah `2^63` aur `2^64`, aur 10 se 40 digits ki random readings, clamp se pehle wrap hone wali 64-bit value pakadti hain.
- Sign ke baad ya digits ke beech spaces wali lines saare spaces hatana pakadti hain.
- `+-5`, `--1`, `.5` aur pehle letters 2 signs padhna ya pehla digit dhoondhna pakadte hain.
- 260000 leading zeros wali readings check karti hain ki value, digit count nahi, clamp tay karti hai.
- `8 · 10^5` digits ki slip slow exact big number pakadti hai.
- Lagbhag 8 · 10^5 leading spaces wali slip check karti hai ki spaces chhodna linear hai.

Aam galtiyan:

- Loop ke baad clamp karna, jisse lambi reading pehle overflow ho jaaye.
- Negatives ko `-2147483647` par clamp karna.
- Har space hatana, ya line ko words me todna.
- Slips ko word-by-word reader se padhna, jo spaces gira deta hai.
- Doosra sign maan lena, ya sign ke baad spaces ke baad sign.
- `stoi`, `Integer.parseInt` ya `atoi` use karna, jo clamp karne ki jagah exception phenkte ya gadbad karte hain.
- `-0` print karna.

Is chapter ke related problems: `ration-card-number-check` (decide karo ki token seedha likha valid 32-bit integer hai ya nahi, is parser ka sakht bhai), `ledger-line-number-sum` (line ke integer tokens dhoondho aur jodo) aur `bill-expression-total` (expression ke numbers aur operators 1 pass me parse karo).

Interview follow-ups:

- **Agar koi 64-bit type na ho?** Har step se pehle check karo: agar `value > (2147483647 - d) / 10`, to agla step overflow karega; ruko aur clamp karo. Negative side ke liye value ko negative number ki tarah banao, kyunki 32 bits me `-2147483648` ka koi positive jodidaar nahi.
- **Agar reading me decimal part ho sakta hai, jaise `3.99`?** Dot ke baad ke digits ek doosre number aur uske digit count me padho, phir tay karo ki round kaise karna hai. Floating point se bachne ke liye paisa aksar paise ke integer number ki tarah rakha jaata hai.
- **Agar tabs aur doosra whitespace bhi chhodna ho?** Test `line[i] == ' '` ko ek chhote whitespace check se badlo. Sirf phase 1 badalta hai.
- **Agar number base 16 me ho, jaise `0x1F`?** Sign ke baad `0x` check karo, phir `0-9`, `a-f`, `A-F` lo aur `value * 16 + digit` use karo. Early stop waise hi chalta hai.
- **0 return karne ki jagah errors kaise report karoge?** Ek pair return karo: value aur ek flag jo batata hai ki koi digit padha gaya ya nahi, taaki caller `0` aur "koi number nahi" me fark kar sake.

**Revision card:** 1 index chalao: leading spaces chhodo, 1 optional sign padho, phir 64 bits me `value = value * 10 + d`, `value > 2^31` hote hi ruko; `sign * value` ko `[-2^31, 2^31 - 1]` me clamp karo; O(L).

**Jab number kisi bhi type se lamba ho sakta hai, to clamp ka faisla padhte waqt lo, baad me nahi.**
