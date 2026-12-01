## Samasya

**`4.07.2` jaise 2 firmware tags ko baayein se part by part, numbers ki tarah milao. Leading zeros nahi gine jaate, gayab part 0 hai, aur ek part 30 digits tak lamba ho sakta hai (plus kitne bhi leading zeros). Har jodi ke liye `<`, `=` ya `>` print karo.**

```
Input:
3
4.07.2 4.7.10
1.0.0 1
10.1 9.99

Output:
<
=
>
```

Pehli jodi me parts `4` aur `4` hain (barabar), `07` aur `7` (barabar, zero nahi gina jaata), phir `2` aur `10`: 2 chhota hai, to `a` purana hai. Doosri jodi me `1` ka doosra ya teesra part nahi hai, to wo 0 gine jaate hain, aur sab barabar hai. Teesri jodi me pehle parts `10` aur `9` turant faisla kar dete hain.

## Samasya samjho

Shayad tumne pehle versions milaye hain, aise problem me jahan har part me zyada se zyada 9 digits the. Tab har part `int` me aata hai, aur tum use `x = x * 10 + digit` se padh kar numbers mila sakte ho. **Ye problem wo tool chheen leta hai.** Ek part me 30 digits ho sakte hain, jo lagbhag `10^30` hai, jabki sabse bada 64-bit integer lagbhag `9.2 · 10^18` hai. Aur ek part me laakhon leading zeros ho sakte hain. To hume numbers ko **numbers banaye bina** milana hai.

Kaam ko 2 chhote sawaalon me baant lete hain.

**Sawaal 1: parts par kaise chalein?** Baayein se, ek baar me `a` ka 1 part aur `b` ka 1 part. Agar ek tag ke parts khatam ho gaye, to uska part 0 hai. Pehli alag jodi par ruko; agar koi jodi alag nahi, to jawab `=` hai.

**Sawaal 2: 2 parts ko numbers ki tarah kaise milayein, sirf unke digits ko text ki tarah use karke?** Ye problem ka dil hai, aur iska saaf jawab hai:

1. Leading zeros hatao. `000123` `123` banta hai, aur `0000` khaali string banta hai, jo 0 ka matlab hai.
2. Ab **lengths** milao. Zyada digits me likha number (bina leading zeros ke) bada hai. `1000` me 4 digits hain aur `999` me 3, to `1000 > 999`.
3. Agar lengths barabar hain, to strings ko **character by character** milao, dictionary ki tarah. Ek hi length ki 2 digit strings ke liye dictionary order bilkul number order hai: pehli jagah jahan wo alag hain wahi faisla karti hai, aur wahan bada digit matlab bada number.

Sample 3, part by part:

| a | b | part | a's part | b's part | after removing zeros | result |
|---|---|---|---|---|---|---|
| `0` | `0.0.0.0` | 1 to 4 | `0`, then missing | `0`, `0`, `0`, `0` | all empty | `=` |
| `2.10` | `2.9` | 2 | `10` | `9` | 2 digits vs 1 digit | `>` |
| `7` | `7.0.1` | 3 | missing | `1` | empty vs `1` | `<` |
| `1.01` | `1.001` | 2 | `01` | `001` | `1` vs `1` | `=` |

> **Note:** Digit strings par dictionary order number order **sirf tab hai jab 2 strings ki length ek ho**. Strings ki tarah `"10" < "9"`, kyunki `'1' < '9'`. Strings ki tarah `"07" < "7"`, kyunki `'0' < '7'`. Numbers ki tarah dono galat hain, aur dono me lengths alag hain. Pehle zeros hatana aur doosre lengths milana dono theek kar deta hai.

Solution ka shape:

```
read q -> for each pair: walk the parts of a and b -> strip zeros -> compare by length, then by digits -> print < = >
```

### Input ke baare me sawaal

