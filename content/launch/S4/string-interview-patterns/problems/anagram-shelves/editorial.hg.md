## Samasya

**Chhote letters ke `n` words diye hain; jo words ek doosre ke anagrams hain unhe ek group me rakho. Groups ki ginti print karo, phir har group apni line me: group ke words dictionary order me repeats ke saath, aur groups apne pehle word ke dictionary order me.**

```
Input:
8
melon tar night kite lemon thing rat melon

Output:
4
kite
lemon melon melon
night thing
rat tar
```

`lemon` aur `melon` dono letters e, l, m, n, o ek-ek baar use karte hain, to wo ek shelf share karte hain, aur `melon` 2 cards par likha gaya, to us shelf par 3 cards hain. `night` aur `thing` ek shelf share karte hain, aur `tar` aur `rat` bhi. `kite` ka cards me koi anagram nahi, to wo akela khada hai. Shelves `kite`, `lemon`, `night` aur `rat` se shuru hoti hain, aur isi order me print hoti hain.

## Samasya samjho

Is task me **2 alag kaam** hain, aur unhe dimaag me alag rakhna madad karta hai.

- **Kaam 1, grouping:** tay karo kaun se words saath jaate hain. 2 words saath jaate hain theek tab jab wo anagrams hon: same letters, har letter utni hi baar. Letters ka order bilkul maayne nahi rakhta.
- **Kaam 2, ordering:** groups ko ek tay order me print karo. Group ke andar words sorted hain. Groups apne pehle word se sorted hain, jo andar ke sort ke baad group ka sabse chhota word hai.

Kaam 1 dilchasp hissa hai, aur yahin is chapter ka lesson aata hai. Kaam 2 seedha sorting hai, par uske apne 2 chhote jaal hain, aur jo hal Kaam 1 sahi karta hai wo bhi galat output print kar sakta hai.

**Yahan anagram ka matlab theek kya hai?** `lemon` aur `melon` anagrams hain: dono me 1 e, 1 l, 1 m, 1 n aur 1 o hai. `dear` aur `dread` anagrams **nahi** hain, jabki dono same 4 alag letters use karte hain, kyunki `dread` me 2 `d` hain aur `dear` me 1. Aur har word apna khud ka anagram hai, to same word wale 2 cards hamesha ek shelf share karte hain.

**Kya repeats rakhe jaate hain?** Haan. Agar 2 bachche `melon` likhte hain, to shelf par 2 `melon` cards hain, aur output line `melon` do baar dikhati hai. Cards asli cheezein hain; koi ek bhi phenkta nahi.

> **Note:** Interview me "anagrams ko group karo" wala task code karne se pehle 3 cheezein poochho: kya repeats rakhe jaate hain, groups ka order kya hai, aur group ke andar words ka order kya hai? Is task ke bahut se roop hain, aur har ek ka apna jawab hai. Yahan ye 3 statement se tay hain, to output unique hai aur exact check ho sakta hai.

Hal ka dhaancha, hal jaane se pehle:

```
read n and the n words -> give every word a key -> group words by key -> sort inside groups -> sort groups -> print
```

### Input ke sawaal

- Kitne words? **1 se 10^5 tak.**
- Kaun se characters? **Sirf chhote letters `a` se `z`.** Word ke andar koi capital, digit ya space nahi.
- Word kitna lamba? **1 se 100 letters,** aur saare words milkar zyada se zyada `5 · 10^5` letters.
- Words kaise diye hain? **Sab doosri line par, single spaces se alag.** Kyunki kisi word me space nahi, unhe tokens ki tarah padhna (`cin >> w`, `StringTokenizer`, `split()`) safe hai.
- Kya same word do baar aa sakta hai? **Haan,** aur dono copies print hoti hain.

### Output ke sawaal

- Pehli line par kya hai? **Groups ki ginti,** `g`.
- Uske baad kitni lines? **Theek `g`,** har group ki 1.
- Kya group me 1 word ho sakta hai? **Haan.** Wo us 1 word wali line ki tarah print hota hai.
- Dictionary order kya hai? **Letter by letter, aur prefix pehle aata hai:** `a` < `ab` < `b`. `std::string`, Java ka `String.compareTo` aur Python ka `<` chhote letters ke words ko theek isi tarah compare karte hain.

