## Samasya

**Text ki 1 line di hai jisme words aur rakam mile-jule hain. Wo tokens dhoondho jo integers hain (ek optional `+` ya `-`, phir digits, aur kuch nahi), aur print karo ki kitne hain aur unka jod kya hai.**

```
Input:
Sold 12 bags, -3 discount, got +450 and 7kg rice -0

Output:
4 459
```

Line me 11 tokens hain. Unme se chaar integers hain: `12`, `-3`, `+450` aur `-0`. Unka jod `12 - 3 + 450 + 0 = 459` hai. Token `7kg` digit se shuru hota hai, par uske baad letters hain, to wo word hai. `bags,` aur `discount,` bhi words hain.

## Samasya samjho

Turant code par mat koodo. Ye problem "todo aur jodo" jaisa dikhta hai, aur isi wajah se isme galti karna aasan hai. Pehle niyam ka har shabd pakka karte hain.

Line **tokens** se bani hai. Token **characters ka aisa run hai jisme koi space nahi**. Spaces sirf tokens ko alag karte hain; 1 space ho sakta hai ya kai, aur line spaces se shuru ya khatam ho sakti hai. To `   5   6  ` me 2 tokens hain, `5` aur `6`.

Ek token **integer** tab hai jab wo theek ye ho:

1. **ek optional sign**, 1 character, `+` ya `-`,
2. phir **1 ya zyada digits** `0` se `9`,
3. aur **kuch nahi**.

Chalo niyam ko kai tokens par aazmaate hain, kyunki poora problem isi niyam me hai:

| token | integer? | kyun |
|---|---|---|
| `250` | haan | sirf digits |
| `+40` | haan | 1 sign, phir digits |
| `-0` | haan | value 0 |
| `007` | haan | shuru ke zero chalte hain, value 7 hai |
| `7kg` | nahi | digits ke baad letters |
| `3.5` | nahi | dot digit nahi hai |
| `1,000` | nahi | comma digit nahi hai |
| `1_000` | nahi | underscore digit nahi hai |
| `+-4` | nahi | 2 signs |
| `-` | nahi | sign hai par koi digit nahi |
| `4-` | nahi | sign aakhir me hai |

**Zaroori baat: token integer tabhi hai jab uska har ek character niyam me fit ho.** Digit se shuru hona kaafi nahi, aur "meri language ise number bana leti hai" bhi kaafi nahi. Thodi der me dekhenge ki kai library functions un tokens ko haan bolte hain jinhe niyam nahi bolta hai.

Output **2 numbers** hai: kitne integer tokens hain, phir unka jod. Agar koi token integer nahi, to jawab `0 0` hai.

Hal ka dhaancha, hal jaanne se pehle:

```
read the line -> split at spaces -> for each token: is it [sign] digits? -> if yes: count it, add its value -> print count and sum
```

> **Note:** Jab problem koi format define kare, to code se pehle tokens ki ek chhoti table aur har ek ka jawab likho, jaise upar. Us table ki har row ek test hai jo baad me chala sakte ho, aur tricky rows dikhaati hain ki kaunse library shortcuts khatarnaak hain.

### Input ke baare me sawaal

- Line kitni lambi hai? **1 se 2 · 10^5 characters tak.**
- Kaunse characters aa sakte hain? **Spaces aur printable ASCII, codes 33 se 126.** Yaani letters, digits aur punctuation; tabs nahi aur koi aur line break nahi.
- Kya line spaces se shuru ya khatam ho sakti hai? **Haan.** Kya ek saath kai spaces ho sakte hain? **Haan.** Todte waqt khaali tukde chhodne honge.
- Kya poori line spaces ki ho sakti hai? **Nahi.** Kam se kam 1 character space nahi, to kam se kam 1 token hai.
- Ek integer token me kitne digits ho sakte hain? **Sign ke baad zyada se zyada 12.** To 1 rakam size me 10^12 se kam hai. Ye bhi 32-bit `int` me nahi aata, jiski sabse badi value 2147483647 hai.
- Jod kitna bada ho sakta hai? 12 digits ka token aur ek space 13 characters hain, to aisi lagbhag 15400 rakam tak ho sakti hain. **Jod size me lagbhag 1.5 · 10^16 tak ja sakta hai.** Iske liye 64-bit type chahiye: C++ me `long long`, Java me `long`.

