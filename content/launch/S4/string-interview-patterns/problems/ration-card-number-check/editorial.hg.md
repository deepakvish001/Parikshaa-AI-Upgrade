## Samasya

**Har entry ke liye `YES` print karo agar wo saaf likha 32-bit signed integer hai (ek optional sign, phir digits, shuruaati zeros nahi, zero sirf `0` ki tarah, value `-2147483648` se `2147483647` tak), warna `NO`.**

```
Input:
8
120045
-2147483648
2147483648
007
-0
+42
0
12a

Output:
YES
YES
NO
NO
NO
YES
YES
NO
```

`120045`, `-2147483648`, `+42` aur `0` saaf hain aur range me hain. `2147483648` sabse badi 32-bit value se 1 zyada hai. `007` me shuruaati zeros hain, `-0` sign wala zero hai, aur `12a` me ek letter hai.

## Samasya samjho

Turant code par mat koodo. Ye "format jaancho" wala problem hai, aur niyam hi poora problem hain. Chalo unki list banaate hain aur dekhte hain ki har ek kyun hai.

Entry tab maani jaati hai jab ye **sab** sach hon:

1. **Shakal:** ek optional sign `+` ya `-`, phir **1 ya zyada digits**, aur kuch nahi. To akela `-`, `+-5`, `5-`, `12a` aur `3.5` fail hote hain.
2. **Shuruaati zeros nahi:** pehla digit `0` tabhi ho sakta hai jab poori entry theek `0` ho. To `007`, `00` aur `0123` fail hote hain.
3. **Zero ka sign nahi:** `-0` aur `+0` fail hote hain. (Agar hum "theek `0`" ka matlab bina sign bhi lein, to niyam 2 ise pehle hi dhak leta hai.)
4. **Range:** value `-2147483648` se `2147483647` tak hai, dono shaamil.

Ye niyam kyun? Saaf likhe number ko likhne ka **theek 1 tareeka** hota hai. `7`, `+7` aur `007` ek hi number hain, aur office har code ki 1 spelling chahta hai, `+` ko ek maasoom aadat ki tarah chhod kar. `-0` aur `+0` 0 likhne ke doosre aur teesre tareeke hote, to wo bahar hain.

**Range symmetric nahi hai.** 32-bit signed integer `-2^31 = -2147483648` se `2^31 - 1 = 2147483647` tak jaata hai. Negative taraf 1 value zyada hai. To `-2147483648` maana jaata hai, par `2147483648` nahi. Ye ek baat ek purana bug paida karti hai, jaise aage dekhenge.

Chalo niyamon ko entries ki ek table par aazmaate hain:

| entry | faisla | wajah |
|---|---|---|
| `42` | YES | saaf, range me |
| `+42` | YES | plus sign allowed hai |
| `0` | YES | zero saaf likha |
| `-0` | NO | sign wala zero |
| `007` | NO | shuruaati zeros |
| `-2147483648` | YES | sabse chhoti value |
| `2147483648` | NO | sabse badi value se 1 upar |
| `+-5` | NO | 2 signs |
| `12a` | NO | ek letter |
| `99999999999999999999` | NO | 20 digits, range se bahut bahar |

Output har entry ki 1 line hai, `YES` ya `NO`.

Hal ka dhaancha, hal jaanne se pehle:

```
for each entry: check the shape -> check the zeros -> check the length -> only then the value against the range -> YES or NO
```

> **Note:** Code se pehle niyamon ki numbered list aur entries ki table likho. Table ki har row ek test hai. Jab koi niyam doosre ko dohraata lage (jaise "signed zero nahi" aur "shuruaati zero nahi"), to theek tay karo ki tumhara code dono ko kaise dhakta hai.

### Input ke baare me sawaal

- Kitni entries? **1 se 10^5 tak.**
- Entry kitni lambi? **1 se 30 characters.** Yaani 30 digits tak.
- Kaunse characters? **Printable ASCII, codes 33 se 126, koi space nahi.** Letters, digits, signs aur punctuation sab aa sakte hain.
- Kya entry 64-bit integer se badi ho sakti hai? **Haan.** 64-bit `long long` zyada se zyada lagbhag `9.2 · 10^18` rakhta hai, jisme 19 digits hain. 30 digits ki entry kahin nahi aati. **To hum pehle convert aur baad me check nahi kar sakte.**

