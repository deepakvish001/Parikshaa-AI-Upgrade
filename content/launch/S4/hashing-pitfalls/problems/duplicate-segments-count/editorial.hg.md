## Samasya

**`n` segments diye hain, har ek `x1 y1 x2 y2` ki tarah likha hai jahan `|coordinates| ≤ 10^9`. Entries ke wo pairs `i < j` gino jo same segment batate hain. Segment aur uska ulta same hain: `1 2 4 6` barabar hai `4 6 1 2` ke.**

```
Input:
6
1 2 4 6
4 6 1 2
0 0 3 0
1 2 4 6
3 0 0 0
2 2 5 5

Output:
4
```

`(1, 2)` se `(4, 6)` wali gali 3 baar likhi hai (ek baar ulti taraf se), jo 3 pairs deti hai. `(0, 0)` se `(3, 0)` wali gali do baar likhi hai, 1 pair. Aakhri gali akeli hai. To jawab `3 + 1 = 4` hai.

Ginti ka idea tum pehle dekh chuke ho. S4 `matching-domino-pairs` me domino `5 3` `3 5` se match karta tha, aur tumne har domino ko ek tay order me rakh kar barabar keys gin kar pairs gine the. Ye problem wahi idea hai, badi key ke saath: **4 numbers, har ek ki 2 · 10^9 + 1 tak alag values.** Wo key 1 machine word me fit nahi hoti, use pack karne ki seedhi tricks alag galiyon ko takra deti hain, aur pairs ki ginti khud 32-bit integer ko overflow kar deti hai. Ye chapter aise hi jaalon ke baare me hai, aur ye problem unme se 4 ko 1 jagah jama karti hai.

## Samasya samjho

Chalo dheere chalte hain aur kehte hain ki "same gali" ka matlab kya hai.

Gali 2 points ke beech sadak ka ek seedha tukda hai. Iski **koi disha nahi** hai. `A` se `B` chalo ya `B` se `A`, sadak wahi hai. To entry `A B` aur entry `B A` same gali batati hain, aur `A B` aur `A B` to bilkul. Aur kuch same nahi: disha ka dhyaan rakhne ke baad agar 4 me se 1 number bhi alag hai, to wo alag gali hai.

"4 me se 1 number" ke saath saavdhaan raho. Entry `1 2 4 6` aur entry `2 1 6 4` me same 4 numbers hain, par `(2, 1)` `(1, 2)` nahi hai. Point ke andar `x` aur `y` ka order maayne rakhta hai; sirf 2 **points** ka order maayne nahi rakhta.

Hum **entries ke pairs** ginte hain, galiyan nahi. Agar 1 gali `c` baar likhi hai, to un `c` entries me se har 2 ek pair banati hain, jo `c · (c - 1) / 2` pairs hain. 3 copies 3 pairs deti hain, 4 copies 6, aur 1 gali ki 10^5 copies `10^5 · 99999 / 2 = 4999950000` pairs.

Hal ka dhaancha:

```
for each entry: put it in 1 fixed form -> count equal forms -> add c * (c - 1) / 2 for each group
```

> **Note:** Jab bhi "cheez aur uska aaina barabar hain" (unordered pair, undirected edge, domino, segment), pehle uske liye 1 **normal form** chuno, jaise "chhota endpoint pehle". Uske baad barabari seedhi barabari hai, aur ginti ka har auzaar jo tum jaante ho kaam karta hai.

### Input ke baare me sawaal

- Kitni entries? **10^5 tak.**
- Coordinate kitna bada? **-10^9 se 10^9 tak.** To har coordinate ki `2 · 10^9 + 1` sambhav values hain, 2^31 se thoda kam.
- Kitni alag entries ho sakti hain? Lagbhag `(2 · 10^9 + 1)^4`, karib `1.6 · 10^37`, 64-bit integer ki `1.8 · 10^19` values se kahin zyada. **To koi bhi formula saare 4 numbers ko bina collisions ke 1 64-bit number me nahi daba sakta.** Hume har key ke liye 2 numbers chahiye, ya ek string, ya sort.
- Kya 2 endpoints barabar ho sakte hain? **Nahi.** Har gali ki length positive hai. (Isse hamara tareeka nahi tootta, par statement ise mana karta hai.)

