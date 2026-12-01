## Samasya

**`n` lowercase words diye hain. 2 words ko ek parivaar me rakho jab unme se 1 doosra ban jaata hai har letter ko alphabet me same number of jagah aage badha kar, jahan `z` ghoom kar `a` par aata hai. Parivaaron ki ginti aur sabse bade parivaar ka size print karo.**

```
Input:
6
abc
bcd
xyz
ace
zab
b

Output:
3 4
```

`abc` ko 1 jagah badhao to `bcd`, 23 jagah to `xyz`, aur 25 jagah to `zab` (`a → z`, `b → a`, `c → b`). To ye 4 words 1 parivaar banate hain. `ace` ko `abc` se 1 fixed badhat se nahi banaya ja sakta, to wo apna parivaar shuru karta hai, aur akela letter `b` bhi. 3 parivaar, sabse bade me 4 words.

## Samasya samjho

Turant code par mat koodo. Poori problem shabd "shift" hai, to chalo use pakka karte hain.

### Shift kya hai

Letters ko number do `a = 0, b = 1, ..., z = 25`. **Word ko `k` se shift karna** har letter `c` ko letter `(c + k) mod 26` se badal deta hai. `mod 26` hi ghoomna hai: `y` ko 3 se shift karo to `(24 + 3) mod 26 = 1` milta hai, jo `b` hai. Word ka har letter **same** `k` se badhta hai.

Isse seedhe kuch facts nikalte hain.

- **0 se shift kuch nahi karta,** to har word apne parivaar me hai. Parivaar kabhi khaali nahi hota.
- **Shift undo ho sakta hai.** `k` se aur phir `26 - k` se shift karna har letter ko kul 26 badhata hai, jo ek poora chakkar hai. To agar `u` `v` banta hai, to `v` `u` banta hai, aur "same parivaar" dono taraf jaata hai.
- **Shifts jud jaate hain.** Agar `u` `k` se `v` banta hai aur `v` `m` se `w`, to `u` `k + m` se `w` banta hai. To parivaar sach me groups hain: har word theek 1 parivaar me hai.
- **Shift length rakhta hai.** Alag lengths ke words kabhi same parivaar me nahi hote. `a` aur `ab` hamesha alag parivaaron me hain.
- **Saare 1-letter words 1 parivaar hain.** Sahi `k` ke saath koi bhi letter koi bhi doosra letter ban jaata hai.
- **Barabar words same parivaar me hain** (`k = 0` ke saath), aur har copy 1 member ginti hai. Statement words ginta hai, alag spellings nahi.

Mushkil hissa hai **ghoomna**. `zab` `abc` ke parivaar ka hai, jabki alphabet me `z` `a` ke baad aata hai aur `a` `b` se pehle. Agar tum socho "letters har step 1 se badhte hain", to kaagaz par `zab` wo pattern todta hai. Par 26 letters ke gol chakkar par `z → a → b` theek 1 ke 2 steps hain. Gol chakkar hi sahi tasveer hai.

Ek poora parivaar ek saath dekhne ke liye `cat` lo, jo numbers me `2, 0, 19` hai. 1 se shift karo to `3, 1, 20` milta hai, word `dbu`. 2 se shift karo to `ecv`. 23 se shift karo to `25, 23, 16` milta hai, word `zxq`, jahan `t` `z` ke paar ghoom gaya. 24 se `ayr` aur 25 se `bzs` milta hai. Saare 26 shifts milkar `cat` ka parivaar hain: theek 26 alag spellings, kyunki har shift pehle letter `c` ko alag letter par bhejta hai, to koi 2 shifts same word nahi dete. Inme se kuch spellings kaagaz par `cat` jaisi bilkul nahi dikhti, aur isiliye hume aankhon ki jagah ek bharosemand test chahiye.

### Hum kya print karte hain

2 numbers: kitne alag parivaar hain, aur sabse bade parivaar me kitne words hain. Example me ye `3 4` hai.

Hal ka dhaancha, hal jaanne se pehle:

```
read the words -> give every word a name that is the same for its whole family -> count words per name -> print the number of names and the largest count
```

> **Note:** "Kisi move tak same" ek **signature** ka ishaara hai: har word ko likhne ka fixed tareeka taaki 2 words theek tab 1 parivaar me hon jab unke signatures barabar hon. Yahan move shift hai, aur signature ko use bhoolna chahiye.

