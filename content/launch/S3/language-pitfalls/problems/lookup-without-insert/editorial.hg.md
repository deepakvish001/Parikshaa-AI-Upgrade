## Samasya

**`n` words ki dictionary di hai jinke points non-zero hain, aur `q` lookups. Har dhoondhe gaye word ke points ya `unknown` print karo, aur phir ek check line: dictionary ka size aur points ke hisaab se uske `k` best words, tie alphabetical order me.**

```
Input:
5 4 4
mango 7
kite 3
ruler -2
zebra -5
apple 7
kite
banana
ruler
cat

Output:
3
unknown
-2
unknown
5 apple mango kite ruler
```

kite ke 3 points hain aur ruler ke -2. banana aur cat dictionary me nahi hain. End me dictionary me ab bhi 5 words hain. apple aur mango 7 par tie hain, isliye pehle apple, phir kite aur ruler.

## Samasya samjho

Seedha code par mat koodo. Is task ka har hissa aasaan lagta hai, aur isi wajah se ye traps chhupata hai. Chalo statement dheere se padhte hain aur har fact nikaalte hain.

Statement ko hisson me todo:

- **Lookup sirf padhta hai.** Ye points print karta hai, ya `unknown`. Statement saaf shabdon me kehta hai: word dhoondhne se dictionary kabhi nahi badalni chahiye.
- **Kisi word ke 0 points nahi hain.** Points positive ya negative hain, kabhi 0 nahi. Ye fact yaad rakho; ye 1 galat idea ko safe dikhaata hai.
- **Check line ke 2 hisse hain.** Pehle dictionary me words ki ginti, phir `k` best words.
- **Ranking ki 2 keys hain.** Zyada points pehle. Barabar points word ke alphabetical order me.
- **Negative words top `k` me ho sakte hain.** `k` `n` jitna bada ho sakta hai, isliye check line negative points wale words tak pahunch sakti hai.

Solution ka shape, use jaanne se pehle hi:

```
read the dictionary -> answer each lookup without changing anything -> sort once -> print the size and the first k
```

> **Note:** Ye chapter language traps ke baare me hai. Yahan asli algorithm hai "ek map plus 1 sort". Is problem ke har lubhaane wale galat solution me ye algorithm hai. Wo isliye fail hote hain kyunki padhne ya compare karne ki 1 line C++, Java ya Python me chupchaap kuch aur kar deti hai.

### Input ke baare me sawaal

- Kitne words aur lookups? **Har ek 3 · 10^4 tak.** Har lookup ke liye poori dictionary scan karna 9 · 10^8 string compares tak hai, bahut dheema. Hash map har lookup ka jawab lagbhag 1 step me deta hai.
- Points kitne bade hain? **-10^6 se 10^6 tak.** Ye `int` me aate hain. Yahan koi overflow trap nahi, par Java me ek boxing trap hai.
- Words kitne lambe hain? **1 se 8 lowercase letters.** 2 words compare karna sasta hai.
- Kya lookup dictionary word jaisa, jaise uska prefix, ho sakta hai? **Haan.** `pe` `pen` nahi hai. Lookup sirf poore word se, letter dar letter, match karta hai, isliye ye `unknown` hai.

### Output ke baare me sawaal

- Kitni lines? **`q + 1`.** Har lookup ki 1, phir check line.
- Kya dictionary ka size hamesha `n` hai? **Sahi program me, haan.** Check line ka yahi matlab hai: ye us program ko pakadti hai jisne dictionary badal di jabki use sirf padhna tha.

Ab hum task jaante hain. Chalo solution dhoondhte hain.

## Hal tak pahuncho

Chalo kuch chhote cases haath se solve karte hain, aur dekhte hain ki hamare haath kya karte hain.

**Example 1:** upar wala sample → `3`, `unknown`, `-2`, `unknown`, `5 apple mango kite ruler`.

**Kyun ye example?** Isme known aur unknown lookups hain, top par ek tie (apple aur mango), aur top 4 ke andar ek negative word. Agar koi unknown word 0 points ke saath dictionary me ghus jaaye, to wo theek ruler ke upar aata hai.