### Output ke baare me sawaal

- Jawab kitna bada ho sakta hai? **`n · (n - 1) / 2` tak, lagbhag `5 · 10^9`,** jab har entry same gali ho. Ye `2^31 - 1 = 2147483647` se zyada hai, to total ko C++ me `long long` aur Java me `long` chahiye.
- Agar koi 2 entries match na karein? **0 print karo.**

Ab hume theek pata hai kya ginna hai. Chalo dekhte hain kaise.

## Hal tak pahuncho

Chalo kuch cases haath se nikaalte hain.

**Example 1:** upar ki 6 entries → `4`.

**Kyun ye example?** Isme 3 baar likhi gali hai, ek baar ulti; do baar likhi gali hai, doosri baar ulti; aur ek baar likhi gali. Ye ulta karna, `c = 3` ke liye `c · (c - 1) / 2` ginti, aur size 1 ka group jo kuch nahi jodta, sab check karta hai.

**Example 2:** `0 0 2 2`, `0 2 2 0`, `2 2 0 0` → `1`.

**Kyun ye example?** Entries 1 aur 3 dono taraf se 1 gali hain. Entry 2 usi square ka **doosra diagonal** hai. Wo alag kono ko chhoota hai, to wo alag gali hai. Par uske endpoints ka jod same hai: `(0, 2) + (2, 0) = (2, 2) = (0, 0) + (2, 2)`. Jo key sirf jod dekhti hai, ya jo 2 endpoints ko `+` ya `^` se milaati hai, wo 2 diagonals ko saath daal deti hai aur 3 print karti hai.

**Example 3:** `-1000000000 5 1000000000 -5`, `1000000000 -5 -1000000000 5`, `1000000000 5 -1000000000 -5` → `1`.

**Kyun ye example?** Coordinates range ke kinaare par hain, to jo bhi key hum banaayein wo sabse badi values bina overflow ke rakhe. Entry 3 same `x` values aur same `y` values alag combination me use karti hai, to wo alag gali hai.

Chalo Example 1 par index 0 se shuru karte hain aur wahi karte hain jo koi insaan karta: har entry ko aise dobara likho ki chhota point pehle aaye, pehle `x` compare karke aur phir `y`.

- `1 2 4 6`: `(1, 2)` `(4, 6)` se chhota hai. Rakho: `(1, 2)-(4, 6)`.
- `4 6 1 2`: `(1, 2)` chhota hai. Ulta karo: `(1, 2)-(4, 6)`.
- `0 0 3 0`: rakho: `(0, 0)-(3, 0)`.
- `1 2 4 6`: rakho: `(1, 2)-(4, 6)`.
- `3 0 0 0`: ulta karo: `(0, 0)-(3, 0)`.
- `2 2 5 5`: rakho: `(2, 2)-(5, 5)`.

Ab barabar forms ka group banao: `(1, 2)-(4, 6)` 3 baar, `(0, 0)-(3, 0)` 2 baar, `(2, 2)-(5, 5)` ek baar. Pairs: `3 + 1 + 0 = 4`.

Observations:

- **Normalise karne ke baad, 2 entries theek tab same gali batati hain jab unke normal forms barabar hon.** Disha ki dikkat khatam.
- **Pairs ginna groups ginna hai.** `c` barabar keys ka group `c · (c - 1) / 2` pairs deta hai.
- **Hum chalte-chalte bhi gin sakte hain.** Jab kisi gali ki `k`-vi copy aati hai, to wo apne se pehle ki `k - 1` copies me se har ek ke saath 1 naya pair banati hai. Har entry ke liye "ab tak dekhi copies" jodna `0 + 1 + ... + (c - 1) = c · (c - 1) / 2` deta hai, wahi total.
- **Key 4 numbers hai jo 1 word me fit nahi hote.** Jaal yahin rehte hain.

### Brute force

Entries ke har pair ko compare karo, jaise likha hai aur ulta karke.

