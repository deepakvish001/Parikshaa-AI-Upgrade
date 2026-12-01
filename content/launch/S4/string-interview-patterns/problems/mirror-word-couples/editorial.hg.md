## Samasya

**`n` words diye hain (kuch empty ho sakte hain). Un ordered pairs `(i, j)` ko gino jinme `i ≠ j` hai aur juda hua word `w_i + w_j` palindrome hai: dono siron se same padha jaata hai. Words har line me 1 aate hain, aur empty line empty word hai.**

```
Input:
5
ram
mar
a
ma
ra

Output:
6
```

6 mirror boards `ram + mar = rammar`, `mar + ram = marram`, `ma + ram = maram`, `ra + mar = ramar`, `a + ma = ama` aur `a + ra = ara` hain. Strip `a` sirf khud ke saath `aa` deti, aur strip kabhi khud ke saath pair nahi banti.

## Samasya samjho

Seedha code par mat koodo. Ye chapter ki aakhri problem hai, aur ye isi chapter ke 3 ideas jodti hai: lines padhna jahan empty line ka bhi matlab hai, word se uski ginti ka hash map, aur palindromes. Koi bhi idea sochne se pehle, theek se tay karte hain ki kya gina jaata hai.

- **Pair ordered hai.** `(ram, mar)` aur `(mar, ram)` 2 alag boards hain. Yahan dono mirror boards hain, isliye 2 jodte hain. `(ma, ram)` ke liye sirf 1 order chalta hai: `maram` mirror board hai, `ramma` nahi.
- **`i ≠ j`, par words barabar ho sakte hain.** 3 strips jin sab par `pop` hai `3 · 2 = 6` ordered pairs deti hain, aur saare 6 ginte hain. Par akeli strip `a` kabhi khud ke saath pair nahi banti, chahe `aa` mirror board hota.
- **Word empty ho sakta hai.** Mirror word `x` ke bagal me khaali strip `x` hi deti hai, dono order me. 2 khaali strips 0 letters ka board deti hain, jo dono taraf same padha jaata hai, isliye ginta hai.
- **2 words ki lambai alag ho sakti hai.** `ma + ram` me left wala word chhota hai; `dal + ad` me left wala word lamba hai. Dono mirror boards hain.

> **Note:** Interview me code se pehle 3 baatein tay karo: "ordered ya unordered pairs?", "kya word khud ke saath pair bana sakta hai?", aur "kya word empty ho sakta hai?". Har jawab ginti badal deta hai. Words `a` aur `a` ke liye, alag strips ke ordered pairs 2 dete hain, unordered 1, aur strip ko khud ke saath allow karo to 4. Chhota case zor se bolo aur interviewer ko chunne do.

Hal ka dhaancha, use jaanne se pehle:

```
read n and n lines -> count ordered pairs (i, j), i != j, with w_i + w_j a palindrome -> print the count
```

### Input ke baare me sawaal

- Kitne words? **1 se `2 · 10^5` tak.** To saare ordered pairs lagbhag `4 · 10^10` tak hain: ek ek karke try karne ke liye bahut zyada.
- Word kitna lamba hai? **0 se 200 letters, aur saare words milakar zyada se zyada `2 · 10^5` letters.** To lagbhag (kul letters) · 200 ka kaam theek hai, par (pairs ki ginti) · kuch bhi nahi.
- Words kaise diye hain? **Har line me 1, aur empty line ek empty word hai.** Isi se tay hota hai ki kaise padhein. `cin >> w`, `Scanner.next()`, `split()` aur har token reader empty lines chhod dete hain, to khaali strips chupchaap gayab ho jaati hain. Hume **lines** padhni hain.
- Kaun se characters? **Sirf `a` se `z`.** Word ke andar spaces nahi, to ek line theek 1 word hai.

### Output ke baare me sawaal

- Kya print hota hai? **1 integer: ordered pairs ki ginti.**
- Ye kitni badi ho sakti hai? Agar saare `2 · 10^5` words `a` hain, to har ordered pair chalta hai: `2 · 10^5 · (2 · 10^5 - 1) = 39999800000`. Ye `2^31 - 1 = 2147483647` se bahut upar hai. **`long long` ya `long` use karo.** Yahi tab hota hai jab saare words empty hon.
- Ye 0 kab hai? Jab koi juda pair ulta padhne par same na ho, jaise jab `n = 1` ho, ya `ab` aur `ab` ke liye.

Ab hum kaam jaante hain. Chalo hal dhoondhte hain.

## Hal tak pahuncho

Kuch inputs haath se solve karte hain. Neeche ka har idea inhi par test hoga.

**Example 1:** Sample 1, `ram, mar, a, ma, ra` → `6`.