### Input ke baare me sawaal

- Kitne words? **1 se 10^5 tak.** 1 word ke saath jawab `1 1` hai.
- Word kitna lamba? **1 se 20 letters,** aur saare words milkar zyada se zyada 7 · 10^5 letters.
- Kaunse letters? **Sirf `a` se `z`.**
- Kya words dohra sakte hain? **Haan,** aur har copy member hai.

### Output ke baare me sawaal

- Kya hamesha jawab hai? **Haan.** Kam se kam 1 word hai, to kam se kam 1 parivaar jiska size kam se kam 1 hai.
- Numbers kitne bade ho sakte hain? Dono zyada se zyada `n = 10^5` hain, to `int` kaafi hai.
- Kya jawab unique hai? **Haan,** parivaar words se tay hain.

Ab task pata hai. Chalo hal dhoondhte hain.

## Hal tak pahuncho

Chalo pehle kuch cases haath se nikaalte hain.

**Example 1:** `abc bcd xyz ace zab b` → `3 4`.

**Kyun ye example?** Isme ek bada parivaar hai jisme ek ghoomne wala word (`zab`) hai, same length ka ek word jo us parivaar me nahi (`ace`), aur ek 1-letter word. List ka har niyam dikhta hai.

**Example 2:** `a z ab ba` → `3 2`.

**Kyun ye example?** Ye lengths aur disha ke baare me hai. `a` aur `z` 1 parivaar hain: har 1-letter word hai. `ab` aur `ba` ki length same hai aur letters same hain, par `ab` 1 se upar jaata hai aur `ba` 1 se neeche (gol chakkar par 25 se upar). Koi akela shift 1 ko doosra nahi banata: `ab` ko 1 se shift karo to `bc` milta hai, `ba` nahi. To 3 parivaar: `{a, z}`, `{ab}` aur `{ba}`.

**Example 3:** `cat cat dbu` → `1 3`.

**Kyun ye example?** Dohraaye words alag members ginte hain, aur `dbu` `cat` ko 1 se shift karke milta hai (`c → d`, `a → b`, `t → u`). 3 words ka 1 parivaar.

Chalo Example 1 par index 0 se shuru karte hain aur words ko waise group karte hain jaise koi insaan karega. Word 1, `abc`, parivaar A shuru karta hai. Word 2, `bcd`: kya ye shifted `abc` hai? Pehle letters kehte hain shift `b - a = 1` hi ho sakta hai. Baaki letters check karo: `b + 1 = c` haan, `c + 1 = d` haan. To ye parivaar A me judta hai. Word 3, `xyz`: `abc` se shift `x - a = 23` hona chahiye. Check: `b + 23 = y` haan, `c + 23 = z` haan. Parivaar A. Word 4, `ace`: `abc` se shift 0 hona chahiye, par `b ≠ c`, to nahi. Naya parivaar B. Word 5, `zab`: `abc` ke against shift `z - a = 25` hai, aur `b + 25 = 26 mod 26 = 0 = a` haan, `c + 25 = 27 mod 26 = 1 = b` haan. Parivaar A. Word 6, `b`: length 1, abhi kisi parivaar ki length 1 nahi. Naya parivaar C. Parivaar A, B, C sizes 4, 1, 1 ke saath: `3 4` print karo.

Yahi brute force hai, aur isme pehle se key check hai: **pehle letters ek hi mumkin shift tay karte hain, aur baaki letters use pakka karte hain**.

Observations:

- **Same length ke 2 words theek tab 1 parivaar me hain jab wo shift jo unke pehle letters milata hai har doosre letter ko bhi milata hai.**
- **Har word ko har parivaar se compare karna slow hai** jab zyadatar words alag parivaaron me hon.
- **Har parivaar ka ek natural pratinidhi hai:** wo member jo **`a` se shuru hota hai**. Kisi bhi word ko uske apne pehle letter jitna peeche shift karo aur tum us par pahunchoge. Ek parivaar ke words same word par pahunchte hain, kyunki wo sirf ek shift se alag hain aur pehle letter jitna peeche shift karna theek wahi shift hata deta hai.
- **To pratinidhi ek signature hai.** Jab har word ka signature ho jaaye, to parivaar bas "barabar signatures" hain, aur unhe ginna ek frequency map hai.

### Brute force

