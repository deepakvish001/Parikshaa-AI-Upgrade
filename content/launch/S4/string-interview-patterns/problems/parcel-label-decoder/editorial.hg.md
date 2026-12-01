## Samasya

**Text ki ek strip me words `<length>#<word>` ki tarah likhe hain, chipke hue. Words me `#` aur digits ho sakte hain, aur words khaali ho sakte hain. Ise decode karo: words ki ginti print karo, phir har word apni line par (khaali word ek khaali line hai).**

```
Input:
4#Pune4#B-120#2##7

Output:
4
Pune
B-12

#7
```

Lambai `4` padho, `#` chhodo, 4 characters lo: `Pune`. `4` padho, `B-12` lo. `0` padho, kuch mat lo: ek khaali word. `2` padho, 2 characters lo: `#7`. Ye 4 words hain, aur words ki teesri line khaali hai.

## Samasya samjho

Turant code par mat koodo. Ye encoding lesson wali hai, aur iska poora matlab ek gun me hai jise decode karne se pehle samajhna zaroori hai.

Har word **3 hisson** me rakha jaata hai:

1. uski **lambai**, decimal me likhi (`4`, `13`, `0`), bina shuruaati zeros ke,
2. character **`#`**,
3. **khud word**, theek utne characters.

Tukde **beech me bina kuch daale** chipkaaye jaate hain. To ek word khatam hote hi agle tukde ki lambai turant shuru ho jaati hai.

Ab zaroori baat: **word me space ke alawa koi bhi printable character ho sakta hai, `#` aur digits bhi.** Example me aakhri word `#7` hai. Agar hum `#` characters dhoondh kar words nikaalne ki koshish karte, to `#7` hume poori tarah uljha deta. Lambai hi ise safe banati hai: jab pata hai ki lambai 2 hai, to 2 characters lete hain aur parwaah nahi karte ki wo kya hain.

To lambai kahan khatam hoti hai? Lambai **sirf digits** se bani hai, aur uske baad `#` aata hai. To tukde ki shuruaat se, **jo pehla `#` milta hai wo hamesha separator hai**. Word ke andar ke `#` uske baad aate hain, to hum unhe kabhi separator nahi samajhte, bas padhna sahi jagah se shuru ho.

Do aur details output tay karti hain:

- **Lambai me kai digits ho sakte hain.** 13 characters ka word `13#...` ki tarah rakha jaata hai. Sirf 1 digit padhne se uske baad sab toot jaata hai.
- **Word khaali ho sakta hai.** Wo `0#` ki tarah rakha jaata hai: lambai 0, ek `#`, aur koi character nahi. Wo phir bhi word ginta hai, aur hum use khaali line ki tarah print karte hain.

Output pehli line par **ginti** hai, phir words, har line par 1, kram se.

Hal ka dhaancha, hal jaanne se pehle:

```
i = 0
while i < length of s: read the digits up to '#' -> L; word = next L characters; save it; i = just after the word
print the count, then every word on its own line
```

> **Note:** Jab data me tumhara separator aa sakta hai, to akela separator ye nahi bata sakta ki cheezein kahan khatam hoti hain. Length prefix ise theek karta hai: tum data ke andar kabhi dhoondhte nahi, ginte ho. Ye jodi yaad rakho: "separator dhoondho" (naazuk) aur "lambai se gino" (safe).

### Input ke baare me sawaal

- Strip kitni lambi hai? **2 se 3 · 10^5 characters tak.** Sabse chhoti sahi strip `0#` hai.
- Kaunse characters? **Printable ASCII, codes 33 se 126.** Koi space nahi, to strip 1 line hai jisme koi space nahi. Phir bhi hum use poori line ki tarah padhte hain, jo text ke liye safe aadat hai.
- Kya strip hamesha sahi hai? **Haan.** Wo niyam se bani hai, to har lambai ke baad `#` aur kaafi characters hain.
- Kitne words? **Kam se kam 1.** Zyada se zyada `3 · 10^5 / 2 = 1.5 · 10^5`, jab har word khaali ho (`0#` 2 characters hai).
- 1 word kitna lamba ho sakta hai? **Lagbhag 3 · 10^5 characters tak,** to uski lambai me 6 digits ho sakte hain.