**Kyun ye example?** Isme saari 3 kism ke couples hain: barabar lambai (`ram + mar`), right me lamba word (`ma + ram`) aur ek word jo khud mirror word hai (`a`), jo khud ke saath pair nahi banana chahiye.

**Example 2:** Sample 2, `dal, lad, ad, (blank), a` → `6`.

**Kyun ye example?** Input ki line 5 empty hai: strip 4 khaali hai. Khaali strip `a` ke saath 2 couples banati hai. Isme left me lamba word bhi hai: `dal + ad = dalad`.

**Example 3:** Sample 3, `pop, pop, pop` → `6`.

**Kyun ye example?** Alag strips par barabar words. Alag strips ka har ordered pair ginta hai: 6. Jo hal word ko khud ke saath ginta hai wo 9 print karta hai.

**Example 4:** `aab, aa` → `1`.

**Kyun ye example?** `aab + aa = aabaa` mirror board hai, par `aa + aab = aaaab` nahi. Left wala word lamba hai, aur uska end `b` board ka beech hai.

**Example 5:** `baa, aa` → `1`.

**Kyun ye example?** Example 4 ka mirror case: `aa + baa = aabaa`. Ab right wala word lamba hai, aur uski shuruaat `b` beech hai.

1 couple ko dhyaan se dekhte hain, `dal + ad = dalad`. Board me 5 letters hain. Ise dono siron se ek saath padho: aakhri 2 letters right wala word hain, `ad`. Pehle 2 letters ko unka mirror hona chahiye, to unhe `da` hona chahiye, jo `reverse(ad)` hai. Aur wo `dal` ke pehle 2 letters hain. Beech me jo bacha wo `l` hai, `dal` ka baaki hissa, aur mirror board ka beech khud mirror word hona chahiye.

To lambe left word `w` aur chhote right word `v` ke liye, mirror board ko theek 2 cheezein chahiye:

1. `w` `reverse(v)` se shuru hota hai.
2. Un letters ke baad `w` ka baaki hissa mirror word hai.

Ise Example 4 par check karo: `w = aab`, `v = aa`. `reverse(v) = aa`, aur `aab` `aa` se shuru hota hai. Baaki `b` hai, ek mirror word. To `aab + aa` mirror board hai. Aur barabar lambai ke saath, `ram + mar`: `reverse(mar) = ram`, to `ram` usse shuru hota hai, aur baaki empty hai, jo mirror word hai. To niyam barabar lambai ko bhi cover karta hai.

Doosri taraf bhi aise hi kaam karta hai. Lambe right word `w` aur chhote left word `v` ke liye, jaise `ma + ram = maram`: `w` ko `reverse(v)` par **khatam** hona chahiye, aur un letters se pehle `w` ka **aage** ka hissa mirror word hona chahiye. Yahan `ram` `am = reverse(ma)` par khatam hota hai, aur aage ka hissa `r` hai, ek mirror word.

### Niyam bilkul sahi kyun hai

Niyam 1 example se aaya, to lambe left word `w` aur right word `v` ke liye, jahan `|v| ≤ |w|`, ise dono dishaon me check karte hain. `w = x + rest` likho, jahan `x` `w` ke pehle `|v|` letters hain.

**Agar niyam sach hai, to board mirror board hai.** Maan lo `x = reverse(v)` aur `rest` mirror word hai. Board `x + rest + v = reverse(v) + rest + v` hai. Poore board ko ulta karo: jude hue text ka ulta, ulte hisson ko ulte order me jodna hai, to hume `reverse(v) + reverse(rest) + reverse(reverse(v))` milta hai, jo phir se `reverse(v) + rest + v` hai, kyunki `rest` ulta padhne par same hai. Board apne ulte ke barabar hai.

**Agar board mirror board hai, to niyam sach hai.** Board `w + v` me `|w| + |v|` letters hain. Uske aakhri `|v|` letters `v` hain, aur pehle `|v|` letters `x` hain. Mirror board me pehle `|v|` letters aakhri `|v|` letters ka ulta hote hain, to `x = reverse(v)`. Board se ye 2 sire hatao: jo bachta hai wo `rest` hai, aur mirror word ke dono siron se barabar letters kaatne par mirror word hi bachta hai. To `rest` mirror word hai.

To niyam andaaza nahi: ye ek exact test hai. `w` ke har cut ke liye test hai "kya `rest` mirror word hai?" plus "kya `reverse(x)` word wali koi strip hai?", aur map doosre hisse ka jawab ginti ke saath deta hai. Yahi 2 taraf ka argument lambe right word ke liye bhi chalta hai, `rest` ki jagah "aage ka hissa" lekar.

Observations:

- **Chhota word lambe word ke andar mirror hota hai.** Lamba word chhote word ke ulte se shuru (ya khatam) hona chahiye.
- **Lambe word ka bacha hua hissa mirror word hona chahiye,** kyunki wo board ka beech hai.
- **Ek word ko shuruaat aur end me kaatne ke zyada se zyada 201 tareeke hain,** har cut position ke liye ek, 0 se uski lambai tak. Har cut zyada se zyada 1 possible partner word deta hai.
- **Partner ek poora word hai,** to "kitni strips par theek yahi word hai?" 1 hash map lookup hai.

### Galat mod: sirf ulte jodiwale

Is module me pehle problem `mirror-word-pairs` ne wo pairs gine the jahan 1 word doosre ka ulta hai. Use dobara use karna lalchata hai: words ko map me daalo, aur har `w` ke liye `reverse(w)` ki ginti jodo.

Ise Example 1 par chalao. `ram` `mar` paata hai, `mar` `ram` paata hai: 2 couples. Akela `a` `a` paata hai, yaani khud ko, jise hum chhod dete hain. Idea **2 print karta hai. Par ye galat jawab hai!** Ye `maram`, `ramar`, `ama` aur `ara` chhod deta hai, jahan 2 words ki lambai alag hai. Jawab 6 hai.

**Seekh: barabar lambai sirf 1 case hai.** Mirror board ka beech lambe word ke andar ho sakta hai. Ulte jodiwale ka lookup lambe word ke bilkul end wala cut hai; hume har cut chahiye.

### Doosra galat mod: words ko tokens ki tarah padhna

`n` aur phir `n` words ko `cin >> w`, `in.next()` ya `split()` se padhna ek aadat hai. Ye aadat Example 2 par chalao. Input lines `5`, `dal`, `lad`, `ad`, ek empty line, aur `a` hain. Token reader sirf 5 tokens `5 dal lad ad a` dekhta hai, to 4 words padhta hai, aur khaali strip chali jaati hai. Ye `dallad`, `laddal`, `dalad` aur `ada` dhoondhta hai, aur **4 print karta hai. Par ye galat jawab hai!** `a` ke saath khaali strip, dono order me, 2 aur jodti hai: 6.

**Seekh: jab empty line data hai, to lines padho.** Yahan har reference pehli line `n` ki tarah padhta hai, phir theek `n` aur lines, aur empty line ko empty word maanta hai. C++ me ye `getline` hai, Java me `BufferedReader.readLine()`, Python me `read().split("\n")` (`split()` nahi).

### Teesra galat mod: `int` counter

Jis test me har word `a` hai uski ginti `39999800000` hai. `int` me ye wrap ho jaati hai aur `1345094336` aati hai, ek galat number jo masoom dikhta hai. **Seekh: type chunne se pehle sabse bade jawab wala input dhoondho.** Yahan wo "har pair chalta hai" hai, `n (n - 1)`.

### Brute force

Sabse seedha sahi idea: har ordered pair try karo, 2 words jodo aur check karo.

```
total = 0
for i = 0 .. n - 1:
    for j = 0 .. n - 1:
        if i != j and w_i + w_j reads the same backwards:
            total += 1
print total
```

Ye saaf sahi hai: alag strips ka har ordered pair ek baar check hota hai. Hum bina jode bhi check kar sakte hain, 2 pointers se jo 2 words par aise chalte hain jaise wo 1 hon.

Ye kitna slow hai? `n = 2 · 10^5` ke liye lagbhag `4 · 10^10` ordered pairs hain. Agar har check 1 letter ke baad ruk bhi jaaye, to `10^9` steps per second par ye 40 seconds hai. Hamara C++ version `2 · 10^5` chhote words wale tests par 1-second limit se bahut aage chalta hai.

To 1 pair check karna sasta hai, par pairs bahut zyada hain. Hume pairs dekhna band karke har word ko ek baar dekhna hai, aur map se poochhna hai ki uske partners kaun hain.

### Optimal

Haath wale run se, har couple me ek lamba word (ya 2 barabar lambai) aur ek chhota word hai, aur lamba word chhote ka ulta "rakhta" hai. To **lambe word ko apne partners dhoondhne do**.

**Case 1: `w` left me, partner `v` `w` se lamba nahi.** `w` ko `k` letters ke baad kaato, `k = 0, 1, ..., |w|` ke liye: `w = x + rest`, jahan `x = w[0..k-1]`. Agar `rest` mirror word hai, to har strip jiska word `reverse(x)` ke barabar hai right me partner hai: `w + reverse(x) = x + rest + reverse(x)`, ek mirror board. `count[reverse(x)]` jodo.

