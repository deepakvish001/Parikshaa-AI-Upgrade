## Samasya

**Tumhe 26 letters ka ek naya order milta hai. `n` words ko waise sort karo jaise us naye alphabet ki dictionary karti, jahan jo word kisi lambe word ki shuruaat ho wo pehle aata hai. Words print karo.**

```
Input:
hlabcdefgijkmnopqrstuvwxyz
5
hello
leaf
hat
apple
he

Output:
hat
he
hello
leaf
apple
```

Is alphabet me `h` 1st letter hai, `l` 2nd aur `a` 3rd. To `h` se shuru hone wale 3 words pehle aate hain, phir `leaf`, phir `apple`. `h` wale words me 2nd letter faisla karta hai: `a` `e` se pehle aata hai, to `hat` pehla hai. `he` `hello` ki shuruaat hai, to `he` `hello` se pehle aata hai.

## Samasya samjho

Sorting ek library call hai. Kaam 2 words ke liye **rule** hai. Chalo rule ko khol kar dekhte hain.

- **Alphabet letters ki ek ranking hai.** Di gayi line ke 1st letter ki rank 0 hai, 2nd ki rank 1, aur aise hi rank 25 tak. Chhoti rank wala letter pehle aata hai.
- **Words letter by letter compare hote hain.** Pehli jagah dhoondho jahan 2 words alag hain. Jis word ka letter wahan chhoti rank ka hai wo pehle aata hai. Us jagah ke baad kuch maayne nahi rakhta.
- **Prefix pehle aata hai.** Agar koi farak milne se pehle ek word khatam ho jaaye, to wo doosre word ki shuruaat hai, aur chhota word pehle aata hai. `he` `hello` se pehle, har alphabet me.
- **Words repeat ho sakte hain.** Same word ki 2 copies ek ke baad ek baithti hain. Wo ek jaisi dikhti hain, to output phir bhi unique hai.

Hal ka dhaancha:

```
read the alphabet -> rank of each letter, once -> sort the words with a rank-based rule -> print
```

> **Note:** Normal dictionary order bilkul aise hi kaam karta hai. Badalta sirf ye hai ki kaunsa letter "chhota" gina jaata hai. To plan ye hai: dictionary wala rule rakho, aur letter comparison badal do.

### Input ke sawaal

- Pehli line kya hai? **26 lowercase letters ka ek permutation:** har letter theek ek baar aata hai.
- Kitne words? **1 se 2 · 10^4 tak.**
- Word kitna lamba? **1 se 20 lowercase letters.**
- Kya words repeat ho sakte hain? **Haan.**

### Output ke sawaal

- Kitni lines? **`n`**, har line me 1 word, naye dictionary order me.
- Kya order unique hai? **Haan.** 2 alag words hamesha kisi letter par ya length me alag hote hain, to rule hamesha faisla karta hai.

Ab kaam pata hai. Chalo hal dhoondhte hain.

## Hal tak pahuncho

Chalo kuch chhoti lists haath se sort karte hain.

**Example 1:** alphabet `hlabcdefgijkmnopqrstuvwxyz`, words `hello leaf hat apple he` → `hat he hello leaf apple`.

**Kyun ye example?** Pehle letters hi normal alphabet ke ulat chalte hain: `h` phir `l` phir `a`. `h` group ke andar 2nd letter rank se faisla karta hai: `a` (rank 2) `e` (rank 6) se pehle. Aur `he` banaam `hello` ko prefix rule chahiye. Isme rule ka har hissa kaam aata hai.

**Example 2:** alphabet `zyxwvutsrqponmlkjihgfedcba`, words `abc b ab ba a` → `b ba a ab abc`.

**Kyun ye example?** Alphabet ulta hai, to `b` `a` se pehle aata hai. Par `a`, `ab` aur `abc` dekho: chhota word phir bhi pehle aata hai. Alphabet ulatne se prefix rule **nahi** ulatta. Prefix har alphabet me pehle hai, kyunki wo bas pehle khatam ho jaata hai.