### Output ke baare me sawaal

- Agar koi integer na ho to? **`0 0` print karo.**
- Kya jod negative ho sakta hai? **Haan,** rakam negative ho sakti hain.
- Kya `-0` ginta hai? **Haan.** Ye 1 integer hai jiski value 0 hai, to ginti me 1 aur jod me 0 judta hai.

Chhote sawaal, par har ek code badalta hai: hum kaise todte hain, kaise jaanchte hain, aur jod kis type me rakhte hain.

Ab task pata hai. Chalo hal dhoondhte hain.

## Hal tak pahuncho

Pehle kuch cases haath se nikaalte hain.

**Example 1:** `Sold 12 bags, -3 discount, got +450 and 7kg rice -0` → `4 459`.

**Kyun ye example?** Isme saade words, punctuation wale words, ek negative rakam, `+` wali rakam, tricky `-0`, aur `7kg` hai, ek word jo digit se shuru hota hai. Isme 11 tokens hain, itne kam ki dimaag me ho jaayein.

**Example 2:** `Rent 3000000000 deposit 0050 +-20 1,000 - +` → `2 3000000050`.

**Kyun ye example?** Isme ek rakam hai jo 32-bit `int` me nahi aati, ek rakam shuru ke zeros ke saath, aur 4 tokens jo number jaise dikhte hain par nahi hain: 2 signs, ek comma, aur akele signs. Jo program inme se kisi ek me bhi laaparwah hai, wo kuch aur print karta hai.

**Example 3:** `Holiday today, shop closed` → `0 0`.

**Kyun ye example?** Koi integer hai hi nahi. Ye jaanchta hai ki program tab bhi 2 numbers, `0 0`, print kare, aur kuch na print kare ya crash na ho.

Chalo Example 1 par index 0 se shuru karte hain aur har token haath se jaanchte hain:

- Token 1, `Sold`: pehla character `S` na sign hai na digit. Word.
- Token 2, `12`: koi sign nahi; `1` aur `2` digits hain. Integer. Ginti 1, jod 12.
- Token 3, `bags,`: word.
- Token 4, `-3`: 1 sign, phir digit `3`. Integer. Ginti 2, jod `12 + (-3) = 9`.
- Token 5, `discount,`: word.
- Token 6, `got`: word.
- Token 7, `+450`: 1 sign, phir `4`, `5`, `0`. Integer. Ginti 3, jod `9 + 450 = 459`.
- Token 8, `and`: word.
- Token 9, `7kg`: `7` digit hai, par `k` nahi. Word.
- Token 10, `rice`: word.
- Token 11, `-0`: 1 sign, phir digit `0`. Integer, value 0. Ginti 4, jod 459.

Hum `4 459` print karte hain. Yahi poora algorithm hai: todo, jaancho, jodo.

Observations:

- **Har token akela tay hota hai.** `7kg` number hai ya nahi, ye uske padosiyon par nirbhar nahi. To tokens par 1 pass kaafi hai.
- **Jaanch ko token ka har character dekhna hoga.** Token apne aakhri character par bhi galat ho sakta hai (`50/-`), to sirf pehla character dekhna kaafi nahi.
- **Value aur jaanch 2 alag kaam hain.** Pehle tay karo "kya ye integer hai?", phir uski value nikaalo. Dono ko milaane me hi bugs chhupte hain.
- **Jod ko 64 bits chahiye.** 1 rakam bhi 2^31 − 1 se aage ja sakti hai.

### Brute force

Sabse seedha idea: niyam ko ek pattern ki tarah likho aur **regular expression** se har token jaancho. Pattern "optional sign, phir 1 ya zyada digits, aur poora token" hai `[+-]?[0-9]+`, jise **poore** token se match karna hai (Python me `re.fullmatch`, `re.match` nahi, jo `7kg` maan leta kyunki uski shuruaat match hoti hai).

```
count = 0, sum = 0
for each token t of the line:
    if t fully matches [+-]?[0-9]+:
        count = count + 1
        sum = sum + value(t)
print count, sum
```