```
reps = [], sizes = []
for each word w:
    for each family f:
        if reps[f] has the same length as w, and shifting reps[f] by (w[0] - reps[f][0]) mod 26 gives w:
            sizes[f] += 1, stop looking
    if no family matched:
        add w as a new family with size 1
print number of families, largest size
```

Ye saaf taur par sahi hai: ye har word ko har maujood parivaar ke 1 member se compare karta hai, aur kyunki parivaar groups hain, 1 member se milna sab se milna hai.

Ye kitna slow hai? Sabse bure case me lagbhag har word naya parivaar shuru karta hai, to word number `i` lagbhag `i` parivaaron se compare hota hai. `n = 10^5` ke liye ye lagbhag `n^2 / 2 = 5 · 10^9` comparisons hain. Zyadatar comparisons pehle 2 letters ke baad ruk jaate hain, par har ek 1 nanosecond par bhi ye 1 second ki limit ke against kai second hai, aur hamare tests theek aise hi bane hain: same length ke 10^5 random words. Chhote tests par ye achha checker hai, aur yahi hamara `brute.py` hai.

> **Note:** "Ab tak ke har group ke 1 member se compare karo" O(n²) pair loop ka grouping version hai. Ye kam groups par tez aur bahut groups par slow hai. Signature ise dono cases me tez bana deta hai.

### Optimal

Har word `w` ke liye uska signature banao: har letter ko pehle letter jitna peeche shift karo.

```
key[j] = (w[j] - w[0]) mod 26     for every position j
```

aur ise phir se word ki tarah likho, `'a' + key[j]`. Signature hamesha `a` se shuru hota hai, kyunki `w[0] - w[0] = 0`. Phir signatures ko map me gino. Parivaaron ki ginti alag keys ki ginti hai, aur sabse bada parivaar sabse bada count hai.

Chalo Example 1 ke signatures banaate hain.

- `abc`: offsets `0, 1, 2` → `abc`.
- `bcd`: `b - b = 0`, `c - b = 1`, `d - b = 2` → `abc`.
- `xyz`: `x - x = 0`, `y - x = 1`, `z - x = 2` → `abc`.
- `ace`: `0, 2, 4` → `ace`.
- `zab`: `z - z = 0`, `a - z = -25 → (-25) mod 26 = 1`, `b - z = -24 → 2` → `abc`.
- `b`: `0` → `a`.

Map `{abc: 4, ace: 1, a: 1}` par khatam hota hai. 3 keys, sabse bada count 4 hai. `3 4` print karo.

Ab Example 2: `a → a`, `z → a`, `ab → ab`, `ba → b - b = 0, a - b = -1 → 25 → az`. Map `{a: 2, ab: 1, az: 1}` hai: 3 parivaar, sabse bade me 2. Dhyaan do ki `ba` `az` banta hai: gol chakkar par 1 neeche jaana 25 upar jaane jaisa hai.

Aur Example 3: `cat` ke offsets `c - c = 0`, `a - c = -2 → 24`, `t - c = 17` hain, to uski key `ayr` hai. Doosra `cat` phir `ayr` deta hai. `dbu` deta hai `d - d = 0`, `b - d = -2 → 24`, `u - d = 17`: phir se `ayr`. Map `{ayr: 3}` hai, 3 words ka 1 parivaar, to hum `1 3` print karte hain. Key `ayr` bas is parivaar ka wo member hai jo `a` se shuru hota hai: `cat` ko 2 se peeche shift kiya hua.

**Ek aur signature jo kaam karta hai.** "Pehle letter se doori" ki jagah tum **padosiyon ke beech ke steps** rakh sakte ho: `j = 1, 2, ...` ke liye `(w[j] - w[j - 1]) mod 26`. Shift dono padosiyon me same `k` jodta hai, to unka fark nahi badalta, aur steps aur pehle letter se tum poora word dobara bana sakte ho, to alag parivaar alag step lists dete hain. `abc` ke steps `1, 1` hain; `zab` ke `a - z = -25 → 1` aur `b - a = 1` hain, phir se `1, 1`. Dono signatures sahi hain. "`a` tak peeche shift" wala roop samjhaane me thoda aasaan hai, kyunki key khud parivaar ka ek asli word hai.

