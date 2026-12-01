## Samasya

**`n` domino tiles diye hain, har ek par 2 numbers `a` aur `b`. Tiles ke un pairs `i < j` ko gino jo match karte hain. 2 tiles tab match karti hain jab wo same 2 numbers dikhati hain, zarurat ho to unme se 1 ko ghumane ke baad.**

```
Input:
5
3 5
5 3
4 4
3 5
2 6

Output:
3
```

Tiles 1, 2 aur 4 sab numbers 3 aur 5 dikhati hain: tile 2 bas unhe ulti taraf se dikhati hai. 3 tiles me se hum 3 pairs chun sakte hain: (1, 2), (1, 4) aur (2, 4). Tile 3, `4 4`, aur tile 5, `2 6`, ka koi partner nahi. To jawab 3 hai.

## Samasya samjho

Turant code par mat koodo. Pehle pakka karte hain ki "match" ka matlab kya hai, kyunki poori problem isi ek shabd me rehti hai.

Tile lakdi ka ek chhota tukda hai jis par 2 numbers hain. Iska koi fixed upar ya neeche nahi hai. Agar tum tile `5 3` uthao aur ghumao, to wo `3 5` padhti hai. To `5 3` aur `3 5` **ek hi tile shape** hain. Ye rahi un baaton ki list jo har jawab tay karti hain:

- **`(a, b)` match karta hai `(a, b)` se.** Same numbers, same order me. Saaf baat.
- **`(a, b)` match karta hai `(b, a)` se.** 1 tile ghumao aur dono same dikhti hain.
- **`(a, a)` sirf `(a, a)` se match karta hai.** Double dono taraf se same padha jaata hai, aur wo sirf usi number wale doosre double se match karta hai.
- **`(a, b)` match nahi karta `(a, c)` se jab `b ≠ c`.** 1 number share karna kaafi nahi hai.
- **Hum pairs ginte hain, tiles nahi.** Agar 3 tiles ka shape same hai, to wo 3 pairs hain, 3 tiles ya 2 pairs nahi.
- **Tile kabhi khud se pair nahi banati.** Pair ko `i < j` chahiye, 2 alag positions.

Aakhri 2 points ginti wala hissa hain. Agar `f` tiles ka shape same hai, to wo kitne pairs banati hain? Har tile baaki `f - 1` me se har ek ke saath pair bana sakti hai, jo `f · (f - 1)` deta hai, par isme har pair do baar gina gaya, dono siron se ek-ek baar. To ye **`f · (f - 1) / 2`** pairs hain. `f = 3` ke liye ye 3 hai, jaise example me. `f = 1` ke liye ye 0 hai, jo sahi hai: akeli tile ka koi partner nahi.

Hal ka dhaancha, hal jaanne se pehle:

```
read the tiles -> give every tile a name that ignores turning -> count tiles per name -> add up pairs
```

> **Note:** "Ghumane ke baad barabar" ek **signature** ka ishaara hai: har object ko aise likhne ka tareeka ki 2 objects theek tab match karein jab unke signatures barabar hon. Yahan signature wo tile hai jise chhote number ko pehle rakh kar likha gaya.

### Input ke baare me sawaal

- Kitni tiles? **1 se 2 · 10^5 tak.** 1 tile ke saath jawab 0 hai.
- Tile par number kitna bada? **1 se 10^9 tak.** Number se index hone wale array ke liye bahut bada. Hume map chahiye.
- Kya dono numbers same ho sakte hain? **Haan.** Wo doubles hain, jaise `4 4`.
- Kya ek hi tile kai baar aa sakti hai? **Haan.** Yahi to poori baat hai: repeats se pairs bante hain.

### Output ke baare me sawaal

- Jawab kitna bada ho sakta hai? Agar saari `2 · 10^5` tiles match karein, to `200000 · 199999 / 2 = 19999900000` pairs hain. Ye lagbhag `2 · 10^10` hai, **`2^31 - 1` se kahin upar**, isliye ginti 64-bit honi chahiye: C++ me `long long`, Java me `long`.
- Kya jawab 0 ho sakta hai? **Haan,** jab koi 2 tiles match na karein. 0 print karo.
- Kya jawab unique hai? **Haan,** ye ek ginti hai.

Ab task pata hai. Chalo hal dhoondhte hain.

## Hal tak pahuncho

Chalo pehle kuch cases haath se nikaalte hain.