**Example 2:** 500 points par 5 phool aur -200 par genda, `k = 5`, lookups juhi aur mogra → `500`, `unknown`, `6 bela chameli gulab juhi kamal`.

**Kyun ye example?** Poora top 5 1 bada tie hai, isliye order sirf alphabet se aata hai. Points 500 hain, 127 se aage, jo Java me maayne rakhta hai.

**Example 3:** dhol -1 aur tabla -3, lookups veena, veena, dhol → `unknown`, `unknown`, `-1`, `2 dhol tabla`.

**Kyun ye example?** Saare words negative hain aur `k = n`. Same unknown word 2 baar poocha gaya. 0 points wala phantom veena pehle rank karega.

Hamare haathon ne kya kiya? Har lookup ke liye humne dictionary par nazar daali: hai ya nahi hai. Humne kuch likha nahi. End me humne saare words ek baar points se sort kiye aur tie alphabet se tode.

Observations:

- Lookups aur final ranking alag kaam hain. Lookups ranking par kabhi asar nahi daalte, jab tak wo sach me sirf padhte hain.
- Ranking 2 keys se sort hai: points bade se chhote, phir word chhote se bade.
- End me ek baar sort karna kaafi hai, kyunki dictionary kabhi nahi badalti.

### Brute force

Pehle kuch aisa likhte hain jiske sahi hone par hamein pakka bharosa ho. Dictionary ko pairs ki saadi list ki tarah rakho.

```
for each lookup w:
    walk the whole list; if some pair has the word w, print its points, else print unknown
for i in 1 .. k:
    pick the best pair left (more points, or equal points and a smaller word), print it, remove it
```

Ye statement ko shabd-ba-shabd follow karta hai. Par har lookup 3 · 10^4 pairs tak chalta hai, isliye `q` lookups 9 · 10^8 steps tak lete hain, aur `k` baar best chunna `n · k` tak leta hai, phir se 9 · 10^8. Bahut dheema. Ise hum chhote tests ke checker ki tarah rakhte hain.

### Optimal

Word se points tak ka hash map ek lookup ka jawab average O(1) me deta hai. Phir 1 sort ranking deta hai.

```
dict = map from word to points (filled from the n lines)
for each lookup w:
    if w is in dict: print dict's points for w      (a read that never adds)
    else:            print unknown
ranked = all words of dict, sorted by (points high to low, then word)
print size of dict, then the first k words of ranked
```

Ye sahi kyun hai? Har lookup stored points ya `unknown` print karta hai, theek jaisa poocha gaya, aur ye kabhi koi key jodta ya badalta nahi, isliye saare lookups ke baad `dict` ab bhi input wali dictionary hai. Tab size `n` hai. Pair (negative points, word) se sort karna zyada points pehle rakhta hai aur tie alphabetically todta hai. Words sab alag hain, isliye koi 2 words barabar compare nahi hote, aur pehle `k` words theek `k` best hain. Cost har lookup average O(1) aur sort ke liye O(n log n) hai, word ki length se guna, zyada se zyada 8.

Kaunsa map? Hash map (`unordered_map`, `HashMap`, Python `dict`) lookups ke liye natural choice hai. Sorted map (`std::map`, `TreeMap`) bhi kaam karta hai, har lookup O(log n) ke saath, aur wo words ko alphabetical order me muft me bhi de dega. Par ranking ko pehle points chahiye, isliye hum phir bhi sort karte hain. Neeche ke traps dono tarah ke map ke liye same hain.

Ab wo hissa jiske baare me ye chapter sach me hai: "aisa read jo kabhi jodta nahi". Har language me ise todne ka ek tareeka hai.

**C++ trap: `dict[w]` insert karta hai.** Ye raha lubhaane wala galat mod. Ek C++ programmer jaanta hai ki `map[]` missing key ke liye 0 deta hai. Kisi word ke 0 points nahi, isliye 0 ka matlab "unknown" ho sakta hai:

```
int s = dict[w];
if (s == 0) out += "unknown\n";
else out += to_string(s) + '\n';
```

Har lookup ka jawab sahi hai. **Lekin ye galat jawab deta hai!** Sample 1 par check line `5 apple mango kite ruler` ki jagah `7 apple mango kite banana` hai.

