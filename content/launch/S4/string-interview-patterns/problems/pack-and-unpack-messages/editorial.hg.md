## Samasya

**Words ki list ko 1 line me bina spaces ke pack karo, har word ko `<length>#<word>` ki tarah, aur aisi line ko wapas words me unpack karo. Har query ya to `ENCODE k w1 ... wk` hai (packed line print karo) ya `DECODE s` (words ki ginti aur words print karo).**

```
Input:
3
ENCODE 3 Dadar 3#B 7.30am
DECODE 4#Thal2#9#
DECODE 11#Andheri#W/E1#5

Output:
5#Dadar3#3#B6#7.30am
2 Thal 9#
2 Andheri#W/E 5
```

`Dadar` me 5 characters hain, to uska piece `5#Dadar` hai. Word `3#B` me 3 characters hain, to uska piece `3#3#B` hai. Word `7.30am` me 6 hain, to uska piece `6#7.30am` hai. Beech me kuch rakhe bina jodne par ye pehli output line banate hain. Baaki 2 queries ulti disha me jaati hain: wo packed line padhti hain aur words wapas nikaalti hain.

## Samasya samjho

Ye lesson ka **length-prefix encoding** hai, dono dishaon me poocha gaya. Code ki ek bhi line likhne se pehle saaf kar lete hain ki ye kyun hota hai.

Maan lo hume words `Dadar`, `3#B`, `7.30am` aise channel par bhejne hain jo sirf 1 string le jaata hai. Sabke man me pehla idea **separator** ka aata hai: `#` se jodo aur `Dadar#3#B#7.30am` milta hai. Ab ise wapas padhne ki koshish karo. Kya ye 4 words hain, `Dadar`, `3`, `B`, `7.30am`? Ya 3 words, jisme `3#B` ek word hai? Jaanne ka koi tareeka nahi hai. Koi bhi separator us pal fail ho jaata hai jab word me wahi separator aa sakta hai. Tum koi kam dikhne wala separator chun sakte ho, par statement kehta hai ki word me `!` se `~` tak koi bhi printable character ho sakta hai, to har separator word ke andar aa sakta hai.

Length prefix ye hal karta hai. Har word se pehle hum likhte hain **usme kitne characters hain**, phir number kahan rukta hai ye batane ke liye ek `#`, phir word. Wapas padhte waqt hum word ka ant kabhi dhoondhte nahi. Hum ginte hain. Word ke andar ka `#` kabhi sign ki tarah nahi dekha jaata, kyunki jab tak hum us tak pahunchte hain, hume pehle se pata hai ki wo word ka hissa hai.

To dono dishayein ye hain:

- **ENCODE:** har word `w` ke liye `len(w)`, phir `#`, phir `w` likho. Pieces jodo.
- **DECODE:** index 0 se shuru karo. Pehle `#` tak digits padho; wo number length `L` hai. Agle `L` characters word hain. Unke aage koodo aur line khatam hone tak dohraao.

Sample 1 ki teesri line, character by character:

| index | 0 | 1 | 2 | 3..13 | 14 | 15 | 16 |
|---|---|---|---|---|---|---|---|
| char | 1 | 1 | # | Andheri#W/E | 1 | # | 5 |

Index 0 se pehla `#` index 2 par hai, to length `11` hai. Word indexes 3 se 13 ke 11 characters hain: `Andheri#W/E`. Index 10 ka `#` word ke andar baitha hai, aur hum use kabhi sign nahi padhte. Agla piece index 14 se shuru hota hai: length `1`, word `5`.

> **Note:** "**Pehle** `#` tak padho" wala rule sirf isliye safe hai kyunki length digits se bani hai, aur digit kabhi `#` nahi hota. To piece ki shuruaat ke baad pehla `#` hamesha wahi sign hai jo length khatam karta hai. Word ke andar kuch bhi chalega, kyunki wahan hum dhoondhte hi nahi.

Details jaanne se pehle solution ka shape:

```
read q -> for each query: ENCODE -> append pieces; DECODE -> walk an index through s -> print 1 line
```

