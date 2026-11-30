## Samasya

**`n` letters ki ek lowercase string `s` di hai, letters 1 se numbered, `q` sawaalon ka jawab do: letter `l` se letter `r` tak kitne vowels (`a`, `e`, `i`, `o`, `u`) hain?**

```
Input:
6 3
jalebi
1 6
2 4
5 5

Output:
3
2
0
```

`jalebi` ke vowels letter 2 (`a`), letter 4 (`e`) aur letter 6 (`i`) hain. Poore board par, letters 1 se 6 tak, inme se 3 hain. Letters 2 se 4 `a`, `l`, `e` hain, to jawab 2 hai. Akela letter 5 `b` hai, to jawab 0 hai.

## Samasya samjho

Turant code par mat koodo. Yahan ke kuch dhyaan wale minute baad ki ek galat submission bacha lete hain.

Board letters ki ek line hai. Har letter ya to **sunehra** (vowel) hai ya **kaala** (baaki sab). Ek sawaal board ka ek hissa chunta hai aur uske andar sunehre letters ki ginti poochhta hai. To har sawaal ek hi tarah ka kaam hai: **ek range ke andar ek tarah ke letters gino**.

Wo details jo jawab tay karti hain:

- **Sirf 5 letters vowels hain: `a`, `e`, `i`, `o`, `u`.** Letter `y` kaala rangta hai, to wo kabhi nahi ginta. Ye zaroori hai, kyunki kuch school ki kitaabon me `y` "kabhi kabhi vowel" hota hai. Yahan nahi.
- **Hisse me dono sire shaamil hain.** Letter 2 se letter 4 tak ka matlab letters 2, 3 aur 4: 3 letters, 2 nahi.
- **Letters 1 se numbered hain.** Par C++, Java, Python aur JavaScript me string 0 se index hoti hai. To board ka letter number `i` code me `s[i - 1]` hai. Is samasya ke zyaadatar galat jawab isi ek line se aate hain.
- **Ek hi board par bahut saare sawaal hain.** Sawaalon ke beech board kabhi nahi badalta.

Hal pata nahi, par dhaancha pata hai:

```
read n, q and s -> prepare something once -> for each question (l, r): print the vowel count of s[l..r]
```

Abhi hume nahi pata ki "ek baar kuch taiyaar karo" kya hai. Yahi is samasya ka asli sawaal hai.

> **Note:** Interview me hal se pehle niyam wapas bolo: "vowels sirf a, e, i, o, u hain; y vowel nahi; l aur r 1-based hain aur dono shaamil". In 3 vaakyon me se har ek wo jagah hai jahan jaldi wala hal galat hota hai.

### Input ke sawaal

- Board kitna lamba hai? **1 se 10^5 letters tak.**
- Kya koi letter uppercase, digit ya space ho sakta hai? **Nahi.** Sirf `a` se `z`, aur string me spaces nahi, to wo 1 token hai.
- Kitne sawaal? **1 se 5 · 10^4 tak.**
- Kya `l` `r` se bada ho sakta hai? **Nahi.** Hamesha `1 ≤ l ≤ r ≤ n`, to hisse me kam se kam 1 letter hai.
- Kya 2 sawaal same ho sakte hain? **Haan.** Kuch mana nahi karta, aur har ek ko apni line milti hai.

### Output ke sawaal

- Kitni lines? **Theek `q`,** har sawaal ki ek, usi order me jisme poochhe gaye.
- Jawab kitna bada ho sakta hai? **Zyaada se zyaada `r - l + 1`,** aur zyaada se zyaada `n = 10^5`. Ye aaraam se `int` me aata hai.
- Kya jawab 0 ho sakta hai? **Haan,** jab hisse me sirf kaale letters hon, jaise `rhythms` ya akela `b`.

Ab kaam pata hai. Chalo hal dhoondhte hain.

## Hal tak pahuncho

Chalo kuch boards ke jawab haath se nikaalte hain.

**Example 1:** `s = jalebi`, sawaal `(1, 6)`, `(2, 4)`, `(5, 5)` → `3`, `2`, `0`.

**Kyun ye example?** Isme even position par vowel hai aur unke beech kaale letters, to jawab sawaal se sawaal badalte hain. Aakhri sawaal ek akela letter hai, sabse chhota hissa jo ho sakta hai.