**Ye sahi kyun hai?** Agar `v` `u` ko `k` se shift karke mila hai, to `v` ka har letter `u[j] + k` hai aur pehla `u[0] + k`, to har position par `v[j] - v[0] = u[j] - u[0]` (mod 26): signatures barabar hain. Ulti disha me, agar `u` aur `v` ke signatures barabar hain, to unki length same hai (signature ki length word ki length hai), aur har position par `v[j] = u[j] + (v[0] - u[0])` (mod 26), jo kehta hai ki `v` `u` ko `v[0] - u[0]` se shift karke mila hai. To **barabar signatures ⇔ same parivaar**, aur barabar signatures ginna parivaar ginna hai.

**Length apne aap kaise sambhal jaati hai?** Signature me theek utne letters hain jitne word me, to alag lengths ke words kabhi signature share nahi kar sakte. Alag length check ki zarurat nahi, jab tak key poori string ki tarah rakhi jaaye.

**Kya key string ki jagah number ho sakti hai?** Key ka har letter 26 values me se 1 hai, to length `L` ki key base 26 me `L` digits ka number hai. Chhote words ke liye ye ek saaf 64-bit key hai. Par yahan word me 20 letters ho sakte hain, aur `26^20` lagbhag `2 · 10^28` hai, `2^64` se kahin upar, jo lagbhag `1.8 · 10^19` hai. Number overflow hoga aur alag keys takra sakti hain. Aur length bhi key ka hissa honi chahiye, kyunki `a` aur `aa` dono 0 honge. String key me dono me se koi problem nahi: uski length andar bani hai aur wo kabhi overflow nahi hoti. Isiliye references strings use karte hain. Kharcha har word par 20 tak characters hash karna hai, jo phir bhi chhota hai.

Ab lalchane wale galat mod.

Pehla galat mod hai **negative remainder**. C, C++ aur Java me `%` operator left side ka sign rakhta hai: `(-25) % 26` `-25` hai, 1 nahi. To `zab` ke liye code `'a' + (w[j] - w[0]) % 26` doosre letter ke liye `'a' - 25` nikaalta hai, `a` se neeche ka ek character, jabki `abc` ko `'a' + 1 = 'b'` milta hai. Keys alag hain aur parivaar toot jaata hai. Example 1 par aisa program `4 3` print karta hai. **Par ye galat jawab deta hai!** Fix standard hai: `((w[j] - w[0]) % 26 + 26) % 26`, jo hamesha `0..25` me aata hai. Python ka `%` pehle se divisor ke sign wali value deta hai, to wahan `(-25) % 26 == 1` hai, aur Python me ye jaal hai hi nahi. Seekh: index ya letter ki tarah use hone wale remainder ko C, C++ aur Java me non-negative banana chahiye.

Doosra galat mod hai **bina separator ke numbers ko key me chipkaana**. Ek natural idea hai offsets ko numbers ki tarah likhna: `abm` ke offsets `1, 12` hain aur `alc` ke `11, 2`. Unhe text ki tarah chipkao to dono `"112"` dete hain. Isse bura, 3-letter word `abb` (offsets `1, 1`) aur 2-letter word `al` (offset `11`) dono `"11"` dete hain. Alag parivaar, same key. Fix ya to separator hai (`"1,12"` vs `"11,2"`), ya har offset ki fixed width, ya wo jo references karte hain: har offset ko **1 letter** ki tarah likho, taaki har offset theek 1 character le aur key 2 tarah se kaati na ja sake. `matching-domino-pairs` ki seekh yahan dohraati hai: signature match karne wale objects ke liye barabar **aur** match na karne walon ke liye alag hona chahiye. Dono dishayein test karo.

Teesra galat mod hai **har word ko har parivaar se compare karna**, upar wala brute force. Ye sahi hai aur chhote tests pass karta hai, jo ise submit karne ka lalach deta hai. 10^5 parivaaron me 10^5 words ke saath ye kai second leta hai. Signature har word ko O(length) kaam me badal deta hai.

> **Note:** C, C++ aur Java me `a % m` negative ho sakta hai jab `a` negative ho. Jab bhi result `0..m - 1` me chahiye, `((a % m) + m) % m` use karo. Python ka `%` positive `m` ke liye ye pehle se karta hai.

**C++: key ko `string` ki tarah banao, `unordered_map` me gino.**