- Jodi kaise padhun? **Token by token.** Tag me spaces nahi hote, aur line ke 2 tags 1 space se alag hain. `cin >> a >> b` chalta hai, aur Java me `StringTokenizer` bhi.
- Part kaisa dikh sakta hai? **1 ya zyada digits.** Wo `0`, `00000`, `7`, `007`, ya zeros ki lambi line ke baad 30 significant digits ho sakta hai.
- Kya tag dot se shuru ya khatam ho sakta hai, ya usme `..` ho sakta hai? **Nahi.** Har part me kam se kam 1 digit hai.
- Tag kitna lamba ho sakta hai? **Lagbhag poore input jitna: `8 · 10^5` characters.** Ek part `799980` zeros ke baad akela `5` ho sakta hai, ya ek tag me `0` ke 300000 parts ho sakte hain.
- Kitni jodiyan? **`10^5` tak.** Size cap ki wajah se bahut characters wali jodiyan kam hoti hain.

### Output ke baare me sawaal

- Kya print karun? **Har line me 1 character: `<`, `=` ya `>`**, `a` ki nazar se. `<` matlab `a` purana hai.
- `=` kab hai? **Jab parts ki har jodi numbers ki tarah barabar ho**, gayab parts ko 0 gin kar. Leading zeros aur ant ke `.0` parts kabhi fark nahi daalte.
- Kitni lines? **Theek `q`.**

Ab task pata hai. Chalo solution dhoondhte hain.

## Hal tak pahuncho

Haath se examples try karte hain, har ek alag shortcut todne ke liye chuna gaya.

**Example 1:** Sample 1: `4.07.2 4.7.10` → `<`, `1.0.0 1` → `=`, `10.1 9.99` → `>`.

**Kyun ye example?** Isme tag ke andar leading zero hai (`07`), ek jodi jisme faisla karne wale parts ki lengths alag hain (`2` aur `10`), ek jodi jo sirf isliye barabar hai ki gayab parts 0 hain, aur ek jodi jo bilkul pehle part par tay hoti hai. Poore tags ka seedha string comparison galat wajah se `"4.07.2" < "4.7.10"` kehta hai (`'0' < '7'`), aur `"10.1" < "9.99"`, jo seedha galat hai.

**Example 2:** `3.123456789012345678901234567890 3.123456789012345678901234567891` → `<`, aur `000000000000000000000000000000000000009.1 9.000001` → `=`.

**Kyun ye example?** Doosre parts me 30 digits hain. `Long.parseLong` un par exception phenkta hai, aur C++ me `stoll` `out_of_range` phenkta hai. `double` sirf lagbhag 16 significant digits rakhta hai, to wo in 2 parts ko barabar kahega aur `=` print karega. Doosri jodi me 9 ke aage 38 leading zeros hain: ye dikhata hai ki zeros hatne tak characters ki ginti ka koi matlab nahi.

**Example 3:** `0 0.0.0.0` → `=`, `2.10 2.9` → `>`, `7 7.0.1` → `<`, `1.01 1.001` → `=`.

**Kyun ye example?** Har line ek shortcut todti hai. `0` aur `0.0.0.0`: "lamba tag naya hai" `<` kehta hai. `2.10` aur `2.9`: "parts ko strings ki tarah milao" `<` kehta hai. `7` aur `7.0.1`: "chhota tag khatam ho to ruko" `=` kehta hai. `1.01` aur `1.001`: "parts ko strings ki tarah milao" `>` kehta hai, kyunki `"01" > "001"`.

**Example 4:** `0001.000000000000000000000000000002 1.2` → `=`.

**Kyun ye example?** `a` ka doosra part 30 characters lamba hai, aur `b` ka doosra part 1 character. Zeros hatane ke baad dono `2` hain. Zeros hatane se **pehle** lengths milana `a` ko naya kahega.

Example 3 ki doosri jodi ko shuru se haath se karte hain: `a = 2.10`, `b = 2.9`.