Kyun? `operator[]` ko map ke andar ki ek value ka reference return karna hota hai. Agar key missing hai, to refer karne ke liye koi value nahi, isliye `operator[]` pehle key ko value-initialised `int` ke saath insert karta hai, jo 0 hai. To banana ke lookup ne banana ko 0 points ke saath jod diya, aur cat ke lookup ne cat ko. Dictionary 5 se 7 words ki ho gayi. Aur ranking me 0 points wala banana -2 wale ruler ke upar hai. `k = 4` ke saath banana ne ruler ki jagah le li. Sample 3 par `veena` ek baar juda, bhale hi 2 baar poocha gaya, aur wo top par chala gaya: `3 veena dhol`.

Fix hai `[]` ke bina padhna: `auto it = dict.find(w); if (it == dict.end()) ...`, ya `dict.count(w)`, ya C++20 me `dict.contains(w)`. `dict.at(w)` bhi pure read hai, par missing key par `out_of_range` throw karta hai, isliye pehle test karo. Ek achhi aadat: jo map sirf padhte ho use `const map<string, int>&` ki tarah pass karo. Tab `dict[w]` compile hi nahi hota, aur compiler tumhare liye bug dhoondh leta hai.

> **Note:** `dict[w]` maasoom jagahon par chhupta hai: `if (dict[w])`, `cout << dict[w]`, `dict[w] > best`. Inme se har ek missing key insert karta hai. `[]` sirf tab sahi hai jab tum likhna chahte ho, jaise `dict[w] = s` ya `dict[w]++`.

**Java trap: `null` ko unbox karna.** Ek Java programmer yahi idea likhta hai:

```
int s = dict.get(w);
if (!dict.containsKey(w)) sb.append("unknown\n");
```

`dict.get(w)` ek `Integer` object return karta hai, ya missing word ke liye `null`. Ise `int` me assign karna `intValue()` bulaakar unbox karta hai. `null` ko unbox karna throw karta hai. Sample 1 par 2nd lookup, banana, ne program ko isse rok diya:

```
java.lang.NullPointerException: Cannot invoke "java.lang.Integer.intValue()" because the return value of "java.util.HashMap.get(Object)" is null
```

`containsKey` test 1 line der se aata hai. Fix: result ko `Integer s = dict.get(w);` ki tarah rakho aur number ki tarah use karne se pehle `s == null` test karo. `getOrDefault(w, 0)` bhi kabhi insert nahi karta aur kabhi throw nahi karta. Par `computeIfAbsent` aur `merge` se saavdhaan: wo keys jodte hain.

**Java trap: 2 `Integer` objects par `==`.** Ranking ko ek comparator chahiye. Ek lubhaane wala version:

```
Integer sa = dict.get(a), sb = dict.get(b);
if (sa == sb) return a.compareTo(b);
return sb - sa;
```

500 jaise 2 barabar points ke liye `sa == sb` 2 object references compare karta hai, 2 numbers nahi. Java sirf -128 se 127 tak ki har value ke liye 1 shared object rakhta hai, Integer cache. 500 ke 2 objects alag hain, isliye `==` false hai, aur comparator `500 - 500 = 0` return karta hai: "ye 2 words barabar hain". Alphabetical tie-break kabhi nahi chalta, aur stable sort `HashMap` ka apna order rakhta hai. Sample 2 par us program ne `6 kamal bela chameli gulab juhi` print kiya. Har test jahan tie wale points -128..127 ke andar hain pass hota hai, jo bug ko dekhna mushkil banaata hai. Fix: pehle `int` me unbox karo, ya `sa.equals(sb)` use karo, aur `Integer.compare(sb, sa)` return karo.

Ye objects aate kahan se hain? `dict.put(w, Integer.parseInt(t))` `int` ko `Integer.valueOf` se `Integer` me badalta hai. -128..127 ke liye ye shared cached object return karta hai; har doosri value ke liye naya object banaata hai. To 500 points wale 2 words 2 alag objects rakhte hain, bhale hi wo same text "500" se padhe gaye.

