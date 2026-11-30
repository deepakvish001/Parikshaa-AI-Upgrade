## Samasya

**`n` words ko anagrams ke parivaaron me rakho. Print karo kitne parivaar hain aur sabse bade parivaar me kitne words hain.**

```
Input:
8
naam maan raat taar mana dil lid naam

Output:
3 4
```

`naam`, `maan`, `mana` aur doosra `naam` sab letters a, a, m, n use karte hain. Ye 4 words ka 1 parivaar hai. `raat` aur `taar` doosra parivaar banate hain, aur `dil` aur `lid` teesra. To 3 parivaar hain, aur sabse bade me 4 words hain.

## Samasya samjho

Turant code par mat koodo. Pehle pakka karo ki "same parivaar" ka matlab kya hai, kyunki poori samasya isi par tiki hai.

2 words 1 parivaar me hain jab ek doosre ka rearrangement ho. Har letter dono words me utni hi baar aana chahiye. Isko tod kar dekho:

- **Same letters.** `abc` aur `abd` parivaar nahi hain: `c` `d` nahi hai.
- **Har letter ke same counts.** `kal` aur `kaal` dono sirf a, k aur l use karte hain, par `kaal` me a ki 2 copies hain. Wo parivaar nahi hain.
- **Letters ka order maayne nahi rakhta.** `dil` aur `lid` parivaar hain. Anagram ka poora matlab yahi hai.
- **Repeat hua word har baar ginta hai.** Agar `naam` 2 baar aaye, to parivaar ko 2 members milte hain.

To ek word ka parivaar sirf is baat par depend karta hai ki **har letter usme kitni baar aata hai**. Same letter counts wale 2 words 1 parivaar me hain. Alag letter counts wale 2 words kabhi nahi. Parivaar kabhi overlap nahi karte, aur har word theek 1 parivaar me hai.

Hal pata nahi, par dhaancha pata hai:

```
read n words -> give each word a "family name" -> count words per family name -> print
```

> **Note:** Ye chapter hash maps ke baare me hai. Hash map jodiyan (key, value) rakhta hai aur average O(1) time me key dhoondh leta hai. Yahan key ek parivaar ka naam hogi, aur value ye ki kitne words wo naam rakhte hain.

### Input ke sawaal

- Kitne words? **1 se 6 · 10^4 tak.**
- Word kitna lamba? **1 se 10 lowercase letters.** Capitals nahi aur word ke andar spaces nahi.
- Words kaise alag hain? **Spaces ya line breaks se.** Token by token padhna dono sambhal leta hai.

### Output ke sawaal

- Kya print karna hai? **1 line par 2 numbers:** parivaaron ki ginti, phir sabse bade ka size.
- Kya jawab unclear ho sakta hai? **Nahi.** Parivaar sirf letters se tay hote hain, to dono numbers unique hain.

Ab kaam pata hai. Chalo hal dhoondhte hain.

## Hal tak pahuncho

Chalo kuch lists haath se group karte hain.

**Example 1:** `naam maan raat taar mana dil lid naam` → `3 4`.

**Kyun ye example?** Isme 4 ka ek parivaar hai jisme ek word repeat hua hai. Jo hal sirf alag words gine wo kahega sabse bade parivaar me 3 hain. Ye bhi dikhata hai ki parivaaron ke size alag ho sakte hain.

**Example 2:** `kal lak alk kaal` → `2 3`.

**Kyun ye example?** `kaal` wahi 3 alag letters use karta hai jo `kal`, par same counts nahi. Jo hal sirf ye dekhe ki **kaunse** letters aate hain, aur **kitni baar** nahi, wo saare 4 words 1 parivaar me daal dega aur `1 4` print karega.

**Example 3:** `abc abd abe abf` → `4 1`.

**Kyun ye example?** Saare 4 words ki length same hai aur pehla letter same hai. In 2 baaton se bana aalsi "parivaar ka naam" sabko saath rakh dega aur `1 4` print karega. Sach me, inme se koi 2 anagrams nahi hain.

Haath se humne kya kiya? Har naye word ke liye humne pehle se bane parivaar dekhe aur poocha, "kya ye word us parivaar ka anagram hai?" Ye chalta hai, par isme bahut milana padta hai. Trick ye hai ki har word ko aisa **naam** do jo uske saare anagrams share karein aur koi doosra word na rakhe. Phir grouping sirf naam ginna hai.

Observations:

- **Word ke letters sort karna aisa naam deta hai.** `naam` → `aamn`, `maan` → `aamn`, `mana` → `aamn`. Sorted letters order ko bhool jaate hain aur counts rakhte hain.
- **2 words ke sorted letters tabhi same hain jab wo anagrams hon.** Ye hum neeche prove karte hain.
- **Naam ginna hash map ka kaam hai.** Alag naamon ki ginti parivaaron ki ginti hai. Sabse bada count sabse bade parivaar ka size hai.