**Example 3:** alphabet `qwertyuiopasdfghjklzxcvbnm`, words `type query wet tree we` → `query we wet tree type`.

**Kyun ye example?** Ye keyboard par letters ka order hai. `q` pehle aata hai, phir `w`, phir `e`, `r` aur `t`. `tree` aur `type` ka pehla letter same hai, aur `r` (rank 3) `y` (rank 5) se pehle aata hai. `we` `wet` ka prefix hai.

Har baar humne kya kiya? Humne naye alphabet me har letter ki **jagah** dekhi. Phir 2 words ko normal dictionary ki tarah compare kiya, normal letter order ki jagah un jagahon se.

Observations:

- Alphabet line me dhoondh kar letter ki jagah nikalne me 26 tak steps lagte hain. Ye hum bahut baar karenge, to saari 26 jagahein sort se pehle **ek baar** nikal leni chahiye.
- Uske baad 2 words compare karne me zyada se zyada 20 letter steps lagte hain.
- Rule "lexicographic order" hai, bas letters ki jagah ranks par.

### Brute force

Seedha tareeka selection sort hai, ek compare function ke saath jo har letter ke liye alphabet line me dhoondhta hai.

```
while words are left:
    best = the first word left
    for each word w left:
        if w goes before best:      # first different letter, by its place in the alphabet line
            best = w
    print best and remove it
```

Ye saaf taur par sahi hai. Par isme lagbhag n · (n − 1) / 2 comparisons lagte hain: n = 2 · 10^4 ke liye lagbhag 2 · 10^8. Har ek 20 letters tak dekh sakta hai aur unme se 2 ke liye alphabet line me dhoondhta hai. Bahut slow, par chhote tests check karne ke kaam ka.

### Optimal

**Step 1: ek rank table.** Hum 26 numbers ka ek array `rank` banate hain. i ke liye 0 se 25 tak, letter `alphabet[i]` ko `rank[alphabet[i] - 'a'] = i` milta hai. Example 1 ke liye: `rank['h'] = 0`, `rank['l'] = 1`, `rank['a'] = 2`, `rank['b'] = 3`, aur aise hi aage. Isme 26 steps lagte hain, ek baar. Ab "letter c kahan khada hai?" 1 array read hai.

**Step 2: comparator ke saath sort.** C++ me hum `sort` ko ek lambda dete hain. Wo `rank` capture karta hai aur dono words par chalta hai:

```cpp
sort(words.begin(), words.end(), [&rank](const string& a, const string& b) {
    size_t m = min(a.size(), b.size());
    for (size_t i = 0; i < m; i++)
        if (a[i] != b[i]) return rank[a[i] - 'a'] < rank[b[i] - 'a'];
    return a.size() < b.size();
});
```

Loop pehle farak par rukta hai aur rank se faisla karta hai. Agar pehle `m` letters me koi farak nahi, to chhota word lambe ka prefix hai, to aakhri line chhote word ko pehle rakhti hai. 2 barabar words ke liye ye dono taraf `false` return karta hai, jaisa `sort` ko chahiye. `[&rank]` ka matlab hai "bahar wala `rank` array use karo, bina copy kiye".

Chalo Example 1 ke 2 pairs par lambda haath se chalate hain. `hat` banaam `he` ke liye: jagah 0 par dono me `h` hai, to loop aage badhta hai. Jagah 1 par `a` aur `e` alag hain; `rank['a']` 2 hai aur `rank['e']` 6 hai, aur 2 < 6, to lambda `true` return karta hai: `hat` pehle jaata hai. `hello` banaam `he` ke liye: `m` 2 hai, aur pehli 2 jagahon par dono words me `h` aur `e` hain. Loop bina farak ke khatam hota hai, to aakhri line lengths compare karti hai, 5 < 2, jo false hai. `hello` `he` se pehle nahi jaata. Ulta poocho, `he` banaam `hello`, to lengths 2 < 5 deti hain, jo true hai. To `he` pehle jaata hai, jaisa prefix rule kehta hai.

