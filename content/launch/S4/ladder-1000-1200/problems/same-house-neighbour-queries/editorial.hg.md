## Samasya

**`n` students ki line house letters ki string `s` ke roop me di hai. `q` sawaalon ka jawab do: har range `l..r` ke liye, same letter wale padosiyon `i, i + 1` ke kitne pairs ke dono students range ke andar hain?**

```
Input:
rrgggbb
4
1 7
2 4
5 6
3 5

Output:
4
1
0
2
```

Matches hain students 1-2 (`r r`), 3-4 (`g g`), 4-5 (`g g`) aur 6-7 (`b b`). Poori line me saare 4 hain. Range 2 se 4 me sirf 3-4 hai, kyunki match 1-2 ka student 1 bahar hai. Range 5 se 6 `g b` hai, koi match nahi. Range 3 se 5 `g g g` hai, jisme 2 matches hain.

## Samasya samjho

Turant code par mat koodo. Pehle pakka karte hain ki "andar" ka matlab kya hai, kyunki poori samasya isi shabd me rehti hai.

Match positions ka ek **pair** hai, `i` aur `i + 1`. Wo `l..r` ke andar tab hai jab **dono** `i ≥ l` aur `i + 1 ≤ r` hon. To uska left student kam se kam `l` hona chahiye, aur uska left student zyada se zyada `r - 1`. `k` students ki range me `k - 1` padosi pairs hote hain, `k` nahi. Wahi 1 kam pair zyaadatar galat jawabon ki jad hai.

Ab wo details jo output tay karti hain:

- **1 student ki range me koi pair nahi.** Agar `l = r`, to jawab 0 hai.
- **Aadhe matches nahi ginte.** `abbc` me range 1 se 2 `ab` hai: `bb` match student 2 par shuru hota hai par student 3 par khatam, jo bahar hai. Iska jawab 0 hai.
- **Sirf padosi ginte hain.** House `g` ke 2 students jinke beech koi aur khada hai, match nahi hain.
- **Sawaal line nahi badalte.** Letters fixed hain; sirf wo khidki hilti hai jisse hum dekhte hain.
- **Bahut saare sawaal.** 10^5 tak, har ek 10^5 tak students ki range par.

Hal ka dhaancha, hal jaanne se pehle:

```
read s -> prepare something from s once -> for each question (l, r): answer it fast -> print
```

> **Note:** Jab samasya **padosiyon ke pairs** ki baat kare, to kuch bhi ginne se pehle likh lo ki har pair ka "maalik" kaunsi position hai. Left student ko maalik banana aur right student ko maalik banana 2 alag, dono sahi, formulas dete hain. Unhe mila dena off-by-one deta hai.

### Input ke baare me sawaal

- Line kitni lambi hai? **1 se 10^5 students tak.** 1 student ki line me koi pair hai hi nahi.
- Kitne sawaal? **1 se 10^5 tak.**
- Kaunse letters? **Sirf `a` se `z`.** Hum hamesha sirf 2 letters ki barabari compare karte hain, to alphabet ka size maayne nahi rakhta.
- Kya hamesha `l ≤ r` hai? **Haan,** aur dono 1 aur `n` ke beech hain.

### Output ke baare me sawaal

- Jawab kitna bada ho sakta hai? **Zyada se zyada `n - 1`,** 10^5 se kam. Yahan `int` kaafi hai.
- Kitni lines? **Theek `q`,** har sawaal ki 1, poochhe gaye order me, tab bhi jab jawab 0 ho.

Ab task pata hai. Chalo hal dhoondhte hain.

## Hal tak pahuncho

Statement koi auzaar ka naam nahi leta, to chalo clue dhoondhte hain. 2 cheezein nazar aati hain. Pehli, **ek fixed line par ranges ke bahut saare sawaal**: line kabhi nahi badalti, sirf `l` aur `r` hilte hain. Doosri, har jawab **range par ek ginti** hai: andar ke har match ke liye 1 jodte hain. "Na badalne wale data par bahut saare range totals" theek wahi hai jiska jawab running total (prefix sum) 1 ghataav me deta hai. Bas ek mod hai: hum pairs ginte hain, akele students nahi, to tay karna hoga ki har pair kahan rehta hai.