### Brute force

Seedha tareeka haath wale method ko follow karta hai. Parivaaron ki ek list rakho. Har parivaar ka pehla word aur size yaad rakho. Har naye word ko har parivaar ke pehle word se milao. Agar wo kisi ka anagram hai, use wahan jodo. Nahi to naya parivaar shuru karo.

2 words kaise check karein? Har letter gino. 26 zeros ka array banao. Pehle word ke har letter par 1 jodo. Doosre ke har letter par 1 ghatao. Words tabhi anagrams hain jab saari 26 entries 0 par khatam hon.

```
families = empty list of (first word, size)
for each word w:
    for each family f:
        if same letter counts (f.first, w):
            f.size += 1; stop
    if no family matched:
        add (w, 1)
print number of families, biggest size
```

Ye saaf taur par sahi hai. Har word kisi parivaar me tabhi judta hai jab wo us parivaar ke pehle word ka anagram ho. Aur kyunki "anagram hona" sirf letter counts par depend karta hai, wo us parivaar ke har word ka anagram hai.

Par worst case socho. Agar saare 6 · 10^4 words alag parivaaron me hon, to word number `i` ko `i − 1` parivaaron se milaya jaata hai. Ye lagbhag n · n / 2 = 1.8 · 10^9 checks hain, har ek me 10 letters tak aur 26 counts. 1 second ke liye bahut slow. Phir bhi chhoti lists par achha checker hai.

### Optimal

**Step 1: har word ko uski key me badlo.** Word ke letters sort karo. Result parivaar ka naam hai, jise hum **key** kehte hain.

- `naam` → `aamn`
- `kal` → `akl`, `kaal` → `aakl`
- `abc` → `abc`, `abd` → `abd`

**Sorted key sahi kyun hai?** Humein 2 baatein chahiye.

Pehli, agar 2 words anagrams hain, to unki keys barabar hain. Unke letters same counts ke saath same hain. Sorted string un counts se poori tarah tay hoti hai: pehle saare a, phir saare b, aur aise hi aage. To dono words same string me sort hote hain.

Doosri, agar 2 keys barabar hain, to words anagrams hain. Key word ka har letter rakhti hai, bas naye order me. To 2 words ke letters same counts ke saath same hain, jo theek anagram ka matlab hai.

To "same key" aur "same parivaar" ek hi baat hai. Parivaar keys ban jaate hain, aur parivaar ginna alag keys ginna ban jaata hai.

**Step 2: keys ko hash map me gino.** Har word ke liye uski key ke count me 1 jodo. Ab tak ka sabse bada count rakho.

```
cnt = empty hash map from key to count
best = 0
for each word w:
    key = sorted letters of w
    cnt[key] += 1
    best = max(best, cnt[key])
print size of cnt, best
```

**Step 3: jawab padh lo.** Map me keys ki ginti parivaaron ki ginti hai. `best` sabse bade parivaar ka size hai.

Chalo Example 1 par chalate hain:

- `naam` → `aamn`. Map {aamn: 1} hai. best = 1.
- `maan` → `aamn`. {aamn: 2}. best = 2.
- `raat` → `aart`. {aamn: 2, aart: 1}.
- `taar` → `aart`. {aamn: 2, aart: 2}.
- `mana` → `aamn`. {aamn: 3, aart: 2}. best = 3.
- `dil` → `dil`, phir `lid` → `dil`. {aamn: 3, aart: 2, dil: 2}.
- `naam` → `aamn`. {aamn: 4, aart: 2, dil: 2}. best = 4.

Map me 3 keys hain aur best 4 hai. Jawab `3 4` hai. Ek jaldi wala self-check: counts jod kar 4 + 2 + 2 = 8 bante hain, words ki ginti. Har word theek 1 parivaar me jaata hai, to counts ka jod hamesha `n` hona chahiye.

**C++: `unordered_map<string, int>`.**

```cpp
unordered_map<string, int> cnt;
string key = word;
sort(key.begin(), key.end());   // the family name
int now = ++cnt[key];           // count this word
best = max(best, now);
```

Yahan `cnt[key]` theek hai. Jab key nahi hoti, `operator[]` use value 0 ke saath insert karta hai, aur `++` use 1 bana deta hai. Wo insert theek wahi hai jo humein chahiye, kyunki nayi key ka matlab naya parivaar. `[]` ka khatra tab hai jab aapko sirf **padhna** ho. Jo key nahi hai uske baare me `if (cnt[key] > 0)` poochna use insert kar deta hai, aur map ka size 1 badh jaata hai. Isse hamari parivaar ki ginti galat ho jaati. Bina insert kiye padhne ke liye `cnt.count(key)` ya `cnt.find(key) != cnt.end()` use karo.