Ab task pata hai. Chalo hal dhoondhte hain.

## Hal tak pahuncho

Chalo kuch inputs haath se hal karte hain.

**Example 1:** Sample 1, `melon tar night kite lemon thing rat melon` → 4 groups: `kite`, `lemon melon melon`, `night thing`, `rat tar`.

**Kyun ye example?** Isme repeat word wala group hai, 1 word ka group hai, aur aise groups hain jinka input order unka output order nahi: `tar` doosra card hai, par uska group aakhir me aata hai, kyunki sort ke baad wo `rat` se shuru hota hai. Jo hal groups ko us order me print karta hai jisme wo pehli baar mile, ya group ke andar words ko input order me rakhta hai, wo yahan fail hota hai.

**Example 2:** `read dread dear adder dared` → 2 groups: `adder dared dread` aur `dear read`.

**Kyun ye example?** Ye ginti wala jaal hai. `dear` aur `dread` ka letters ka **set** same hai, {a, d, e, r}, to letters ke set se bani key saare 5 words ko 1 group me daal deti hai. Sahi jawab 4-letter words ko 5-letter words se alag karta hai, kyunki counts alag hain.

**Example 3:** `b a ab ba` → 3 groups: `a`, `ab ba`, `b`.

**Kyun ye example?** Ye groups ke beech ka order check karta hai jab ek pehla word doosre ka prefix ho: `a` `ab` se pehle aata hai, aur `ab` `b` se pehle. Har built-in string comparison ye pehle se karta hai, par haath se likha comparison jo pehle lambai dekhe wo `a`, `b`, `ab` print karega.

**Example 4:** `zoo ozo ooz zoo` → 1 group: `ooz ozo zoo zoo`.

**Kyun ye example?** Har word baaki sab ka anagram hai, to output me ek hi line hai, aur repeat `zoo` do baar aana chahiye.

Chalo Example 1 ke pehle card se shuru karke haath se group karte hain. 2 words anagrams hain ya nahi, ye tay karne ke liye hum har word ke letters alphabetical order me likhte hain:

- `melon` → `elmno`. Nayi shelf.
- `tar` → `art`. Nayi shelf.
- `night` → `ghint`. Nayi shelf.
- `kite` → `eikt`. Nayi shelf.
- `lemon` → `elmno`. `melon` jaisa: us shelf par jaata hai.
- `thing` → `ghint`. `night` ke saath.
- `rat` → `art`. `tar` ke saath.
- `melon` → `elmno`. Phir `melon` wali shelf par, jisme ab 3 cards hain.

Phir har shelf sort karte hain: `lemon melon melon`, `art` wali shelf `rat tar` banti hai, `ghint` wali `night thing`, `kite` waise hi. Aur shelves ko unke pehle word se sort karte hain: `kite` < `lemon` < `night` < `rat`.

Observations:

- **Letters sort karne se ek label milta hai jo theek anagrams ke liye barabar hai.** Agar 2 words anagrams hain, to unke same letters same counts me hain, to unki sorted copies barabar hain. Agar sorted copies barabar hain, to same letters same counts me hain. Label dono taraf kaam karta hai.
- **Barabar labels hash map se mil jaate hain.** Tab har word apni shelf lagbhag O(length) time me dhoondh leta hai, chahe kitni bhi shelves hon.
- **Output ka order ek alag sort hai.** Wo words use karta hai, labels nahi: label `art` wali shelf apne pehle word `rat` se print hoti hai, aur label `elmno` wali shelf (pehla word `lemon`) ke baad aati hai, jabki `art` < `elmno`.
- **Repeats ko koi khaas dhyan nahi chahiye.** List me jo bhi append karo wo sab rehta hai.

**Pehle ek galat mod.** "Anagrams same letters use karte hain," to pehli natural key letters ka set hai: `dear` ke liye set {a, d, e, r}, string `ader` ki tarah likha. Example 2 par har word ko key `ader` milti hai, to output 5 cards wali 1 shelf hai. **Par ye galat jawab deta hai!** `dread` me 2 `d` hain aur `dear` me 1, to wo anagrams nahi. **Seekh: anagram key ko har letter ki ginti rakhni chahiye. Sorted copy counts rakhti hai; set unhe phenk deta hai.**