**Case 2: `w` right me, partner `v` `w` se sach me chhota.** `w` ko `m` letters ke baad kaato, `m = 1, 2, ..., |w|` ke liye: `w = head + y`. Agar `head` mirror word hai, to har strip jiska word `reverse(y)` ke barabar hai left me partner hai: `reverse(y) + head + y`, ek mirror board. `count[reverse(y)]` jodo.

**Phir self-pairs hatao.** Case 1 me cut `k = |w|` `rest` empty aur partner `reverse(w)` deta hai. Agar `w` mirror word hai, to `reverse(w) = w`, aur map ki ginti me yahi strip shaamil hai. To har us `w` ke liye jo mirror word hai, 1 ghatao.

Ye har ordered couple **theek ek baar** kyun ginta hai? Koi bhi couple `(i, j)` lo, left me `A = w_i` aur right me `B = w_j`.

- Agar `|B| ≤ |A|`, to `A` `reverse(B)` se shuru hota hai aur baaki mirror word hai (ye humne haath se dikhaya). To jab loop `A` ko sambhalta hai, `k = |B|` wala case 1 `count[B]` jodta hai, jisme strip `j` shaamil hai. Case 1 me `A` ka koi aur cut `B` nahi de sakta, kyunki cut `k` ke partner me theek `k` letters hain. `A` ka case 2 sirf wo boards ginta hai jahan `A` right me hai, to ye nahi. `B` ka case 2 sirf `B` se sach me chhote partners ginta hai, aur `A` chhota nahi. To couple ek baar ginta hai.
- Agar `|A| < |B|`, to `B` `reverse(A)` par khatam hota hai aur uska `|B| - |A| ≥ 1` letters ka aage ka hissa mirror word hai. Jab loop `B` ko sambhalta hai, `m = |B| - |A|` wala case 2 `count[A]` jodta hai, jisme strip `i` shaamil hai. `A` ka case 1 sirf `A` se lambe nahi partners ginta hai, to `B` nahi. To phir ek baar.

**Case 2 `m = 1` se kyun shuru hota hai, `m = 0` se nahi?** Cut `m = 0` `w` ki barabar lambai ka partner dhoondhega, `reverse(w)`, left me rakha hua. Par barabar lambai case 1 me pehle hi gin li gayi hai, couple ke doosre word ne. `m = 0` se shuru karna har barabar lambai wala couple do baar ginta hai: Example 1 par ye 6 ki jagah 8 print karta hai.

**Self-pair hi akela zyada ginti kyun hai?** Case 1 me strip `i` ke barabar partner me `|w|` letters hone chahiye, to sirf cut `k = |w|` use de sakta hai, aur sirf jab `reverse(w) = w`. Case 2 me har partner `w` se sach me chhota hai, to wo kabhi strip `i` nahi. Isliye hum har mirror word ke liye theek 1 ghatate hain, aur baakiyon ke liye kuch nahi.

**Aur empty word?** Maan lo `w` empty hai. Case 1 me 1 cut hai, `k = 0`: `rest` empty hai, ek mirror word, aur partner `reverse("") = ""` hai. To har khaali strip har khaali strip ko ginti hai, khud ko bhi, aur empty word mirror word hai, to hum 1 ghatate hain. Case 2 me koi cut hi nahi. Khaali strip aur non-empty mirror word `x` ka couple `x` dhoondhta hai: `k = 0` wala case 1 (`rest = x`, partner empty) `x + blank` deta hai, aur `m = |x|` wala case 2 (`head = x`, partner `reverse("")`, empty) `blank + x` deta hai. Koi special code nahi chahiye, bas empty word map me hona chahiye.

Example 1 chalate hain, `ram, mar, a, ma, ra`. Map `{ram: 1, mar: 1, a: 1, ma: 1, ra: 1}` hai. Har word ke liye sirf wo cuts likhte hain jinka mirror-word test pass hota hai aur jinka partner map me hai.

| word | case aur cut | mirror hissa | partner | ginti | total |
|---|---|---|---|---|---|
| `ram` | case 1, `k = 3` | rest = empty | `mar` | 1 | 1 |
| `ram` | case 2, `m = 1` | head = `r` | `ma` | 1 | 2 |
| `mar` | case 1, `k = 3` | rest = empty | `ram` | 1 | 3 |
| `mar` | case 2, `m = 1` | head = `m` | `ra` | 1 | 4 |
| `a` | case 1, `k = 1` | rest = empty | `a` | 1 | 5 |
| `a` | khud mirror word | - | - | -1 | 4 |
| `ma` | case 2, `m = 1` | head = `m` | `a` | 1 | 5 |
| `ra` | case 2, `m = 1` | head = `r` | `a` | 1 | 6 |

