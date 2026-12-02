## Samasya

**Ek line me paudhon ki lambaai `a[1..n]` di hai. Jagahon ke wo jode `i < j` gino jinme `a[j] - a[i] = j - i`: `i` se `j` tak lambaai har jagah par theek 1 cm badhti hai.**

```
Input:
6
3 4 2 6 7 5

Output:
7
```

Paudhe 1, 2, 4 aur 5 ki lambaai 3, 4, 6 aur 7 hai. Inme se kisi bhi 2 ke beech lambaai doori jitni badhti hai: jagah 2 se jagah 5 tak ye `7 - 4 = 3` badhti hai, aur jagahen `5 - 2 = 3` door hain. Ye 4 paudhe 6 jode banaate hain. Paudhe 3 aur 6 (lambaai 2 aur 5) 1 aur joda dete hain: `5 - 2 = 3 = 6 - 3`. Kul 7.

## Samasya samjho

Turant code par mat koodo. Pehle niyam dheere padhte hain, kyunki poori problem 1 equation me rehti hai.

Joda 2 jagahen `i < j` hai. Joda accha hai jab `a[j] - a[i] = j - i`. Baayan hissa batata hai ki lambaai kitni badli. Daayan hissa batata hai ki jagahen kitni door hain. To niyam kehta hai: **lambaai ka badlaav doori ke barabar hai.**

Kuch baatein turant nikalti hain:

- **Lambaai upar jaani chahiye.** `j - i` kam se kam 1 hai, to `a[j] - a[i]` kam se kam 1 hona chahiye. Girne wala joda kabhi nahi ginta, chahe wo theek doori jitna gire.
- **Beech ke paudhe maayne nahi rakhte.** Sirf jode ke 2 sire compare hote hain. Example me jagah 1 aur 4 accha joda hain (lambaai 3 aur 6, doori 3) jabki jagah 3 ki lambaai 2 hai.
- **Jode ke andar kram tay hai.** Hum `i < j` ek baar ginte hain, do baar nahi.

Hal ka dhaancha, hal jaanne se pehle:

```
read a -> for every pair i < j: is a[j] - a[i] == j - i ? -> count -> print
```

### Input ke baare me sawaal

- Kitne paudhe? **1 se 10^5 tak.**
- Kitne lambe? **1 se 10^9 cm tak.** Sab positive.
- Kya jagahen 1-based hain? **Haan,** aur ye maayne rakhta hai: niyam khud `i` aur `j` use karta hai. Agar lambaai 0-based store karo, to bhi niyam 0-based index ke saath chalta hai, kyunki sirf farak `j - i` aata hai. Par agar index se key banaate ho, to pakka karo ki har element ke liye same base use ho.

### Output ke baare me sawaal

- Jawab kitna bada ho sakta hai? **`n · (n - 1) / 2` tak.** Jab har paudha ek dhalaan par ho, har joda ginta hai: `n = 10^5` ke liye ye **4,999,950,000** hai, `2^31 - 1 = 2,147,483,647` se zyada. Ginti ko 64-bit type chahiye.
- Kya ye 0 ho sakta hai? **Haan,** jaise jab lambaai sirf girti ho, ya 1 paudhe ke saath.

> **Note:** Code se pehle hamesha "jawab kitna bada ho sakta hai?" alag se poochho, "input kitne bade hain?" se alag. Yahan har input aaraam se `int` me aata hai, par jodon ki ginti nahi. Ye S4 ki 10 aam galtiyon ki list ka overflow wala item hai.

Ab task pata hai. Chalo hal dhoondhte hain.

## Hal tak pahuncho

Chalo pehle kuch cases haath se nikaalte hain.

**Example 1:** `3 4 2 6 7 5` → 7.

**Kyun ye example?** Acche paudhon ke do alag group mile hue hain, aur ek group ke paudhe ek doosre ke bagal me nahi hain. Jagah 1, 2, 4, 5 ek group banaati hain aur jagah 3, 6 doosra. Ye dikhata hai ki acche jode doosre paudhon ko laangh sakte hain.