Ye saaf taur par sahi hai, kyunki pattern shabd-dar-shabd niyam hai. Ye hamara `brute.py` hai.

Kya ye bahut slow hai? Nahi. Is tarah ka regular expression har character ko constant baar dekhta hai, to poori line lagbhag `2 · 10^5` kadam leti hai, jo kuch bhi nahi. To yahan "brute force" slow nahi hai. Iski dikkat alag hai: **ye niyam ko ek tool ke andar chhupa deta hai.** Interview me aksar jaanch khud likhne ko kaha jaata hai, aur C++ ya Java me regular expression bhaari hai, aur C++ me banane me slow bhi. Sabse zaroori, wahi aadat, "library ko tay karne do", neeche wale galat jawab paida karti hai. To chalo jaanch haath se likhte hain aur har case samajhte hain.

> **Note:** "Brute force" ka matlab hamesha "slow" nahi hota. Kabhi seedha idea tez hota hai par ek aise tool par tika hota hai jise tum samjha nahi sakte. Use haath se dobara likhna hi pata karne ka tareeka hai ki tool asal me kya maan leta hai.

### Optimal

Haath wali jaanch niyam ke 3 hisson ko follow karti hai:

```
is_integer(t):
    start = 1 if t[0] is '+' or '-', else 0
    if start == length of t: return false      // only a sign, no digit
    for each character c of t from index start:
        if c < '0' or c > '9': return false
    return true
```

Phir, sirf paas hone wale tokens ke liye, text ko 64 bits me number banao aur jodo.

Ye sahi kyun hai? Pehli line zyada se zyada 1 sign maanti hai, aur sirf index 0 par. Doosri line us token ko mana karti hai jo sirf sign hai. Loop sign ke baad har us character ko mana karta hai jo digit nahi, aur isme doosra sign, dot, comma aur underscore sab aate hain. Jo token bachta hai wo theek "optional sign, phir 1 ya zyada digits" hai: niyam.

Ab lalchaane wale galat raaste. Har ek jaanchne ki jagah converter par bharose se aata hai.

**Galat raasta 1, C++: "agar `stoll` throw nahi karta, to number hai".** `stoll("abc")` throw karta hai, to lagta hai kaam karta hai. **Par ye galat jawab deta hai!** `stoll("7kg")` bina kisi error ke 7 lautata hai: wo aage se jitne digits padh sake padhta hai aur baaki chupchaap chhod deta hai. To `7kg` 7 gina jaata hai aur `50/-` 50. Example 1 par ye `5 466` print karta hai. Seekh: `stoll`, `stoi` aur `atoi` converters hain, validators nahi. Agar use karna hi hai, to baad me jaancho ki unhone poora token use kiya (`pos` argument), par haath wali jaanch zyada aasan hai.

**Galat raasta 2, Python: "agar `int()` maan leta hai, to number hai".** Python ka `int()` `stoll` se sakht hai: `int("7kg")` error deta hai. Par `int("1_000")` 1000 lautata hai, kyunki Python digits ke beech underscore allow karta hai, jaise source code me. To `1_000` integer gina jaata hai, par niyam kehta hai wo word hai. Ye sabhi 3 samples paas kar leta hai, isi liye khatarnaak hai; sirf underscore wala test ise pakadta hai.

**Galat raasta 3, Java: try/catch ke andar `Integer.parseInt`.** Ye `7kg` aur `1_000` ko mana karta hai, to sahi dikhta hai. Par ye `3000000000` ko bhi mana karta hai, kyunki wo `int` me nahi aata, aur tab rakam ko word samajh kar chhod diya jaata hai. Example 2 ise pakadta hai: ye `1 50` print karta hai. Chapter ki seekh: `Integer.parseInt` overflow par throw karta hai, to "throw hua" ka matlab "number nahi hai" nahi.

**Galat raasta 4: `lstrip("+-")` se signs hataana.** Ye shuru ke **saare** signs hata deta hai, to `+-20` aur `--5` ban jaate hain `20` aur `5`, aur digit test paas kar lete hain. Niyam **1** sign allow karta hai. Theek 1 character dekho.

> **Note:** Converter jawab deta hai "ye text kis number se shuru hota hai?" Validator jawab deta hai "kya ye text theek ek number hai?" Alag sawaal. Jab format maayne rakhta ho, pehle haath se validate karo, phir convert karo.