Chalo pehle kuch cases haath se nikaalte hain.

**Example 1:** `rrgggbb` sawaalon `1 7`, `2 4`, `5 6`, `3 5` ke saath → `4 1 0 2`.

**Kyun ye example?** Isme matches bilkul shuru me, beech me aur bilkul end me hain. Sawaal `2 4` match 1-2 ko left par aadha kaat-ta hai. Sawaal `5 6` `g` block aur `b` block ki seema par baitha hai.

**Example 2:** `y` sawaal `1 1` ke saath do baar → `0 0`.

**Kyun ye example?** 1 student kabhi pair nahi bana sakta. `pre[r - 1] - pre[l - 1]` jaisa formula yahan bhi chalna chahiye, `r - 1 = 0` ke saath.

**Example 3:** `yyyyy` sawaalon `1 5`, `2 3`, `4 4` ke saath → `4 1 0`.

**Kyun ye example?** Har padosi match karta hai, to jawab theek `r - l` hai. Isse "`k` students ki range me `k - 1` pairs" wala niyam dekhna aasaan hai.

Chalo Example 1 par index 0 se shuru karke har pair mark karte hain. Code me string 0-based hai, to students 1 aur 2 `s[0]` aur `s[1]` hain.

- Students 1-2: `r r`, match.
- Students 2-3: `r g`, nahi.
- Students 3-4: `g g`, match.
- Students 4-5: `g g`, match.
- Students 5-6: `g b`, nahi.
- Students 6-7: `b b`, match.

Sawaal `2 4` ke liye, jin pairs ke dono students 2..4 me hain wo 2-3 aur 3-4 hain. Sirf 3-4 match karta hai. To jawab 1 hai.

Observations:

- **Range `l..r` me theek wo pairs hain jinka left student `l..r - 1` me hai.** Poora niyam 1 line me.
- **Har pair ya to match hai ya nahi, aur ye kabhi nahi badalta.** To hum koi bhi sawaal padhne se pehle har pair ek baar mark kar sakte hain.
- **Positions ke block me marked pairs ginna ek range total hai.** Agar har pair ko uske left student ke naam file karein, to block `l..r - 1` hai.

### Brute force

Seedha tareeka har sawaal ke liye range par chalta hai.

```
for each question (l, r):
    count = 0
    for i = l to r - 1:            // students i and i + 1, 1-based
        if s[i] == s[i + 1]: count = count + 1
    print count
```

Ye saaf taur par sahi hai: ye har wo pair dekhta hai jiske dono students andar hain, aur kuch nahi. Kitna dheema hai? 1 sawaal me `r - l` tak kadam, lagbhag `n`. `q` sawaalon ke saath ye `n · q` hai, `10^5 · 10^5 = 10^10` tak. Hamare sabse bade tests 10^5 students aur lambi ranges wale 6 · 10^4 sawaal use karte hain, to lagbhag **6 · 10^9 comparisons**. C++ me bhi isme kai seconds lagte hain, aur limit 1 second hai. Chhote tests par ye perfect checker hai, aur yahi hamara `brute.py` hai.

> **Note:** "q sawaal, har ek ek range par" ka matlab lagbhag hamesha hai ki brute force `O(n · q)` hai. Use likhne se pehle 2 limits ka guna karo. Agar product lagbhag 10^8 se upar hai, to data ko ek baar taiyaar karne ka tareeka dhoondho.

### Optimal

Chalo har pair ko uske **left** student ke naam file karte hain. 1-based students ke saath define karo:

```
match(i) = 1 if s[i] == s[i + 1], else 0        for i = 1 .. n - 1
pre[0] = 0
pre[i] = pre[i - 1] + match(i)                  // matches whose left student is 1..i
```

Sawaal `l..r` ko wo matches chahiye jinka left student `l..r - 1` me hai. Ye `match` ka range total hai, to:

```
answer(l, r) = pre[r - 1] - pre[l - 1]
```