- Part 1: `2` aur `2`. Hatane ko koi zeros nahi. Same length (1), same digits. Barabar, aage chalo.
- Part 2: `10` aur `9`. Hatane ko koi zeros nahi. Lengths 2 aur 1: `a` ke part me zyada digits hain, to wo bada hai. Ruko: jawab `>` hai.

Aur teesri jodi: `a = 7`, `b = 7.0.1`.

- Part 1: `7` aur `7`: barabar.
- Part 2: `a` ka part 2 nahi hai, to wo khaali string (0) hai. `b` ka part `0` hai, jo hat kar khaali string banta hai. Barabar.
- Part 3: `a` ka part 3 nahi: khaali. `b` ka part `1` hai. Lengths 0 aur 1: `b` bada hai. Ruko: `<`.

Observations:

- **Gayab part aur `0`, `00`, `000` wala part sab ek hi khaali string ban jaate hain.** To "gayab parts 0 hain" ka koi extra kharcha nahi: jab tag khatam ho jaaye, bas khaali string use karo.
- **Zeros hatane ke baad length pehle faisla karti hai.** Sirf barabar lengths par hum digits dekhte hain, aur tab dictionary order number order hai.
- **Hum pehle fark par rukte hain.** Uske baad kuch maayne nahi rakhta, ye bhi nahi ki kitne parts bache hain.
- **Part ko kabhi number mat banao.** Na `int`, na `long`, na `double`. String hi number hai.

**Pehle ek galat mod.** "Dots par split karo aur parts ki har jodi strings ki tarah milao." Ye natural lagta hai, aur Sample 1 ki pehli jodi par ye sahi jawab `<` bhi print karta hai, par galat wajah se: ye doosre part par rukta hai kyunki strings ki tarah `"07" < "7"`, jabki asli fark teesre part par hai. Phir `2.10` aur `2.9` aate hain: dictionary order me `"10" < "9"`, to ye `<` print karta hai. **Par ye galat jawab deta hai!** 10 9 se bada hai. **Seekh: dictionary order pehle characters pehle milata hai, par numbers ke liye digits ki ginti kisi bhi ek digit se zyada maayne rakhti hai. Pehle lengths milao, aur sirf barabar lengths par characters milao.**

**Ek doosra galat mod.** "Common parts milao; agar sab barabar hain, to zyada parts wala tag naya hai." `1.0.0` aur `1` par ye `<` print karta hai. **Par ye galat jawab deta hai!** Extra parts 0 hain, aur 0 kuch nahi jodta. **Seekh: jab rule kahe "gayab part 0 gina jaata hai", to lambe tag ke ant tak chalo aur har extra part ko 0 se milao. Sirf non-zero extra part tag ko naya banata hai.**

**Ek teesra galat mod.** "Parts numbers hain, to unhe `Long.parseLong` se parse karo." Ye har chhote test par chalta hai. Phir 20 digits ka part aata hai, aur Java `NumberFormatException` phenkta hai; C++ ka `stoll` `out_of_range` phenkta hai; `atoll` chupchaap kachra lauta deta hai. **Seekh: type chunne se pehle constraints padho. 30 digits 64 bits me nahi aate, isliye part ko string hi rehna hai.**

### Brute force

Ek simple sahi idea: chhote part ke aage zeros laga kar 2 parts ko barabar lamba banao, phir unhe strings ki tarah milao. Barabar lengths ke saath, leading zeros hone par bhi dictionary order number order hai, kyunki dono strings ek hi width tak bhari gayi hain:

```
for each part index k:
    x = part k of a, or "0" if missing
    y = part k of b, or "0" if missing
    while length(x) < length(y): x = "0" + x
    while length(y) < length(x): y = "0" + y
    if x < y: answer <, stop
    if x > y: answer >, stop
answer =
```

Ye sahi hai: leading zeros bharne se number nahi badalta, aur ek hi length ki 2 digit strings un numbers ki tarah milti hain jo wo likhti hain.