**Ye strict weak ordering kyun hai?** Har letter ko uski rank se badal do. Har word numbers ki ek list ban jaata hai, jaise Example 1 me `hat` → (0, 2, 19). Kyunki har letter ki apni rank hai, 2 alag words hamesha 2 alag lists dete hain. Tab hamara lambda in lists par bilkul normal dictionary order hai: pehla farak `<` se faisla karta hai, aur chhota prefix pehle aata hai. Wo order irreflexive hai (koi list khud se pehle nahi), transitive hai (agar list A B se pehle aur B C se pehle, to A C se pehle), aur sirf barabar lists tie hoti hain. To `sort` us par bharosa kar sakta hai.

> **Note:** Mehnga lookup ek baar karo, comparator ke bahar. Comparator lagbhag 2 · n log n baar chalta hai, to uske andar ka har kaam utni baar dohraaya jaata hai. Yahan lambda ke andar `alphabet.find(c)` har letter step ko 26 tak guna kar deta.

**Java: wahi rule ek `Comparator` ki tarah.**

```java
Arrays.sort(words, (a, b) -> {
    int m = Math.min(a.length(), b.length());
    for (int i = 0; i < m; i++) {
        char x = a.charAt(i), y = b.charAt(i);
        if (x != y) return Integer.compare(rank[x - 'a'], rank[y - 'a']);
    }
    return Integer.compare(a.length(), b.length());
});
```

Ye negative number return karta hai jab `a` pehle jaaye, positive jab `b` pehle jaaye, aur barabar words ke liye 0. Yahan `rank[x - 'a'] - rank[y - 'a']` safe hota, kyunki ranks 0 se 25 tak hain. Par `Integer.compare` wo aadat hai jo kabhi nahi toot-ti, to hum wahi use karte hain. Java me lambda `rank` use kar sakta hai kyunki array variable dobara assign nahi hota.

**Doosra tareeka: har word ek baar translate karo.** Har letter ko usi rank wale normal letter me badal do: rank 0 wala letter `a` banta hai, rank 1 wala `b`, aur aise hi aage. Example 1 me `hat` `act` banta hai, `he` `ag`, `hello` `agbbo`, `leaf` `bgch`, aur `apple` `cppbg`. Ab naye words par normal string order bilkul naya dictionary order hai, prefix rule samet. Pairs (translated word, original word) sort karo, aur originals print karo. Python aur JavaScript references yahi karte hain. Python me `str.maketrans(alphabet, "abcdefghijklmnopqrstuvwxyz")` map banata hai aur `word.translate(table)` use use karta hai. Ye "key ek baar nikalo" wala idea hai: translation me har word par O(length) lagta hai, ek baar, aur phir har comparison ek plain string comparison hai.

**Translation sahi order kyun deta hai?** Translation rank r wale letter ko normal letter number r par bhejta hai. To kisi bhi 2 letters x aur y ke liye, "naye alphabet me x y se pehle aata hai" theek tab sach hai jab "normal alphabet me x ka translation y ke translation se pehle aata hai". Translation har word ki length bhi wahi rakhta hai. Ab 2 words compare karo. Wo translation se pehle aur baad me ek hi jagah par pehli baar alag hote hain, aur us jagah 2 letters dono duniyaon me ek hi tarah compare hote hain. Agar koi farak nahi, to chhota word dono duniyaon me prefix hai. To har comparison same jawab deta hai, aur 2 sorted orders same hain.

**Rank table kitna bachata hai?** Iske bina har letter comparison alphabet line me dhoondhta hai, 2 letters me se har ek ke liye 26 tak steps. Sort lagbhag 2 · 10^4 · 15 = 3 · 10^5 comparisons karta hai, har ek 20 letters tak. Table ke saath ye lagbhag 6 · 10^6 letter steps hain; dhoondhne ke saath ye lagbhag 52 guna ho sakta hai, karib 3 · 10^8. C++ me shayad phir bhi pass ho jaaye, Python me nahi hoga. Lookup ek baar, sort se pehle, karna ek rakhne layak aadat hai.