`pre[r - 1]` un matches ko ginta hai jinka left student `1..r - 1` me hai, aur `pre[l - 1]` ghataane se wo hat jaate hain jinka left student `1..l - 1` me hai. Jo bachta hai wo theek `l..r - 1` hai.

Chalo 2 siron ko check karte hain. Agar `l = r`, to formula `pre[l - 1] - pre[l - 1] = 0` hai. Sahi: 1 student, koi pair nahi. Agar `l = 1` aur `r = n`, to ye `pre[n - 1] - pre[0]` hai, line ka har match. Sahi.

Chalo Example 1 chalaate hain. Marks `match(1..6)` `1 0 1 1 0 1` hain, to:

```
i:      0  1  2  3  4  5  6
pre[i]: 0  1  1  2  3  3  4
```

- `1 7`: `pre[6] - pre[0] = 4 - 0 = 4`.
- `2 4`: `pre[3] - pre[1] = 2 - 1 = 1`. Match 1-2 `pre[1]` me hai, aur wo ghat jaata hai. Badhiya.
- `5 6`: `pre[5] - pre[4] = 3 - 3 = 0`.
- `3 5`: `pre[4] - pre[2] = 3 - 1 = 2`.

Jawab `4 1 0 2` haath wali ginti se milte hain.

Example 3 accha doosra check hai. `yyyyy` me har pair match karta hai, to `pre` `0 1 2 3 4` hai. Sawaal `1 5` `pre[4] - pre[0] = 4` hai, sawaal `2 3` `pre[2] - pre[1] = 1` hai, aur `4 4` `pre[3] - pre[3] = 0` hai. Aam taur par, jab har pair match kare, to `pre[i] = i` aur formula `(r - 1) - (l - 1) = r - l` deta hai, yaani `r - l + 1` students ke block me pairs ki ginti. Formula aur niyam "students se 1 kam pair" dono milte hain.

**Ye sahi kyun hai?** Pair `l..r` ke andar tab aur sirf tab hai jab uska left student `i` `l ≤ i ≤ r - 1` maane. `pre[r - 1] - pre[l - 1]` theek unhi `i` ke liye `match(i)` jodta hai, kyunki `r - 1` tak ka prefix total minus `l - 1` tak ka prefix total `l..r - 1` ka total hai. Har `match(i)` match ke liye 1 aur warna 0 hai, to total andar ke matches ki ginti hai.

Ab lalchaane wale galat mod.

Pehla aadat se aata hai. Chapter "Prefix sums" me har range `l..r` `pre[r] - pre[l - 1]` thi. To hum yahan bhi wahi likhte hain, pairs ko left student ke naam file karke. Sawaal `2 4` par ye `pre[4] - pre[1] = 3 - 1 = 2` deta hai. **Par ye galat jawab deta hai!** Ye `match(4)`, pair 4-5, bhi ginta hai, aur student 5 range ke bahar hai. Seekh: `pre[r] - pre[l - 1]` **positions** `l..r` ginta hai. Yahan positions pairs hain, aur students ki range me students se 1 kam pair hota hai.

Doosra galat mod uska aaina hai. Har pair ko uske **right** student ke naam file karo (`match'(i) = 1` agar `s[i - 1] == s[i]`), aur phir se `pre[r] - pre[l - 1]` use karo. Ab sawaal `2 4` wo pairs deta hai jinka right student 2, 3 ya 4 hai: yaani 1-2, 2-3 aur 3-4. Match 1-2 left par bahar nikalta hai, aur jawab phir 2 hai. Ye filing theek hai, par iska sahi formula `pre[r] - pre[l]` hai. Formula filing se mile to dono filing chalti hain. Tests me aisi ranges hain jo match se theek pehle khatam hoti hain aur aisi jo match ke theek baad shuru hoti hain, to dono chook pakdi jaati hain.

Teesra idea pairs ko chhod hi deta hai: har house letter ke liye gino ki uske kitne students range me hain aur `count - 1` jodo. Ye natural lagta hai, kyunki `ggg` ke 3 `g` students 2 matches banate hain. Par ye tabhi fail ho jaata hai jab koi house 2 alag blocks me aaye. `gbg` me 2 `g` students `2 - 1 = 1` dete hain, aur koi match hai hi nahi. Matches **padosiyon** ke baare me hain, is baare me nahi ki kitne students ek house share karte hain, to ginti khud pairs se banni chahiye.