### Output ke baare me sawaal

- Khaali word kaise print hota hai? **Khaali line ki tarah.** Wo phir bhi ginti me 1 jodta hai.
- Kya hum words badalte hain? **Nahi.** Har character jaisa hai waisa copy hota hai, `#` aur digits samet.
- Kya kai output sahi ho sakte hain? **Nahi.** Encoding strip ko kaatne ka theek 1 tareeka deti hai.

Chhote sawaal, par har ek code badalta hai: lambai me kai digits, words ke andar `#`, aur khaali word.

Ab task pata hai. Chalo hal dhoondhte hain.

## Hal tak pahuncho

Pehle kuch cases haath se nikaalte hain.

**Example 1:** `4#Pune4#B-120#2##7` → 4 words: `Pune`, `B-12`, ek khaali word, `#7`.

**Kyun ye example?** 18 characters me isme ek saadharan word hai, ek word jo digits par khatam hota hai (`B-12`, to agli lambai `4` digits `12` ke theek baad baithi hai), ek khaali word, aur ek word jo `#` se shuru hota hai. Har ek alag galat idea ko todta hai.

**Example 2:** `13#Nagpur#4400013#3#x` → 2 words: `Nagpur#440001`, `3#x`.

**Kyun ye example?** Pehli lambai me 2 digits hain. Pehle word me ek `#` aur 6 digits hain, aur uske theek baad agli lambai `3` aati hai. Lambai ke bina koi nahi bata sakta ki `Nagpur#440001` kahan khatam hota hai aur `3#x` kahan shuru: strip me `...0013#3#x` hai.

**Example 3:** `0#` → 1 word, khaali.

**Kyun ye example?** Ye sabse chhoti strip hai. Ginti 1 hai, aur akela word ek khaali line hai. Jo program khaali words chhod deta hai wo yahan 0 print karta hai.

Chalo Example 1 par index 0 se shuru karte hain aur haath se chalte hain. Strip, indices ke saath:

```
index: 0 1 2 3 4 5 6 7 8 9 10 11 12 13 14 15 16 17
char:  4 # P u n e 4 # B - 1  2  0  #  2  #  #  7
```

- `i = 0`. Index 0 se digits: `4`, phir index 1 par `#`. Lambai 4. Word indices 2 se 5 hai: `Pune`. Agla `i = 1 + 1 + 4 = 6`.
- `i = 6`. Digit `4`, phir index 7 par `#`. Lambai 4. Word indices 8 se 11 hai: `B-12`. Agla `i = 7 + 1 + 4 = 12`.
- `i = 12`. Digit `0`, phir index 13 par `#`. Lambai 0. Word khaali hai. Agla `i = 13 + 1 + 0 = 14`.
- `i = 14`. Digit `2`, phir index 15 par `#`. Lambai 2. Word indices 16 se 17 hai: `#7`. Agla `i = 15 + 1 + 2 = 18`, ant.

4 words. Aakhri kadam dekho: word `#` se shuru hota hai, index 16 par, par humne use kabhi separator ki tarah nahi dekha, kyunki lambai 2 padhne ke baad humne bas 2 characters le liye.

Observations:

- **Har tukda batata hai ki wo kahan khatam hota hai.** Index `j` wale `#` ke baad word `j + L` par khatam hota hai, aur agla tukda `j + 1 + L` par shuru hota hai.
- **Tukde ki shuruaat se pehla `#` separator hai.** Lambai me koi `#` nahi.
- **Hume kabhi word ke andar dekhne ki zaroorat nahi.** Hum use ek block ki tarah copy karte hain.
- **Kharch 1 pass hai.** Har character ya to lambai ka digit hai, ya separator, ya word ka hissa, aur har ek ek baar dekha jaata hai.

### Brute force

Ek seedha tareeka, kaagaz par jaise karte: strip ka jo bacha hai use dekho, uske aage "digits phir `#`" match karo, word ko lambai se kaato, aur agle round ke liye **baaki ko nayi string bana lo**.

```
rest = s
while rest is not empty:
    match digits then '#' at the front of rest -> L, and the position p after the '#'
    word = rest[p .. p + L - 1]
    save word
    rest = rest[p + L ..]          // a new copy of everything after the word
print the count and the words
```