### Input ke baare me sawaal

- Query kaise padhun? **Token by token.** Word me kabhi space nahi hota, aur query ke parts single spaces se alag hain. To C++ me `cin >> s`, Java me `StringTokenizer` aur Python me `split()` sab chalte hain. Ye un problems se alag hai jahan line ke andar spaces hote hain.
- Word me kaunse characters ho sakte hain? **`!` (33) se `~` (126) tak koi bhi printable ASCII character.** Usme letters, digits, `#`, `.`, `-`, `/` wagairah aate hain.
- Kya word khaali ho sakta hai? **Nahi.** Har word me kam se kam 1 character hai, aur `DECODE` line ki har length kam se kam 1 hai.
- Kya length me leading zero ho sakta hai, jaise `05#Dadar`? **Nahi.** `DECODE` lines rule se bani hain, aur rule seedha decimal likhta hai.
- Cheezein kitni lambi ho sakti hain? **Poore input me zyada se zyada `4 · 10^5` characters hain**, aur `q ≤ 3 · 10^4`. Ek query lagbhag poora input le sakti hai: lagbhag `4 · 10^5` characters ka 1 word, ya 1 character ke lagbhag `2 · 10^5` words.
- Kya words query names jaise ho sakte hain, jaise `ENCODE`? **Haan.** Wo bas words hain. Kaunsa token query name hai ye hum uski position se jaante hain, uske text se nahi.

### Output ke baare me sawaal

- Kitni lines? **Har query ki theek 1.**
- `DECODE` line kaisi dikhti hai? **Ginti, phir words, single spaces se alag:** `2 Thal 9#`. Kyunki word me kabhi space nahi hota, hamare output ke spaces hamesha separators hain.
- Kya output line khaali ho sakti hai? **Nahi.** Hamesha kam se kam 1 word hai.
- Output line kitni lambi ho sakti hai? `2 · 10^5` ek-letter words ka `ENCODE` har word ke liye `1#a` print karta hai: lagbhag `6 · 10^5` characters. Isiliye output efficiently banana zaroori hai.

Ab task pata hai. Chalo solution dhoondhte hain.

## Hal tak pahuncho

Kuch examples haath se karte hain, har ek alag jaal dikhane ke liye chuna gaya.

**Example 1:** Sample 1. `ENCODE 3 Dadar 3#B 7.30am` → `5#Dadar3#3#B6#7.30am`. `DECODE 4#Thal2#9#` → `2 Thal 9#`. `DECODE 11#Andheri#W/E1#5` → `2 Andheri#W/E 5`.

**Kyun ye example?** Isme beech me `#` wala word hai (`3#B`, `Andheri#W/E`), `#` par khatam hone wala word hai (`9#`), aur 2 digits wali length hai (`11`). Jo decoder word ka ant dhoondhne ke liye `#` search karta hai, wo teeno par fail hota hai.

**Example 2:** `ENCODE 2 Churchgate-Virar x` → `16#Churchgate-Virar1#x`, aur us line ka `DECODE` wapas `2 Churchgate-Virar x` deta hai.

**Kyun ye example?** Ye sabse seedha round trip hai, 1 twist ke saath: word me 16 characters hain. Jo decoder length ka sirf 1 digit padhta hai wo `1` ko length leta hai, phir index 1 par `#` ki ummeed karta hai aur `6` paata hai. Uske baad sab kachra hai. Bahut log sirf chhote words se test karte hain, isliye ye kabhi nahi dekhte.

**Example 3:** `ENCODE 2 # 10#` → `1##3#10#`, aur `DECODE 1##3#10#` → `2 # 10#`.

**Kyun ye example?** Words confuse karne ke liye bane hain. Akela `#` `1##` banta hai: ek length, sign, aur word, jo sign wala hi character hai. `10#` bilkul length aur sign jaisa dikhta hai, par ye 3 characters ka word hai. Packed line `1##3#10#` me 4 `#` signs hain, aur unme se sirf 2 sign hain.