> **Note:** `sb - sa` yahan sirf isliye safe hai kyunki points ±10^6 ke andar hain. Agar values ±2 · 10^9 ke paas ho sakti hain, to difference overflow hota hai aur comparator jhooth bolta hai. `Integer.compare` kabhi overflow nahi hota, isliye ise apna default banao.

**Python trap: `defaultdict`.** `collections.defaultdict(int)` C++ `map[]` ki tarah behave karta hai: missing word ke liye `score[w]` padhna use 0 ke saath jod deta hai. Sample 3 par `defaultdict` wale Python version ne `3 veena dhol` print kiya. Saada `dict` safe hai: `score.get(w)` `None` return karta hai aur kuch nahi jodta, aur `w in score` sirf test karta hai. Missing word ke liye saada `score[w]` `KeyError` raise karta hai, jo zor se bolta hai, chupchaap nahi.

**JavaScript aur C.** JavaScript me `Map.get` missing key ke liye `undefined` return karta hai aur kuch nahi jodta. C reference me map hai hi nahi: ye words ko ek baar sort karta hai, har lookup `bsearch` se dhoondhta hai, aur phir check line ke liye points se dobara sort karta hai.

## Code likho

Agar plan saaf hai, to code chhota hai. Pehle sanity checks:

- C++: kya lookup loop me koi `dict[w]` nahi, sirf `find`, `count` ya `contains`?
- Java: kya `get` ka result ek `Integer` hai jise use se pehle `null` ke liye test kiya?
- Java: kya comparator `int` values compare karta hai, `Integer.compare` ke saath?
- Python: kya ye `get` se padha gaya saada `dict` hai?
- Kya sort zyada points pehle rakhta hai aur tie word se todta hai?

[[code-tabs]]

C++ code `unordered_map` ko `dict[w] = s` se bharta hai, wo 1 jagah jahan `[]` sahi hai, lookups ka jawab `find` se deta hai, aur pairs `(-points, word)` sort karta hai. Java code `Integer s` rakhta hai, use `null` ke liye test karta hai, aur words ko `int` values wale comparator se sort karta hai. Python version `score.get(w)` aur key `(-score[x], x)` ke saath `sorted` use karta hai.

## Jaancho aur seekho

Chalo code ko sample 1 par chalaate hain aur dekhte hain ki dictionary ka size same rehta hai.

[[visual:dictionary-dry-run]]

Lookup 1 kite hai: mila, 3 points. Dictionary me 5 words hain. Lookup 2 banana hai: missing, isliye `unknown`, aur dictionary me ab bhi 5 words hain. Lookup 3 ruler hai: mila, -2 points. Lookup 4 cat hai: missing, `unknown`, ab bhi 5 words. Phir sort saare 5 words ko order karta hai: 7 ke saath apple aur mango (alphabet se apple pehle), 3 ke saath kite, -2 ke saath ruler, -5 ke saath zebra. Pehle 4 check line par jaate hain: `5 apple mango kite ruler`.

### Apni machine par ise kaise pakdo

Phantom keys kabhi kuch crash nahi karti, isliye tumhe unhe dhoondhna padta hai. 2 saste aadatein madad karti hain. Pehli, lookups ke baad map ka size error stream par print karo (C++ me `cerr << dict.size()`, Java me `System.err.println(dict.size())`) aur check karo ki wo ab bhi `n` hai. Doosri, ek chhota input chalao jisme har lookup unknown ho, jaise sample 3. Sahi program wahi check line print karta hai jaise koi lookup tha hi nahi. Agar size badh gaya, to tumhare lookup loop ki koi line map me likhti hai. Java me wahi chhota input `null` bug ko turant throw karwata hai, isliye tum use judge se pehle dekh lete ho.

**Time complexity:** map banaane aur lookups ka jawab dene ke liye average O((n + q) · L), plus sort ke liye O(n log n · L), jahan L ≤ 8 word ki length hai.

**Space complexity:** map aur words ki sorted list ke liye O(n · L).

Dilchasp observations:

- **Ek read ek write ho sakta hai.** C++ `map[]` aur Python `defaultdict` me missing key padhna use bana deta hai. Program sahi jawab print karta hai aur chupchaap apna data kharaab karta hai.
- **Nuksaan baad me, kahin aur dikhta hai.** Lookups sahi the; check line galat thi. Isiliye statement size maangta hai: phantom keys pakadne ka ye sabse sasta tareeka hai.
- **Phantoms ki bhi ek value hai.** Wo sirf size nahi badhaate. 0 points ke saath wo har negative word se upar rank karte hain.
- **Boxed numbers identity se compare hote hain.** 2 `Integer` objects par `==` 127 tak kaam karta hai aur 128 se fail hota hai, isliye chhote tests bug kabhi nahi dikhaate.

Humne ise kaise test kiya:

- Brute force ne, saadi list aur baar baar chunne ke saath, har chhota test check kiya.
- Har sample me ek unknown lookup hai, isliye Java `int s = dict.get(w)` version turant throw karta hai.
- Kai tests me zyaadatar negative words aur `k = n` hai, isliye phantom 0-point word sirf size nahi, printed ranking bhi badalta hai.
- Bade ties (500, 128, -500) wale tests `Integer` par `==` pakadte hain; 1 edge test 100 aur 127 par tie karta hai, cache ke andar, jahan `==` sanyog se kaam karta hai.
- Same unknown word aksar kai baar poocha jaata hai; wo sirf ek baar jud sakta hai, par ek baar fail hone ke liye kaafi hai.
- 1 badi family sirf dictionary words poochti hai; wahan inserting lookup kuch nahi badalta, aur har version agree karta hai.

Aam galtiyan:

- C++ me `dict[w]` se padhna (ya Python me `defaultdict`) aur 0 ko missing maanna.
- Java me `null` check se pehle `int s = map.get(w)` likhna.
- 2 `Integer` objects ko `==` se compare karna, ya values badi ho sakti hon to comparator me unhe ghataana.
- Alphabetical tie-break bhool jaana.
- Map ke asli size ki jagah input se `n` print karna. Ye bug chhupaata hai, par ranking phir bhi use dikhaati hai.

Is chapter ki related problems: `boxed-score-equals` (boxed numbers par `==` banaam `equals` ke baare me aur) aur `purge-while-scanning` (ek container jo badalta hai jab tum us par chal rahe ho).

Interview follow-ups:

- **Agar `k` chhota ho, jaise 10, aur `n` bada?** Poore sort ki zaroorat nahi. C++ me `partial_sort` best `k` ko O(n log k) me order me rakhta hai. Java me `PriorityQueue` se size `k` ka min-heap rakho. Comparator ke rules same rehte hain.
- **Agar game me `set w p` commands bhi hon jo points badlein?** Tab ranking samay ke saath badalti hai. Pairs `(-points, word)` ka ordered set rakho: word badalne ke liye uska purana pair erase karo aur naya insert karo. Har badlaav O(log n) hai, aur pehle `k` elements top list hain.
- **Agar ginna ho ki har unknown word kitni baar poocha gaya?** Tab insert karna theek wahi hai jo hum chahte hain, par ek alag map me: `misses[w]++`. Rule "kabhi `[]` use mat karo" nahi hai. Rule hai "`[]` sirf tab use karo jab likhna chahte ho".
- **Agar lookup sirf letter case me alag ho sakta ho, jaise `Kite` aur `kite`?** 1 roop tay karo aur dono taraf use usme badlo: har dictionary word store karte waqt lower-case karo aur har lookup dhoondhne se pehle. Kabhi alag roop wali key se mat dhoondho, warna sahi word unknown dikhta hai.

**Revision card:** map padhne ke liye aisa read use karo jo kabhi jodta nahi: C++ `find` / `count` / `contains`, Java `get` ek `Integer` me `null` test ke saath (ya `getOrDefault`), Python `dict.get`. C++ `map[]` aur Python `defaultdict` missing key ko 0 ke saath insert karte hain, aur Java me `null` ko unbox karna throw karta hai. Java comparator me `int` values ko `Integer.compare` se compare karo, kabhi `Integer == Integer` nahi. (-points, word) se ek baar sort karo.

**Lookup koi nishaan na chhode: find ya get se padho, aur [] ko un mauko ke liye rakho jab tum likhna chahte ho.**