Ye sahi hai: har round lambai se theek 1 tukda kaatta hai, hamare haath wale walk jaisa. Ye hamara `brute.py` hai.

Ye kitna slow hai? Decode karna khud theek hai, par `rest = rest[p + L ..]` har round **poori bachi strip copy karta hai**. 1.5 · 10^5 khaali words ke saath, rounds lagbhag `3 · 10^5`, phir `3 · 10^5 - 2`, aur aise hi copy karte hain: kul lagbhag `(3 · 10^5)^2 / 4 ≈ 2 · 10^10` characters. Ye bahut zyada slow hai. Chhote tests par ye accha checker hai.

> **Note:** "Aage ka hissa kaato aur baaki rakho" maasoom lagta hai, par zyaadatar languages me substring lena use copy karta hai. Jo loop har round baaki input copy kare wo O(n^2) hai. String chhoti karne ki jagah index aage badhao.

### Optimal

Strip ko waisa hi rakho aur uspar **1 index** `i` chalao.

```
i = 0
while i < n:
    j = i
    while s[j] != '#': j = j + 1     // the length's digits are s[i .. j-1]
    L = number(s[i .. j-1])
    word = s[j+1 .. j+L]             // exactly L characters, maybe none
    save word
    i = j + 1 + L
```

**Ye sahi kyun hai?** Har round ki shuruaat me `i` ek tukde ke pehle digit par hai. `i = 0` par ye sach hai, aur har round `i` ko word ke theek baad le jaata hai, jahan agla tukda shuru hota hai. Wahan se digits separator tak chalte hain, aur kyunki lambai sirf digits hai, pehla `#` separator hai. Phir word uske baad ke theek `L` characters hai. To har round theek 1 tukda sahi decode karta hai, aur loop theek strip ke ant par rukta hai.

Chalo mushkil case, Example 2, `13#Nagpur#4400013#3#x`, ko unhi kadamon se jaanchte hain:

- `i = 0`. Digits `1` aur `3`, phir index 2 par `#`. Lambai 13. Word indices 3 se 15 hai: `Nagpur#440001`. Index 9 wala `#` word ke andar hai, aur humne use kabhi nahi dekha. Agla `i = 2 + 1 + 13 = 16`.
- `i = 16`. Digit `3`, phir index 17 par `#`. Lambai 3. Word indices 18 se 20 hai: `3#x`. Agla `i = 17 + 1 + 3 = 21`, ant.

2 words, bilkul jaise chahiye. Index 16 dekho: wahan ka `3` pehle word ke digits `0001` ke theek baad baitha hai. Strip padhne wala insaan `...00013#...` dekhta hai aur nahi bata sakta ki pehla word kahan rukta hai. Decoder ko batana nahi padta: lambai 13 pehle hi keh chuki thi ki pehla word index 15 par khatam hota hai.

Ab lalchaane wale galat raaste.

**Galat raasta 1: har `#` par todo.** Ye swaabhaavik lagta hai: "`#` cheezon ko alag karta hai". `4#Pune4#B-120#2##7` ko `#` par todo to milte hain `4`, `Pune4`, `B-120`, `2`, ek khaali tukda, `7`. Pehle ke baad har tukda "ek word, phir agli lambai" hai, to learner uske aakhir se digits hata deta hai. **Par ye galat jawab deta hai!** `B-120` apne saare digits kho kar `B-` ban jaata hai (word `B-12` tha, lambai `0` uske baad chipki thi). Aur `#7` ko split ne do tukdon me kaat diya. Program 5 words print karta hai, zyaadatar galat. Seekh: jab data me separator aa sakta hai, to todna siddhaant me galat hai, sirf kabhi-kabhaar nahi.

**Galat raasta 2: lambai 1 digit hai.** `L = s[i] - '0'`, aur `#` `i + 1` par. Ye tab tak chalta hai jab tak har word 10 se chhota ho. Example 2 par ye lambai `1` padhta hai, jahan `3` hai wahan `#` ki ummeed karta hai, aur uske baad sab galat jagah kaatta hai. `#` **tak** digits padho, chahe kitne bhi hon.