> **Note:** Pair-range formula ko 2 chhoti strings par test karo: `abbc` range `1 2` ke saath (match `r` par shuru hota hai) aur `aabc` range `2 4` ke saath (match `l` par khatam hota hai). Dono jawab 0 hone chahiye.

**C++: pairs left student ke naam filed, 0-based string.**

```cpp
string s;
int q;
cin >> s >> q;
int n = s.size();
vector<int> pre(n, 0);
for (int i = 1; i < n; i++)
    pre[i] = pre[i - 1] + (s[i - 1] == s[i] ? 1 : 0);
string out;
for (int k = 0; k < q; k++) {
    int l, r;
    cin >> l >> r;
    out += to_string(pre[r - 1] - pre[l - 1]);
    out += '\n';
}
cout << out;
```

`pre` me `n` dabbe hain, `pre[0]` se `pre[n - 1]` tak, kyunki sirf `n - 1` pairs hain. `pre[i]` students `i` aur `i + 1` ka pair jodta hai, jo 0-based string me `s[i - 1]` aur `s[i]` hain. `r ≤ n` aur `l ≥ 1` ke saath, `r - 1` aur `l - 1` dono sahi indices hain.

**Java: wahi, string ke liye `In` reader ke saath.**

```java
String s = in.next();
int q = in.nextInt();
int n = s.length();
int[] pre = new int[n];
for (int i = 1; i < n; i++)
    pre[i] = pre[i - 1] + (s.charAt(i - 1) == s.charAt(i) ? 1 : 0);
StringBuilder out = new StringBuilder();
for (int k = 0; k < q; k++) {
    int l = in.nextInt(), r = in.nextInt();
    out.append(pre[r - 1] - pre[l - 1]).append('\n');
}
System.out.print(out);
```

10^5 tak jawab ek `StringBuilder` me jama hote hain aur ek baar print hote hain, kyunki 10^5 ke loop me `System.out.println` dheema hai.

## Code likho

Agar filing ka niyam saaf hai, to ye hissa chhota hai. Pehle sanity checks:

- Kya har pair sirf 1 student ke naam filed hai, aur kya tumhe pata hai kiske?
- Kya left filing ke liye formula `pre[r - 1] - pre[l - 1]` hai (ya right filing ke liye `pre[r] - pre[l]`)?
- Kya `l = r` 0 deta hai, aur kya 1 student ki line range ke bahar gaye bina chalti hai?
- Kya tum string ko poore token ki tarah padhte ho, andar bina spaces ke?
- Kya tum har sawaal ki 1 line print karte ho, jama karke ek baar print?

[[code-tabs]]

Saare 5 programs string par 1 pass me running count banaate hain aur phir har sawaal ka jawab 1 ghataav se dete hain. Counts 10^5 se neeche rehte hain, to har jagah saada `int` safe hai. C string ko 100005 characters ke fixed buffer me padhta hai; Java aur JavaScript use token ki tarah padhte hain.

## Jaancho aur seekho

Chalo Example 1 par code chalaate hain aur dekhte hain ki running count kaise badhta hai aur phir 4 sawaalon ka jawab deta hai.

[[visual:house-pairs-dry-run]]

Running count `0 1 1 2 3 3 4` hai. Har sawaal uske 2 dabbe padhta hai: `pre[6] - pre[0]`, `pre[3] - pre[1]`, `pre[5] - pre[4]` aur `pre[4] - pre[2]`.

**Time complexity:** O(n + q): `pre` banane ke liye `n - 1` comparisons ka 1 pass, phir har sawaal O(1). Sabse bade tests ke liye ye lagbhag 1.6 · 10^5 kadam hai, brute force ke 6 · 10^9 ke muqable.

**Space complexity:** `pre` ke liye O(n) (string khud pehle se O(n) hai).

Dilchasp observations:

- **Pairs bhi positions hain.** Jab har pair ka maalik tay ho jaaye, to range me pairs ginna ek aam range total hai.
- **`k` students ki range me `k - 1` pairs hain.** `r - 1` yahin se aata hai.
- **2 sahi filings hain.** Left maalik: `pre[r - 1] - pre[l - 1]`. Right maalik: `pre[r] - pre[l]`. Har formula apni filing ka hai.
- **Yahi idea koi bhi local pattern ginta hai.** "Students `i` aur `i + 1` alag hain", "same house ke 3 lagaatar", "ek ladka phir ek ladki": har us jagah ko mark karo jahan pattern shuru hota hai, aur range me wo marks hain jinka poora pattern andar fit hota hai.

Humne kaise test kiya:

- Brute force, range ka har pair compare karke, ne har chhota test check kiya.
- Aisi ranges jo theek wahan khatam hoti hain jahan match shuru hota hai, aur aisi jo theek wahan shuru hoti hain jahan match khatam hota hai, dono off-by-one formulas ke khilaaf.
- Bina matches wali lines (`abab...`), 1 house wali lines (har jawab `r - l`), aur lambe blocks wali lines.
- `l = r` wale sawaal, aur 1 student ki line.
- 10^5 students par lambi ranges wale 6 · 10^4 sawaal, to har range par chalna lagbhag 6 · 10^9 kadam hai.

Common mistakes:

- Left filing ke saath `pre[r] - pre[l - 1]`, jo pair `(r, r + 1)` ginta hai. Ye stage ki galti **off-by-one in a window** hai: pairs ki window students ki window se 1 chhoti hai. Formula chapter "Prefix sums" se aata hai.
- Right filing ke saath `pre[r] - pre[l - 1]`, jo pair `(l - 1, l)` ginta hai. Wahi galti, doosri taraf.
- Har range par chalna (`O(n · q)`), jo time out hota hai.
- String ko spaces maankar character by character padhna; letters bina spaces ke 1 token me aate hain.
- Java ya Python me har sawaal ke liye 1 output call se print karna, jo 10^5 lines ke liye dheema hai.

Is ladder ke related problems: `mela-drone-x-view` (ek baar pehle nikaalo, kai baar dekho, grid me), `telegraph-retries-letter-count` (kai prefixes se har position ki ginti), aur `price-orders-in-bulletins` (ranges ki ranges).

Interview follow-ups:

- **Agar match ke liye same house ke 3 lagaatar students chahiye?** Har triple ko uske pehle student ke naam file karo: `match3(i) = 1` agar `s[i] = s[i + 1] = s[i + 2]`. Range `l..r` me wo triples hain jinka pehla student `l..r - 2` me hai, to `r - l ≥ 2` hone par jawab `pre3[r - 2] - pre3[l - 1]` hai, aur warna 0.
- **Agar teacher sawaalon ke beech 2 students ki jagah bhi badle?** Ek swap zyada se zyada 4 pairs badalta hai, to saade running count ko dobara banana padega. Fenwick tree 1 mark O(log n) me update karta hai aur range ka jawab O(log n) me deta hai. Wo aage ke stage me aata hai.
- **Agar sawaal `l..r` ke andar 1 house ka sabse lamba block pooche?** Running count kaafi nahi, kyunki sabse lamba block ghataav me nahi tootta. Iske liye alag structure chahiye, jaise block lengths par sparse table.
- **Agar line ek gola ho, to student `n` student 1 ke bagal me khada ho?** Pair `(n, 1)` ko 1 extra mark ki tarah jodo aur ghoomne wali ranges ko 2 tukdon me tod kar sambhalo.

**Revision card:** pair `(i, i + 1)` ko `i` ke naam file karo; `pre[i]` = left student `1..i` wale matches, `pre[0] = 0`; jawab = `pre[r - 1] - pre[l - 1]`; `l = r` 0 deta hai; O(n + q).

**Jab range me pairs gino, to pehle tay karo ki har pair kis position ka hai; sahi formula usi chunaav se nikalta hai, aur `k` positions ki range me sirf `k - 1` pairs hote hain.**