**Example 2:** `5 4 3 2 1` → 0.

**Kyun ye example?** Har joda theek doori jitna badalta hai, par neeche ki taraf. Niyam ko badhna chahiye, to kuch nahi ginta. Jo hal `|a[j] - a[i]|` use karta hai wo yahan 10 print karta hai.

**Example 3:** `7 1 9 3 11` → 4.

**Kyun ye example?** Jagah 1, 3, 5 ki lambaai 7, 9, 11 hai: 2 jagah par 2 cm badhti hai, jo abhi bhi 1 cm har jagah hai. Jagah 2 aur 4 ki lambaai 1 aur 3 hai. Jode (1, 3), (1, 5), (3, 5) aur (2, 4) hain.

Chalo Example 1 par index 0 se shuru karte hain, seedha tareeka: har joda check karo. `6 · 5 / 2 = 15` jode hain.

- Jagah 1 (lambaai 3) se: jagah 2 (4): badhat 1, doori 1, accha. Jagah 3 (2): girta hai, nahi. Jagah 4 (6): badhat 3, doori 3, accha. Jagah 5 (7): badhat 4, doori 4, accha. Jagah 6 (5): badhat 2, doori 5, nahi. Ye 3 hain.
- Jagah 2 (lambaai 4) se: jagah 3 nahi. Jagah 4 (6): badhat 2, doori 2, accha. Jagah 5 (7): badhat 3, doori 3, accha. Jagah 6 (5): badhat 1, doori 4, nahi. Ye 2 hain.
- Jagah 3 (lambaai 2) se: jagah 4 (6): badhat 4, doori 1, nahi. Jagah 5 (7): badhat 5, doori 2, nahi. Jagah 6 (5): badhat 3, doori 3, accha. Ye 1 hai.
- Jagah 4 (lambaai 6) se: jagah 5 (7): badhat 1, doori 1, accha. Jagah 6 nahi. Ye 1 hai.
- Jagah 5 se: jagah 6 girta hai, nahi.

`3 + 2 + 1 + 1 = 7`. Mel khaata hai.

Observations:

- **1 joda check karna sasta hai,** par jode bahut hain: `n · (n - 1) / 2`.
- **Acche paudhe group banaate hain,** aur group ke andar har joda accha hai. Jagah 1, 2, 4, 5 aisa ek group hai. Agar har paudhe par uske group ka label laga sakein, to sirf group ke andar ke jode ginne honge.
- **Ek group ke paudhon me kya common hai?** Lambaai minus jagah dekho: `3 - 1 = 2`, `4 - 2 = 2`, `6 - 4 = 2`, `7 - 5 = 2`. Sab 2. Doosre group ke liye: `2 - 3 = -1`, `5 - 6 = -1`. Sab -1.

Ye aakhri observation hi poora idea hai, aur ye dekhna faaydemand hai ki ye kahan se aata hai.

### Brute force

```
ans = 0
for i = 1 to n:
    for j = i + 1 to n:
        if a[j] - a[i] == j - i: ans = ans + 1
print ans
```

Ye saaf taur par sahi hai: ye statement hi hai, 2 loops me likha hua.

Kitna slow hai? Ye `n · (n - 1) / 2` jode check karta hai. `n = 10^5` ke liye ye lagbhag **5 · 10^9 checks** hain. Tez C++ loop shayad second me 10^9 simple kadam karta hai, to isme kai second lagte hain, aur limit 1 second hai. Python me kai minute lagenge. Chhote tests par ye perfect checker hai, aur yahi hamara `brute.py` hai.

> **Note:** Jab koi niyam 2 elements ko compare kare aur unki values ko unki jagahon ke saath milaaye, to `i` ki har cheez ek taraf aur `j` ki har cheez doosri taraf le jaane ki koshish karo. Agar ye ho jaaye, to har element ko apna 1 number milta hai, aur "joda accha hai" ban jaata hai "2 elements ka number same hai".

### Optimal