Chalo rule ko Example 3 par check karte hain. Ranks hain `q` 0, `w` 1, `e` 2, `r` 3, `t` 4, `y` 5. `query` rank 0 se shuru hota hai, to wo pehla hai. `we` aur `wet` rank 1 se shuru hote hain, aur `we` prefix hai, to `we`, phir `wet`. `tree` aur `type` rank 4 se shuru hote hain; 2nd letter par `r` ki rank 3 hai aur `y` ki rank 5, to `tree` `type` se pehle aata hai. List query, we, wet, tree, type hai. Sahi.

Ab lalchane wale galat mod.

Pehla galat mod hai sirf pehle letters ko rank se compare karna. Lagta hai "naya alphabet yahi to badalta hai". **Lekin ye galat jawab deta hai!** Example 1 me 3 words `hello`, `hat` aur `he` sab `h` se shuru hote hain, aur pehle letter wala rule unhe barabar kehta hai. Tab wo jis bhi order me sort chhod de usme aate hain. Ek aisi run ne `hello hat he` print kiya. Naya alphabet **har** letter ka compare badalta hai, sirf pehle ka nahi.

Doosra galat mod prefix rule me hai. Jab loop ko koi farak nahi milta, to aakhri line ulti likhna aur lamba word pehle rakhna aasaan hai, shayad ye sochkar ki "isme zyada letters hain, to ye bada hai, to ye pehle jaaye". Example 2 me ye `ba b abc ab a` print karta hai. Rule ulta hai: jo word pehle khatam ho wo chhota hai aur pehle jaata hai.

Teesra galat mod baareek hai: map ko galat disha me banana. Input kehta hai "jagah i par letter `alphabet[i]` hai". Comparator ko ulta chahiye: "letter c ki jagah". Agar tum har normal letter i ko `alphabet[i]` me translate karo, to tum line ko ulta use karte ho. Example 2 ke ulte alphabet ke liye dono dishayein sanyog se milti hain, kyunki do baar ulatne se wahi wapas milta hai. Example 1 ke alphabet ke liye nahi milti: wo code `he hello hat apple leaf` print karta hai.

> **Note:** Permutation aur uska inverse aasaani se mil jaate hain. Code karne se pehle disha shabdon me likho: "rank[letter] = place". Phir aise alphabet par test karo jo sirf a..z ya z..a na ho, kyunki wo 2 apne hi inverse hain aur bug chhupa dete hain.

## Code likho

Pehle sanity checks:

- Kya rank table `rank[alphabet[i] - 'a'] = i` ki tarah bhari hai, ulti nahi?
- Kya wo ek baar bani hai, sort se pehle, aur comparator ke andar dhoondhi nahi jaati?
- Kya comparator **pehle** alag letter par rank se faisla karta hai?
- Jab koi farak na ho, kya **chhota** word pehle jaata hai?
- 2 barabar words ke liye kya C++ lambda `false` aur Java comparator 0 return karta hai?
- Kya output 1 string me banakar ek baar print hota hai?

[[code-tabs]]

C++ aur Java solutions milte hain: rank table banao, words padho, ek comparator se sort karo jo letters ko rank se dekhta hai, aur print karo. C solution ranks ko ek global array me rakhta hai, taaki `qsort` ka compare function unhe padh sake; wo dono words par tab tak chalta hai jab tak ek khatam na ho, aur pehle farak par −1 ya 1 return karta hai. Python aur JavaScript solutions har word ek baar translate karte hain aur translated word se sort karte hain.

## Jaancho aur seekho

Chalo Python reference ko Example 1 par chalate hain aur dekhte hain har word ka translation, sort, aur output.