**Doosra galat mod.** Koi hash map se sahi group karta hai, phir map ko jaisa hai waisa print kar deta hai: groups us order me jisme pehli baar dikhe aur words input order me. Example 1 par ye `melon lemon melon`, phir `tar rat`, phir `night thing`, phir `kite` print karta hai. **Par ye galat jawab deta hai!** Statement dono orders sorted maangta hai. Ordered map (C++ me `std::map`, Java me `TreeMap`) bhi akele ise theek nahi karta: wo shelves ko unki **key** se order karta hai, aur `art` < `eikt` < `elmno` < `ghint` `rat tar` ko pehle rakhta hai, jabki statement `kite` ko pehle chahta hai. **Seekh: key tay karti hai kaun saath jaata hai; wo print ka order tay nahi karti. Wahi sort karo jo statement kehta hai, pehla word.**

### Brute force

Seedha tareeka kahani ke saath chalta hai: cards ek ek karke dekho, aur har card ke liye ab tak khuli shelves par nazar daalo. Card ko har shelf ke pehle card se compare karo; agar wo anagrams hain, to wahan rakho; agar koi shelf match na kare, to nayi kholo.

```
shelves = empty list
for each word w:
    for each shelf s in shelves:
        if w and s[0] are anagrams:   # compare letter counts or sorted copies
            add w to s; stop
    if no shelf took w: open a new shelf [w]
sort each shelf; sort shelves by first word; print
```

Ye saaf taur par sahi hai: har word har maujooda group ke ek pratinidhi se compare hota hai, aur anagram hona transitive hai, to pehle card se check karna kaafi hai.

Ye kitna slow hai? Cost comparisons ki ginti hai. Jab lagbhag har word apni shelf hai, word number `i` lagbhag `i` shelves se compare hota hai, to kul lagbhag `n² / 2` hai. `n = 10^5` ke saath ye `5 · 10^9` comparisons hain. Agar har comparison pehle letter par ruk bhi jaaye, phir bhi ye bahut zyada hai: hamara C++ version, jo sorted keys compare karta hai, sabse bade tests par 1 second limit ke saamne 10 seconds se zyada chalta hai. Chhote inputs ke liye ye achha checker hai.

Barbaadi kahan hai? Har word hazaaron shelves ke paas se guzarta hai jinke labels uske label se alag hain. Hamare paas pehle se ek label hai jo theek anagrams ke liye barabar hai. Humein us label wali shelf par **seedha koodna** hai, aur hash map yahi karta hai.

### Optimal

**Step 1: key.** Har word ki copy banao aur uske letters sort karo. `melon` → `elmno`. Lambai `L` ke word ko sort karna O(L log L) hai, aur `L ≤ 100` ke saath ye bahut chhota hai. (Lesson ki doosri key, 26 letter counts, bhi kaam karti hai; use neeche dekhenge.)

**Step 2: group.** Key se words ki list tak ek hash map rakho. Har word ko uski key ki list me append karo. Nayi key ko apne aap nayi khaali list mil jaati hai.

**Step 3: andar sort.** Har list sort karo. Repeats rehte hain, kyunki sorting kabhi kuch hatati nahi.

**Step 4: groups sort.** Lists ko unke pehle element se sort karo. Step 3 ke baad pehla element group ka sabse chhota word hai. 2 alag groups ka pehla word kabhi same nahi hota, kyunki ek word theek 1 group me hai, to is order me koi tie nahi.

**Step 5: print.** Lists ki ginti, phir har list single spaces se judi hui.

Chalo Example 2, `read dread dear adder dared`, chalate hain:

| word | sorted key | uske baad us key ki list |
|---|---|---|
| read | ader | read |
| dread | adder | dread |
| dear | ader | read dear |
| adder | adder | dread adder |
| dared | adder | dread adder dared |

Dhyan do ki `dread` ki sorted key `adder` hai, jo khud bhi ek asli word hai: keys sirf labels hain, aur farak nahi padta ki unka koi matlab ho ya nahi. Andar sort karne se `dear read` aur `adder dared dread` milte hain. Pehle words `dear` aur `adder` hain, aur `adder` < `dear`, to output hai:

```
2
adder dared dread
dear read
```

Ye match karta hai. Letters ke set wali key `ader` aur `adder` dono ko same label `ader` deti; sorted copy doosra `d` rakhti hai aur unhe alag rakhti hai.

**C++.**

```cpp
unordered_map<string, vector<string>> shelves;
for (const string& w : words) {
    string key = w;
    sort(key.begin(), key.end());
    shelves[key].push_back(w);
}
vector<vector<string>> groups;
for (auto& kv : shelves) {
    vector<string> g = move(kv.second);
    sort(g.begin(), g.end());
    groups.push_back(move(g));
}
sort(groups.begin(), groups.end(), [](const vector<string>& a, const vector<string>& b) { return a[0] < b[0]; });
```

C++ me `string` mutable hai, to `string key = w;` ek copy banata hai aur `sort` us copy ko apni jagah reorder karta hai, `w` ko chhede bina. `shelves[key]` pehli baar key dikhne par khaali vector bana deta hai. Aakhri `sort` ka comparison sirf `a[0]` aur `b[0]` dekhta hai, pehle words, jo statement bas itna hi maangta hai.

**Java.**

```java
HashMap<String, List<String>> shelves = new HashMap<>();
for (String w : words) {
    char[] c = w.toCharArray();
    Arrays.sort(c);
    String key = new String(c);
    shelves.computeIfAbsent(key, k -> new ArrayList<>()).add(w);
}
List<List<String>> groups = new ArrayList<>(shelves.values());
for (List<String> g : groups) Collections.sort(g);
groups.sort((a, b) -> a.get(0).compareTo(b.get(0)));
```

Java me `String` immutable hai, to hum use `char[]` me copy karte hain, array sort karte hain, aur `new String(c)` se usse naya `String` banate hain. `c.toString()` mat use karo: array par wo `[C@1b6d3586` jaisa kuch deta hai, har array ke liye alag text, to koi 2 words kabhi key share nahi karenge. `computeIfAbsent` key pehli baar dikhne par list bana deta hai.

**Ye sahi kyun hai?** 2 words same list me theek tab pahunchte hain jab unki sorted copies barabar hon, jo theek tab hota hai jab wo anagrams hon. To lists theek shelves hain. Har list sort karna uske words ko dictionary order me har copy ke saath rakhta hai, aur lists ko pehle word se sort karna statement ka shelf order deta hai. Aur kuch print nahi hota.

**26-count key.** Letters sort karne ki jagah unhe gino: `melon` ke counts e=1, l=1, m=1, n=1, o=1 aur baaki ke liye 0. 26 counts ko ek string me badlo, jaise `"0,0,0,0,1,0,..."` ya Java me `Arrays.toString(count)` se. 2 words ki count string theek tab same hai jab wo anagrams hon. Ise banana har word par O(L log L) ki jagah O(L + 26) leta hai. 100 letters tak ke words ke liye farak chhota hai, aur sorted copy chhoti aur padhne me aasaan hai, isliye hum wahi use karte hain. Bahut lambe words ke liye, maan lo har ek 10^5 letters, count key behtar choice hogi. Counts ke saath dhyan rakhne ki ek cheez separator hai: commas ke bina counts 1, 11 aur 11, 1 dono `111` ban jaate, aur 2 alag words ek key share kar sakte.

**Complexity boxes.** Brute force worst case me O(n · g · L) hai. Kya poori list sort karna madad karega? Haan: saare words ko **unki key se** sort karna anagrams ko padosi bana deta hai, aur wo ek achha O(S log n) vikalp hai, jo C reference karta hai. Hash map grouping ko O(S) expected time me karta hai, jahan S kul lambai hai, aur phir sorts strings compare karne ke liye O(S log n) lete hain. Saare S letters padhne se behtar nahi kar sakte, aur output sorted hona chahiye, to sort natural hai.

**Hash map me string key ki cost kya hai?** O(1) nahi. Map me `elmno` dhoondhne ke liye map pehle saare 5 letters ka hash nikaalta hai, phir key ko us bucket ki stored keys se letter by letter compare karta hai. To 1 lookup lambai L ki key ke liye O(L) hai, aur saare n lookups milkar O(S). Ye abhi bhi input me linear hai, isliye hash map shelf-by-shelf scan ko harata hai: scan har shelf ki keemat chukata hai, jabki map sirf haath wale word ke letters ki. Interview me jab koi poochhe "kya hash map lookup O(1) hai?", to ye kehna kaam ka hai: string keys ke liye ye O(key ki lambai) hai.