Chalo theek wahi karte hain jo note kehta hai. Niyam se shuru karo aur terms hilaao:

```
a[j] - a[i] = j - i
a[j] - j    = a[i] - i
```

Humne dono taraf `i` joda aur dono taraf se `j` ghataya. Ab baayan hissa sirf `j` ki baat karta hai, aur daayan sirf `i` ki. To har paudhe ko ek **key** do:

```
key[i] = a[i] - i
```

aur niyam ban jaata hai: **paudhe `i < j` theek tab accha joda hain jab `key[i] = key[j]`.** Problem ab "barabar keys ke jode gino" hai, jo map ke saath ek ginti ki problem hai.

Kya naya niyam sach me wahi kehta hai, "lambaai badhni chahiye" samet? Haan: agar `key[i] = key[j]` aur `i < j`, to `a[j] - a[i] = j - i ≥ 1`, to lambaai apne aap badhti hai. Terms hilaane se kuch nahi khota.

Barabar keys ke jode kaise ginein? Baayen se daayen chalo. Jab paudhe `j` tak pahunchte ho, same key wala har pichhla paudha uske saath accha joda banata hai. To:

```
seen = empty map (key -> how many earlier saplings had it)
ans = 0
for j = 1 to n:
    k = a[j] - j
    ans = ans + seen[k]      (0 if k was never seen)
    seen[k] = seen[k] + 1
print ans
```

Har joda `i < j` theek ek baar ginta hai: jab chaal `j` tak pahunchti hai, `i` pehle se map me hai. Same key wale `g` paudhon ka group `0 + 1 + ... + (g - 1) = g · (g - 1) / 2` jode deta hai, wahi jo `g` me se 2 chunna.

Chalo Example 1 chalaate hain. Lambaai `3 4 2 6 7 5`, keys `a[j] - j`:

- `j = 1`: key `3 - 1 = 2`. seen[2] = 0, ans 0. Ab seen[2] = 1.
- `j = 2`: key `4 - 2 = 2`. seen[2] = 1, ans 1. Ab seen[2] = 2.
- `j = 3`: key `2 - 3 = -1`. seen[-1] = 0, ans 1. Ab seen[-1] = 1.
- `j = 4`: key `6 - 4 = 2`. seen[2] = 2, ans 3. Ab seen[2] = 3.
- `j = 5`: key `7 - 5 = 2`. seen[2] = 3, ans 6. Ab seen[2] = 4.
- `j = 6`: key `5 - 6 = -1`. seen[-1] = 1, ans 7. Ab seen[-1] = 2.

Hum 7 print karte hain. Group wahi hain jo haath se dekhe: key 2 wale 4 paudhe `4 · 3 / 2 = 6` jode dete hain, aur key -1 wale 2 paudhe 1.

Ab lalchaane wale galat mod.

Pehla hai key ka sign. Terms hilaate waqt `a[j] + j = a[i] + i` likhna aasaan hai. Wo symmetric aur natural lagta hai. Ise Example 2, `5 4 3 2 1`, par aazmao: keys `a + i` 6, 6, 6, 6, 6 hain, aur program 10 print karta hai. **Par ye galat jawab deta hai!** `a[i] + i = a[j] + j` ka matlab `a[j] - a[i] = i - j` hai, aisi lambaai jo har jagah 1 cm **girti** hai. Seekh: terms hilaane ke baad example ka 1 joda wapas daalo aur check karo ki equation ab bhi sahi hai. Example 1 ki jagah 1 aur 2 (lambaai 3 aur 4) ke saath: `3 - 1 = 4 - 2`, sahi; `3 + 1 = 4 + 2` galat hai, to `+` galat key hai.

Doosra galat mod hai `|a[j] - a[i]| = j - i`. Koi "lambaai ka badlaav doori ke barabar" padhta hai aur disha bhool jaata hai. Ye badhne wale aur girne wale jode saath ginta hai, to Example 2 0 ki jagah 10 print karta hai. Statement kehta hai lambaai **badhti** hai. Seekh: "badhti", "baad wali", "aage" jaise shabd niyam ka hissa hain; aksar yahi ek key aur do keys ka farak hote hain.