### Output ke baare me sawaal

- Har entry ki theek 1 line? **Haan,** `YES` ya `NO`, capitals me.
- Kya koi entry bina jawab ki hai? **Nahi.** Har entry ko faisla milta hai.

Chhote sawaal, par teesra sab tay karta hai: value kisi bhi integer type ke liye badi ho sakti hai, to text ki jaanch har conversion se pehle aani chahiye.

Ab task pata hai. Chalo hal dhoondhte hain.

## Hal tak pahuncho

Pehle kuch cases haath se nikaalte hain.

**Example 1:** 8 entries `120045 -2147483648 2147483648 007 -0 +42 0 12a` → `YES YES NO NO NO YES YES NO`.

**Kyun ye example?** Isme lagbhag har niyam ki 1 entry hai: ek saadharan value, sabse chhoti value, sabse upar ke theek baad ki value, shuruaati zeros, signed zero, plus sign, saaf zero, aur ek letter. Agar hamari jaanch sahi kram me hai, to har entry theek 1 jaanch se tay hoti hai.

**Example 2:** `2147483647 +0 - -2147483649 00 18446744073709551621` → `YES NO NO NO NO NO`.

**Kyun ye example?** Ye seemaaon ko doosri taraf se jaanchta hai: sabse badi value maani jaati hai, sabse chhoti se theek neeche wali nahi. Akele `-` me sign hai aur digit nahi. Aur aakhri entry me 20 digits hain: wo `2^64 + 5` hai. Jo program length jaanche bina 64 bits me value banata hai wo ispar overflow hota hai aur value 5 paata hai, ek galat YES.

**Example 3:** `0 -1 +2147483647` → `YES YES YES`.

**Kyun ye example?** Sabhi 3 maani jaati hain. Ye jaanchta hai ki hum zyada mana na karein: saaf `0`, chhota negative, aur sabse badi value se pehle `+`.

Chalo Example 1 par index 0 se shuru karte hain aur har entry haath se jaanchte hain, ek tay kram me: shakal, zeros, lambai, value.

- `120045`: koi sign nahi; sab digits; pehla digit `1`; 6 digits; `120045 ≤ 2147483647`. **YES.**
- `-2147483648`: sign `-`; uske baad sab digits; pehla digit `2`; 10 digits; value `2147483648` ko **negative** limit `2147483648` se milaaya: barabar, to allowed. **YES.**
- `2147483648`: koi sign nahi; sab digits; 10 digits; `2147483648 > 2147483647`. **NO.**
- `007`: sab digits, par pehla digit `0` hai aur uske baad aur digits hain. **NO.**
- `-0`: 1 digit, `0`, par sign hai. **NO.**
- `+42`: sign `+`; digits `42`; theek. **YES.**
- `0`: theek `0`. **YES.**
- `12a`: `a` digit nahi. **NO.**

Observations:

- **Zyaadatar niyam sirf characters ke baare me hain.** Shakal aur zeros bina koi value nikaale jaanche ja sakte hain.
- **Bina shuruaati zero ke 11 ya zyada digits wala number kam se kam `10^10` hai,** jo `2^31` se bahut upar hai. To "10 se zyada digits" hamesha `NO` hai, aur hume kabhi bada value banana nahi padta.
- **Zyada se zyada 10 digits ke saath value `10^10` se kam hai,** jo 64 bits me aaraam se aati hai. Tab seedha compare safe hai.
- **2 taraf ki limits alag hain:** minus sign ke liye `2147483648`, warna `2147483647`.
- **Jaanch ka kram maayne rakhta hai.** Agar characters jaanchne se pehle value nikaalte, to `12a` ke liye alag case chahiye hota; agar lambai jaanchne se pehle nikaalte, to 30 digits ki entry overflow hoti. Har jaanch agli ko safe banati hai.

### Brute force

Sabse seedha idea aise auzaar use karta hai jo kabhi overflow nahi hote. Shakal ko regular expression se batao aur value ko Python ke big integers se compare karo:

```
for each entry e:
    shape_ok = e fully matches  0  or  [+-]?[1-9][0-9]*
    print YES if shape_ok and -2^31 <= int(e) <= 2^31 - 1, else NO
```