```
pairs = 0
for i in 0..n-1:
    for j in i+1..n-1:
        if entry j == entry i, or entry j == entry i turned round:
            pairs += 1
print pairs
```

Ye saaf sahi hai: ye har pair ke liye definition seedhe check karta hai, bina kisi key ke, to koi key takra nahi sakti. Par ye `n · (n - 1) / 2` comparisons karta hai. `n = 10^5` par ye lagbhag **5 · 10^9** hai, har ek me 8 tak number comparisons. Hamari test machine par is loop ke C++ version ne `n = 10^5` wale test par lagbhag 15 seconds liye, 1 second ki limit ke saamne. Chhote tests ke liye ye hamara `brute.py` hai, aur C++ me TLE wala galat hal.

### Optimal

Har entry normalise karo, phir map se barabar keys gino. Kaam har entry ka 1 map operation hai, hash map ke saath expected O(n) ya sorting ke saath O(n log n).

Saari mushkil key me hai. Chalo ise 2 kadmon me banaate hain.

**Kadam 1: 1 endpoint 1 number banta hai.** Ye `grid-point-key-lookup` wali key hai: har coordinate ko `OFF = 10^9` se `0..2 · 10^9` me shift karo, aur base `W = 2 · 10^9 + 1` use karo:

```
code(x, y) = (x + OFF) · W + (y + OFF)
```

Ye zyada se zyada lagbhag `4 · 10^18` hai, to signed 64-bit integer me fit hota hai, aur alag points ke codes alag hain. Iski ek doosri, kaam ki khoobi hai: **ye order bachaata hai.** `code(x1, y1) < code(x2, y2)` theek tab jab `x1 < x2`, ya `x1 = x2` aur `y1 < y2`. To "chhota endpoint pehle" seedha "chhota code pehle" hai.

**Kadam 2: 1 gali 2 numbers banti hai.** `p = code(start)` aur `q = code(end)` ke saath, agar `q < p` to unhe swap karo. Key pair `(p, q)` hai. 64 bits ke 2 numbers 128 bits hain, hamari `1.6 · 10^37` sambhav galiyon ke liye bahut.

Ab har language ko aisa map chahiye jiski key 64-bit numbers ka pair ho, aur har language ka yahan apna jaal hai.

**C++.** `std::unordered_map<pair<long long, long long>, int>` **compile nahi hota**: standard library `pair` ke liye koi `std::hash` define nahi karti. 3 acche raaste hain:

- `std::map<pair<long long, long long>, int>` use karo. Ise sirf `<` chahiye, jo `pair` ke paas hai. Har operation O(log n), 10^5 keys ke liye lagbhag 17 comparisons, aur hashing ka koi khatra nahi.
- `vector<pair<long long, long long>>` sort karo aur barabar keys ke runs gino. Practice me aksar sabse tez, aur ise hash nahi chahiye.
- `unordered_map` ke liye apna hash likho, jaise hamara reference karta hai: har aadhe par splitmix64 chalao (program shuru hote tay hue random offset ke saath) aur dono milao. Phir `reserve(2 * n)` taaki table badhte hue dobara na bane.

Jaldi wala `struct { size_t operator()(pair<ll, ll> k) { return k.first ^ k.second; } }` kyun nahi? Ye compile hota hai aur sahi jawab deta hai, kyunki map phir bhi barabari check karta hai, par ye kamzor hash hai: `(p, q)` aur `(q, p)` ka same hai, `p = q` wala har pair 0 par hash hota hai, aur gcc phir hash ko bina mix kiye bucket `hash mod prime` me daal deta hai. Jo test likhne wala tumhara hash jaanta hai wo 1 bucket bhar sakta hai aur har lookup ko lambi chaal bana sakta hai. Is chapter ka lesson seedhi integer keys par wo attack dikhata hai. Secret random offset wale hash par us tarah attack nahi ho sakta.

**Java.** `HashMap` ki key `equals` aur `hashCode` wala object honi chahiye. Options:

- 2 `long` fields wali chhoti class, aur **dono** `equals` aur `hashCode` tumhare likhe hue, jaise hamare reference me. Agar `hashCode` bhool gaye, to Java object ki identity use karta hai: same numbers wale 2 alag `Seg` objects lagbhag kabhi same bucket me nahi girte, to `getOrDefault` pichhli copy kabhi nahi dhoondhta, aur jawab aksar 0 aata hai. Ye ek classic, chupchaap bug hai.
- Java 16+ ka `record Seg(long a, long b)`, jo `equals` aur `hashCode` tumhare liye likhta hai.
- `"1,2,4,6"` jaisi `String` key: aasaan, par har key 47 characters tak ki nayi string hai, jise banana, hash karna aur store karna padta hai.
- Objects se bacho: pairs ko 2 `long[]` arrays me rakho, `(a, b)` se ek index sort karo, aur runs gino.

Inme se har ek (aakhri ko chhod kar) 10^5 entries ke liye objects banata hai. `HashMap<Seg, Integer>` me count ki boxing, `Integer`, har update par 1 aur object jodti hai. 10^5 entries par ye theek hai; 10^7 par nahi, aur tab primitive arrays ka sort jeet ta hai.

**Python.** Tuple `((x1, y1), (x2, y2))` hashable hai aur value se compare hota hai, to `dict` ya `Counter` seedha kaam karta hai. Python ka tuple hash elements ko mix karta hai, aur uske integers kabhi overflow nahi hote.

**JavaScript.** `Map` object keys ko identity se compare karta hai, bina `equals` wale Java ki tarah, to key ke roop me `[p, q]` kabhi match nahi karta. Aur numeric codes `4 · 10^18` tak jaate hain, 2^53 ke upar, jahan numbers exact rehna band kar dete hain. Separators wali string key use karo.

Inme se pehle kis par haath daalo? 10^5 ya 10^6 entries tak ke contest ke liye, C++ aur Java me **normalised keys ko sort karna** sabse safe default hai. Isme attack karne ko koi hash nahi, Java me primitive arrays sort karo to koi objects nahi, aur iski keemat, `n log n` comparisons, 10^5 entries ke liye lagbhag 1.7 · 10^6 hai. Sort ke baad barabar keys paas-paas baithti hain, to 1 pass length `c` ke har run ko dhoondhta hai aur `c · (c - 1) / 2` jodta hai. C reference theek yahi karta hai. Accche hash wala hash map bade inputs par thoda tez hai aur online, entry dar entry, jawab dene deta hai, jo sorting nahi kar sakti. `std::map` beech me hai: guaranteed `O(log n)`, sorted keys, par har entry ki zyada memory aur dheeme constant factors. Galat choice wo hai jo sabse aaraamdeh lagti hai: khud banaye hash wala hash map jiske baare me tumne socha nahi.

Chalo check karte hain ki Example 1 par ginne ke 2 tareeke milte hain. Sorting runs deti hai `(0, 0)-(3, 0)` × 2, `(1, 2)-(4, 6)` × 3 aur `(2, 2)-(5, 5)` × 1, to `1 + 3 + 0 = 4`. Chalte-chalte ginne par, `(1, 2)-(4, 6)` ki 3 copies 0, 1 aur 2 jodti hain, `(0, 0)-(3, 0)` ki 2 copies 0 aur 1, aur aakhri gali 0: phir se 4. Chalte-chalte wale version ko formula kabhi nahi chahiye, jiska matlab ye bhi hai ki wo `c · (c - 1) / 2` ko 32 bits me nikaal kar kabhi galat nahi kar sakta.

Ab 4 jaal, har ek hamare tests me ek galat hal.

**Jaal 1: normalise na karna.** `(x1, y1, x2, y2)` ko jaisa likha hai waisa use karna. Example 1 4 ki jagah 1 print karta hai: sirf 2 ek jaisi `1 2 4 6` entries match karti hain. **Par ye galat jawab deta hai** har us test par jisme ulti copy hai, aur tests me aisi bahut hain.