**Example 1:** tiles `3 5`, `5 3`, `4 4`, `3 5`, `2 6` → 3.

**Kyun ye example?** Isme 3 same shapes ka ek group hai, aur unme se 1 ulti taraf se likhi hai. Isme ek double, `4 4`, bhi hai jiska partner nahi, aur ek saadi tile jiska partner nahi. List ka har niyam ek baar dikhta hai.

**Example 2:** tiles `4 4`, `4 4`, `1 2`, `2 2` → 1.

**Kyun ye example?** Ye poora doubles ke baare me hai. `4 4` ki 2 copies ek doosre se match karti hain. `2 2` `1 2` se match nahi karti, jabki dono me 2 hai. Laaparwah "kya ye ek number share karti hain?" test yahan galat pairs ginega.

**Example 3:** tiles `1 6`, `2 5`, `4 3` → 0.

**Kyun ye example?** Saari 3 tiles ka jod 7 hai, par koi 2 same numbers nahi dikhati. Ye ek lalchane wale shortcut ka jaal hai jisse hum jaldi milenge. Ye "koi pair nahi" wala case bhi hai, jahan hume 0 print karna hai.

Chalo Example 1 par index 0 se shuru karte hain aur wahi karte hain jo koi insaan mez par asli tiles ke saath karega. Tile 1, `3 5`, lo. Har baad wali tile dekho: tile 2 `5 3` hai, jo ghuma kar `3 5` hai, ek match. Tile 3 `4 4` hai, nahi. Tile 4 `3 5` hai, ek match. Tile 5 `2 6` hai, nahi. Tile 1 se shuru hone wale 2 pairs. Phir tile 2 ko tiles 3, 4, 5 ke against: sirf tile 4 match karti hai, 1 aur pair. Tile 3 ko tiles 4 aur 5 ke against: kuch nahi. Tile 4 ko tile 5 ke against: kuch nahi. Total 3.

Yahi brute force hai. Ise 1 helper chahiye: "kya ye 2 tiles match karti hain?" Check hai `(a1 == a2 and b1 == b2) or (a1 == b2 and b1 == a2)`.

Observations:

- **Ghumana hi ek aazaadi hai.** Tile ko theek 2 tarah se padha ja sakta hai. Agar hum use hamesha **ek fixed tarah** se padhein, to "ghumao" wala hissa gayab ho jaata hai.
- **Fixed tareeka: chhota number pehle.** `5 3` ban jaata hai `3 5`. `3 5` `3 5` hi rehta hai. `4 4` `4 4` hi rehta hai. Ab 2 tiles theek tab match karti hain jab unke fixed forms barabar hon.
- **Barabar fixed forms ginti ka kaam hain.** Jab har tile ka ek naam ho jaaye, to bas "har naam ki kitni tiles hain" chahiye, aur wo ek frequency map hai.
- **Ek group ke pairs doosre groups par depend nahi karte.** `3 5` tile kabhi `2 6` tile ke saath pair nahi banati, to hum groups ke pairs alag alag jod sakte hain.

### Brute force

```
pairs = 0
for i = 1 to n:
    for j = i + 1 to n:
        if tile i and tile j match (as they are, or with j turned round):
            pairs = pairs + 1
print pairs
```

Ye saaf taur par sahi hai: ye har pair `i < j` ko theek ek baar dekhta hai aur tile `j` ko padhne ke dono tareeke check karta hai. Tile `i` ko ghumane se bhi same result aata, to 2 checks kaafi hain.

Ye kitna slow hai? Ye `n · (n - 1) / 2` pairs dekhta hai. `n = 2 · 10^5` ke liye ye lagbhag **2 · 10^10 checks** hain. Ek tez machine second me shayad 10^9 simple steps karti hai, to isme 20 second ya zyada lagenge, aur limit 1 second hai. Chhote tests ke liye ye achha checker hai, aur yahi hamara `brute.py` hai.

> **Note:** "Kisi property wale pairs `i < j` gino" ka lagbhag hamesha ek O(n²) brute force hota hai. Bahar nikalne ka raasta bhi lagbhag hamesha same hai: aisi key dhoondho ki property ka matlab "same key" (ya "key + kuch") ho, phir map se gino.

### Optimal

Har tile ko ek **signature** do: pair `(min(a, b), max(a, b))`. Tile ghumane se `a` aur `b` aapas me badal jaate hain, par min aur max ko order se fark nahi padta, to tile aur uski ghumi hui copy ko same signature milta hai. Aur alag number sets wali 2 tiles ko alag signatures milte hain. To:

**2 tiles match karti hain ⇔ unke signatures barabar hain.**

Ab hum barabar signatures wale pairs ginte hain. Lesson ne 2 tareeke dikhaye the.

**Tareeka 1: pehle gino, phir jodo.** Tiles par baayein se daayein chalo. Ek map `cnt` rakho jo signature se "ab tak kitni tiles ka ye hai" batata hai. Tile `j` ke liye, pehle wali tiles jo usse match karti hain theek `cnt[signature of j]` hain. Unme se har ek `i < j` ke saath ek pair `(i, j)` banati hai. To ye number jawab me jodo, **phir** `cnt` ko 1 badhao. Har pair ek baar gina jaata hai, apne daayein sire `j` par.

**Tareeka 2: sab gino, phir formula lagao.** Pehle poora map banao. Phir `f` tiles wale har signature ke liye `f · (f - 1) / 2` jodo.

Dono same total dete hain. Tareeka 1 sirf 1 pass hai aur "jodne se pehle gino" wala niyam saaf dikhata hai, isliye references use karte hain. C reference Tareeka 2 ko alag roop me use karta hai: C me built-in map nahi hai, to wo signatures ko sort karta hai aur barabar values ke runs ginta hai.

Chalo Example 1 par Tareeka 1 chalaate hain. `cnt` khaali shuru hota hai aur `pairs = 0`.

- Tile 1, `3 5`: signature `(3, 5)`. `cnt[(3, 5)]` 0 hai, to 0 naye pairs. Ab `cnt[(3, 5)] = 1`. `pairs = 0`.
- Tile 2, `5 3`: signature `(3, 5)`. `cnt[(3, 5)]` 1 hai: tile 1 match karti hai. `pairs = 1`. Ab `cnt[(3, 5)] = 2`.
- Tile 3, `4 4`: signature `(4, 4)`. `cnt[(4, 4)]` 0 hai. `pairs = 1`. Ab `cnt[(4, 4)] = 1`.
- Tile 4, `3 5`: signature `(3, 5)`. `cnt[(3, 5)]` 2 hai: tiles 1 aur 2 match karti hain. `pairs = 3`. Ab `cnt[(3, 5)] = 3`.
- Tile 5, `2 6`: signature `(2, 6)`. `cnt[(2, 6)]` 0 hai. `pairs = 3`.

Hum 3 print karte hain. Tareeka 2 se check: group `(3, 5)` me 3 tiles hain, `3 · 2 / 2 = 3`; baaki groups me 1-1 tile hai, 0 pairs. Same jawab.

**Ye sahi kyun hai?** Har pair `(i, j)` jisme `i < j` aur jo match karta hai, uske signatures barabar hain. Jab loop tile `j` par pahunchta hai, tile `i` pehle hi us signature ke neeche map me daali ja chuki hai, to wo `cnt[signature of j]` ke andar hai aur pair ek baar gina jaata hai. Jo pair match nahi karta uske signatures alag hain, to wo kabhi nahi gina jaata. Aur tile `j` map me apna count padhne ke **baad** daali jaati hai, to wo kabhi khud se pair nahi banati.

**Pair ko map ki key kaise banayein?** Python me tuple `(lo, hi)` achhi key hai. C++ aur Java me hum 2 numbers ko 1 64-bit number me pack kar sakte hain: `key = lo · (10^9 + 1) + hi`. Kyunki `hi ≤ 10^9 < 10^9 + 1`, value `hi` base `10^9 + 1` me aakhri "digit" ki tarah kaam karti hai, to alag pairs kabhi same key nahi dete. Sabse badi key lagbhag `10^18` hai, jo signed 64-bit number me fit hoti hai (lagbhag `9.2 · 10^18` tak). JavaScript me numbers sirf `2^53` tak exact hain, lagbhag `9 · 10^15`, isliye JavaScript reference key ke roop me string `"lo,hi"` use karta hai.

Ab lalchane wale galat mod.