**Galat raasta 3, Java: bina start index ke `s.indexOf('#')`.** Ye **poori strip ka** pehla `#` dhoondhta hai, `i` ke baad wala pehla nahi. Pehle word ke liye ye sahi hai. Doosre word ke liye ye wahi `#` phir dhoondhta hai, index 1 par, jo `i` ke peeche hai, aur `j < i` ke saath `s.substring(i, j)` exception throw karta hai. Hamesha start do: `s.indexOf('#', i)`. C++ me `s.find('#', i)` me bhi yahi jaal hai.

**Galat raasta 4: khaali words chhod dena.** "Jab tak word hai, print karo" jaisa loop ya `if (!word.empty())` jaisa check khaali words kho deta hai. Tab Example 3 `1` ki jagah `0` print karta hai. Khaali word bhi word hai.

> **Note:** Har search function (`find`, `indexOf`, `strchr`) ka ek "yahan se shuru karo" roop hota hai. Jab string par index se chalte ho, to hamesha apne index se dhoondho, kabhi 0 se nahi.

**C++: 1 index, lambai aur word ke liye `substr`.**

```cpp
string s;
getline(cin, s);
int n = s.size();
vector<string> words;
int i = 0;
while (i < n) {
    int j = i;
    while (s[j] != '#') j++;
    int length = stoi(s.substr(i, j - i));
    words.push_back(s.substr(j + 1, length));
    i = j + 1 + length;
}
string out = to_string(words.size()) + "\n";
for (const string& w : words) {
    out += w;
    out += '\n';
}
cout << out;
```

Yahan `stoi` safe hai: tukda `s[i .. j-1]` sirf digits hai aur usme zyada se zyada 6 hain. `s.substr(j + 1, 0)` khaali string hai, to khaali word ke liye koi alag case nahi chahiye.

**Java: wahi `substring` aur `Integer.parseInt` ke saath.**

```java
String s = br.readLine();
int n = s.length();
List<String> words = new ArrayList<>();
int i = 0;
while (i < n) {
    int j = i;
    while (s.charAt(j) != '#') j++;
    int length = Integer.parseInt(s.substring(i, j));
    words.add(s.substring(j + 1, j + 1 + length));
    i = j + 1 + length;
}
StringBuilder out = new StringBuilder();
out.append(words.size()).append('\n');
for (String w : words) out.append(w).append('\n');
System.out.print(out);
```

Java ka `substring(a, b)` end index leta hai, lambai nahi, to word `substring(j + 1, j + 1 + length)` hai. C++ ka `substr(pos, len)` lambai leta hai. Language badalte waqt in 2 tareekon ko mila dena ek purana bada bug hai.

## Code likho

Agar haath wala walk saaf hai, to ye hissa chhota hai. Pehle sanity checks:

- Kya hum strip ko 1 poori line ki tarah padhte hain?
- Kya hum lambai ke saare digits `#` tak padhte hain?
- Kya hum `#` ko `i` se dhoondhte hain, 0 se nahi?
- Kya hum word lambai se lete hain, kabhi dhoondh kar nahi?
- Kya `i` `j + 1 + L` par, word ke theek baad, koodta hai?
- Kya khaali word ginta hai, aur khaali line print karta hai?
- Kya output ek baar banta hai, kyunki 1.5 · 10^5 lines ho sakti hain?

[[code-tabs]]

Sabhi 5 programs strip par 1 index se chalte hain aur har word ko uski lambai se kaatte hain. Python aur JavaScript string slice karte hain; C++ aur Java `substr` aur `substring` use karte hain. C words store nahi karta: wo strip par do baar chalta hai, pehle words ginne ke liye aur phir har word ko seedhe strip se `fwrite` se print karne ke liye, jo kisi bhi character wale words ke liye bhi chalta hai.

## Jaancho aur seekho

Chalo code ko Example 1 par chalaate hain aur index ko tukde se tukde koodte dekhte hain.

[[visual:parcel-label-dry-run]]

Lambaiyan 4, 4, 0 aur 2 baari-baari padhi jaati hain. Teesra word khaali hai, aur chautha ek `#` se shuru hota hai jise code kabhi separator nahi maanta.