**Example 4:** `ENCODE 3 x1 y22 z333` → `2#x13#y224#z333`.

**Kyun ye example?** Har word digits par khatam hota hai, aur agli length theek uske baad shuru hoti hai. `2#x13#y22` me characters `x13` saath chalte hain: `x1` word hai aur `3` agli length. Sirf length `2` batati hai ki `x1` ke baad ruko.

Example 3 ko haath se index 0 se decode karte hain, waise hi jaise program karega. Line `1##3#10#` hai, 8 characters, indexes 0 se 7.

- `i = 0` se shuru. Index 0 par ya uske baad pehla `#` index 1 par hai. 0 se 0 tak ke digits `1` hain, to `L = 1`. Word index 2 ka 1 character hai: `#`. Agla piece `i = 1 + 1 + 1 = 3` par.
- `i = 3` par. Index 3 par ya uske baad pehla `#` index 4 par hai. Digits `3` hain, to `L = 3`. Word indexes 5, 6, 7 ke 3 characters hain: `10#`. Agla piece `i = 4 + 1 + 3 = 8` par.
- `i = 8` line ka ant hai. Hum 2 words ke saath rukte hain: `#` aur `10#`.

Dekho index 2 par kya hua. Wahan character `#` hai, par humne kabhi nahi poocha "kya ye sign hai?" Hum length se pehle hi tay kar chuke the ki index 2 word hai. Poora idea yahi hai.

Observations:

- **Length tay karti hai ki word kahan khatam hota hai; `#` sirf ye tay karta hai ki length kahan khatam hoti hai.** Hum `#` sirf piece ki shuruaat par dhoondhte hain, word ke andar kabhi nahi.
- **Piece ki shuruaat se pehla `#` hi sign hai.** Kyunki length poori digits hai, sign se pehle kuch bhi `#` nahi ho sakta.
- **Length me kitne bhi digits ho sakte hain.** Hum `#` tak saare digits padhte hain, koi fixed ginti nahi.
- **Packing unique hai aur unpacking unique hai.** Har list of words theek 1 line deti hai, aur har valid line theek 1 list. Isiliye `DECODE(ENCODE(words))` hamesha wahi words wapas deta hai.

**Pehle ek galat mod.** `DECODE` ka pehla idea aksar hota hai "line ko `#` par split karo". `4#Thal2#9#` par ye deta hai `4`, `Thal2`, `9` aur ant me ek khaali piece. Phir tum sochte ho: har piece ek word hai jiske baad agli length aati hai, to ant ke digits hata do. `Thal2` `Thal` ban jaata hai, badhiya. Par `9` ko word `9#` hona chahiye tha, aur ant ka khaali piece wahi hai jahan uska `#` gaya. **Par ye galat jawab deta hai!** Output `2 Thal 9` ya usse bura hoga, jabki jawab `2 Thal 9#` hai. Aur Example 4 par to koi umeed nahi: `x13` ke peeche ke digits hatane par `x` bachta hai, `x1` nahi. **Seekh: jab data me koi bhi character ho sakta hai, to koi character boundary mark nahi kar sakta. Sirf ek ginti kar sakti hai.** Format me lengths isi wajah se hain. Agar `#` par split kiya, to tumne wahi ek cheez phenk di jo format tumhe deta hai.

**Ek doosra galat mod.** Koi format padhta hai, `5#Dadar` dekhta hai, aur likhta hai `L = s[i] - '0'`, phir sign `i + 1` par maanta hai. `16#Churchgate-Virar1#x` par ye `L = 1` aur "word" `#` deta hai, kyunki index 1 par `6` hai, `#` nahi, aur code check bhi nahi karta. **Par ye galat jawab deta hai!** **Seekh: kabhi mat maano ki number me 1 digit hai sirf isliye ki tumne jo examples dekhe wo chhote the. Sign tak digits loop me padho.**

### Brute force

Seedha tareeka words ko literally follow karta hai, aur zyada log Python ya C++ me pehle isi tarah likhte hain.

Pack karne ke liye khaali string se shuru karo aur har piece chipkao:

```
packed = ""
for each word w:
    packed = packed + str(len(w)) + "#" + w
```

Unpack karne ke liye line ka aage ka hissa dekho, piece kaato, aur baaki rakho:

```
rest = s
while rest is not empty:
    j = position of the first '#' in rest
    L = number(rest[0 .. j - 1])
    word = rest[j + 1 .. j + L]
    rest = rest[j + 1 + L ..]      // a new string: everything after this piece
```

Dono sahi hain. Packed line sahi order me banti hai, aur aage se piece by piece kaatna har piece ko baari baari padhta hai. Chhote inputs par ye theek hain.

Ye kitne slow hain? Dikkat line `packed = packed + piece` me hai. C++ aur Java me, aur Python me zyaadatar, ye ek **nayi string** banati hai jisme ab tak pack hui har cheez ki copy hai, plus naya piece. Jab packed line pehle se 3 · 10^5 characters lambi hai, to 3 characters ka piece jodna 3 · 10^5 characters copy karta hai. `W` words par copies lagbhag `3W · W / 2` characters tak judti hain. `W = 2 · 10^5` ek-letter words ke saath ye lagbhag `6 · 10^10` characters copy hain. `DECODE` me kaatna bhi wahi kahani hai: `rest = rest.substr(...)` har word par jo bacha hai wo sab copy karta hai. Is brute force ka hamara C++ version sabse bade test par 10 seconds se zyada leta hai, 1 second limit ke saamne. C++ me badi nayi string har baar system se nayi memory bhi maangti hai, jo copy se bhi zyada mehenga hai.

Waste kahan hai? Hum wahi characters baar baar copy karte hain. Packed line ki shuruaat ke characters har baad wale word par ek baar copy hote hain. Dono dishaon me fix ek hi hai: **jo cheez pehle se hai uske liye kabhi nayi string mat banao**. Ek badhte buffer me append karo, aur kaatne ki jagah index chalao.

### Optimal

**Packing.** String builder use karo: C++ me `+=` ke saath `std::string`, Java me `StringBuilder.append`, Python me list aur `"".join`. C++ string par `+=` aur Java `StringBuilder` par `append` usi buffer ke ant me characters jodte hain. Buffer bhar jaane par doubling se badhta hai, isliye average me har character sirf constant baar copy hota hai. Kul `L` characters wale `W` words pack karna `O(L + W)` hai, jo `O(L)` hai kyunki har word me kam se kam 1 character hai.

**Unpacking.** `s` me ek index `i` rakho, 0 se shuru. Jab tak `i` `s` ki length se chhota hai:

1. `j` dhoondho, `i` par ya uske baad pehla `#`.
2. Length `s[i .. j - 1]` me likha number hai.
3. Word `s[j + 1 .. j + L]` hai.
4. `i = j + 1 + L` set karo.

`s` ka har character constant baar dekha jaata hai: digits ek baar `j` dhoondhte waqt aur ek baar number banate waqt, aur word ke characters ek baar jab word copy karte hain. To unpacking `O(|s|)` hai.

Sample 1 ki doosri query `4#Thal2#9#` chalate hain, indexes 0 se 9:

| step | i | j | digits | L | word | next i |
|---|---|---|---|---|---|---|
| 1 | 0 | 1 | `4` | 4 | `Thal` | 6 |
| 2 | 6 | 7 | `2` | 2 | `9#` | 10 |

Step 2 par word `9#` hai, sign wale character par khatam. `i = 10` ant hai, to hum `2 Thal 9#` print karte hain. Dekho humne index 7 ke baad kabhi search nahi kiya. Index 9 ka `#` sirf ginti se word ka hissa maana gaya.

Aur 2-digit wala case, `16#Churchgate-Virar1#x`:

| step | i | j | digits | L | word | next i |
|---|---|---|---|---|---|---|
| 1 | 0 | 2 | `16` | 16 | `Churchgate-Virar` | 19 |
| 2 | 19 | 20 | `1` | 1 | `x` | 22 |