> **Note:** C++ me missing key par `m[key]` use insert kar deta hai. `[]` tab use karo jab matlab "add ya update" ho. `count` ya `find` tab use karo jab sirf dekhna ho.

Word ke 10 letters sort karne me lagbhag kuch kharcha nahi. `string` par `std::sort` uske characters ko wahin sort karta hai.

**Java: `merge` ke saath `HashMap<String, Integer>`.**

```java
char[] c = word.toCharArray();
Arrays.sort(c);
String key = new String(c);                 // the family name
int now = cnt.merge(key, 1, Integer::sum);  // 1 if new, else old + 1
best = Math.max(best, now);
```

`merge(key, 1, Integer::sum)` key nayi ho to 1 rakhta hai, warna old + 1 store karta hai. Ye nayi value return karta hai, to parivaar ka size usi call me mil jaata hai. `cnt.put(key, cnt.getOrDefault(key, 0) + 1)` bhi chalta hai.

`char[]` ko key kyun nahi banate, `String` kyun banate hain? Java array `Object` ke `equals` aur `hashCode` use karta hai. Same letters wale 2 alag arrays `HashMap` ke liye barabar nahi hain, to har word apna alag parivaar ban jaata. Example 1 par aisa map 8 keys rakhta, har ek ka count 1, aur program `8 1` print karta. `String` apne letters se compare karti hai, to 2 barabar keys same entry dhoondhti hain.

> **Note:** `HashMap` key ke `equals` aur `hashCode` content se compare karne chahiye. `String` karti hai. `char[]` aur `int[]` jaise arrays nahi karte, to unhe kabhi seedhe key mat banao.

**Python aur JavaScript.** Python me `"".join(sorted(w))` key hai aur `dict` use `count.get(key, 0) + 1` se ginta hai. JavaScript me `w.split("").sort().join("")` key hai, aur `Map` use ginta hai. C reference ki library me hash map nahi hai. Wo har word ke letters sort karta hai, phir saari keys sort karke barabar keys ke runs ginta hai, jaise pichhle word-counting problem me.

**Ek aur key: 26 letter counts.** Sort karne ki jagah har letter gino aur 26 numbers ko key banao, jaise `2,0,0,...` jaisi string. Ye har word par O(L log L) ki jagah O(L + 26) hai. Zyada se zyada 10 letters wale words ke liye sorting utni hi fast hai aur likhne me chhoti. Lambe words ke liye count key jeet-ti hai.

Chalo Example 2 ke liye count key banate hain. `kal` me 1 a, 1 k aur 1 l hai, to uske counts a par 1, k par 1, l par 1 aur baaki har jagah 0 hain. `lak` aur `alk` wahi 26 numbers dete hain. `kaal` me a par 2 hai, to uski key bilkul pehle number me alag hai. Dono tarah ki keys 4 words ko ek hi tarah baant-ti hain: 2 parivaar, bade wale me 3 words. Ye sanyog nahi hai. Dono keys theek letter counts batati hain, to hamesha sehmat hoti hain.

Agar count key string ki tarah banao to ek detail maayne rakhti hai. Numbers ke beech separator daalo. Uske bina counts 1, 12 aur 11, 2 dono `112` ban jaate. Commas ke saath wo `1,12` aur `11,2` rehte hain. Zyada se zyada 10 letters ke saath yahan koi count 9 se upar nahi jaata, par ye aadat muft hai aur bade inputs par bachaati hai.

Ab lalchane wale galat raaste.

Pehla ek shortcut key hai. Anagrams ki length same hoti hai, aur kai ek jaise dikhte hain. To length aur pehle letter ko key kyun na banayein? Likhna jaldi hai, aur ye `abc` aur `acb` ko sahi group karti hai. **Lekin ye galat jawab deta hai!** Example 3 dekho: `abc abd abe abf` sabko key "3, a" milti hai, to map me count 4 wali 1 key hai, aur ye `1 4` print karta hai. Sahi jawab `4 1` hai. Ye doosri taraf se bhi fail hota hai. `abc` aur `cab` anagrams hain, par unke pehle letters alag hain, to unhe 2 keys milti hain. Key parivaar ka poora description honi chahiye, andaaza nahi.

Doosra galat raasta letters ke **set** ko key banata hai, jaise `sorted(set(w))`. Example 2 par ye `kal` aur `kaal` dono ko `akl` banata hai aur `1 4` print karta hai. Counts maayne rakhte hain, to key ko unhe rakhna chahiye. Poore word ko sort karna unhe rakhta hai.

Teesra galat raasta khud brute force ko solution ki tarah bhejna hai. Ye sahi jawab print karta hai, par alag parivaaron wale 6 · 10^4 words ke saath lagbhag 1.8 · 10^9 checks chahiye, aur judge use rok deta hai.