**Example 2:** `s = pyaaz`, sawaal `(1, 5)`, `(1, 2)`, `(2, 2)` → `2`, `0`, `0`.

**Kyun ye example?** Isme `y` hai. Hissa `p y` me koi vowel nahi, aur akele letter `y` me bhi koi vowel nahi. Jo program `y` ko vowel maane wo yahan `3`, `1`, `1` print karta hai.

**Example 3:** `s = uttarakhand`, sawaal `(1, 11)`, `(6, 11)` → `4`, `2`.

**Kyun ye example?** Pehla letter vowel hai. Letter 1 code me `s[0]` hai, to jo program 0-based aur 1-based indexes mila de wo ye `u` kho deta hai aur pehle sawaal ke liye `3` print karta hai.

Chalo index 0 se shuru karte hain aur Example 1 dheere dheere karte hain, jaise ek program karega.

Board `j a l e b i` hai. Code me `s[0] = j`, `s[1] = a`, `s[2] = l`, `s[3] = e`, `s[4] = b`, `s[5] = i`. Sawaal `(2, 4)` ka matlab letters 2, 3, 4, jo `s[1]`, `s[2]`, `s[3]` hain:

- `s[1] = a`: vowel, count = 1.
- `s[2] = l`: vowel nahi, count 1 hi rehta hai.
- `s[3] = e`: vowel, count = 2.

Jawab 2 hai. Dhyaan do ki hum `s[l - 1]` se `s[r - 1]` tak chale. Ise ek baar likh lena baad me andaaza lagane se bachata hai.

Observations:

- **Ek sawaal aasan hai.** Hisse par chalo aur gino, jaise abhi kiya.
- **Board kabhi nahi badalta.** Har sawaal wahi letters padhta hai. Agar 2 sawaal overlap karein, to hum overlap ko 2 baar ginte hain.
- **Kaam bahut bada ho sakta hai.** Ek sawaal poora board dhak sakta hai, aur sawaal bahut saare hain.
- **Ginna jodna hai.** Agar har vowel ke neeche 1 aur har doosre letter ke neeche 0 likhein, to sawaal ka jawab hisse par un 0 aur 1 ka **jod** hai. To ye bhes badla hua **range sum** problem hai.

Aakhri observation hi chaabi hai. Is chapter ka lesson prefix array se range sums O(1) me deta hai. Pehle dekhte hain ki seedha tareeka kaafi kyun nahi.

### Brute force

Seedha tareeka har sawaal ka jawab alag se deta hai.

```
for each question (l, r):
    count = 0
    for j from l to r:
        if s[j - 1] is a, e, i, o or u: count = count + 1
    print count
```

Ye saaf taur par sahi hai: ye hisse ka har letter theek ek baar check karta hai.

Kitna kaam hai? Ek sawaal poora board dhak sakta hai, 10^5 letters. Aise 5 · 10^4 sawaalon ke saath ye 10^5 · 5 · 10^4 = 5 · 10^9 letter checks hain. Judge ek second me lagbhag 10^8 se 10^9 simple steps karta hai, to isme kai second lagte hain. C++ ke liye time limit 1 second hai. Chhote tests ke liye ye phir bhi achha checker hai, aur hamara `brute.py` theek yahi hai.

**Complexity ke dabbe.** Brute force O(n · q) hai. Behtar kya hoga?

- O(n log n + q log n): sorting ya binary search. Yahan kisi order ki zaroorat nahi, to ye seedha fit nahi hota.
- **O(n + q): board par ek pass, phir har sawaal O(1).** Yahi chahiye. Iske liye ek baar bani table chahiye jo kisi bhi hisse ka jawab kuch steps me de.

> **Note:** Jab bahut saare sawaal ek hi na badalne wale data ke baare me poochhein, to socho "ek baar taiyaar karo, jaldi jawab do". Kaam sawaalon se hatkar unse pehle ke ek pass me chala jaata hai.

### Optimal

Chalo Example 1 ke neeche 0/1 ke nishaan likhte hain:

```
letter:   1  2  3  4  5  6
s:        j  a  l  e  b  i
mark:     0  1  0  1  0  1
```

Ab baayen se chalta hua total rakho. Ise `pre` kaho. `pre[i]` **pehle `i` letters** me vowels ki ginti hai. Kisi letter se pehle total 0 hai, to `pre[0] = 0`.