Teesra galat mod jawab ka type hai. Keys aur lambaai `int` me aati hain, map ki values `int` me aati hain, to `ans` ko bhi `int` banana lalchaata hai. Jis test me saare `10^5` paudhe ek dhalaan par hain, jawab 4,999,950,000 hai, aur 32-bit `ans` ghoomkar galat number ban jaata hai, shayad negative bhi. Java me ye chupchaap wrap hota hai, to program bina kisi error ke galat number print karta hai. Fix ek shabd hai: `long ans`.

Ek dheemi par theek variation bhi hai: map ki jagah saari keys nikaalo, unhe **sort** karo, aur barabar keys ki har lambi line `g` ko `g · (g - 1) / 2` gino. Ye O(n log n) hai, isme hashing bilkul nahi, aur hamara C program yahi karta hai. Yahan dono kaafi tez hain.

**C++: key `a[i] - i` aur ek map.**

```cpp
map<long long, long long> seen;
long long ans = 0;
for (int i = 1; i <= n; i++) {
    long long h;
    cin >> h;
    long long key = h - i;
    auto it = seen.find(key);
    long long before = (it == seen.end()) ? 0 : it->second;
    ans += before;
    seen[key] = before + 1;
}
cout << ans << "\n";
```

Hum `unordered_map` ki jagah `map` (balanced tree) use karte hain. Dushman ki chuni keys ke saath, default hash wala `unordered_map` bahut slow banaya ja sakta hai, jo is stage ka "unordered_map anti-hash" jaal hai; `map` har kadam par O(log n) hai keys kuch bhi hon. Agar `unordered_map` pasand hai, to hashing pitfalls chapter me sikhaaya random custom hash jodo.

**Java: wahi ek `HashMap<Long, Integer>` ke saath.**

```java
HashMap<Long, Integer> seen = new HashMap<>();
long ans = 0;
for (int i = 1; i <= n; i++) {
    long h = in.nextLong();
    long key = h - i;
    int before = seen.getOrDefault(key, 0);
    ans += before;
    seen.put(key, before + 1);
}
System.out.println(ans);
```

`getOrDefault` bina insert kiye padhta hai, aur `before` jodne se pehle `int` me unbox hota hai, to kahin bhi `Integer ==` comparison nahi hota. `ans` ek `long` hai.

## Code likho

Agar rewrite saaf hai, to code kuch lines ka hai. Pehle sanity checks:

- Kya key `a[i] - i` hai, minus ke saath, aur kya tumne use example ke 1 acche jode par check kiya?
- Kya tum pichhli barabar keys ki ginti maujooda paudhe ko ginne se **pehle** jodte ho? (Baad me karne se har paudha khud se joda banayega.)
- Kya `ans` 64-bit hai?
- Kya har paudhe ke liye jagahen same tarah 1 se gini gayi? (0-based bhi theek hai, jab tak saari keys use use karein.)
- Kya map ka padhna bina zaroorat entries banaaye hota hai? (C++ me `find`, Java me `getOrDefault`, Python me `get`.)

[[code-tabs]]

Python, C++, Java aur JavaScript programs key se ginti wale map ke saath ek baar chalte hain. C program keys sort karta hai aur lambi lines ginta hai, jisme C me hash map nahi chahiye. JavaScript numbers 2^53 tak exact hain, to lagbhag 5 · 10^9 ka jawab surakshit hai.

## Jaancho aur seekho

Chalo code ko Example 1 par chalaate hain aur keys ko jamte dekhte hain.

[[visual:slope-dry-run]]

Keys 2, 2, -1, 2, 2, -1 hain. Har paudha apni key wale pichhle paudhon ki ginti jodta hai: 0, 1, 0, 2, 3, 1. Total 7 hai.