Pehla hai **jod wala shortcut**. "Tile ghumane se `a + b` nahi badalta, to `a + b` se group karte hain." Ye ek saaf 1-number key hai, aur sach me ghumane se nahi badalti. Ise Example 1 par aazmao: `3 + 5`, `5 + 3`, `4 + 4`, `3 + 5` aur `2 + 6` **sab 8** hain. To ye saari 5 tiles ko 1 group me daal deta hai aur `5 · 4 / 2 = 10` print karta hai. **Par ye galat jawab deta hai!** Sahi jawab 3 hai. Example 3 chhote paimaane par wahi jaal dikhata hai: `1 6`, `2 5` aur `4 3` sab ka jod 7 hai, to ye 0 ki jagah 3 print karta hai. Seekh: signature **sirf** unhi objects ke liye barabar hona chahiye jo sach me match karte hain. "Ghumane se nahi badalta" zaruri hai, par kaafi nahi; key ko alag tiles ko alag bhi batana chahiye. Har signature se dono sawaal poochho: kya match karne wale objects ke liye ye same rehta hai, aur kya match na karne wale objects ke liye ye badalta hai?

Doosra hai **ghumana bhool jaana**. `(a, b)` ko jaise padha waise use karne se key alag tiles ko alag to batati hai, par ab `3 5` aur `5 3` ko alag keys milti hain. Example 1 par ye sirf pair (1, 4) dhoondhta hai aur 1 print karta hai. Fix ek line hai `lo = min(a, b), hi = max(a, b)`.

Teesra hai **32-bit ginti**. Har `cnt` value `int` me fit hoti hai (zyada se zyada `2 · 10^5`), par pairs ka jod nahi. 2 · 10^5 barabar tiles ke saath jawab 19999900000 hai. Java me `int` chupchaap wrap ho jaata hai aur galat number print karta hai; C++ me signed overflow undefined behaviour hai. `pairs` ko `long long` ya `long` me rakho.

**C++: 1 pass, packed 64-bit key.**

```cpp
unordered_map<long long, int> cnt;
cnt.reserve(2 * n + 1);
long long pairs = 0;
for (int i = 0; i < n; i++) {
    long long a, b;
    cin >> a >> b;
    long long lo = min(a, b), hi = max(a, b);
    long long key = lo * 1000000001LL + hi;
    int seen = cnt[key];
    pairs += seen;
    cnt[key] = seen + 1;
}
cout << pairs << "\n";
```

`cnt[key]` pehli baar value 0 ke saath entry banata hai, jo naye shape ke liye theek wahi ginti hai jo hume chahiye. `reserve` saari keys ke liye pehle se jagah bana deta hai, taaki insert karte waqt map baar baar bada aur rehash na ho.

**Java: wahi `HashMap<Long, Integer>` ke saath.**

```java
HashMap<Long, Integer> cnt = new HashMap<>(2 * n + 1);
long pairs = 0;
for (int i = 0; i < n; i++) {
    long a = in.nextLong(), b = in.nextLong();
    long lo = Math.min(a, b), hi = Math.max(a, b);
    long key = lo * 1000000001L + hi;
    int seen = cnt.getOrDefault(key, 0);
    pairs += seen;
    cnt.put(key, seen + 1);
}
System.out.println(pairs);
```

`1000000001L` ko `L` ke saath likho. Yahan `lo` pehle se `long` hai, to product waise bhi 64-bit hai, par agar `lo` `int` hota, to `lo * 1000000001` 32 bits me hota aur store hone se pehle overflow ho jaata. `L` 64-bit ka iraada saaf dikhata hai. `getOrDefault` ab tak na dekhe shape ke liye 0 lautata hai.

## Code likho

Poore programs se pehle sanity checks:

- Kya har tile ko key banane se pehle `(min, max)` me ghumaya gaya?
- Kya key alag pairs ko alag rakhti hai? (Tuple, separator wali string, ya `lo · (10^9 + 1) + hi`.)
- Kya count tile jodne se **pehle** padha jaata hai, taaki tile kabhi khud se pair na bane?
- Kya `pairs` 64-bit hai?
- Kya 1 tile 0 print karti hai?

[[code-tabs]]

Python, C++, Java aur JavaScript programs map ke saath 1 pass karte hain: tile ke signature ka count padho, jodo, phir badhao. C program ke paas map nahi hai, to wo har tile ko 64-bit key banata hai, keys sort karta hai, aur `f` barabar keys ke har run ke liye `f · (f - 1) / 2` jodta hai. Java `In` reader se padhta hai, kyunki `Scanner` se 4 · 10^5 numbers slow honge.

## Jaancho aur seekho

Chalo code ko Example 1 par chalaate hain aur dekhte hain ki map "kitni pehle wali tiles isse match karti hain?" ka jawab kaise deta hai.