[[visual:alphabet-dry-run]]

5 translated keys hain: hello ke liye `agbbo`, leaf ke liye `bgch`, hat ke liye `act`, apple ke liye `cppbg` aur he ke liye `ag`. Normal tareeke se sorted: `act`, `ag`, `agbbo`, `bgch`, `cppbg`. To words hat, he, hello, leaf, apple ki tarah aate hain. `ag` ka `agbbo` se pehle aana prefix rule ka kaam hai.

**Time complexity:** rank table ke liye O(26). Sort O(n log n) comparisons karta hai, aur har ek L = 20 letters tak dekhta hai, to O(n log n · L), lagbhag 2 · 10^4 · 15 · 20 = 6 · 10^6 letter steps. Doosre tareeke me translation ek baar O(n · L) leta hai.

**Space complexity:** words (aur doosre tareeke me unke translations) ke liye O(n · L).

Dilchasp observations:

- **Sirf letter comparison badalta hai.** Dictionary rule, pehla farak faisla kare aur prefix pehle, har alphabet me wahi rehta hai.
- **Rank table ek search ko array read bana deti hai.** Use ek baar nikalne se har letter comparison O(1) ho jaata hai.
- **Keys ek baar translate karna ek general trick hai.** Agar naya order "map, phir normal order" ki tarah likha ja sake, to mapped keys sort karo.

Humne kaise test kiya:

- Brute force, ek selection sort jo har letter ke liye alphabet line me dhoondhta hai, ne har chhota test check kiya.
- Jin tests me bahut saare words ke pehle 2 letters same hain, wo sirf pehle letter wale rule ko pakadte hain.
- Jin tests me bahut saare words ek doosre ke prefix hain, wo ulte prefix rule ko pakadte hain.
- Random alphabets, sirf a..z aur z..a nahi, galat disha me bane map ko pakadte hain.

Aam galtiyan:

- Sirf pehla letter compare karna.
- Jab ek word doosre ka prefix ho to lamba word pehle rakhna.
- Map ko `rank[letter]` ki jagah `alphabet[letter]` ki tarah banana.
- Comparator ke andar alphabet line me dhoondhna.
- Bhool jaana ki 2 barabar words dono taraf "pehle nahi" compare hone chahiye.

Is chapter ke related problems: `largest-concatenation` (strings par kaam karne wala ek aur comparator) aur `sort-words-by-length` (letters ke alawa kisi aur key se lage words).

Interview follow-ups:

- **Kaise check karoge ki words ki list naye alphabet me pehle se sorted hai?** Har padosi jodi ko usi comparator se compare karo. Agar har word agle se "baad me nahi" hai, to list sorted hai. Ye O(n · L) hai, sort ki zaroorat nahi.
- **Agar alphabet nahi diya, par ek sorted word list milti hai aur ek mumkin alphabet dhoondhna hai?** Har padosi jodi apne pehle alag letter par 1 fact deti hai: "x y se pehle aata hai". Ye facts letters par ek graph banate hain, aur jo order sabko maane wo us graph ka topological sort hai, jo ek baad ka chapter sikhata hai.
- **Agar capital aur small letters ko ek hi letter ginna ho?** Rank padhne se pehle har letter ko lowercase karo. Agar tab 2 words tie hon, to ek aur rule se faisla karo, jaise original text.
- **Agar words 10^5 letters tak lambe ho sakte hain?** Tab har word ek baar translate karna zyada safe tareeka hai: comparator ek plain string comparison rehta hai, aur library ka string comparison fast hai.

**Revision card:** `rank[letter] = place` ek baar banao; aise comparator se sort karo jo pehle alag letter par rank se faisla kare, aur jab ek prefix ho to chhote word ko pehle rakhe; ya har word ek baar translate karo aur translations sort karo.

**Dictionary rule rakho, sirf 2 letters ka compare badlo, aur wo badlaav sort se pehle ek baar nikal lo.**