```
i:        0  1  2  3  4  5  6
pre[i]:   0  0  1  1  2  2  3
```

Har `pre[i]` apne se pehle wale se ek step me banta hai:

```
pre[i] = pre[i - 1] + (1 if letter i is a vowel, else 0)
```

`pre` sawaal ka jawab kaise deta hai? Letters 1 se `r` tak ke vowels `pre[r]` hain. Letters 1 se `l - 1` tak ke vowels `pre[l - 1]` hain. Hissa `l..r` "letters 1 se `r`" me se "letters 1 se `l - 1`" hata kar bachta hai. To:

```
vowels in s[l..r] = pre[r] - pre[l - 1]
```

Chalo Example 1 par check karte hain:

- `(1, 6)`: `pre[6] - pre[0] = 3 - 0 = 3`. Sahi.
- `(2, 4)`: `pre[4] - pre[1] = 2 - 0 = 2`. Sahi: letter 1 wala `j` hat gaya, aur wo waise bhi 0 tha.
- `(5, 5)`: `pre[5] - pre[4] = 2 - 2 = 0`. Sahi: ek akela `b`.

Aur Example 3, `uttarakhand`. Nishaan `1 0 0 1 0 1 0 0 1 0 0` hain, to `pre = 0 1 1 1 2 2 3 3 3 4 4 4`. Sawaal `(1, 11)` `pre[11] - pre[0] = 4 - 0 = 4` hai. Sawaal `(6, 11)` `pre[11] - pre[5] = 4 - 2 = 2` hai. Dono milte hain.

**`pre[0] = 0` kyun zaroori hai.** `pre[0]` ke rehte sawaal `(1, r)` `pre[r] - pre[0]` use karta hai aur kisi special case ki zaroorat nahi. Iske bina `l = 1` ko `pre[0]` chahiye jo hai hi nahi, aur C++ program array ki shuruaat se pehle padhega. Index 0 par extra slot hi poori trick hai jo har sawaal ke liye formula ek jaisa rakhti hai.

**Ye sahi kyun hai?** Definition se `pre[r]` letters 1..`r` ke vowels ginta hai, aur `pre[l - 1]` letters 1..`l - 1` ke. Kyunki `l - 1 < r`, letters ka pehla group doosre ko contain karta hai, aur antar theek letters `l..r` ke vowels hai. `pre` ko baayen se daayen banana sahi hai kyunki `pre[i]` total `pre[i - 1]` me theek ek naya letter, letter `i`, jodta hai.

Ab lalchaane wale galat raaste.

Pehla galat raasta letter ka index hai. Prefix array 1-based hai, to `pre[i]` banate waqt `s[i]` likhne ka mann karta hai. **Lekin ye galat jawab hai!** String 0-based hai: `s[i]` letter `i + 1` hai. `s[i]` ke saath `pre[1]` letter 2 dekhta hai, `pre[2]` letter 3, aur aage. Har prefix ek letter khisak jaata hai: pehla letter kabhi nahi ginta, aur `pre[n]` `s[n]` padhta hai, jo end ke theek baad ki position hai. C++ me `std::string` par `s[n]` character `'\0'` deta hai, to program crash nahi hota; bas galat numbers print karta hai. Example 1 par `(2, 4)` letters 3, 4, 5 (`l`, `e`, `b`) ginega aur 2 ki jagah 1 print karega. Seekh: **jab 2 index systems milein, to conversion ek baar, ek jagah likho**, jaise `char c = s[i - 1];`, aur uske baad `c` use karo.

> **Note:** Har array ke liye ek index system chuno aur use comment me likho. Yahan `pre` 1-based hai, extra `pre[0] = 0` ke saath, aur `s` 0-based hai. Letter `i` hamesha `s[i - 1]` hai.

Doosra galat raasta vowel ka test hai. Aadat se ya English lesson se `"aeiouy"` likhna `y` ko gin leta hai. Example 2 par `(1, 2)` ka jawab 1 ho jaata hai, `pyaaz` ke `y` ki wajah se. Ek vowel bhool jaana, jaise `"aeio"` likhna, wahi galti ulti disha me hai. Statement theek 5 vowels batata hai, to unhe statement se copy karo aur `y` wala ek word aur `u` wala ek word test karo.