Ye kitna slow hai? Line `x = "0" + x` 1 zyada character wali **nayi string** banati hai, aur usme poora `x` copy karti hai. Agar ek part me `8 · 10^5` leading zeros hain aur doosra part `3` hai, to loop `3` me lagbhag `8 · 10^5` zeros, ek baar me 1, jodta hai, aur copies lagbhag `(8 · 10^5)^2 / 2 = 3.2 · 10^11` characters tak judti hain. Is brute force ka hamara C++ version us test par lagbhag 18 seconds leta hai, 1 second limit ke saamne. (`string(d, '0') + x` se 1 step me padding linear hogi, par wo phir bhi bekaar me zero run jitni lambi string banati hai.)

Waste kahan hai? Hum lengths barabar karne ke liye zeros **jodte** hain, jabki hum zeros **hata** kar seedhe lengths mila sakte the. Zeros hatane ke liye koi nayi string nahi chahiye: bas ek start index unke aage le jao.

### Optimal

Har jodi ke liye dono tags par ek ek index ke saath chalo.

1. **Agla part dhoondho.** Current index se agle dot (ya ant) tak scan karo. Wo hissa part hai.
2. **Uske leading zeros chhodo.** Start index ko aage badhao jab tak wo `'0'` par hai aur part ke andar hai. Jo bachta hai wo bina zeros ka part hai; wo khaali ho sakta hai, jiska matlab 0 hai.
3. **Agar tag me koi part nahi bacha,** to uska part khaali string hai.
4. **2 hataye hue parts milao:** agar lengths alag hain, to lamba wala bada hai. Agar lengths barabar hain, to character by character milao.
5. Agar wo alag hain, `<` ya `>` print karo aur ruko. Warna agle part par jao. Agar dono tags khatam ho jaayein, `=` print karo.

Example 4, `0001.000000000000000000000000000002` aur `1.2`, chalate hain:

| part | a's part | stripped | b's part | stripped | compare |
|---|---|---|---|---|---|
| 1 | `0001` | `1` | `1` | `1` | equal |
| 2 | 30 characters, ending in `2` | `2` | `2` | `2` | equal |
| 3 | missing | empty | missing | empty | both tags ended |

Dono tags saare parts barabar ke saath khatam hote hain: `=`.

Aur Example 2, jodi 1: part 1 `3` aur `3` hai. Part 2: dono hataye hue parts me 30 digits hain, to lengths barabar hain, aur hum characters milate hain. Pehle 29 characters milte hain, aur 30th par `'0' < '1'`. To `a` purana hai: `<`. Humne kabhi number nahi banaya. Humne 30 characters milaye, jo utna hi sasta hai jitna 2 integers milana hota.

Ab Sample 1 ki pehli jodi, `4.07.2` aur `4.7.10`, un 2 indexes `ia` aur `ib` ke saath jo code chalata hai. `a` me 6 characters hain (indexes 0 se 5) aur `b` me bhi 6.

| step | ia before | a's part | stripped | ib before | b's part | stripped | ia, ib after | compare |
|---|---|---|---|---|---|---|---|---|
| 1 | 0 | `4` | `4` | 0 | `4` | `4` | 2, 2 | equal |
| 2 | 2 | `07` | `7` | 2 | `7` | `7` | 5, 4 | equal |
| 3 | 5 | `2` | `2` | 4 | `10` | `10` | 7, 7 | lengths 1 and 2: `<` |

Dekho ki 2 indexes alag speed se chalte hain: `a` ka doosra part `07` `b` ke `7` se 1 character lamba hai, to step 2 ke baad `ia` 5 hai aur `ib` 4. Isiliye har tag ko apna index chahiye; parts apne number (pehla, doosra, teesra) se line up hote hain, text me apni position se nahi.

**C++.**