## Code likho

Agar 2 kaam saaf hain, to code chhota hai. Pehle sanity checks:

- Kya key word ki **sorted copy** hai (ya 26 counts), letters ka set nahi?
- Kya list me asli word append hota hai, key nahi? Keys print karna `melon` ki jagah `elmno` print karega.
- Kya repeats rehte hain: har group ke liye `vector` ya `ArrayList`, `set` nahi?
- Kya groups sort karne se pehle har list sort hoti hai, taaki "pehla word" ka matlab sabse chhota word ho?
- Kya groups unke pehle word se sort hote hain, key se nahi aur pehli baar dikhne se nahi?
- Kya groups ki ginti pehle print hoti hai?
- Kya output 1 string me banta hai aur ek baar print hota hai?

**Padhne ke baare me.** Words 1 line par hain, spaces se alag, aur kisi word me space nahi. To token reading sahi hai: C++ me `cin >> w`, Java me `StringTokenizer`, Python aur JavaScript me `split()`. Line lagbhag 6 · 10^5 characters lambi ho sakti hai; `BufferedReader.readLine` ise bina dikkat sambhalta hai, aur `StringTokenizer` ise 1 pass me todta hai.

**Output ke baare me.** Output lagbhag input jitna bada hai, 10^5 lines tak me lagbhag 6 · 10^5 characters tak. C++ 1 `string` banata hai aur ek baar print karta hai; Java `StringBuilder` me jodta hai, aur Python aur JavaScript list join karte hain. Har word apne `cout` se print karna yahan speed me theek hai, par pehle line banana single spaces sahi rakhna aasaan karta hai: pehle ke alawa har word se **pehle** space lagao, aur kabhi trailing space nahi hoga.

**Brute force ke saath test karo.** 2 ya 3 letters (jaise `aab`, `aba`, `abb`) wale words ka chhota random test yahan sabse achha stress test hai: aise words aksar takraate hain, to groups bade hote hain, aur letters-set wala bug kuch hi koshishon me dikh jaata hai. Aisa test jisme har group ka input order wala pehla word uska sabse bada word ho, bhoola hua andar ka sort pakadta hai, aur ulte order me dikhe groups wala test bhoola hua bahar ka sort.

[[code-tabs]]

C++, Java, Python aur JavaScript versions hash map ke saath upar ke 5 steps follow karte hain. C version me built-in hash map nahi, to wo doosra raasta leta hai: wo har word ki key 26-count pass se banata hai (letters ko order me waapas likhkar, jo O(L) me sorted copy deta hai), word indexes ko `qsort` se (key, word) par sort karta hai, taaki har group pehle se order me padosiyon ka ek run ho, aur phir runs ko unke pehle word se sort karta hai. JavaScript ka default `sort()` strings ko UTF-16 code units se compare karta hai, jo chhote letters ke liye theek dictionary order hai; phir bhi hum ek comparison dete hain taaki irada saaf rahe.

## Jaancho aur seekho

Chalo Python reference ko Sample 1 par chalate hain. Hum dekhte hain ki har card ko key milti hai aur wo us key ki list me judta hai, phir sort ke baad har shelf print hoti hai.

[[visual:anagram-shelves-dry-run]]

Keys `elmno`, `art`, `ghint`, `eikt`, `elmno`, `ghint`, `art`, `elmno` hain. `elmno` ki list 3 cards tak badhti hai. Sort ke baad shelves `kite`, `lemon melon melon`, `night thing`, `rat tar` ki tarah print hoti hain.

**Time complexity:** har word ke letters sort karne me O(L log L) aur key hash karne me O(L) lagta hai, to saari keys milkar O(S log L), jahan S ≤ `5 · 10^5` kul lambai hai. Groups ke andar sort aur groups ka sort strings compare karte hain, jo milkar zyada se zyada O(S log n) hai. Kul O(S log n), kuch million simple steps, jabki 10^5 alag words par brute force `5 · 10^9` comparisons karta hai.