[[visual:domino-dry-run]]

Tile 2 ko 1 pehla match milta hai aur tile 4 ko 2, to `pairs` 0, 1, 1, 3, 3 jaata hai. Doubles aur akeli `2 6` kuch nahi jodte.

**Time complexity:** average me O(n). Har tile ka kharcha 1 map lookup aur 1 map update hai. `n = 2 · 10^5` ke liye ye lagbhag 4 · 10^5 map operations hain, brute force ke 2 · 10^10 checks ke against. C version sort ki wajah se O(n log n) hai, phir bhi limit se bahut neeche.

**Space complexity:** map ke liye O(n), har alag shape ki 1 entry.

Dilchasp observations:

- **Signature "match" ko "barabar" me badal deta hai.** `(min, max)` sirf wo 1 cheez bhoolta hai jo fark nahi daalni chahiye, disha, aur baaki sab rakhta hai.
- **Signature ko dono dishaon me test karo.** Match karne wali tiles ko same key milni chahiye (ghumi hui copies ko milti hai), aur match na karne wali tiles ko alag keys (`a + b` isme fail hota hai).
- **Jodne se pehle gino.** `cnt` padhna aur phir badhana har pair ko ek baar ginta hai, uske daayein sire par, aur tile ko kabhi khud se pair nahi karta.
- **Pairs `n²` ki tarah badhte hain.** Chahe har count chhota ho, unke jod ko 64 bits chahiye.
- **Map nahi? Sort karo.** Barabar keys padosi ban jaati hain, aur runs group sizes dete hain.

Humne kaise test kiya:

- Har pair ko dono tarah check karne wale brute force ne har chhota test check kiya.
- Wo tests jahan kai alag tiles ka jod same hai `a + b` key ko pakadte hain.
- Wo tests jahan tiles `(x, y)` aur `(y, x)` dono tarah aati hain bina ghumi key ko pakadte hain.
- 1 tile ki 2 · 10^5 tak copies wale tests lagbhag 2 · 10^10 ke jawab dete hain aur 32-bit ginti pakadte hain.
- Doubles, 10^9 wale numbers, 1 tile aur bina match wale tests kinaare cover karte hain.

Aam galtiyan:

- `a + b` se group karna, ya `a · b` se, jo bhi alag tiles ke liye takrate hain.
- Chhote number ko pehle rakhna bhool jaana.
- Key ko `lo · 1000 + hi` pack karna jab numbers 10^9 tak jaate hain, to alag tiles ek key share karti hain.
- Tile ka count padhne se pehle use map me daal dena, jo use khud se pair kar deta hai.
- Pairs ki ginti `int` me rakhna.

Is chapter ki related problems: `matching-jersey-pairs` (wahi pair counting, key ek saada number), `same-route-groups` (stops ki poori list ke liye signature), aur `mirror-word-pairs` (word aur uske ulte roop ke beech match).

Interview follow-ups:

- **Agar tile par 3 numbers hon aur use kisi bhi tarah ghumaya ya palta ja sake?** 3 numbers sort karo: sorted triple signature hai. "Har object ko 1 fixed form me likho" wala idea kisi bhi size tak chalta hai.
- **Agar `k` numbers ke ring ke liye sirf ghumana allowed ho, palatna nahi?** Tab signature ring ka sabse chhota rotation hai, jo ek mushkil string problem hai.
- **Agar numbers sirf 0 se 9 tak hon?** Sirf 55 alag shapes hain, to 10 × 10 count array map ko hara dega. Map tab use karo jab values badi ya anjaan hon.
- **Agar sabse zyada copies wala shape print karna ho?** Wahi map rakho aur ant me sabse bada count dhoondho; tie chhote signature se todo.
- **Agar tiles 1-1 karke aayein aur har ek ke baad pair count print karna ho?** Tareeka 1 ye pehle se karta hai: tile `j` ke baad `pairs` pehli `j` tiles ka jawab hai.

**Revision card:** signature `(min(a, b), max(a, b))`; tiles par chalo, `pairs += cnt[sig]`, phir `cnt[sig] += 1`; 64-bit `pairs`; `a + b` nahi; O(n).

**Jab objects "kisi badlaav tak" match karte hain, to har ek ko aise fixed form me likho jo wo badlaav hata de, check karo ki form ab bhi alag objects ko alag batata hai, aur phir map se barabar forms gino.**