```cpp
// The part of v that starts at index i: returns its digits without leading zeros ("" means 0),
// and moves i past the part and its dot.
string nextPart(const string &v, size_t &i) {
    size_t j = i;
    while (j < v.size() && v[j] != '.') j++;
    size_t s = i;
    while (s < j && v[s] == '0') s++;   // skip the leading zeros
    string part = v.substr(s, j - s);
    i = j + 1;
    return part;
}

// for each pair (a, b):
size_t ia = 0, ib = 0;
char verdict = '=';
while (ia < a.size() || ib < b.size()) {
    string x = ia < a.size() ? nextPart(a, ia) : "";   // a missing part is 0
    string y = ib < b.size() ? nextPart(b, ib) : "";
    if (x != y) {
        if (x.size() != y.size()) verdict = x.size() < y.size() ? '<' : '>';
        else verdict = x < y ? '<' : '>';
        break;
    }
}
```

`substr(s, j - s)` sirf zeros ke **baad** ka part copy karta hai, jo zyada se zyada 30 characters hai. Zeros ki lambi lines `s` chala kar chhodi jaati hain, copy nahi hoti. Ek hi length ki 2 `std::string`s par `x < y` dictionary order hai, jo yahan chahiye. `i = j + 1` set karna dot ke aage koodta hai; aakhri part par `i` `v.size() + 1` ban jaata hai, jo us tag ke liye loop bhi khatam karta hai.

**Java.**

```java
static int pos;   // index into the version being read

// The part that starts at pos, without its leading zeros ("" means 0); moves pos past its dot.
static String nextPart(String v) {
    int j = pos;
    while (j < v.length() && v.charAt(j) != '.') j++;
    int s = pos;
    while (s < j && v.charAt(s) == '0') s++;   // skip the leading zeros
    String part = v.substring(s, j);
    pos = j + 1;
    return part;
}

// for each pair (a, b):
int ia = 0, ib = 0;
char verdict = '=';
while (ia < a.length() || ib < b.length()) {
    String x = "", y = "";   // a missing part is 0
    if (ia < a.length()) { pos = ia; x = nextPart(a); ia = pos; }
    if (ib < b.length()) { pos = ib; y = nextPart(b); ib = pos; }
    if (!x.equals(y)) {
        if (x.length() != y.length()) verdict = x.length() < y.length() ? '<' : '>';
        else verdict = x.compareTo(y) < 0 ? '<' : '>';
        break;
    }
}
```

Java me strings ko `equals` aur `compareTo` se milao, kabhi `==` se nahi, jo objects milata hai, unka text nahi. `compareTo` negative number, 0 ya positive number lautata hai, aur ek hi length ki 2 digit strings ke liye uska sign number comparison ka sign hai. Java me reference parameters nahi hote, isliye index ek chhote static field `pos` me rehta hai jise `nextPart` aage badhata hai.

**`split` ka kya?** Har tag ko `"."` par split karke phir har part ke zeros hatana speed ke liye theek hai, kyunki splitting linear hai. Ye saare parts ki list banata hai, jo 300000 zero parts wale tag ke liye badi list hai, par phir bhi linear. Python aur JavaScript references `split` use karte hain kyunki wahan ye saaf padhta hai. Java me yaad rakho ki `split` regular expression leta hai, to dot `"\\."` likhna padta hai; `split(".")` har character par split karta hai aur khaali array lautata hai.

**Ye sahi kyun hai?** Har part index ke liye hataye hue strings 2 numbers ke sabse chhote decimal roop hain (0 khaali string ki tarah likha). Do aise roop theek tab barabar hain jab numbers barabar hain. Agar unki lengths alag hain, to lambe wale ka 10 ki oonchi power par non-zero digit hai, to wo bada number hai. Agar lengths barabar hain, to pehla alag digit 10 ki us sabse oonchi power par hai jahan wo alag hain, aur wahan bada digit bada number banata hai, jo bilkul dictionary order hai. Tag ka comparison pehle us part se tay hota hai jahan numbers alag hain, jo wahi pehla part hai jahan hum rukte hain.

## Code likho

Submit karne se pehle sanity checks:

- Kya tum lengths milane se **pehle** leading zeros hatate ho?
- Kya sirf zeros wala part, jaise `000`, khaali string banta hai, gayab part jaisa?
- Jab ek tag ke parts khatam ho jaayein, kya tum uske liye khaali string ke saath chalte rehte ho, jab tak doosra tag bhi khatam na ho?
- Barabar lengths ke saath kya tum characters ko dictionary order me milate ho?
- Kya tum parts ke liye `int`, `long`, `double` aur `parseLong` se bachte ho?
- Kya zeros ki lambi lines index chala kar chhodi jaati hain, nayi strings bana kar nahi?
- Java me kya tum strings ko `equals` aur `compareTo` se milate ho, aur split karte ho to `"\\."` par?

**Loop ke ant ke baare me.** Tag ke aakhri part ke baad index ant se 1 aage koodta hai (chhodne ko koi dot nahi, par `j + 1` phir bhi use hota hai). Test `ia < a.size()` tab false hai, to us tag ka har baad wala part khaali string hai. Loop tabhi khatam hota hai jab dono tags khatam ho jaayein. Agar condition `||` ki jagah `&&` se likho, to loop chhota tag khatam hote hi ruk jaata hai, aur `7` aur `7.0.1` `=` nikalte hain.

**Output ke baare me.** 1 character ki `10^5` tak lines. Unhe 1 string me ikattha karo aur ek baar print karo.

**Part ke size ke baare me.** Hatane ke baad part me zyada se zyada 30 characters hain, to har comparison chhota hai. Asli kaam bas tags ke characters ko ek baar scan karna hai, jo input me linear hai.

**Brute force ke against test karo.** Chhote parts wale random tags banao, kabhi 1 se 3 leading zeros ke saath, kabhi ant me `.0` parts jod kar, aur kabhi 1 part ko 1 se badal kar. Ek simple checker se milao jo har hataye hue part ko exact integer banata hai (Python integers ki koi had nahi) aur lists milata hai; hamara `brute.py` theek yahi karta hai. Ye string-compare bug, longer-is-newer bug aur khaali parts ki koi bhi chook seconds me pakad leta hai. 30-digit parts ke liye aise tags jodo jinke parts 25 se 30 digits lambe hon, taaki `long` wala solution turant fail ho.

[[code-tabs]]

C++, Java aur Python versions parts ko ek hi order me chalte hain aur ek hi jagah rukte hain. C version har part ko tag me start index aur length ki tarah rakhta hai, aur lengths milne par 2 parts ko `memcmp` se milata hai, to wo kabhi koi part copy nahi karta. JavaScript version `"."` par split karta hai aur zeros ko regular expression `/^0+/` se hatata hai. Har version parts ko strings ki tarah milata hai, isliye kisi version ko big number type kabhi nahi chahiye.

## Jaancho aur seekho

Python code ko Sample 1 par chalate hain aur zeros hatne ke baad parts ki har jodi, aur har jawab dekhte hain.

[[visual:firmware-tag-dry-run]]

Pehli jodi me parts `4` aur `4`, phir `7` aur `7`, phir `2` aur `10` bante hain, jo alag hain: `<`. Doosri jodi me gayab parts khaali strings banne par har part barabar hai: `=`. Teesri jodi me `10` aur `9` pehle part par alag hain: `>`.

**Time complexity:** O(L), jahan L input ke kul characters hain. Har tag ka har character constant baar dekha jaata hai: ek baar dot dhoondhte waqt, ek baar zeros chhodte waqt, aur zyada se zyada ek baar milate waqt. Ek baar me 1 zero bharne wala brute force worst case me O(L^2) hai: `8 · 10^5` zeros wale 1 part ke liye lagbhag `3 · 10^11` copy hue characters.

**Space complexity:** tag padhne ke liye O(L). Har hataya hua part zyada se zyada 30 characters hai.

Dilchasp observations:

- **Milane ke liye number ko number banna zaroori nahi.** Uske digits, leading zeros hata kar, sab kuch rakhte hain: pehle length, phir digits.
- **Khaali string 0 ka achha naam hai.** Ye "gayab part" aur "part 0" ko bina kisi special case ke ek hi cheez bana deta hai.
- **Shortcuts kinaaron par fail hote hain.** Seedha string order `10` aur `9` par fail hota hai, "lamba naya hai" `1.0.0` aur `1` par, aur integer parsing 30 digits par. Har ek zyaadatar random tests paas karta hai.
- **Hatao, jodo mat.** Zeros hatana index chalata hai; zeros bharna strings banata hai. Dono sahi jawab dete hain, par sirf ek linear hai.
- **Big-number libraries theek aise hi milati hain.** Big integer digits (ya digit blocks) ki list ki tarah rakha jaata hai, aur comparison pehle length check karta hai, phir upar se digits.

Humne kaise test kiya:

- Exact integers wale checker ne har chhota test check kiya.
- `10` aur `9`, `100` aur `99` aur `2.10` aur `2.9` jaise parts seedha string comparison pakadte hain.
- `1.0` aur `1.0.0.0` jaise tags, aur `0` ke saamne 300000 zero parts wala tag, "lamba tag naya hai" pakadte hain.
- 20 se 30 digits ke parts, aur text ki tarah `2^63` aur `2^64 + 1`, part ko 64-bit integer me parse karna pakadte hain.
- 30 characters wale parts jo hat kar 1 digit bachte hain, zeros hatane se pehle lengths milana pakadte hain.
- 1-digit part ke saamne `8 · 10^5` leading zeros wala part ek baar me 1 zero bharna pakadta hai.
- 1-digit tags ki `10^5` jodiyan padhne aur print karne ki speed check karti hain.

Aam galtiyan:

- Parts, ya poore tags, ko seedhi strings ki tarah milana.
- Leading zeros hatane se pehle lengths milana.
- Extra parts 0 hone par bhi lambe tag ko naya maanna.
- Chhota tag khatam hone par ruk jaana.
- Parts ko `int`, `long`, `double`, `parseLong` ya `stoll` se parse karna.
- Ek baar me 1 zero bharna, ya har zero ke liye nayi string banana.
- Java me `split(".")` likhna.

Is chapter ke related problems: `meter-reading-parser` (text se number limits par dhyan ke saath padho), `ration-card-number-check` (decide karo ki text valid 32-bit integer hai ya nahi) aur `ledger-line-number-sum` (line ke integer tokens dhoondho aur jodo).

Interview follow-ups:

- **Agar parts me letters bhi ho sakte hain, jaise `1.2.0-beta`?** Tab letters ke liye ek rule chahiye, jaise "bina suffix wali release suffix wali se nayi hai". Har part ko uske number aur suffix me todo, numbers ko yahan ki tarah milao, aur phir suffixes ko tay rule se.
- **Tags ki list kaise sort karoge?** Is comparison ko sort ke comparator ki tarah use karo. Har comparison O(length) hai, to `m` tags sort karna O(m log m) comparisons leta hai.
- **Agar wahi tags baar baar milane hon?** Har tag ko ek baar normalise karo: har part ke zeros hatao aur ant ke khaali parts gira do. Tab 2 normalised tags theek tab barabar hain jab unki part lists barabar hain, jo unhe hash map me daalna aasaan banata hai.
- **Agar parts negative ho sakte hain?** `-` sign wala part bina sign wale kisi bhi part se chhota hai; 2 negative parts ke beech comparison ulta hai. Pehle sign sambhalo, phir wahi length-then-digits rule.
- **Kya bina kisi extra string ke kar sakte ho?** Haan, C version ki tarah: har part ko tag me start index aur length ki tarah rakho, aur characters ko jagah par milao.

**Revision card:** har part ke leading zeros hatao (0 aur gayab `""` ban jaate hain); zyada digits matlab bada; same length strings ki tarah milti hai; pehle fark par ruko; O(L).

**Kisi bhi type se bade numbers milane ke liye leading zeros hatao, phir pehle length aur doosre digits milao.**