**Jaal 2: symmetric key.** Ye chaalaak hai, isiliye khatarnaak. "Mujhe aisi key chahiye jo disha ki parwaah na kare. `p + q` ko `p` aur `q` ke order ki parwaah nahi! Swap ki zaroorat hi nahi." C++ me:

```cpp
long long key = p + q;   // p, q are the 2 endpoint codes
pairs += cnt[key];
cnt[key]++;
```

Ye ulta karna bilkul sahi sambhaalta hai, aur Example 1 pass karta hai. **Par ye galat jawab deta hai!** Example 2 par ye 3 print karta hai. Square ke 2 diagonals ka `p + q` barabar hai, kyunki `code` linear hai: `code(0, 0) + code(2, 2)` aur `code(0, 2) + code(2, 0)` dono `2 · code(1, 1)` ke barabar hain. Aam taur par, same midpoint wali koi bhi 2 galiyan same `p + q` paati hain. `p ^ q` aur `p * q` ki bhi yahi kamzori hai: 2 numbers ka symmetric function jaankari phenk deta hai, aur 1 number se 2 numbers wapas nahi milte. Fix swap hai: pehle normalise karo, phir dono numbers rakho.

**Aisa kyun hota hai?** Key **injective** honi chahiye: alag galiyan, alag keys. `p + q` 2 numbers ko 1 me badalta hai, to sirf ginti se hi, kai alag pairs `(p, q)` ko ek jod share karna padega. Ye wahi ginti wala tark hai jo "Input ke baare me sawaal" me tha: galiyan bahut zyada, values bahut kam.

**Jaal 3: 4 numbers ko 1 64-bit number me pack karna.** Jaise `((long long)x1 << 48) ^ ((long long)y1 << 32) ^ ...`, ya chhote `W` ke saath `x1 * W^3 + y1 * W^2 + ...`. Har coordinate ko 31 bits chahiye, 4 coordinates ko 124 bits, aur 64 bits unhe nahi rakh sakte. Aisi key kuch inputs par takraati hai, formula chahe jo ho. Ye sirf tab safe hai jab coordinates chhote hon: `|coordinate| ≤ 10^4` ke saath, `0..2 · 10^4` ki 4 shifted values `(2 · 10^4 + 1)^4 ≈ 1.6 · 10^17` me fit hoti hain, 2^63 se neeche. Pack karne se pehle ye bound check hamesha karo.

**Jaal 4: total 32 bits me.** Java me:

```java
int pairs = 0;
...
pairs += c;
```

1 gali ki 70000 copies ke saath sahi jawab `70000 · 69999 / 2 = 2449965000` hai. `int` `2147483647` tak rakhta hai, to total ghoom kar negative number ban jaata hai. Java ka `int` overflow defined wrap hai, to program bina kisi error ke ek galat negative number print karta hai. C++ me signed overflow undefined behaviour hai, jo aur bura hai. Pairs ki kisi bhi ginti ke liye `long` / `long long` use karo.

**Contest me inhe pehle se kaise dekhein:** jab bhi jo cheezein gin rahe ho wo "kisi symmetry tak same" hon, pehle normal form likho. Jab bhi key me 1 se zyada number ho, jitne bits chahiye gino aur 64 se compare karo. Jab bhi pairs gino, `n^2 / 2` ka andaaza lagao aur type chuno.

**C++: pair-keyed hash map me normalised endpoint codes.**

```cpp
const long long OFF = 1000000000LL, W = 2000000001LL;
unordered_map<pair<long long, long long>, int, PairHash> cnt;
cnt.reserve(2 * n + 1);
long long pairs = 0;
for (int i = 0; i < n; i++) {
    long long x1, y1, x2, y2;
    cin >> x1 >> y1 >> x2 >> y2;
    long long p = (x1 + OFF) * W + (y1 + OFF);
    long long q = (x2 + OFF) * W + (y2 + OFF);
    if (q < p) swap(p, q);
    int& c = cnt[{p, q}];
    pairs += c;
    c++;
}
cout << pairs << "\n";
```

`int& c = cnt[{p, q}]` 1 lookup me count dhoondhta hai (pehli baar use 0 par banata hai), aur reference hume use jodne aur phir badhaane deta hai bina dobara dhoondhe.