Pattern kehta hai: ya to theek `0`, ya ek optional sign, 1 se 9 ka pehla digit, aur uske baad koi bhi digits. Ye ek saath shuruaati zeros aur signed zeros ko bahar kar deta hai. Python ka `int` 30 digits ka number bilkul sahi rakh sakta hai, to range check seedha compare hai. Ye hamara `brute.py` hai, aur sahi hai.

Kya ye slow hai? Nahi: har entry lagbhag apni lambai jitna kharch karti hai, to poora input lagbhag `7 · 10^5` character kadam hai. Dikkat speed nahi. Dikkat ye hai ki ye hal **2 aise auzaaron par tika hai jo zyaadatar languages nahi deti**: full-match regular expression aur bina size limit ke integers. C++ ya Java me swaabhaavik "convert karo aur compare karo" kadam lambi entries par overflow ya throw karta hai. To chalo jaanch haath se likhte hain, aise kram me jise kabhi bada number na chahiye.

> **Note:** Jab input har integer type se bada ho sakta hai, to "convert karo, phir jaancho" vikalp hi nahi. Text ko tab tak jaancho jab tak pata na chale ki value chhoti hai, aur tabhi convert karo.

### Optimal

Is kram me jaancho, aur pehle fail hone wale niyam par ruk jaao:

```
valid(e):
    sign = e[0] if e[0] is '+' or '-' else none
    d = the part of e after the sign
    if d is empty: NO
    if some character of d is not a digit: NO
    if d[0] == '0' and (length of d > 1 or there is a sign): NO
    if length of d > 10: NO
    value = number(d)                      // at most 10 digits: fits in 64 bits
    limit = 2147483648 if sign is '-' else 2147483647
    YES if value <= limit else NO
```

**Ye sahi kyun hai?** Pehli 2 jaanch theek "optional sign, phir 1 ya zyada digits" maanti hain. Teesri jaanch shuruaati `0` tabhi maanti hai jab digits theek `0` hon aur sign na ho, jo "shuruaati zeros nahi, zero sirf `0`" niyam hai. Uske baad digits me shuruaati zero nahi, to 11 ya zyada digits ki string kam se kam `10^10` hai, range ke bahar: chauthi jaanch safe hai. Aakhir me, zyada se zyada 10 digits ke saath `value` 64 bits me sateek hai, aur use uske sign ki limit se milaana theek range niyam hai, `-2147483648 ≤ x ≤ 2147483647`.

Ab lalchaane wale galat raaste. Har ek zyaadatar entries paas karta hai aur 1 niyam par fail hota hai.

**Galat raasta 1, Java: "agar `Integer.parseInt` maan leta hai, to valid hai".** `parseInt` letters aur overflow mana karta hai, to perfect lagta hai. **Par ye galat jawab deta hai!** `Integer.parseInt("-0")` 0 lautata hai, `parseInt("+0")` 0 lautata hai, aur `parseInt("007")` 7 lautata hai, bina kisi error ke. Example 1 ise `007` aur `-0` par hi pakad leta hai. Chapter ki seekh: converter jawab deta hai "ye kaunsa number hai?", na ki "kya ye saaf likha hai?".

**Galat raasta 2: dono signs ke liye ek hi limit.** Format accha jaancho, phir poochho "kya size zyada se zyada `2147483647` hai?". Ye theek 1 value par galat hai: `-2147483648`, jiska size `2147483648` hai. Bahut log bina soche `abs(value) <= INT_MAX` likhte hain ki 2 taraf alag hain. C aur C++ me `abs(INT_MIN)` khud overflow hota hai. 2 limits use karo.

**Galat raasta 3: pattern `[+-]?(0|[1-9][0-9]*)`.** Ye brute force pattern jaisa dikhta hai, par optional sign **dono** vikalpon ke aage khada hai, to `-0` aur `+0` match ho jaate hain. Sign sirf non-zero vikalp ka hona chahiye: `0|[+-]?[1-9][0-9]*`.

**Galat raasta 4, C++: pehle value banao, lambai kabhi mat jaancho.** Saare digits par `v = v * 10 + digit`, phir compare. 20 digits par `long long` overflow hota hai, jo C++ me **undefined behaviour** hai. Asal me value `2^64` modulo ghoom jaati hai, aur `18446744073709551621`, jo `2^64 + 5` hai, 5 ban kar nikalta hai. Program 20 digits ke number ke liye YES print karta hai. Example 2 ise pakadta hai. Java me wahi code defined hai (wo ghoom jaata hai) par utna hi galat.