```cpp
unordered_map<string, int> groups;
groups.reserve(2 * n + 1);
string w;
for (int i = 0; i < n; i++) {
    cin >> w;
    string key(w.size(), 'a');
    for (size_t j = 0; j < w.size(); j++)
        key[j] = char('a' + ((w[j] - w[0]) % 26 + 26) % 26);
    groups[key]++;
}
int largest = 0;
for (auto &[k, c] : groups) largest = std::max(largest, c);
cout << groups.size() << " " << largest << "\n";
```

Key word jitni lambi ek saadi `string` hai, to strings ka standard hash bina extra code ke kaam karta hai.

**Java: `char[]` ko `String` me badla hua.**

```java
HashMap<String, Integer> groups = new HashMap<>(2 * n + 1);
for (int i = 0; i < n; i++) {
    String w = in.next();
    char[] key = new char[w.length()];
    for (int j = 0; j < key.length; j++)
        key[j] = (char) ('a' + ((w.charAt(j) - w.charAt(0)) % 26 + 26) % 26);
    groups.merge(new String(key), 1, Integer::sum);
}
int largest = 0;
for (int c : groups.values()) largest = Math.max(largest, c);
System.out.println(groups.size() + " " + largest);
```

`new String(key)` characters ko ek asli `String` me copy karta hai, jiske `equals` aur `hashCode` content par based hain. `char[]` ko khud key banana kaam nahi karega: Java me arrays identity se compare hote hain, to same letters wale 2 arrays 2 alag keys honge.

## Code likho

Poore programs se pehle sanity checks:

- Kya key **har** letter se bani hai, pehle wale samet (jo hamesha `a` banta hai)?
- Kya har offset letter banne se pehle non-negative banaya gaya?
- Kya key poori string hai (to length uska hissa hai), har offset ka 1 character?
- Kya dohraaye words alag members gine gaye?
- Kya 1 word `1 1` print karta hai?

[[code-tabs]]

Python, C++, Java aur JavaScript programs har word ka signature banate hain aur use map me ginte hain; keys ki ginti aur sabse bada count jawab hai. C program ke paas map nahi hai, to wo signatures ko fixed-size records me rakhta hai, unhe `strcmp` se sort karta hai, aur barabar signatures ke runs ginta hai. Kul kaam kul letters ki ginti ke anupaat me hai, zyada se zyada 7 · 10^5, plus map operations.

Submit karne se pehle 4 chhote inputs haath se try karo, kyunki har ek key ka 1 hissa check karta hai. `az ba` ko `1 2` print karna chahiye: ye ghoomna check karta hai (negative remainder ke saath fail hota hai). `abm alc` ko `2 1` print karna chahiye: ye check karta hai ki key 2 tarah se kaati nahi ja sakti. `a abb` ko `2 1` print karna chahiye: ye check karta hai ki alag lengths kabhi nahi milti. Aur akela `q` `1 1` print kare. Agar saare 4 milte hain, to signature sahi hai.

Java me speed ke baare me ek baat. `In` reader se padha har word pehle se `String` hai, aur har key 20 tak characters ki nayi `String` hai, to program lagbhag 2 · 10^5 chhoti strings banata hai. `String` pehli call ke baad apna hash code cache kar leta hai, to har key ek baar hash hoti hai, chahe `merge` use dekhe aur shayad store kare. Ye 2 second ki limit ke aaram se andar hai. Bachne wala jaal hai inner loop ke andar `String` par `+=` se key banana, jo har letter ke liye nayi string banata hai. Jagah par bhara `char[]`, ya `StringBuilder`, isse bachata hai.

## Jaancho aur seekho

Chalo code ko Example 1 par chalaate hain aur har word ko uske signature me badalte dekhte hain.

[[visual:shift-dry-run]]

`abc`, `bcd`, `xyz` aur `zab` sab `abc` bante hain, to wo key 4 tak pahunchti hai. `ace` aur `b` (`a` ki tarah) ko apni keys milti hain. Map me 3 keys hain aur sabse bada count 4 hai.

**Time complexity:** average me O(L), jahan `L` letters ki kul ginti hai: har letter 1 key letter me badalta hai, aur har key ek baar hash hoti hai. `L = 7 · 10^5` ke liye ye kuch million simple steps hain, brute force ke lagbhag 5 · 10^9 comparisons ke against. C ka sort wala version O(L log n) hai.

**Space complexity:** map me rakhi keys ke liye O(L).

Dilchasp observations:

- **Shift ko word ko fixed shuruaat par le jaakar bhulaya jaata hai.** "Peeche shift karo taaki pehla letter `a` ho" wahi trick hai jo anagrams ke liye "letters sort karo" ya dominoes ke liye "chhota number pehle": har parivaar ka wo 1 member chuno jise tum hamesha dhoondh sako.
- **Fark pattern uthaate hain.** Signature sirf ye rakhta hai ki har letter pehle se kitna door hai, mod 26. Theek yahi jaankari shift nahi badalta.
- **Gol chakkar ko non-negative `mod` chahiye.** C, C++ aur Java me `%` negative ho sakta hai; 26 jodo aur phir `% 26` lo.
- **Har offset ka 1 character key ko saaf banata hai.** Bina separators ke chipkaaye numbers 1 se zyada tarah padhe ja sakte hain.
- **Length muft me aati hai** jab key word ki length ki poori string ho.

Humne kaise test kiya:

- Har word ko har parivaar ke 1 member se compare karne wale brute force ne har chhota test check kiya.
- `1, 12` aur `11, 2`, ya `1, 1` aur `11` jaisi offset lists se bane tests numbers se chipkaayi key ko pakadte hain.
- Wo tests jinke words alphabet ke dono siron ke letters use karte hain, aise shift kiye ki ghoomein, negative remainder ko pakadte hain.
- Same length ke 10^5 random words wale tests brute force se arabon pairs compare karwaate hain.
- Trap tests `1121` jaisi chhoti digit strings se bante hain, jinhe 0 se 25 tak ke numbers me har mumkin tarah kaata jaata hai: `1, 1, 2, 1`, `11, 21`, `1, 12, 1`, `11, 2, 1` wagairah. Har kaat un offsets wala ek word banti hai, to kai alag parivaar same chipkaaye digits share karte hain, aur chipkaayi key unhe mila deti hai.
- 1 word, sab words 1 parivaar me, saare 26 single letters, dohraaye words aur mili-juli lengths wale tests kinaare cover karte hain.

Aam galtiyan:

- C, C++ ya Java me bina `+ 26` ke `(w[j] - w[0]) % 26`.
- Bina separator ke numbers se key banana.
- Sorted letters (anagram signature) se group karna: `ab` aur `ba` anagrams hain par ek doosre ke shifts nahi.
- Java map key ke liye `String` ki jagah `char[]` use karna.
- Words ki jagah alag spellings ginna, to dohraaye words kho jaate hain.

Is chapter ki related problems: `same-route-groups` (stops ke set ka signature), `matching-domino-pairs` (ghumana bhoolne wala signature), aur `mirror-word-pairs` (word ko uske ulte se milana).

Interview follow-ups:

- **Agar shift word ko ulta bhi kar sake?** Word ka aur uske ulte ka signature nikalo, aur 2 me se chhota key ki tarah use karo.
- **Agar alphabet saare 256 byte values ho?** Wahi idea `mod 256` ke saath kaam karta hai; sirf ghoomne ka number badalta hai.
- **Agar har parivaar ke words saath print karne hon?** Har key ki list rakho, Java me `computeIfAbsent(key, k -> new ArrayList<>())` se ya C++ me `groups[key].push_back(w)` se, aur lists print karo.
- **Agar words 1-1 karke aayein aur har ek ke baad parivaaron ki ginti print karni ho?** Map pehle se deta hai: har insert ke baad keys ki ginti.
- **Agar parivaar nahi, same parivaar ke words ke pairs ginne hon?** Wahi map rakho; count `f` wali key `f · (f - 1) / 2` pairs deti hai, aur jod ko 64 bits chahiye.
- **Agar 2 words tab 1 parivaar me hon jab 1 doosre ka zyada se zyada 1 galat letter wala shift ho?** Barabar signatures ab ise nahi pakadte. Tumhe kuch aisa chahiye jaise har word ko 1 position khaali karke hash karna, ek alag aur mushkil pattern.

**Revision card:** signature = word ko uske pehle letter jitna peeche shift karo: `key[j] = 'a' + ((w[j] - w[0]) % 26 + 26) % 26`; map me keys gino; parivaar = keys ki ginti, sabse bada = sabse bada count; O(kul letters); jaal: negative `%`, chipkaaye numbers, anagram key.

**Jab objects "ek move tak" barabar hon, to har ek ko uske parivaar ke us 1 member tak le jao jahan tum hamesha pahunch sako, check karo ki key alag parivaaron ko alag batati hai, aur keys gino.**
