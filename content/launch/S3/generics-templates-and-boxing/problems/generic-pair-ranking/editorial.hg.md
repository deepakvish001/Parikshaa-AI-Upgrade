## Samasya

**Tumhe `n` entries milti hain, har entry ek team ka naam aur uske points. Saari entries points ke hisaab se sort karke print karo, sabse zyada pehle. Jab do entries ke points barabar hon, to jo naam dictionary order me pehle aata hai wo pehle jaata hai.**

```
Input:
5
ravi 300
anu 300
kabir -20
zoya 2147483647
dev 300

Output:
zoya 2147483647
anu 300
dev 300
ravi 300
kabir -20
```

Zoya ke sabse zyada points hain, isliye wo upar hai. Teen teams ke 300 points hain; unke beech order naam se hai: anu, dev, ravi. Kabir, −20 ke saath, aakhri hai.

## Samasya samjho

Code par mat koodo. Sorting ek line ka kaam lagta hai, aur theek tabhi chhoti galtiyan ghus jaati hain. Pehle dheere padho aur sawaal poochho.

> **Note:** Is sawaal me do keys hain: pehle points, phir naam. Tie-break wala har sorting sawaal asal me ek function ka sawaal hai: "kya entry x, entry y se pehle aati hai?". Wo function sahi karo, baaki library call hai.

Statement ko tod kar dekho:

- **Har entry ek pair hai.** Ek naam (text) aur points (poora number). Do alag types ki do values jo saath chalti hain. Generic `Pair<A, B>` isi ke liye hai.
- **Zyada points pehle.** Matlab main order descending hai, normal ascending nahi.
- **Tie par naam se, A se Z.** Barabar points par order dictionary me ascending hai.
- **Har entry print karo.** Kuch bhi jodna ya hatana nahi.

Hal pata nahi, par dhaancha pata hai:

```
read n pairs (name, score)
sort them with the rule "x before y?"
print each pair as "name score"
```

### Input ke sawaal

- Kitni entries? **1 se 4 · 10^4.**
- Naam kitna lamba? **1 se 10 lowercase letters.**
- Kya do entries ka naam same ho sakta hai? **Haan.** Same naam aur same points bhi do baar aa sakte hain.
- Points ki range kya hai? **−2147483648 se 2147483647 tak.** Ye theek 32-bit `int` ki range hai, −2^31 se 2^31 − 1.
- Kya points negative ho sakte hain? **Haan.** Penalty se team 0 ke neeche ja sakti hai.

### Output ke sawaal

- Har entry ki ek line, `name score`, sorted order me.
- Agar do entries bilkul same hon, jaise `aman 50` do baar? To dono lines ka text same hai, isliye unka order matter nahi karta. Output phir bhi ek hi hai.

To har score `int` me aata hai. Ye yaad rakho; ye ek ajeeb tareeke se kaam aayega.

## Hal tak pahuncho

Chalo kuch chhote cases haath se karte hain.

**Example 1:** `b 5`, `a 9` → `a 9`, `b 5`.

**Kyun ye example?** Isme tie nahi hai. Ye jaanchta hai ki order descending hai: 9 pehle, 5 baad me, bhale hi input me `b` pehle aaya.

**Example 2:** `ravi 300`, `anu 300`, `dev 300` → `anu 300`, `dev 300`, `ravi 300`.

**Kyun ye example?** Saare points barabar hain, to sirf naam tay karta hai. Input ka order jawab nahi hai. Aur 300 range −128..127 ke bahar hai; Java me ye range kyun matter karti hai, wo aage dekhenge.

**Example 3:** `ab 1`, `a 1` → `a 1`, `ab 1`.

**Kyun ye example?** Ek naam doosre ki shuruaat hai. Dictionary order me chhota pehle aata hai.

**Example 4:** `meena -2147483648`, `om 2147483647` → `om 2147483647`, `meena -2147483648`.