**Galat raasta 5, C++: try/catch ke andar `stoi`.** Ye badi values par `out_of_range` throw karta hai, jo accha hai, par `stoll` ki tarah ye `12a` ko 12 padh kar maan leta hai, aur `-0`, `+0` aur `007` bhi maan leta hai. Converter kabhi validator nahi hota.

> **Note:** 32-bit range `-2^31` se `2^31 - 1` hai. Negative taraf 1 lambi hai. Jab bhi `abs` se range jaancho, poochho: sabse chhoti value ka kya hota hai?

**C++: text jaancho, phir `long long` me zyada se zyada 10 digits.**

```cpp
string whyNot(const string& tok) {
    bool hasSign = tok[0] == '+' || tok[0] == '-';
    string digits = tok.substr(hasSign ? 1 : 0);
    if (digits.empty()) return "no digit after the sign";
    for (char ch : digits)
        if (ch < '0' || ch > '9') return "a character that is not a digit";
    if (digits[0] == '0' && (digits.size() > 1 || hasSign)) return "a leading zero or a signed zero";
    if (digits.size() > 10) return "more than 10 digits";
    long long value = 0;
    for (char ch : digits) value = value * 10 + (ch - '0');
    long long limit = (tok[0] == '-') ? 2147483648LL : 2147483647LL;
    if (value > limit) return "outside the 32-bit range";
    return "";
}
```

Function `NO` ki wajah lautata hai, ya `YES` ke liye khaali string. Isse test karna aasan hai: hamari table ki har row ke liye dekh sakte hain ki kaunsa niyam laga.

**Java: wahi, aur lambai jaanch ke baad `Long.parseLong` safe hai.**

```java
static String whyNot(String tok) {
    boolean hasSign = tok.charAt(0) == '+' || tok.charAt(0) == '-';
    String digits = tok.substring(hasSign ? 1 : 0);
    if (digits.isEmpty()) return "no digit after the sign";
    for (int i = 0; i < digits.length(); i++) {
        char ch = digits.charAt(i);
        if (ch < '0' || ch > '9') return "a character that is not a digit";
    }
    if (digits.charAt(0) == '0' && (digits.length() > 1 || hasSign)) return "a leading zero or a signed zero";
    if (digits.length() > 10) return "more than 10 digits";
    long value = Long.parseLong(digits);
    long limit = (tok.charAt(0) == '-') ? 2147483648L : 2147483647L;
    if (value > limit) return "outside the 32-bit range";
    return "";
}
```

Yahan `Long.parseLong` sirf un zyada se zyada 10 digits par use hota hai jo hum pehle jaanch chuke hain, to ye na throw kar sakta hai na overflow. Validation ke **baad** converter use karna theek hai.

## Code likho

Agar jaanch ka kram saaf hai, to ye hissa chhota hai. Pehle sanity checks:

- Kya sign sirf index 0 par maana jaata hai, aur zyada se zyada 1?
- Kya sirf sign wali entry mana hoti hai?
- Kya sign ke baad har character digit hone ke liye jaancha jaata hai?
- Kya shuruaati `0` sirf entry `0` ke liye allowed hai, bina sign?
- Kya koi value banane se pehle lambai jaanchi jaati hai?
- Kya minus sign ke liye limit `2147483648` aur warna `2147483647` hai?
- Kya output ek baar banta hai, kyunki 10^5 lines ho sakti hain?

[[code-tabs]]

Sabhi 5 programs jaanch ka ek hi kram follow karte hain. Python C++ aur Java versions ki tarah ek wajah wali string lautata hai, jo neeche ka visual dikhaata hai. C `scanf("%63s")` use karta hai, 30 characters ke liye kaafi bade buffer ke saath, aur seedhe characters par kaam karta hai. JavaScript sirf "sab digits" jaanchne ke liye chhota regular expression use karta hai, phir wahi zero, lambai aur limit jaanch; zyada se zyada 10 digits ke saath JavaScript number sateek hai.

## Jaancho aur seekho

Chalo code ko Example 1 par chalaate hain aur har entry ko uska faisla aur wajah milte dekhte hain.

[[visual:ration-code-dry-run]]

4 entries saari jaanch paas karti hain. Baaki 4 har ek 1 niyam par rukti hain: `2147483648` range par, `007` aur `-0` zeros par, aur `12a` digits par.