**Java: wahi, ek chhoti key class ke saath.**

```java
final long OFF = 1000000000L, W = 2000000001L;
HashMap<Seg, Integer> cnt = new HashMap<>(2 * n + 1);
long pairs = 0;
for (int i = 0; i < n; i++) {
    long x1 = in.nextLong(), y1 = in.nextLong(), x2 = in.nextLong(), y2 = in.nextLong();
    long p = (x1 + OFF) * W + (y1 + OFF);
    long q = (x2 + OFF) * W + (y2 + OFF);
    if (q < p) { long t = p; p = q; q = t; }
    Seg key = new Seg(p, q);
    int c = cnt.getOrDefault(key, 0);
    pairs += c;
    cnt.put(key, c + 1);
}
System.out.println(pairs);
```

`Seg` `a` aur `b` rakhta hai, uska `equals` dono compare karta hai, aur `hashCode` dono ko 1 `int` me mix karta hai. `int c = ...` count ko unbox karta hai, to `same-count-registers` wala `Integer` cache yahan kaat nahi sakta.

**Ye sahi kyun hai?** Normalise karna gali aur uske ulte ko same `(p, q)` par le jaata hai, aur kyunki `code` injective hai aur order bachaata hai, 2 entries ko same `(p, q)` theek tab milta hai jab wo same gali batati hain. Jab ek entry process hoti hai, `cnt[(p, q)]` usi gali ki pichhli entries ki ginti hai, jinme se har ek uske saath theek 1 pair banati hai. Saari entries par jodne se har pair `i < j` theek ek baar gina jaata hai, `j` par.

## Code likho

Sanity checks:

- Kya har entry normalise hui hai taaki chhota endpoint pehle aaye, pehle `x` compare karke, phir `y`?
- Kya key saare 4 numbers rakhti hai (2 codes, tuple, ya separators wali string), aur kabhi jod, XOR ya saare 4 ka 64-bit pack nahi?
- C++ me, kya pair key ka hash hai? Java me, kya key class me dono `equals` aur `hashCode` hain?
- Kya count badhaane se **pehle** joda jaata hai, taaki koi entry khud se pair na bane?
- Kya total 64-bit hai?

[[code-tabs]]

Python key ke roop me 2 points ka tuple use karta hai. C++ splitmix64 pair hash wale `unordered_map` me 2 endpoint codes use karta hai. Java `Seg` class use karta hai. C ke paas hash map nahi hai, to wo normalised `(p, q)` pairs sort karta hai aur `c` barabar keys ke har run ke liye `c · (c - 1) / 2` jodta hai. JavaScript 4 normalised coordinates se string key banata hai; uska total, zyada se zyada lagbhag `5 · 10^9`, 2^53 se bahut neeche hai, to ek seedha number use exactly rakhta hai.

## Jaancho aur seekho

Chalo Example 1 par code chalaate hain aur normal forms aur pairs ki chalti ginti dekhte hain.

[[visual:lanes-dry-run]]

Entries 2 aur 5 ulti ki jaati hain. Gali `(1, 2)-(4, 6)` apni 3 copies aate hue 0, 1 aur 2 pairs jodti hai; gali `(0, 0)-(3, 0)` 0 aur 1 jodti hai; aakhri gali 0 jodti hai. Total 4 hai.

**Time complexity:** hash map ke saath expected O(n), `std::map` ya sorting ke saath O(n log n). `n = 10^5` ke liye ye lagbhag 10^5 map operations hain, brute force ke 5 · 10^9 comparisons ke saamne.

**Space complexity:** map ya sorted array ke liye O(n).

Dilchasp observations:

- **Normalise karo, phir gino.** Har "unordered" cheez aam ban jaati hai jab tum uske liye 1 form chun lo.
- **4 coordinates ki key ko 124 bits chahiye.** 1 64-bit number use nahi rakh sakta; 2 rakh sakte hain.
- **Order bachaane wala endpoint code normalise karna muft bana deta hai.** 2 coordinates ki jagah 2 codes compare karo.
- **Symmetric key jaankari khone wali key hai.** `p + q` aur `p ^ q` disha ko ignore karte hain, aur ye bhi ki tumhare paas kaun se 2 points the.
- **Chalte-chalte ginna doosra pass bachaata hai** aur har group ke liye apne aap `c · (c - 1) / 2` jod deta hai.

Humne kaise test kiya:

- Brute force ne, bina kisi key ke, har chhota test check kiya.
- Wo tests jahan dohraayi copies ulti hain, chhoote normalisation ko pakadte hain.
- Same endpoint jod wali alag galiyon ke groups se bane tests, jaise square ke 2 diagonals, symmetric key `p + q` ko pakadte hain.
- 1 gali ki 65537, 70000 aur 10^5 copies wale tests jawab ko `2^31 - 1` ke paar le jaate hain aur `int` total pakadte hain. 65537 copies `2147516416` deti hain, `int` limit se theek upar.
- `n = 10^5` wale tests O(n^2) loop ko yahan lagbhag 15 seconds lagwaate hain.
- `±10^9` coordinates wale tests check karte hain ki har code fit hota hai.
- Jahan har gali alag hai wo test check karta hai ki jawab 0 print hota hai.

Aam galtiyan:

- Chhota endpoint pehle rakhe bina entry ko jaisa likha hai waisa use karna.
- Endpoints ko sirf `x` se compare karna, to `(1, 5)` aur `(1, 3)` order me nahi aate.
- Symmetric key: `p + q`, `p ^ q`, `p * q`, ya 4 coordinates ka jod.
- 31 bits ke 4 coordinates ko 1 `long long` me pack karna.
- Java me bina `hashCode` ki key class, ya `HashMap<long[], Integer>` (arrays bhi identity se compare hote hain).
- JavaScript me `Map` key ke roop me array.
- Count jodne se pehle badhaana, jo har entry ko khud ke saath pair gin leta hai.
- `int` total.

Related problems: S4 hashing patterns ki `matching-domino-pairs` 2 chhote numbers ke saath wahi normalise-aur-gino idea hai; is chapter ki `grid-point-key-lookup` wo 1-point code banaati hai jo humne yahan use kiya; `same-count-registers` Java `Integer` jaal dikhati hai.

Interview follow-ups:

- **Agar gali ke endpoints alag par collinear tareeke se bhi diye ja sakein, jaise `(0, 0)-(2, 2)` aur `(0, 0)-(1, 1)-(2, 2)`?** Tab pehle tumhe segment ka points ke set ki tarah canonical description chahiye, jo geometry ka sawaal hai; ginti wala hissa wahi rehta hai.
- **Agar barabar ki jagah parallel galiyon ke pairs ginne hon to?** Key disha `(dx, dy)` ban jaati hai jise `gcd(|dx|, |dy|)` se bhaag diya ho aur sign me normalise kiya ho. Alag normal form, wahi ginti.
- **Agar data memory me hash map ke liye bahut bada ho to?** Normalised keys ko disk par ya tukdon me sort karo, aur runs gino; sorting ko hash ki zaroorat hi nahi.
- **Agar tests dushman hon to?** `std::map`, sorting, ya random offset wala hash use karo, apni key ka predictable hash kabhi nahi, aur `p ^ q` kabhi nahi.
- **Agar 3D segments, 6 coordinates?** 64 bits ke 3 codes, ya tuple; tareeka nahi badalta.

**Revision card:** normalise (chhota endpoint pehle); key = `(code(start), code(end))` jahan `code = (x + 10^9) · (2 · 10^9 + 1) + (y + 10^9)`; pair-hashed map ya sort se gino; count jodo, phir badhao; 64-bit total. Jaal: normalise na karna, `p + q` keys, 4 numbers ka 64-bit packing, `int` total, bina `hashCode` ki Java key.

**1 normal form chuno, key ko jitne numbers chahiye sab rakho, aur key par bharosa karne se pehle bits gino: jaankari khone wali key kisi na kisi ke test par hamesha takraati hai.**