**Kyun ye example?** Ye `int` range ke do sire hain. Har value `int` me aati hai, par dono ke beech ka farak 2^32 − 1 hai, jo nahi aata. Jo code do scores ghatata hai, wo yahan toot-ta hai.

Ab pehle sample ko poori tarah haath se sort karte hain. Entries hain ravi 300, anu 300, kabir −20, zoya 2147483647, dev 300.

- Sabse bada score 2147483647 hai. Sirf zoya ka hai, to zoya pehle.
- Agla score 300 hai. Teen teams ka hai: ravi, anu, dev. Naam se sorted: anu, dev, ravi. Ye jagah 2, 3 aur 4 lete hain.
- Aakhri score −20 hai. Sirf kabir ka, to kabir paanchve.

Observations:

- Poora rule ek function me aa jaata hai. Entry x, entry y se pehle hai agar x ke points zyada hain, ya points barabar hain aur x ka naam chhota hai.
- Ye rule kabhi ek saath "x pehle y" aur "y pehle x" nahi kehta, aur agar x, y se pehle hai aur y, z se pehle, to x, z se pehle hai. Isse ye kisi bhi sort ke liye valid order hai.
- Jo do entries ek doosre se na pehle hain na baad me, unke points aur naam dono same hain. Wo same text print karti hain, isliye stable sort ki zaroorat nahi.

Chalo wo function seedhe shabdon me likhte hain:

```
ranksBefore(x, y):
    if x.score != y.score: return x.score > y.score
    return x.name < y.name
```

Dhyaan do: ye scores ko **compare** karta hai. Kabhi ghatata nahi. Ye baat pakad ke rakho.

Ye valid order kyun hai? Sort ko jo do rule chahiye, wo jaancho.

- **Kabhi dono taraf nahi.** Agar x ke points y se zyada hain, to y ke points x se zyada nahi. Agar points barabar hain, to naam tay karte hain, aur do naam ek doosre se chhote nahi ho sakte. To `ranksBefore(x, y)` aur `ranksBefore(y, x)` kabhi dono true nahi.
- **Chain tikti hai.** Maan lo x, y se pehle hai aur y, z se pehle. Agar x ke points y se zyada hain, aur y ke kam se kam z jitne, to x ke z se zyada. Agar x aur y ke points barabar hain, to x ka naam y se chhota hai, aur y, z se ya to points se pehle hai (to x bhi) ya aur bade naam se (to x ka naam z se chhota). Har case x pehle z par khatam hota hai.

Yahi do rule har bhasha me "valid comparator" ka matlab hain.

### Brute force

Sabse seedha sahi tareeka selection sort hai. Har round me, jo entries abhi print nahi hui unhe scan karo, jo sabse pehle rank karti hai use chuno, print karo aur hata do.

```
while entries are left:
    best = first entry left
    for each other entry e left:
        if ranksBefore(e, best): best = e
    print best and remove it
```

Chalo sample par chalate hain. Round 1 me 5 entries scan hoti hain aur zoya chuni jaati hai. Round 2 bachi 4 scan karta hai: ravi 300, anu 300, kabir −20, dev 300. Pehla best ravi hai. Anu ke points same hain aur naam chhota, to anu best banti hai. Kabir ke points kam hain. Dev ke points anu jitne par naam bada, to anu hi rehti hai. Round 2 anu print karta hai. Round 3 dev, round 4 ravi, round 5 kabir. Sahi.

Ye kitna dheema hai? Round 1 me n − 1 compares, round 2 me n − 2, aur aise hi: kul lagbhag n · n / 2. n = 4 · 10^4 ke liye ye 8 · 10^8 compares hain. Python ek second me lagbhag 10^7 simple steps karta hai, to isme ek minute se zyada lagega. C++ bhi apni limit ke paas hoga. Selection sort chhote inputs par rule jaanchne ke liye achha hai, asli tests ke liye nahi.