Teesra galat raasta sahi hai par slow: kuch mat banao, aur har sawaal dobara scan karo, jaise brute force me. Ye samples aur chhote tests aaraam se paas karta hai, isliye sahi lagta hai. Hidden tests me 5 · 10^4 sawaal hain, har ek lagbhag saare 10^5 letters dhakta hai, aur us program ko lagbhag 5 · 10^9 checks chahiye.

**C++: prefix count.**

```cpp
vector<int> pre(n + 1, 0);
for (int i = 1; i <= n; i++) {
    char c = s[i - 1];
    bool vowel = (c == 'a' || c == 'e' || c == 'i' || c == 'o' || c == 'u');
    pre[i] = pre[i - 1] + (vowel ? 1 : 0);
}
// a question (l, r):
int ans = pre[r] - pre[l - 1];
```

`vector<int> pre(n + 1, 0)` `n + 1` slots banata hai, sab 0. Isse `pre[0] = 0` muft me milta hai, aur letters ke liye slots 1 se `n`. `int` kaafi hai: koi count 10^5 se upar nahi jaata.

**Java: wahi steps.**

```java
int[] pre = new int[n + 1];
for (int i = 1; i <= n; i++) {
    char c = s.charAt(i - 1);
    boolean vowel = (c == 'a' || c == 'e' || c == 'i' || c == 'o' || c == 'u');
    pre[i] = pre[i - 1] + (vowel ? 1 : 0);
}
// a question (l, r):
int ans = pre[r] - pre[l - 1];
```

Java me `new int[n + 1]` har slot 0 se shuru karta hai, to `pre[0] = 0` phir muft me milta hai. String hamare fast `In` reader ke `in.next()` se padhi jaati hai. 10^5 sawaal `Scanner` se padhna slow hoga, aur output ek `StringBuilder` me jaata hai jo ek baar print hota hai.

**Python aur JavaScript.** Python `pre` ko `n + 1` zeros ki list ki tarah banata hai aur `s[i - 1] in VOWELS` test karta hai, jahan `VOWELS` 5 letters ka set hai. JavaScript `Int32Array(n + 1)` use karta hai, jo bhi 0 se shuru hota hai, aur `"aeiou".includes(c)`. Dono poora input ek saath padhte hain aur saare jawab ek saath print karte hain, kyunki 5 · 10^4 lines ek ek karke print karna dono me slow hai.

## Code likho

Agar examples aur formula saaf hain, to ye hissa chhota hai. Pehle sanity checks:

- Kya `pre` me `n + 1` slots hain, `pre[0] = 0` ke saath?
- Kya build loop `i` ko 1 se `n` tak chalata hai, dono shaamil?
- Kya letter `i` `s[i - 1]` ki tarah padha gaya, `s[i]` nahi?
- Kya theek `a`, `e`, `i`, `o`, `u` vowels hain, aur `y` bahar hai?
- Kya har jawab `pre[r] - pre[l - 1]` hai, `l - 1` ke saath, `l` nahi?
- Kya sawaal fast padhe gaye, aur jawab ek saath print hue?

[[code-tabs]]

C++ aur Java code step by step milte hain: `n`, `q` aur string padho, ek pass me `pre` banao, phir har sawaal ka jawab ek ghatav se do aur use output me jodo. C version string ko `scanf("%100004s", ...)` se ek fixed buffer me padhta hai aur jawab `sprintf` se ek bade buffer me likhta hai. Saare 5 versions wahi O(n + q) kaam karte hain.

## Jaancho aur seekho

Chalo code ko Example 1 par chalate hain, `jalebi` sawaalon `(1, 6)`, `(2, 4)` aur `(5, 5)` ke saath. Pehle hum `pre` ko letter dar letter bharte dekhte hain, phir har sawaal ko ek ghatav bante.

[[visual:vowel-prefix-dry-run]]

`pre` aakhir me `0 0 1 1 2 2 3` banta hai. 3 sawaal `3 - 0 = 3`, `2 - 0 = 2` aur `2 - 2 = 0` bante hain. Output 3, 2, 0 hai, wahi jo haath se aaya.

**Time complexity:** `pre` banane me har letter par 1 step, O(n). Har sawaal 1 ghatav hai, O(1), to saare sawaal O(q) lete hain. Kul O(n + q). n = 10^5 aur q = 5 · 10^4 ke liye ye lagbhag 1.5 · 10^5 steps hain, brute force ke 5 · 10^9 ke saamne.