**Time complexity:** tree map ya sorting ke saath O(n log n), hash map ke saath expected O(n). `n = 10^5` ke liye ye lagbhag 10^5 map kadam hain, brute force ke 5 · 10^9 jode checks ke saamne.

**Space complexity:** map ke liye O(n).

Dilchasp observations:

- **Value aur jagah milaane wala jode ka niyam aksar har element ki 1 key me toot jaata hai.** `a[j] - a[i] = j - i` ban gaya `a[i] - i = a[j] - j`.
- **"Barabar keys ke jode gino" map ke saath 1 pass hai:** ab tak ki ginti jodo, phir use badhao.
- **Terms hilaane ka sign hota hai,** aur ek jaane-maane acche jode par 1 check galat sign pakad leta hai.
- **Jawab input se kahin bada ho sakta hai.** Jode `n^2 / 2` ki tarah badhte hain.
- **Disha wale shabd niyam ka hissa hain.** "Badhti" girne wale jode bahar karta hai.

Humne kaise test kiya:

- Brute force, har joda check karke, har chhota test check karta hai.
- Jin tests me lambaai har jagah 1 cm girti hai wo key `a[i] + i` aur `|a[j] - a[i]|` wala niyam pakadte hain, kyunki dono un jodon ko ginte hain.
- Jin tests me 2 dhalaanen aapas me buni hain wo check karte hain ki key group sahi alag karti hai.
- Jin tests me saare `10^5` paudhe ek dhalaan par hain wo 4,999,950,000 dete hain aur 32-bit ginti pakadte hain.
- 10^9 ke paas lambaai wale tests check karte hain ki keys bina dikkat ke nikalti hain.

Aam galtiyan:

- `a[i] - i` ki jagah key `a[i] + i`.
- `|a[j] - a[i]|` use karna, jo girne wale jode bhi ginta hai.
- `int` jawab: S4 ki 10 aam galtiyon ka overflow wala item.
- Paudhe ki ginti jodne se pehle use map me gin lena, jo har paudhe par 1 extra jodta hai.
- Dushman ki chun sakne wali keys par default hash wala `unordered_map` use karna (anti-hash item); yahan practice me theek, par `map` ya custom hash hashing pitfalls chapter ki surakshit aadat hai.

Is ladder ke related problems: `distinct-kite-counts` (pehle gino, phir gintiyon par socho), `fair-turns-stretches` (ek aur "barabar values jode banaati hain" wali ginti, is baar chalte total par), aur `one-off-plate-codes` (har item ki ek aur key, item ke letters se bani).

Interview follow-ups:

- **Agar niyam ek tay `k` ke liye `a[j] - a[i] = k · (j - i)` ho?** Key ban jaati hai `a[i] - k · i`. Bade `k` aur `i` ke saath 64-bit product dekho: `(long long) k * i` likho, cast pehle factor par.
- **Agar niyam `a[j] + a[i] = j - i` ho?** Tab ye `a[i] + i = j - a[j]` hai, do alag keys: har `j` ke liye gino ki kitne pichhle `i` ka `a[i] + i` barabar hai `j - a[j]` ke. Ye usi trick ka "complement" roop hai.
- **Agar `a[j] - a[i] ≥ j - i` wale jode chahiye?** Tab keys `=` se nahi, `≤` se compare honi chahiye, aur ginti ko Fenwick tree ya merge sort ke saath sorting chahiye, jo baad ka chapter hai.
- **Agar `n` 10^7 hota?** 10^7 entries wala hash map bhaari hai; keys ko jagah par sort karna, ya keys ki range chhoti ho to counting array, halka hai.

**Revision card:** accha joda `a[j] - a[i] = j - i` ⇔ `a[i] - i = a[j] - j`; ek baar chalo, `ans += seen[key]`, phir `seen[key]++`; 64-bit jawab; jaal: `a[i] + i`, `|gap|`, `int`.

**Jab jode ka niyam values aur jagahon ko milaaye, har index ko uski apni taraf le jaao: har element ki ek key quadratic khoj ko map ke saath ek pass bana deti hai.**