**Time complexity:** O(|s|). Har character ek baar padha jaata hai: lambai ke digit ki tarah, separator ki tarah, ya ek baar copy hone wale word ke hisse ki tarah. `|s| = 3 · 10^5` ke liye ye 10^6 se kam kadam hain.

**Space complexity:** Rakhe gaye words aur output ke liye O(|s|). C version seedhe strip se print karta hai aur koi word nahi rakhta.

Dilchasp observations:

- **Length prefix har character ko safe banata hai.** Decoder word ke andar kabhi nahi dekhta, to word me kuch bhi ho sakta hai.
- **Tukda shuru hone ke baad pehla `#` separator hai,** kyunki lambai sirf digits hai. Decoder bas yahi 1 search karta hai.
- **Index chalao, string chhoti mat karo.** Chhota karna copy karta hai, aur copies jud kar O(n^2) ban jaati hain.
- **Khaali words asli hain.** `0#` ko ginti 1 aur ek khaali line deni chahiye.
- **2 substring tareeke alag hain:** C++ lambai leta hai, Java end index.

Humne kaise test kiya:

- Brute force, har round ek copy ka aage ka hissa kaatkar, ne har chhota test jaancha.
- `#` aur digits se bhare words, jaise `3#` aur `12#ab`, `#` par todne ko pakadte hain.
- Digits par khatam hone wale words (`B-12`, `Delhi110001`) split ke baad digits hataane ko pakadte hain.
- 10 ya zyada characters ke words 1-digit lambai ko pakadte hain.
- 2 ya zyada words wali strips bina start index ke `indexOf('#')` ko pakadti hain.
- Shuru, beech aur ant me khaali words; ek strip jo sirf `0#` hai.
- Lagbhag 3 · 10^5 characters ka 1 word, 1.5 · 10^5 khaali words, aur 10^5 ek-character words.

Aam galtiyan:

- Strip ko `#` par todna.
- Lambai ko 1 digit padhna.
- `#` ko `i` ki jagah index 0 se dhoondhna.
- `j + 1 + L` ki jagah `j + L` par koodna, jo word ke aakhri character par girta hai.
- Khaali words chhod dena, ya unke liye kuch print na karna.
- Jis version me words me spaces ho sakte hain, usme input token-dar-token padhna.

Is chapter ke related problems: `pack-and-unpack-messages` (encode aur decode dono, kai queries ke saath), `ledger-line-number-sum` (line ko spaces par tokens me kaatna, jahan spaces data nahi), aur `meter-reading-parser` (overflow ka dhyaan rakhte hue string se digits padhna).

Interview follow-ups:

- **Encoder bhi likho.** Har word ke liye uski lambai, `#`, aur word jodo. Ye `pack-and-unpack-messages` ka doosra aadha hai.
- **Agar strip kharab ho sakti hai to?** Har kadam jaancho: kam se kam 1 digit ho, phir `#`, lambai ant se aage na jaaye, aur padhte waqt overflow na ho. Warna strip mana karo.
- **Agar words me spaces ho sakte hain to?** Encoding phir bhi chalti hai. Sirf padhna badalta hai: poori line padhni hogi, kyunki token-dar-token padhna spaces par tod dega.
- **`#` ko escape kyun nahi karte, jaise `\#`?** Wo bhi chalta hai, par tab escape character ko bhi escape karna padta hai, aur decoder ko har character dekhna padta hai. Length prefix zyada aasan hai aur word ko 1 block ki tarah copy karne deta hai.
- **Agar lambaiyan fixed-width hon, jaise har ek 4 digits?** Tab `#` ki bhi zaroorat nahi. Kai binary formats isi wajah se har record se pehle 4-byte lambai rakhte hain.

**Revision card:** tukde par index `i`; pehle `#` (separator) tak digits padho → `L`; word = agle `L` characters; `i = j + 1 + L`; lambai me kai digits ho sakte hain; `0#` khaali word hai jo ginta hai; kabhi `#` par mat todo; O(|s|).

**Jab data me separator aa sakta hai, to dhoondhna band karo aur ginna shuru karo: lambai batati hai ki har tukda kahan khatam hota hai, uske andar chahe kuch bhi ho.**