**Time complexity:** O(total length). Har entry constant baar scan hoti hai, aur value banana zyada se zyada 10 digits chhoota hai. `7 · 10^5` characters ke liye ye zyada se zyada kuch million kadam hain.

**Space complexity:** Har entry ke liye O(1) extra, plus output.

Dilchasp observations:

- **Convert karne se pehle text validate karo.** Value har type ke liye badi ho sakti hai, aur converters wo spellings maan lete hain jo format mana karta hai.
- **"10 se zyada digits" ek muft range check hai,** jab shuruaati zeros bahar ho chuke hon.
- **32-bit range asymmetric hai.** `-2147483648` valid hai, `2147483648` nahi.
- **Zero khaas hai.** Ye akela number hai jiska pehla digit `0` ho sakta hai, aur akela jiska sign nahi ho sakta.
- **Boolean ki jagah wajah lautaana** checker ko test karna aur samjhaana aasan banata hai.

Humne kaise test kiya:

- Brute force, full-match pattern plus Python ke big integers, ne har chhota test jaancha.
- `-0`, `+0`, `00`, `007` aur `-0123` `Integer.parseInt` aur `0` ke aage sign wale pattern ko pakadte hain.
- `-2147483648` dono signs ke liye ek limit ko pakadta hai.
- Saari 4 seemaaon se 60 ke andar ki values, plus sign ke saath aur bina.
- 20 se 30 digits ki entries jo `m · 2^64 + v` ke barabar hain, bina lambai jaanch bani value ko pakadti hain (wo `v` par ghoom jaati hain).
- Akele signs, 2 signs, letters, dots, commas, underscores aur exponents.
- 1 se 10 digits ki har lambai ki 10^5 valid entries, aur ek test jahan har jawab `NO` hai.

Aam galtiyan:

- `parseInt`, `stoi` ya `atoi` ko faisla karne dena.
- `abs(value) <= 2147483647` use karna.
- Lambai jaanchne se pehle value banana.
- `0` se pehle sign maan lena, ya bhool jaana ki khud `0` valid hai.
- Sirf sign wali entry maan lena.
- `YES` ki jagah `Yes` ya `yes` print karna.

Is chapter ke related problems: `ledger-line-number-sum` (dheela niyam: shuruaati zeros aur `-0` ginte hain, aur hum values jodte hain), `meter-reading-parser` (line ke aage se number padho aur mana karne ki jagah 32-bit range me clamp karo), aur `app-version-compare` (kisi bhi type ke liye bahut lambe numbers, shuruaati zeros hata kar strings ki tarah compare).

Interview follow-ups:

- **Agar field 64-bit hota to?** Wahi kram 19-digit cutoff aur limits `9223372036854775808` aur `9223372036854775807` ke saath chalta hai. Par negative limit khud signed 64-bit variable me nahi aati, to value banakar compare karna ab safe nahi. Iski jagah digit string ko limit string se compare karo: agar lambai alag hai, to chhoti wali chhoti hai; agar barabar hai, to seedha string comparison numbers wala hi kram deta hai.
- **Agar shuruaati zeros allowed hote to?** Pehle unhe hatao, kam se kam 1 digit rakho, phir bache hue par lambai aur range jaanch lagao.
- **Agar range ke bahar ki values ko mana karne ki jagah clamp karna ho to?** Ye purana "string to integer" parser hai: `meter-reading-parser`.
- **Bina kisi 64-bit type ke range kaise jaanchoge?** Strings compare karo: 10 digits ki string range me hai jab wo `"2147483647"` (ya minus sign ke liye `"2147483648"`) se zyada nahi, seedhe string comparison se, kyunki dono ki lambai same hai.
- **Agar office duplicate codes bhi mana karna chahe to?** Har maani gayi value ko hash set me daalo aur pehle dekhi value ke liye `NO` do.

**Revision card:** shakal (1 optional sign, kam se kam 1 digit, sirf digits), zeros (pehla digit `0` sirf entry `0` ke liye), lambai (10 se zyada digits = `NO`), phir 64 bits me value, `-` ke liye `2147483648` ya warna `2147483647` se; har entry O(length).

**Jab input kisi bhi type se bada ho sakta hai, to pehle text ko bolne do: characters, zeros aur lambai jaancho, aur sirf wahi convert karo jo pehle se chhota pata hai.**