Index 0 se `#` ki search `1` aur `6` ke upar se guzarti hai aur index 2 par rukti hai, to length 16 hai.

**C++.**

```cpp
// ENCODE: append each piece to one growing string
for (int t = 0; t < k; t++) {
    string w;
    cin >> w;
    string piece = to_string(w.size()) + "#" + w;
    out += piece;
}
// DECODE: walk an index through s
size_t i = 0;
while (i < s.size()) {
    size_t j = s.find('#', i);   // the first '#' after i ends the length
    size_t length = stoul(s.substr(i, j - i));
    string word = s.substr(j + 1, length);
    words.push_back(word);
    i = j + 1 + length;
}
```

`s.find('#', i)` index `i` se search karta hai, 0 se nahi. Doosra argument bhoolne par har baar poori line ka pehla `#` milta hai, jo hamesha ke liye loop karta hai ya pehla word baar baar print karta hai. `s.substr(i, j - i)` `i` se shuru hokar `j - i` characters leta hai: ye sirf digits hain, to chhota hai. `s.substr(j + 1, length)` word ek baar copy karta hai, jo print karne ke liye waise bhi karna hai. Inme se koi bhi copy "poora baaki hissa copy karo" wali galti nahi hai.

**Java.**

```java
// ENCODE: append each piece to one StringBuilder
for (int t = 0; t < k; t++) {
    String w = in.next();
    String piece = w.length() + "#" + w;
    out.append(piece);
}
// DECODE: walk an index through s
int i = 0;
while (i < s.length()) {
    int j = s.indexOf('#', i);   // the first '#' after i ends the length
    int length = Integer.parseInt(s.substring(i, j));
    String word = s.substring(j + 1, j + 1 + length);
    words.add(word);
    i = j + 1 + length;
}
```

Java ka `substring(a, b)` `a` se characters leta hai aur `b` se theek pehle **ruk jaata hai**, use shaamil kiye bina. To word `substring(j + 1, j + 1 + length)` hai, jo theek `length` characters hai. C++ me `substr` start aur **count** leta hai; Java me `substring` start aur **end** leta hai. Languages ke beech aate jaate in dono ko mila dena ek classic slip hai.

**Ye sahi kyun hai?** Pieces par induction se. Shuru me `i = 0` pehle piece ki shuruaat hai. Maan lo `i` kisi piece `len#word` ki shuruaat hai. `i` se sign tak ke characters `len` ke digits hain, aur unme se koi `#` nahi, to `s.find('#', i)` theek sign par rukta hai. Number `len` hai, agle `len` characters theek `word` hain (wo jo bhi hon), aur `j + 1 + len` word ke baad pehla index hai, jo agle piece ki shuruaat hai ya line ka ant. To loop har piece order me padhta hai aur theek ant par rukta hai. Packing pieces ko usi format me likhti hai, isliye packed line unpack karne par wahi words wapas milte hain.

**Length zero se kyun shuru nahi honi chahiye, aur hume isse fark kyun nahi padta.** Statement kehta hai ki lengths me leading zeros nahi hain. Packing ke liye `to_string(5)` `5` deta hai, kabhi `05` nahi, to hum apne aap rule follow karte hain. Unpacking ke liye jo parser `05` ko 5 padhe wo bhi chalega; rule sirf isliye zaroori hai ki har list ki theek 1 packed line ho, jo `ENCODE` output ko unique aur check karne layak banata hai.

**Padhne ke time ke baare me.** Input me 1 token me 4 · 10^5 characters ho sakte hain. `cin >> s` aur Java ka `StringTokenizer` ise aaram se sambhalte hain. Java me `In` class `BufferedReader.readLine` se poori line padhti hai aur phir use todti hai; 4 · 10^5 characters ki line uske liye koi dikkat nahi.

## Code likho

Idea chhota hai, isliye bugs details me rehte hain. Submit karne se pehle sanity checks:

- Kya `DECODE` `#` ko **`i` se** dhoondhta hai, 0 se nahi?
- Kya `#` se pehle ke **saare** digits padhe jaate hain, taaki 16 aur 399975 jaisi lengths chalein?
- Kya word uski length se liya jaata hai, tab bhi jab usme `#` ho ya wo digits par khatam ho?
- Kya `i` `j + 1 + L` par jaata hai, sign aur poore word ke aage?
- Java me kya `substring` ko end index milta hai; C++ me kya `substr` ko count milta hai?
- Kya output `+=` / `append` / list se banta hai, kabhi `packed = packed + piece` se nahi?
- Kya `DECODE` line ginti, phir words, single spaces ke saath print hoti hai?

**Output size ke baare me.** Ek `ENCODE` query lagbhag `6 · 10^5` characters print kar sakti hai. Saari output lines ek buffer me banao aur ant me ek baar print karo. C++ me ye `out += ...` ke saath `string out` hai; Java me `StringBuilder`; Python me lines ki list jo `"\n"` se judti hai.

**`std::string` aur `+` par ek note.** C++ me `out += piece` jagah par append karta hai. Par `out = out + piece` ek temporary string banata hai jisme `out` ki poori copy hai, phir use `out` me move karta hai. Dono lines lagbhag ek jaisi dikhti hain aur time me `n` guna ka fark rakhti hain. Java me bhi yahi: `String` par `s += piece` har baar nayi `String` banata hai, kyunki Java strings immutable hain. Loop me string banate waqt hamesha `StringBuilder` use karo.

**Python ka kya?** CPython kabhi kabhi `s += t` ko `s` ko jagah par badha kar tez kar deta hai, par sirf jab koi aur `s` ko refer nahi kar raha, aur rules baareek hain. Us par bharosa mat karo. `parts.append(piece)` aur ant me ek `"".join(parts)` hamesha linear hain.

**Brute force ke against test karo.** Yahan stress test aasaan hai: random words banao, unhe apne solution se pack karo, result ko apne solution se unpack karo, aur check karo ki wahi words wapas mile. Words chhote alphabet jaise `#`, `1`, `0`, `a` se banao taaki tricky cases baar baar aayein. Round trip test split-on-`#` bug aur 1-digit bug kuch hi koshishon me pakad leta hai. Ye slow copy nahi pakad sakta, kyunki chhote tests tez hain; uske liye bahut saare chhote words wala test chahiye, aur hidden tests me wo hai.

[[code-tabs]]

C++, Java aur Python versions step by step milte hain: `q` padho, phir har query ka kind padho. `ENCODE` ke liye har piece output me append karo; `DECODE` ke liye index `i` chalao aur words ikattha karo, phir ginti aur words print karo. C version `DECODE` line ko do baar scan karta hai: ek baar words ginne ke liye, taaki ginti pehle print ho sake, aur ek baar unhe print karne ke liye. JavaScript version saare tokens ek saath padhta hai aur `indexOf("#", i)` aur `slice` use karta hai, jo Java ke `indexOf` aur `substring` jaise chalte hain.

## Jaancho aur seekho

Python code ko Sample 1 par chalate hain aur har piece ko pack hote aur har word ko unpack hote dekhte hain.

[[visual:pager-pack-dry-run]]

Pehli query pieces `5#Dadar`, `3#3#B` aur `6#7.30am` banati hai. Doosri query length 4 aur word `Thal` paati hai, phir length 2 aur word `9#`. Teesri length 11 aur word `Andheri#W/E` paati hai, phir length 1 aur word `5`.

**Time complexity:** O(L), jahan L input ke kul characters hain. Word ka har character ek baar padha aur ek baar likha jaata hai; packed line ka har character constant baar scan hota hai. `packed = packed + piece` aur `rest = rest.substr(...)` wala brute force worst case me O(L^2) hai: limits par lagbhag `6 · 10^10` copy hue characters, index walk ke kuch `10^6` steps ke saamne.

**Space complexity:** input token aur output buffer ke liye O(L). Index walk ko khud sirf kuch integers chahiye.

Dilchasp observations:

- **Ginna dhoondhne se behtar hai.** Separator ko dhoondhna padta hai, aur data use nakli bana sakta hai. Length gini jaati hai, aur data use nakli nahi bana sakta.
- **Sign `#` sirf isliye chahiye kyunki lengths me alag alag digits hote hain.** Agar har length theek 6 digits me likhi jaaye (`000005Dadar`), to koi sign nahi chahiye. `#` kitne bhi digits allow karne ka sasta tareeka hai.
- **Immutable strings "loop me append" ko jaal bana deti hain.** Java ki `String`, Python ki `str`, aur C++ ka `a = a + b` sab nayi strings banate hain. Fix ek builder hai jo jagah par badhta hai.
- **Aage se kaatna ulta jaal hai.** `rest = rest.substr(...)` aur Python ka `rest = rest[k:]` poori poonch copy karte hain. Original string me index ka koi kharcha nahi.
- **Round trip natural test hai.** Har list of words ke liye `DECODE(ENCODE(words)) = words`, aur ye property automatically check karna aasaan hai.

Humne kaise test kiya:

- Brute force ne har chhota test check kiya.
- Andar `#` wale words, `#` par khatam hone wale words, aur sirf `#` wale words `#` par split karna pakadte hain.
- Digits par khatam hone wale words pichhle word se agli length hatana pakadte hain.
- 9, 10, 99 aur 100 ki lengths, aur 399975 characters ka ek word, length ka 1 digit (ya fixed digits) padhna pakadte hain.
- Plain words ki tarah use hue `ENCODE` aur `DECODE` us program ko pakadte hain jo position ki jagah text dekhta hai.
- 1 `ENCODE` query me 2 · 10^5 ek-character words, aur 1.3 · 10^5 words wali `DECODE` line, quadratic copy pakadte hain.

Aam galtiyan:

- Packed line ko `#` par split karna.
- Length ka sirf pehla digit padhna.
- `#` ko har baar `i` ki jagah index 0 se dhoondhna.
- C++ ke `substr(start, count)` ko Java ke `substring(start, end)` se mila dena.
- Loop me `packed = packed + piece` ya `rest = rest.substr(...)`, jo O(L^2) hai.
- Words ko ginti ke bina print karna, ya ginti alag line par.

Is chapter ke related problems: `parcel-label-decoder` (wahi format, sirf decoding, khaali words allowed), `ledger-line-number-sum` (mixed text se numbers padhna) aur `meter-reading-parser` (number ko digit by digit, kinaron par dhyan ke saath parse karna).

Interview follow-ups:

- **Agar words me spaces ho sakte hain, aur input har line par ek word deta hai?** Encoding bilkul nahi badalti: space bas ek aur character hai, jo length me gina jaata hai. Sirf padhna badalta hai: tokens ki jagah poori lines padho.
- **Agar channel binary hai aur length text nahi honi chahiye?** Har word se pehle length ko fixed 4-byte number ki tarah likho. Tab na koi sign, na digit parsing; 4 bytes padho, phir utne bytes. Bahut se network protocols messages ko aise hi frame karte hain.
- **Agar lists of lists of words encode karni hon?** Har andar wali list ko is scheme se ek string me encode karo, phir un strings ki list ko phir usi scheme se encode karo. Length prefixes bina kisi escaping ke nest hote hain.
- **Kharaab line kaise pakdoge?** Check karo ki har piece kam se kam 1 digit se shuru ho, digits ke baad `#` ho, aur `j + 1 + L` kabhi line ke ant se aage na jaaye. Hamara validator theek yahi karta hai.
- **Kya words banaye bina jagah par decode kar sakte ho?** Haan: har word ko original line me ek pair `(start, length)` ki tarah rakho. Print karna seedha line se copy karta hai, aur koi word string kabhi nahi banti.

**Revision card:** `<length>#<word>` ki tarah pack karo; index se unpack: `i` se pehla `#` length khatam karta hai, word agle `L` characters hai, phir `i = j + 1 + L`; output builder se banao; O(L).

**Jab data me koi bhi character ho sakta hai, to boundaries separator se nahi, ginti se mark karo, aur string kaatne ki jagah index chalao.**