Ek lalchane wala shortcut hai sirf points se sort karna aur ummeed karna ki ties sahi aa jaayengi. Sample me ravi, anu aur dev ke 300 points hain. Sirf points dekhne wala sort unhe ravi, anu, dev (input order) ya kisi aur order me chhod sakta hai. **Lekin ye galat jawab deta hai!** Sahi order anu, dev, ravi hai. Tie-break rule ka hissa hai, sajawat nahi.

### Optimal

Library sort ko hamare rule ke saath use karo. Achhe sort ko lagbhag n · log₂ n compares chahiye. n = 4 · 10^4 ke liye log₂ n lagbhag 15 hai, to ye karib 6 · 10^5 compares hain, har ek me do numbers aur zyada se zyada 10 letters. Bas kuch milliseconds.

Ab dilchasp hissa: C++ aur Java me pair aur rule kaise likhein, aur har bhasha kaunse jaal bichhati hai.

**C++: ek template `Pair<A, B>`.**

```
template <typename A, typename B>
struct Pair {
    A first;
    B second;
};
```

`Pair<string, int>` ek naam aur ek score hai. Wahi template edge ke liye `Pair<int, int>` ya price list ke liye `Pair<string, double>` ban sakta hai; tum jo bhi type pair use karte ho, compiler uske liye alag struct likhta hai, program chalte waqt bina kisi kharche ke. Rule bhi ek function template hai:

```
template <typename A, typename B>
bool ranksBefore(const Pair<A, B>& x, const Pair<A, B>& y) {
    if (x.second != y.second) return x.second > y.second;
    return x.first < y.first;
}
```

aur hum `sort(pairs.begin(), pairs.end(), ranksBefore<string, int>)` bulate hain.

Built-in `<` wala `std::pair<int, string>` kyun nahi? Wo `<` pehli value ascending, phir doosri ascending sort karta hai. "Sabse zyada score pehle" ke liye tum `-score` rakhoge. **Par −2147483648 ke liye `-score` `int` ko overflow karta hai**: asli value 2147483648 nahi aati, aur result undefined hai. `-(long long)score` rakh sakte ho, par comparator wahi kehta hai jo tumhara matlab hai aur usme aisa koi kona nahi.

> **Note:** C++ comparator ka matlab "strictly pehle" hona chahiye. `>` ki jagah `>=` lagana un rules ko todta hai jin par `std::sort` tika hai, aur program crash bhi kar sakta hai.

**Java: ek generic class `Pair<A, B>`.**

```
static final class Pair<A, B> {
    final A first;
    final B second;
}
```

Java generics sirf objects lete hain, isliye score `int` nahi ho sakta. Wo `Integer` banta hai, wrapper class, aur jab hum `new Pair<>(name, score)` likhte hain to Java har `int` ko apne aap box karta hai. 4 · 10^4 entries ke liye ye theek hai. Par ab comparator do `Integer` objects ke saath kaam karta hai, aur isse do jaal khulte hain.

**Jaal 1: `Integer` par `==`.** Maan lo comparator aise shuru hota hai:

```
if (x.second == y.second) return x.first.compareTo(y.first);
return Integer.compare(y.second, x.second);
```

Do objects par `==` poochhta hai "kya ye same object hain?". Boxing `Integer.valueOf` se hoti hai, jo −128 se 127 tak har value ka ek shared object rakhta hai. Usse bade ya chhote values ko har baar naya object milta hai.

Sample par trace karo. ravi 300 aur anu 300 compare karo. 300 ke unke do `Integer` objects alag objects hain, to `==` false hai. Code `Integer.compare` par girta hai, jo unbox karke 300 aur 300 dekhta hai aur 0 deta hai: "barabar". Naam kabhi dekhe hi nahi jaate. Java ka sort stable hai, to barabar entries input order me rehti hain: ravi, anu, dev. Galat.

Ganda hissa: doosre sample me, jahan tie 5 points par hai, dono 5 same cached object hain, `==` true hai, aur naam compare hote hain. Wo test pass ho jaata hai. Bug sirf −128..127 ke bahar ki ties par dikhta hai.