Jab token jaanch paas kar le, to use convert karna har language me safe hai. C++ me value khud bana sakte hain, `v = v * 10 + digit`, jo safe hai kyunki 12 digits 64-bit seema se bahut neeche hain. Java me jaanch ke baad `Long.parseLong` safe hai (ye shuru ka `+` maan leta hai).

**C++: line padho, todo, haath se jaancho, `long long` me jodo.**

```cpp
bool isInteger(const string& tok) {
    size_t start = (tok[0] == '+' || tok[0] == '-') ? 1 : 0;
    if (start == tok.size()) return false;
    for (size_t i = start; i < tok.size(); i++)
        if (tok[i] < '0' || tok[i] > '9') return false;
    return true;
}

string line;
getline(cin, line);
stringstream ss(line);
string tok;
long long count = 0, total = 0;
while (ss >> tok) {
    if (isInteger(tok)) {
        count++;
        total += valueOf(tok);
    }
}
cout << count << " " << total << "\n";
```

`ss >> tok` spaces ke kisi bhi run ko chhod deta hai, to shuru, aakhir ya dohraaye spaces se khaali tokens nahi bante. `valueOf` sign chhodta hai, `long long` me digit-dar-digit number banata hai, aur sign `-` tha to use negative karta hai.

**Java: wahi `long` ke saath.**

```java
static boolean isInteger(String tok) {
    int start = (tok.charAt(0) == '+' || tok.charAt(0) == '-') ? 1 : 0;
    if (start == tok.length()) return false;
    for (int i = start; i < tok.length(); i++) {
        char ch = tok.charAt(i);
        if (ch < '0' || ch > '9') return false;
    }
    return true;
}

String line = br.readLine();
StringTokenizer st = new StringTokenizer(line, " ");
long count = 0, total = 0;
while (st.hasMoreTokens()) {
    String tok = st.nextToken();
    if (isInteger(tok)) {
        count++;
        total += Long.parseLong(tok);
    }
}
System.out.println(count + " " + total);
```

Delimiter `" "` ke saath `StringTokenizer` bhi spaces ke run chhod deta hai. Agar iski jagah `line.split(" ")` se todo, to dohraaye spaces par khaali strings milti hain, aur khaali string par `tok.charAt(0)` throw karta hai. Tab khaali tukde khud chhodne honge, ya `line.trim().split(" +")` se todna hoga.

## Code likho

Agar tokens ki table aur jaanch saaf hai, to ye hissa chhota hai. Pehle sanity checks:

- Kya hum poori line padhte hain, aur kya todna dohraaye spaces ke khaali tukde chhod deta hai?
- Kya hum zyada se zyada 1 sign maante hain, aur sirf index 0 par?
- Kya hum us token ko mana karte hain jo sirf sign hai?
- Kya hum sign ke baad aakhri tak har character dekhte hain?
- Kya hum jaanch ke baad hi convert karte hain, aur 64-bit type me?
- Kya kuch match na ho to `0 0` print hota hai?

[[code-tabs]]

Sabhi 5 programs line todte hain, har token haath se jaanchte hain aur integers ko 64 bits me jodte hain. Python ek chhote loop se jaanchta hai aur phir `int()` use karta hai, jo jaanch ke baad safe hai. C line ko `fgets` se padhta hai aur character-dar-character chalta hai, usi loop me har token dhoondhta aur jaanchta hai. JavaScript `^` aur `$` anchors wala regular expression aur `BigInt` jod use karta hai, kyunki 10^16 ke paas ka jod 2^53 se aage hai, jahan saadhaaran JavaScript numbers sateekta kho dete hain.

## Jaancho aur seekho

Chalo code ko Example 1 par chalaate hain aur har token ka faisla dekhte hain.

[[visual:ledger-line-dry-run]]

11 tokens ek-ek karke jaanche jaate hain. Sirf `12`, `-3`, `+450` aur `-0` paas hote hain, aur jod 12, 9, 459, 459 badhta hai. Program `4 459` print karta hai.