Kuch cuts mirror test pass karte hain par koi partner nahi paate: `ram` ke `k = 2` me `rest = m` hai aur use partner `ar` chahiye, jo koi strip nahi. `a` ke `k = 0` ko empty word chahiye, jo is test me koi strip nahi. Total 6 hai.

Ab Example 2, `dal, lad, ad, (blank), a`, chhote me. `dal`: case 1 `k = 2` (rest `l`) `ad` paata hai → 1; `k = 3` `lad` paata hai → 2. `lad`: case 1 `k = 3` `dal` paata hai → 3. `ad`: case 1 `k = 1` (rest `d`) `a` paata hai → 4. Khaali word: case 1 `k = 0` khaali word, yaani khud ko, paata hai → 5, phir 1 ghatao → 4. `a`: case 1 `k = 0` (rest `a`) khaali word paata hai → 5; `k = 1` `a`, khud ko, paata hai → 6; case 2 `m = 1` (head `a`) khaali word paata hai → 7; khud ke liye 1 ghatao → 6. Jawab 6 hai.

Aur Example 3, `pop` 3 baar. Map `{pop: 3}` hai. Har `pop` case 1 `k = 3` se 3 jodta hai, phir 1 ghatata hai: har strip 2, kul 6. Baaki cuts ko `p` ya `op` jaise partners chahiye, jo strips nahi hain.

**Ye kitna kaam hai?** Lambai `L` ke word me case 1 me `L + 1` cuts aur case 2 me `L` cuts hain. Har cut ek mirror hissa check karta hai (`L` letters tak), aur jab pass ho, partner string banata hai (`L` letters tak) aur use lookup karta hai (`L` letters tak hash). To 1 word O(L^2) leta hai. Saare words par ye zyada se zyada (kul letters + `n`) · (sabse lamba word + 1) hai, sabse bure case me lagbhag `2 · 10^5 · 200 = 4 · 10^7` letter steps, plus map ke liye O(n). `n` `2 · 10^5` tak hone par ye C++ me 1 second ke kaafi andar hai.

**C++.**

```cpp
unordered_map<string, long long> count;
count.reserve(2 * n + 2);
for (const string &w : words) count[w]++;
long long total = 0;
for (int i = 0; i < n; i++) {
    const string &w = words[i];
    int L = w.size();
    string back(w.rbegin(), w.rend());
    for (int k = 0; k <= L; k++) {
        if (is_mirror(w, k, L - 1)) {
            auto it = count.find(back.substr(L - k));
            if (it != count.end()) total += it->second;
        }
    }
    for (int m = 1; m <= L; m++) {
        if (is_mirror(w, 0, m - 1)) {
            auto it = count.find(back.substr(0, L - m));
            if (it != count.end()) total += it->second;
        }
    }
    if (w == back) total -= 1;
}
cout << total << '\n';
```

`back` ulta kiya hua `w` hai, har word ke liye ek baar bana. Shuruaat `w[0..k-1]` ka ulta `back` ka **end** hai, `back.substr(L - k)`; end `w[m..L-1]` ka ulta `back` ki **shuruaat** hai, `back.substr(0, L - m)`. To loops ke andar hum kabhi koi tukda dobara ulta nahi karte. `is_mirror(w, a, b)` `a` aur `b` se 2 pointers ek doosre ki taraf chalata hai, aur `a > b` hone par, yaani empty hissa, turant true deta hai. Hum `find` use karte hain, `count[key]` nahi, kyunki missing key par `count[key]` use 0 ke saath daal deta.

**Java.**

```java
HashMap<String, Long> count = new HashMap<>(4 * n + 4);
for (String w : words) count.merge(w, 1L, Long::sum);
long total = 0;
for (int i = 0; i < n; i++) {
    String w = words[i];
    int L = w.length();
    String back = new StringBuilder(w).reverse().toString();
    for (int k = 0; k <= L; k++) {
        if (isMirror(w, k, L - 1)) {
            Long c = count.get(back.substring(L - k));
            if (c != null) total += c;
        }
    }
    for (int m = 1; m <= L; m++) {
        if (isMirror(w, 0, m - 1)) {
            Long c = count.get(back.substring(0, L - m));
            if (c != null) total += c;
        }
    }
    if (w.equals(back)) total -= 1;
}
System.out.println(total);
```

Wahi program. `merge(w, 1L, Long::sum)` `w` ki ginti me 1 jodta hai, aur `w` naya ho to 1 se shuru karta hai. Words ko `equals` se compare karo, kabhi `==` se nahi: `==` poochhta hai ki kya 2 `String` objects ek hi object hain, aur letters match hone par bhi `w == back` false hota hai.

### Trie kyun nahi?