**Jaal 2: scores ghatana.** Ek aam chhota comparator hai:

```
int d = y.second - x.second;
if (d != 0) return d;
return x.first.compareTo(y.first);
```

Idea: positive `d` matlab y ke points zyada, to x, y ke baad jaata hai. Chhote scores par chalta hai. Ab x = om 2147483647 aur y = meena −2147483648 lo. Asli farak −2147483648 − 2147483647 = −4294967295 hai. Ye `int` me nahi aata. Java ise wrap karta hai: −4294967295 + 2^32 = 1. To `d` 1 hai, positive, aur sort om ko meena ke **baad** rakhta hai. Galat.

Aur bura hota hai. Ab rule alag pairs ke liye alag baatein kehta hai, to ye valid order nahi raha. Bade inputs par Java ka sort ise pakad kar `IllegalArgumentException: Comparison method violates its general contract!` phenk sakta hai.

> **Note:** Har score `int` me aata hai, par do scores ke farak ko 33 bits chahiye. "Values aati hain" ka matlab kabhi "unpar hisaab bhi aata hai" nahi.

**Dono ka ilaaj:**

```
int byScore = Integer.compare(y.second, x.second);
if (byScore != 0) return byScore;
return x.first.compareTo(y.first);
```

`Integer.compare` dono ko unbox karke values ko `<` aur `>` se compare karta hai. Na reference compare, na ghatana. Pehli line me x aur y ki jagah badalne se descending order milta hai. Yahi rule library helpers se bhi likh sakte ho: `Comparator.comparing((Pair<String, Integer> p) -> p.second).reversed().thenComparing(p -> p.first)`. Dono sahi hain; khula likha version debug karna aasan hai.

**Yahan boxing ka kharcha kya hai?** Har `Integer` ek chhota object hai, lagbhag 16 bytes, upar se uska reference. 4 · 10^4 entries ke liye ye 1 MB se kaafi kam hai, aur garbage collector ke liye thoda extra kaam. Theek hai. Agar n = 10^7 hota, to hum jaan-boojh kar primitives chunte: non-generic `record Entry(String name, int score)` score ko plain `int` rakhta hai, kam memory leta hai, aur jaal 1 ko namumkin bana deta hai. Generics ek auzaar hain, niyam nahi.

**Python aur JavaScript.** Python ke ints kabhi overflow nahi hote, isliye wahan key `(-score, name)` safe hai: ye `-score` ascending (yani score descending), phir naam ascending sort karti hai. JavaScript numbers 2^53 tak exact hain, to wahan ghatana bhi safe hota, par hum phir bhi do-kadam compare likhte hain taaki code har bhasha me ek jaisa padha jaaye.

**Ek aur sahi tareeka: do stable sorts.** Pehle saari entries naam se sort karo, A se Z. Phir unhe score se dobara sort karo, sabse zyada pehle, ek **stable** sort se, jo barabar dikhne wali entries ka order kabhi nahi badalta. Doosra sort scores ko order me rakhta hai, aur ek score ke andar pehle sort ka chhoda naam order bachata hai. Sample par: naam se anu, dev, kabir, ravi, zoya; phir score se stable sort zoya, anu, dev, ravi, kabir deta hai. Sahi. Ye trick spreadsheets aur database queries me kaam aati hai, par isme do baar sort hota hai aur ye stability par tiki hai. Ek comparator zyada simple aur tez hai.

**Rule sahi jawab kyun deta hai.** Rule entries ko bilkul pairs (−score, name) ke dictionary order ki tarah lagata hai: pehle −score se, phir naam se. Pairs par dictionary order ek total order hai, isliye sort ka result poori tarah tay hai, sirf un entries ko chhod kar jo dono keys par barabar hain. Aisi entries same line print karti hain, isliye output ek hi hai.

## Code likho

Pehle sanity checks:

- Kya score compare hua, kabhi ghataya nahi? C++ aur C me kya koi `-score` nahi jo overflow kare?
- Java me kya `Integer` ka har compare `Integer.compare`, `compareTo` ya `equals` se hua, kabhi `==` se nahi?
- Kya order score par descending aur naam par ascending hai, ulta nahi?
- Kya output ek string me bana aur ek baar print hua?

[[code-tabs]]

> **Note:** C reference me templates nahi hain, isliye wo plain struct aur `qsort` use karta hai. Uska comparator −1, 1 ya `strcmp` return karta hai, phir se bina scores ghataye.

## Jaancho aur seekho

Chalo code ko pehle sample par chalate hain: 5 pairs padho, ek baar sort karo, phir rank order me print karo.

[[visual:ranking-dry-run]]

**Time complexity (samay):** sort ke liye O(n log n) compares. Har compare do numbers aur zyada se zyada 10 letters dekhta hai, to kul lagbhag O(10 · n log n), n = 4 · 10^4 ke liye kuch milliseconds. Padhna aur print karna O(n).

**Space complexity:** pairs aur output ke liye O(n).

Dilchasp observations:

- **Sort utna hi achha hai jitna uska comparator.** Mushkil hissa library karti hai; hamara kaam ek chhota, sahi function hai.
- **Templates aur generics har baar nayi class ke bina do values pack karte hain.** Aaj `Pair<string, int>`, kal edge list ke liye `Pair<int, int>`.
- **Java generics boxing laate hain, aur boxing `Integer` objects laati hai.** Unhe objects ki tarah treat karo: `Integer.compare` ya `equals`, kabhi `==` nahi.
- **Aana aur safe hona ek baat nahi.** Har score 32 bits me aata hai; do scores ka farak nahi.
- **Chhote numbers wale tests dono Java bugs chhupa dete hain.** −128..127 ke andar ki ties aur 2^31 se chhote farak pass ho jaate hain. Achhe tests 300 aur range ke sire use karte hain.
- **Har galat program alag test par fail hota hai.** Bina tie-break wala sort pehla sample fail karta hai. `==` wala version bhi pehla sample fail karta hai, par doosra pass karta hai, jahan tie 5 par hai. Ghatane wala version pehla sample pass karta hai aur doosra fail, jahan om aur meena ka farak 2^32 − 1 hai. Akela ek sample bug ko nikal jaane deta; isiliye hum dono tarah ke khatre test karte hain.

Aam galtiyan:

- Tie-break na hona, ya galat disha me hona.
- Java me `Integer` par `x.second == y.second`.
- Comparator me `return b - a;`.
- C++ ya Java me `-score` ko 32-bit type me rakhna.
- C++ comparator me `>` ki jagah `>=`.

Is chapter ke related sawaal: `bigger-of-two-any` (ek template, do types) aur `same-number-check` (akela `Integer ==` ka jaal).

Interview follow-ups:

- **Sirf top k entries?** C++ me `partial_sort` lo, ya size k ka heap rakho. Ye O(n log n) ki jagah O(n log k) hai.
- **Teesri key, jaise entry ka samay?** Naam compare se pehle ek aur `if` jodo, ahmiyat ke order me. Pair ek chhoti class ban jaata hai, ya nesting pasand ho to `Pair<String, Pair<Integer, Integer>>`.
- **Scores 10^18 tak?** `long long` / `Long` lo, aur Java me `Long.compare`. Ghatane ka jaal aur bhi aasani se lagta hai.
- **Tie par naam Z se A?** Sirf naam compare badlo: `return x.name > y.name;`. Score wala hissa wahi rehta hai. Har key ki apni disha hai.
- **Poore tie par input order rakhna?** Stable sort se sort karo (C++ me `stable_sort`, Java me koi bhi object sort) aur barabar entries ko chhod do.

**Revision card:** pairs ko ek rule se sort karo: `if (x.score != y.score) return x.score > y.score; return x.name < y.name;`. Java me scores par `Integer.compare` lo, kabhi `==` ya `b - a` nahi.

**Compare karo, ghatao mat; aur Java me values compare karo, dabbe nahi.**