**Time complexity:** O(L), jahan L line ki lambai hai. Todna har character ko ek baar dekhta hai, aur jaanch token ke har character ko ek baar aur. `L = 2 · 10^5` ke liye ye 10^6 se kam saade kadam hain.

**Space complexity:** Line aur uske tokens ke liye O(L). Jo program line par character-dar-character chalta hai, jaise hamara C version, use sirf O(1) extra jagah chahiye.

Dilchasp observations:

- **Pehle validate, phir convert.** Converter batata hai text kis number se shuru hota hai; sirf jaanch batati hai ki text number hai ya nahi.
- **Har library kisi alag cheez ko haan bolti hai.** `stoll` `7kg` maan leta hai, Python ka `int()` `1_000` maan leta hai, `Integer.parseInt` `3000000000` ko mana karta hai. Inme se koi bhi is problem ka niyam nahi.
- **Aakhri character utna hi zaroori hai jitna pehla.** `50/-` sirf apne aakhir me fail hota hai.
- **Rakam aur jod ko 64 bits chahiye**, chahe har token chhota text ho.
- **Todne me spaces ka dhyaan chahiye.** Spaces ke run khaali tokens na banaayein.

Humne kaise test kiya:

- Brute force, ek full-match regular expression, ne har chhota test jaancha.
- `7kg`, `50/-` aur `12a` jaise tokens us converter ko pakadte hain jo sirf aage ka hissa padhta hai.
- Underscore wale tokens, jaise `1_000` aur `2_5`, try/except me Python ke `int()` ko pakadte hain.
- `3000000000` jaisi rakam aur 2147483648 jaise jod `int` aur `Integer.parseInt` ko pakadte hain.
- `+-20`, `--5` aur `++3` jaise tokens saare signs hataane ko pakadte hain.
- Akele signs, shuru ke zeros, `-0`, `+0`, spaces ke run aur bina kisi integer wali lines.
- 2 · 10^5 characters ki lines, 12 digits tak ki rakam ke saath, speed aur 64-bit jod jaanchti hain.

Aam galtiyan:

- Words mana karne ke liye `stoll`, `stoi` ya `atoi` par bharosa.
- Words mana karne ke liye Python ke `int()` par bharosa.
- `int` ke liye badi rakam chhod dena.
- 2 signs, ya bina digit ka sign maan lena.
- Jod 32-bit `int` me rakhna.
- `split(" ")` se todna aur khaali token par crash hona.

Is chapter ke related problems: `ration-card-number-check` (zyada sakht niyam: shuru ke zero nahi, `-0` nahi, aur value 32 bits me aani chahiye), `meter-reading-parser` (line ke aage se number padho aur overflow par clamp karo), aur `bill-expression-total` (1 expression me numbers aur operators saath).

Interview follow-ups:

- **Agar rakam me kitne bhi digits ho sakte hain to?** Tab jod 64 bits me nahi aayega. Big-integer type use karo, ya numbers ko digit strings ki tarah haath se jodo.
- **Agar `3.50` jaise decimals bhi ginne hon to?** Niyam badhao: digits, phir optional 1 dot aur uske baad digits. Paise me jodo (100 se guna karke) taaki integers rahein aur floating point ki galtiyan na hon.
- **Agar `1,000` ko 1000 padhna ho to?** Tab niyam batana hoga ki comma kahan khade ho sakte hain (daayein se har 3 digits, ya Indian style `1,00,000`), aur jaanch ko wo test karna hoga.
- **Agar text ek stream ho jo memory me na aaye to?** Us par character-dar-character chalo, jaise C version, sirf maujooda token ki state rakhte hue: O(1) memory.
- **Agar `Rs.50` jaise word se 50 milna chahiye to?** Ye alag niyam hai (words ke andar digits dhoondho), aur code se pehle iski apni saaf definition chahiye.

**Revision card:** spaces par todo; token integer hai agar index 0 par zyada se zyada 1 sign ho, uske baad kam se kam 1 character ho, aur uske baad sirf digits hon; pehle haath se jaancho, phir convert karo; 64-bit jod; kuch match na ho to `0 0`; O(L).

**Parser utna hi accha hai jitni uski definition: niyam ko tokens ki table ki tarah likho, har character haath se jaancho, aur tabhi converter ko text se number banane do.**