Ek aur mashhoor tareeka saare ulte words ko trie me daalta hai aur har word ko usme neeche chalata hai. Ye wahi O(total · L) seema tak pahunchta hai, par isme node structure chahiye, "yahan ek word khatam hota hai" aur "yahan se neeche ka baaki mirror word hai" ka saavdhaan hisaab, aur bahut zyada code. Hash map version sirf wahi use karta hai jo is module ne sikhaya: string se uski ginti ka map, aur har cut par 1 lookup. Zyada se zyada 200 letters ke words ke saath ye kaafi tez hai.

> **Note:** Is problem ka pattern hai "**bade object ko fix karo, uske thode se cuts gino, aur map se matching chhota object poochho**". Pairs bahut zyada hain, par har word ke sirf `L + 1` cuts hain, aur har cut theek 1 partner ka naam batata hai. Yahi chaal "aise pairs gino jinka jod ek property rakhta hai" wali kai problems solve karti hai: property ko "partner theek is string ke barabar hona chahiye" me badlo, phir hash map har cut par O(1) me partners gin leta hai.

**Complexity boxes.** Brute force O(n^2 · L) hai: lagbhag `4 · 10^10` pairs. Words ko sort karna madad nahi karta, kyunki word ka partner uske cuts par nirbhar hai, uske order par nahi. Cut-aur-lookup tareeka O((total + n) · L) hai, yahan zyada se zyada lagbhag `4 · 10^7` letter steps. Bahut lambe words ke saath har word ka O(L^2) maayne rakhega; follow-ups batate hain ki use kaise hatayein.

## Code likho

Agar 2 cases aur self-pair wala niyam saaf hai, to code chhota hai. Pehle sanity checks:

- Kya hum pehli line `n` ki tarah padhte hain aur phir theek `n` lines, empty lines ko empty words rakhte hue?
- Kya har word count map me hai, empty word bhi?
- Kya case 1 `k` ko 0 se `L` tak chalata hai, dono sire shaamil?
- Kya case 2 `m` ko 1 se `L` tak chalata hai, taaki barabar lambai do baar na gine?
- Kya hum har us word ke liye 1 ghatate hain jo khud mirror word hai, empty word samet?
- Kya total 64-bit integer hai?
- Kya akela `a`, 2 empty lines, aur `ab`, `ba` 0, 2 aur 2 dete hain?

**Lines padhna, har language me.** C++ me pehli line `getline` se padho aur `stoi` se badlo; `cin >> n` ko `getline` ke saath tab tak mat milao jab tak us pehli line ka baaki hissa skip na karo, warna pehla word empty aata hai. Phir `getline` `n` baar bulao. Agar file me Windows line ends hain, to word `'\r'` par khatam ho sakta hai; reference use hata deta hai. Java me `BufferedReader.readLine()` empty line ke liye `""` aur input khatam hone ke baad `null` deta hai; reference `null` ko `""` me badalta hai taaki missing aakhri khaali line bhi empty word gine. Python me `sys.stdin.read().split("\n")` empty lines ko empty strings ki tarah rakhta hai, jabki `split()` unhe gira deta. JavaScript me `split("\n")` yahi karta hai. C me 200 letters se bade buffer wala `fgets` 1 line padhta hai, aur reference `'\n'` kaat deta hai.

**Partner keys banana.** Har cut ke liye tukda dobara ulta karna extra kaam hai aur indices me galtiyon ko bulaata hai. `w` ko ek baar `back` me ulta karna aur phir `back` ki shuruaat ya end lena tez bhi hai aur check karne me aasaan bhi. 2 formulas ko `w = ram`, `back = mar` par test karo: `k = 3` ke liye `back.substr(0)` `mar` hai, `ram` ka ulta; `m = 1` ke liye `back.substr(0, 2)` `ma` hai, `am` ka ulta. Dono sahi hain.

**Mirror check.** `is_mirror(w, a, b)` ko `a > b` par true dena chahiye. Case 1 me `k = L` `a = L`, `b = L - 1` deta hai: empty rest, jo mirror word hai. Ise bhoolne se code har barabar lambai wala couple chhod deta hai.

**Brute force ke khilaaf test karo.** 2 letters par 0 se 5 lambai ke 12 tak random words wala stress loop, jinme kuch empty hon, saare galat mod kuch hi koshishon me pakad leta hai: ulte jodiwale ka shortcut, self-pair, barabar lambai ki double ginti, aur token reading (agar stress loop dono programs ko same text deta hai). Kam letters aur chhote words zaroori hain: 26 letters ke saath random words lagbhag kabhi couple nahi banate, aur har program 0 print karta hai.