**Space complexity:** words, unki keys aur lists ke liye O(S).

Dilchasp observations:

- **Key "kya ye 2 jude hain?" ko "kya ye 2 labels barabar hain?" me badal deti hai.** Labels ki barabari hi wo cheez hai jiske liye hash maps bane hain. Yahi trick words ko unke letter shape se, numbers ko digit sum se, ya points ko unki row se group karti hai.
- **Achhi key theek jude items ke liye barabar hoti hai, dono taraf.** Letters ka set saare anagrams ke liye barabar hai par non-anagrams (`dear`, `dread`) ke liye bhi, to wo ek taraf fail hota hai.
- **Key aur print ka order alag cheezein hain.** Key se group karo; wahi sort karo jo statement maangta hai.
- **Key se sort karna group karne ka doosra tareeka hai.** Barabar keys padosi ban jaati hain. Ye hashing se ek log factor slow hai par hash map nahi chahiye, isliye C version ise use karta hai.
- **Lists ke saath repeats muft milte hain.** Sirf set unhe kho deta.

Humne ise kaise test kiya:

- Brute force, jo har word ko har shelf se compare karta hai, ne har chhota test check kiya.
- a aur b letters ke words, same set par alag counts ke saath (`aab`, `abb`, `aabb`), letters-set key pakadte hain.
- Aise groups jinka input order aur andar ka order ulta hai, input order me print karna aur key order me print karna pakadte hain.
- 1 word ki bahut si copies wale tests repeats hatane wala set pakadte hain.
- `a`, `aa`, `ab`, `b` jaise prefix words groups ke beech ka order check karte hain.
- 5 random letters ke 10^5 words, lagbhag sab alag groups me, O(n · g) scan pakadte hain: wo limit se 10 guna se zyada chalta hai.
- 10^5 words ka 1 group, aur 1 word ki 10^5 copies, sabse badi akeli output line check karte hain.

Aam galtiyan:

- Letters ke set se key, jo `dear` aur `dread` ko mila deti hai.
- Java me key ke roop me `chars.toString()`, jo har word ko alag key deta hai.
- Har group ko `set` me rakhna aur repeats khona.
- Groups ko input order me, ya `map` / `TreeMap` ke key order me print karna.
- Andar sort karne se pehle groups sort karna, to "pehla word" pehli baar dikha word hai, sabse chhota nahi.
- Line ke ant me trailing space, ya ginti wali line bhool jaana.

Is chapter ke jude problems: `anagram-roll-call` (wahi key, par groups print karne ki jagah query words ke liye matches ginna), `most-said-word-in-speech` (saaf kiye gaye word se key wala ek aur hash map) aur `parcel-label-decoder` (ek aur task jahan strings ko bilkul theek padhna aadha kaam hai).

Interview follow-ups:

- **Agar words me capital letters ho sakte hain aur `Lemon` ko `melon` se match karna ho?** Key banane se pehle har word ko lower-case karo, par asli word print karo.
- **Agar words bahut lambe hain, har ek 10^5 letters, par kam hain?** 26-count key use karo, har word par O(L), counts ke beech separator ke saath.
- **Agar sirf groups ki ginti chahiye?** Keys ko hash set me daalo aur uska size print karo. Koi sorting nahi chahiye.
- **Agar sirf sabse bada group print karna ho?** Pehle jaisa group karo, phir sabse lambi list chuno; interviewer ke saath tay karo ki ties kaise todne hain (yahan pehle word se karna natural hoga).
- **Agar words ek stream me aate hain aur groups kabhi bhi report karne hon?** Key se sorted container tak hash map rakho (C++ me `multiset`, Java me counts ka `TreeMap`), taaki har insertion sorted rahe.

**Revision card:** key = word ki sorted copy (ya separators ke saath 26 counts); hash map key → list; har list sort karo; lists ko pehle word se sort karo; ginti print karo, phir lists; kabhi letters-set key nahi, kabhi repeats hatane wala set nahi, kabhi input ya key order nahi.

**Aisi key se group karo jo theek un cheezon ke liye barabar ho jo saath jaati hain, aur phir groups ko us cheez se order karo jo sawaal maangta hai, key se nahi.**