**Space complexity:** `pre` ke `n + 1` slots ke liye O(n), plus input aur output.

Dilchasp observations:

- **Ginna 0 aur 1 ko jodna hai.** "Range me ek tarah ke kitne letters" wala har sawaal nishaanon ka range sum ban jaata hai.
- **Extra slot `pre[0] = 0` special case hata deta hai** un hisson ke liye jo letter 1 se shuru hote hain.
- **Prefix array thodi memory ke badle bahut time deta hai.** `n + 1` integers, aur har sawaal O(n) se O(1) par aa jaata hai.
- **Yahi idea kuch bhi ginta hai jise 0 ya 1 se mark kar sako**: string me digits, array me even numbers, baarish wale din. Sirf nishaan banane wala test badalta hai.

Humne kaise test kiya:

- Brute force, har hissa dobara scan karke, ne har chhota test check kiya.
- Sirf `y` wale boards, aur word `rhythms`, `y` ginne ko pakadte hain.
- Vowel se shuru hone wale boards, aur letter 1 aur letter `n` par sawaal, khiske index ko pakadte hain.
- Board `aeiou` dono siron par ek letter wale sawaalon ke saath seemaayein check karta hai.
- 5 · 10^4 sawaal jo har ek lagbhag saare 10^5 letters dhakte hain, dobara scan ko pakadte hain.
- Bina vowel wala board jawab 0 check karta hai, aur sirf vowels wala board jawab `n`.

Aam galtiyan:

- Letter `i` ko `s[i - 1]` ki jagah `s[i]` padhna.
- Jawab `pre[r] - pre[l]` se dena, jo letter `l` ko hisse se gira deta hai.
- `y` ginna, ya 5 vowels me se ek bhool jaana.
- `pre` ko sirf `n` slots lamba banana, to `pre[n]` hai hi nahi.
- Har hissa dobara scan karna, jo sahi hai par bahut slow.
- Java me input `Scanner` se padhna, ya C++ me har jawab `endl` ke saath print karna.

Is chapter ki related problems: `rainfall-range-totals` (wahi range sum, nishaanon ki jagah numbers ke saath), `over-runs-zero-based` (wahi formula jab sawaal 0-based hon) aur `even-readings-in-range` (nishaan ke liye alag test ke saath prefix count).

Interview follow-ups:

- **Agar sawaal har vowel alag poochhe, kitne `a`, kitne `e` waghera?** 5 prefix arrays rakho, har vowel ka ek, aur har ek ka jawab apne ghatav se do. Aam taur par, 26 arrays kisi bhi letter ki ginti O(1) me dete hain.
- **Agar board dobara rangta hai, to sawaalon ke beech letters badalte hain?** Saadhe prefix array ko har badlaav par O(n) kaam chahiye. Fenwick tree ya segment tree badlaav aur range count dono O(log n) me karte hain. Ye course me aage aata hai.
- **Agar memory kam hai aur `n` bahut bada hai?** Yahan counts 32 bits me aate hain. 10^9 letters ke board ke liye tum use tukdon me padhoge aur `pre` sirf har 1000th letter par rakhoge, phir har sawaal par zyaada se zyaada 999 letters seedhe ginoge.
- **Agar sawaal 0-based hon, jaise `s[l..r]` `0 ≤ l ≤ r < n` ke saath?** Tab jawab `pre[r + 1] - pre[l]` hai. Wahi idea, ek se khiska hua: code se pehle khiskaav likh lo.
- **Agar string me uppercase letters bhi hon?** Pehle har letter ko lower karo, ya test me `A`, `E`, `I`, `O`, `U` jodo. Poochho ki kya matlab hai.

**Revision card:** vowels ko 1 aur baaki ko 0 se mark karo; `pre[0] = 0`, `pre[i] = pre[i - 1] + mark(s[i - 1])`; jawab `pre[r] - pre[l - 1]`; O(n + q); letter `i` `s[i - 1]` hai, `y` vowel nahi, aur har sawaal par hissa kabhi dobara scan mat karo.

**"Range me ek tarah ke kitne" ko 0 aur 1 ke jod me badlo, aur ek prefix array har sawaal ka jawab ek ghatav se deta hai.**