Jab aisa loop double ginti pakadta hai to ye dikhata hai. Words `ab, ba` par brute force 2 print karta hai. Jis program ka case 2 `m = 0` se shuru hota hai wo 4 print karta hai: `ab` case 1 (`k = 2`) me `ba` paata hai aur case 2 (`m = 0`) me phir se, aur `ba` bhi yahi karta hai. Chhota input seedha loop bounds ki taraf ishaara karta hai.

**Time kahan jaata hai.** Cut method ke sabse slow tests wo nahi jinme bahut words hain, balki wo jinme lambe words hain aur lagbhag har cut pass hota hai. 200 letters ke 1000 words lo, saare `aaa...a`. Har word ka har cut mirror test pass karta hai, to har word 200 letters tak ke 401 checks karta hai, aur 200 letters tak ke 401 key banana aur lookups: bilkul sabse bure case me mote taur par `1000 · 401 · 400`, lagbhag `1.6 · 10^8` simple letter steps, aur asal me bahut kam, kyunki zyadatar mirror checks aur keys 200 se chhote hain. Ye phir bhi C++ me 1 second se kaafi kam me chalta hai, aur isi wajah se statement word ko 200 letters tak seemit karta hai. Bahut saare chhote words saste hain: 1 letter ke `2 · 10^5` words sirf lagbhag `6 · 10^5` cuts banate hain.

**C version kya alag karta hai.** C me hash map nahi hai, isliye C reference ek banata hai. Saare words 1 buffer me jaate hain; key ek pointer aur ek lambai hai. Table ka size 2 ki power hai jo kam se kam `2 (n + 1)` hai, to wo zyada se zyada aadha bhara hai, aur collisions agle slot par chal kar suljhaaye jaate hain. Partner lookup karne ke liye ye `back` ke ek tukde ke letters ko FNV se hash karta hai aur `memcmp` se compare karta hai. Lookup ke liye kuch copy nahi hota.

**Python version kya karta hai.** Python ke slices mirror check ko 1 line bana dete hain: `rest == rest[::-1]`. Ye tukda copy karta hai, par copy C me chalti hai aur words chhote hain. `dict` ginti deta hai, aur `partner in count` missing key se bachata hai. Python integers kabhi overflow nahi hote, to wahan 64-bit ki chinta hi nahi; sabse bade tests par ye ek second se kaafi kam me chalta hai.

[[code-tabs]]

Saare 5 versions lines padhte hain, words ko hash map me ginte hain, aur har word ke liye case 1 (`k = 0..L`) aur case 2 (`m = 1..L`) ka har cut try karte hain, phir har mirror word ke liye 1 ghatate hain. JavaScript version total ko normal number me rakhta hai, jo `2^53` tak ke integers exact rakhta hai, `4 · 10^10` se bahut upar.

## Jaancho aur seekho

Code ko Sample 1 par chalate hain. Har wo cut dikhta hai jo partner paata hai, aur wo 1 step jahan word ne khud ko paaya.

[[visual:strip-couples-dry-run]]

`ram` aur `mar` case 1 me ek doosre ko paate hain aur case 2 me ek chhota partner. Strip `a` case 1 me khud ko paati hai, aur agla step use wapas le leta hai. `ma` aur `ra` case 2 me apne left me `a` paate hain. Total 6 hai.

**Time complexity:** O((total + n) · L), jahan `L ≤ 200` sabse lamba word hai aur total saare words ke letters ki ginti hai. Lambai `L` ke har word ke `2L + 1` cuts hain, har ek par mirror check, key aur hash ke liye O(L) kaam. Limits par ye zyada se zyada lagbhag `4 · 10^7` letter steps hai, brute force ke lagbhag `4 · 10^10` pairs ke saamne.

**Space complexity:** words aur map ke liye O(total + n), jo zyada se zyada `n` alag words rakhta hai.

Dilchasp observations:

- **Lamba word tay karta hai.** Mirror board ka beech hamesha lambe word ke andar hota hai, to lamba word, apne thode se cuts ke saath, har partner dhoondh sakta hai.
- **Barabar lambai theek 1 case ki hai.** Unhe sirf case 1 me rakhna (cut `k = L`) hi ginti ko exact rakhta hai.
- **Empty word ko koi special code nahi chahiye.** Wo mirror word hai, uska akela cut `k = 0` hai, aur doosre use cuts `k = 0` aur `m = L` se paate hain.
- **Self-pair pehle se pata hai.** Sirf mirror word ka cut `k = L` strip ko khud paa sakta hai, to har mirror word par 1 ghatana use theek karta hai.
- **Jawab bahut bada ho sakta hai jabki kaam chhota.** Saare `a` lagbhag `4 · 10^10` couples dete hain, jo lagbhag `6 · 10^5` cuts me milte hain, kyunki 1 lookup poori ginti ek saath jodta hai.

Humne ise kaise test kiya:

- Brute force, har ordered pair try karke, ne har chhota test check kiya.
- Sample 1 aur 2 letters par chhote words wale kai random tests ulte jodiwale shortcut aur barabar lambai ki double ginti pakadte hain.
- `pop` 3 baar, `level` do baar, aur single-letter word wala har test self-pair pakadta hai.
- Sample 2, 2 ya 3 khaali strips, aur random tests jinme kuch words empty hain token reading pakadte hain.
- `a` ki `2 · 10^5` strips, aur `2 · 10^5` khaali strips, `39999800000` deti hain aur `int` total pakadti hain.
- `aab, aa` aur `baa, aa` check karte hain ki lamba word har taraf kaam karta hai.
- 200 letters ke 1000 words, saare barabar ya saare mirror words, har word ke O(L^2) ko uski limit tak dhakelte hain.
- `2 · 10^5` words wale tests O(n^2) brute force pakadte hain.

Aam galtiyan:

- Sirf ulte jodiwale ginna, aur alag lambai ke couples chhod dena.
- Tokens padhna, jisse khaali strips gayab ho jaati hain.
- Mirror word ka self-pair ghatana bhool jaana.
- Case 2 ko `m = 0` se shuru karna, jo barabar lambai wale couples do baar ginta hai.
- Total ko 32-bit `int` me rakhna.
- Aisa mirror check jo empty hisse ke liye false deta hai, jo har barabar lambai wala couple kho deta hai.
- C++ me `count[key]` se presence check karna, jo missing keys daal deta hai; Java me strings ko `==` se compare karna.

Is chapter ki related problems: `distinct-mirror-words` (1 string ke andar alag mirror words), `longest-mirror-chant` (centres ke aas paas expand karke sabse lamba mirror word), `front-letters-to-mirror` (pehle letter se shuru hone wala sabse lamba mirror word, wahi "aage ka hissa mirror word hai" wala test jo yahan case 2 me hai) aur `anagram-roll-call` (key se ginti ka hash map, kitne words use share karte hain).

Interview follow-ups:

- **Agar pairs unordered hon?** Seedha 2 se bhaag nahi de sakte. Barabar lambai wala couple hamesha dono order me chalta hai: tab `B = reverse(A)`, to `B + A` bhi mirror word hai. Alag lambai wala couple 1 order me chal sakta hai (`ma`, `ram`) ya dono me (`a`, `aa`). To unordered pairs ki ginti ordered ginti minus un pairs ki ginti hai jo dono taraf chalte hain, aur us doosre number ko apni alag ginti chahiye. Shuru karne se pehle poochho ki interviewer kaun si ginti chahta hai.
- **Agar ek word `2 · 10^5` letters lamba ho sake?** Tab har word ka O(L^2) bahut slow hai. O(L) me mark karo ki `w` ki kaun si shuruaat aur kaun se end mirror words hain (Manacher's algorithm se, ya `w` aur `back` ke hashes compare karke), aur har partner key ko `back` ke tukde ke rolling hash ki tarah O(1) me banao. Tab har word O(L) leta hai.
- **Agar couples print karne hon?** Har word ke liye un strips ki list rakho jin par wo hai, aur partner ki list ki har strip `j` ke liye `(i, j)` print karo. Output khud `4 · 10^10` lines ho sakta hai, to pehle limit poochho.
- **Agar ginti ki jagah sabse lamba mirror board chahiye?** Wahi cuts use karo. Partner paane wala har cut `|w| + |partner|` lambai ka board deta hai, to sabse bada rakho; mirror word ka cut `k = |w|` tab chhod do jab uski ginti 1 ho, kyunki tab akela partner strip khud hai.
- **Kya trie map ki jagah le sakta hai?** Haan: ulte words trie me daalo aur har word ko usme neeche chalao, har node par check karte hue ki word ka baaki hissa mirror word hai ya nahi. Ye zyada code ke saath wahi seema tak pahunchta hai.

**Revision card:** har word ko uski ginti se map karo; har `w` ke liye, case 1: cuts `k = 0..L`, agar `w[k..]` mirror word hai to `count[reverse(w[0..k-1])]` jodo; case 2: cuts `m = 1..L`, agar `w[0..m-1]` mirror word hai to `count[reverse(w[m..])]` jodo; har mirror word ke liye 1 ghatao; 64-bit total; lines padho taaki khaali strips bani rahen.

**Jab pairs try karne ke liye bahut zyada hon, to 1 taraf fix karo, uske judne ke thode se tareeke gino, aur har tareeke ko "partner theek yahi string hona chahiye" me badlo: tab hash map aise saare partners ek saath gin leta hai, aur kaam words ke peechhe chalta hai, pairs ke peechhe nahi.**