> **Note:** Achhi key ki 2 khoobiyan hain. Barabar objects ko barabar keys milti hain, aur alag objects ko alag keys. Kisi key par bharosa karne se pehle dono directions ek example se test karo.

## Code likho

Agar plan saaf hai, to code chhota hai. Pehle sanity checks:

- Kya har word apne letters ki sorted string banta hai?
- Kya Java me key `String` hai, `char[]` nahi?
- Kya repeat hue word ki har copy gini jaati hai?
- Kya `best` har count ke baad update hota hai, ya aakhir me map ki values se nikalta hai?
- Kya hum pehle map ka size, phir `best`, 1 line par print karte hain?
- Kya input fast padha jaata hai?

[[code-tabs]]

C++ aur Java code step by step milte hain: words padho, har word ke letters sort karke key banao, key gino, best count rakho, aur map ka size `best` ke saath print karo. C++ `++cnt[key]` use karta hai, jo nayi key 0 ke saath insert karke 1 jodta hai. Java `merge` use karta hai, jo wahi kaam karta hai aur naya count return karta hai. Dono shuru me map me jagah reserve karte hain, taaki use baar baar badhna na pade.

## Jaancho aur seekho

Chalo code ko 5 words par chalate hain: `pal lap ek alp ke`. Hum har key banti hui aur map badhta hua dekhte hain.

[[visual:anagram-dry-run]]

`pal`, `lap` aur `alp` sab `alp` me sort hote hain. `ek` aur `ke` dono `ek` me sort hote hain. Map 2 keys ke saath khatam hota hai, `alp` count 3 ke saath aur `ek` count 2 ke saath. Program `2 3` print karta hai.

**Time complexity:** length L ka har word O(L log L) me sort hota hai, aur har map step key ko hash karne me average O(L) leta hai. Kul milake average O(n · L log L). n = 6 · 10^4 aur L ≤ 10 ke saath ye 10^7 simple steps se kaafi kam hai.

**Space complexity:** map me rakhi keys ke liye O(n · L).

Dilchasp observations:

- **Canonical key "kya ye 2 ek hi kism ke hain?" ko "kya ye 2 strings barabar hain?" me badal deti hai.** Doosre sawaal ka jawab hash map jaldi deta hai.
- **Key ko jo maayne rakhta hai wo sab rakhna hai aur jo nahi rakhta wo chhodna hai.** Yahan letters ka order maayne nahi rakhta, aur counts rakhte hain.
- **Counts jod kar `n` bante hain.** Ye kisi bhi haath ke trace par muft check hai.
- **Average O(1) map steps.** Hash map step ka kharcha average O(1) hai, plus key hash karne ka time.

Humne kaise test kiya:

- Brute force ne, letter counts milakar, har chhota test check kiya.
- Same length aur pehle letter wale, par alag letters wale words shortcut key ko pakadte hain.
- `aab` aur `abb` jaisi jodiyan letters ke set se bani key ko pakadti hain.
- Alag parivaaron wale 6 · 10^4 words pairwise brute force ko pakadte hain.
- 1 word ke 6 · 10^4 shuffles sabse bada parivaar aur 1 key wala map check karte hain.

Aam galtiyan:

- Aisi key jo parivaar ka poora description nahi, jaise length plus pehla letter.
- Java `HashMap` key ke liye `char[]` use karna.
- Sirf alag words ginna, taaki repeat hua word kuch na jode.
- C++ me kisi check me `cnt[key]` se padhna, jo key insert karke map ka size badal deta hai.
- 2 numbers galat order me print karna.

Is chapter ke related problems: `isomorphic-codes` (letter patterns ka ek aur sawaal, maps se hal) aur `anagram-window-count` (phir se anagrams, ek chalti window ke andar).

Interview follow-ups:

- **Agar parivaar khud print karne hon to?** Har key ke liye words ki list rakho, C++ me `unordered_map<string, vector<string>>` ya Java me `computeIfAbsent(key, k -> new ArrayList<>()).add(word)`.
- **Agar words lambe hon, maan lo 10^5 letters?** 26 letter counts ko key banao. Use banana O(L) hai, aur key ka size fixed hai.
- **Agar capital letters chhote letters se match hone chahiye?** Key banane se pehle har word lowercase karo.
- **Agar sirf ye jaanna ho ki koi 2 words anagrams hain ya nahi?** Keys ka hash set rakho aur pehli aisi key par ruk jao jo set me pehle se ho.

**Revision card:** key = word ke sorted letters; keys ko hash map me gino; parivaar = keys ki ginti, sabse bada = sabse bada count; average O(n · L log L); kabhi aisi key mat use karo jo letters ya counts bhool jaaye.

**Har object ko aisi key do jo theek same kism ke objects ke liye same ho, aur hash map tumhare liye kisme gin dega.**
