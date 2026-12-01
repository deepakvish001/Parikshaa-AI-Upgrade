## Samasya

**`n` orders ke flavour codes `a[1..n]` diye hain. Top count wo sabse badi ginti hai jitni baar koi ek code aata hai. Lagaatar orders ka sabse chhota span dhoondho jiska apna top count poore din ke top count ke barabar ho, aur uski length aur start print karo. Tie par sabse pehla start print karo.**

```
Input:
7
3 5 3 8 5 5 3

Output:
5 2
```

Code 3 kul 3 baar aata hai aur code 5 bhi 3 baar, to din ka top count 3 hai. Top count 3 wale span me code 3 ki saari 3 copies honi chahiye ya code 5 ki saari 3 copies. Code 3 ki copies orders 1, 3 aur 7 par hain, to unhe order 1 se order 7 tak ka span chahiye, jo 7 orders lamba hai. Code 5 ki copies orders 2, 5 aur 6 par hain, to unhe orders 2 se 6 chahiye, jo 5 orders lamba hai. Chhota wala order 2 se shuru hone wale 5 orders hain, to hum `5 2` print karte hain.

## Samasya samjho

Turant code par mat koodo. Statement ke do shabd poori problem uthaate hain, to pehle unhe pakka karte hain: **top count** aur **span**.

Kisi list ka **top count** ek single number hai: usme kisi bhi value ki sabse badi frequency. `3 5 3 8 5 5 3` me frequencies hain 3 → 3, 5 → 3, 8 → 1, to top count 3 hai. Ye code khud nahi hai, aur ye bhi nahi ki kitne codes us tak pahunchte hain. Ye sirf ginti hai.

**Span** lagaatar orders ka ek block hai: wo kisi order `s` se shuru hota hai aur uski koi length `L` hai, to wo `a[s], a[s + 1], ..., a[s + L - 1]` ko dhakta hai. Span ke andar hum koi order skip nahi kar sakte.

Ab asli baat, jo aasaani se chhoot jaati hai: **kisi span ka top count poore din se zyada kabhi nahi ho sakta.** Span din ka ek hissa hai, to har code usme utni hi baar ya kam aata hai jitna poore din me. To "span ka top count din ke barabar hai" ka matlab hai "koi code span me utni baar aata hai jitni baar poore din me", yaani **span me kisi top count wale code ki har copy hai**.

Isse sawaal poora badal jaata hai. Ab hum saare spans par search nahi kar rahe. Hume sirf un codes ko dekhna hai jo top count tak pahunchte hain, aur har ek ke liye poochna hai: uski saari copies rakhne wala sabse chhota span kaunsa hai?

Wo details jo output tay karti hain:

- **Kai codes top count tak pahunch sakte hain.** Example me 3 aur 5 dono pahunchte hain. Hume sabko dekhna hai, sirf pehle mile wale ko nahi.
- **Length orders ginti hai, dono sire shaamil.** Order 2 se order 6 tak `6 - 2 + 1 = 5` orders hain, 4 nahi.
- **Tie sabse pehle start ko jaata hai.** Agar 2 top codes same length ke span dete hain, to jo pehle shuru hota hai wo jeet ta hai.
- **Orders 1 se gine jaate hain.** Jo start hum print karte hain wo 1-based hai, chahe code ke andar array 0-based ho.

Hal ka dhaancha, hal jaanne se pehle:

```
read a -> count every code, remember where it first and last appears -> top = largest count
       -> for each code with the top count: span = first..last -> keep the shortest (earliest on ties) -> print
```

> **Note:** Jab problem ek hisse ko poore se compare karti hai ("span ka top count din ke barabar hai"), to pehle poocho ki kaunsi disha impossible hai. Yahan hissa poore ko kabhi nahi hara sakta, to "barabar" ka asli matlab hai "hisse me kisi cheez ka sab kuch hai". Ye ek vaakya saare spans par search ko kuch codes par search me badal deta hai.

### Input ke baare me sawaal

- Kitne orders? **1 se 2 · 10^5 tak.** Akela ek order bhi allowed hai.
- Code kitna bada? **1 se 10^9 tak.** Ye code se index hone wale array ke liye bahut bada hai: 10^9 counters ke array ko 4 GB chahiye. Hume hash map chahiye, ya sorting.
- Kya codes repeat hote hain? **Haan, poori baat yahi hai.** Code kahin bhi, kitni bhi baar aa sakta hai.
- Kya har code alag ho sakta hai? **Haan.** Tab top count 1 hai.

### Output ke baare me sawaal

- Kya hamesha jawab hai? **Haan.** Poora din ek span hai, aur uska top count seedha din ka top count hai. To sabse chhota span maujood hai aur uski length zyada se zyada `n` hai.
- Agar har code ek baar aata hai to? **Top count 1 hai, aur akela ek order hi top count 1 rakhta hai.** Aisa sabse pehla span order 1 hai, to jawab `1 1` hai.
- Kya kai output sahi ho sakte hain? **Nahi.** Tie ka niyam start tay karta hai.

Chhote sawaal, par har ek code ko shape deta hai: array ki jagah hash map, length me `+ 1`, har top code par scan aur tie ke liye strict comparison.

Ab task pata hai. Chalo hal dhoondhte hain.

## Hal tak pahuncho

Chalo pehle kuch cases haath se nikaalte hain.

**Example 1:** `3 5 3 8 5 5 3` → `5 2`.

**Kyun ye example?** 2 alag codes top count tak pahunchte hain, aur jo pehle aata hai (code 3) uska span lamba hai. Jo hal pehle top code par ruk jaata hai wo `7 1` print karta hai. Ye ye bhi dikhata hai ki sabse chhota span sirf "sabse ghana block" nahi hai: code 5 orders 2, 5 aur 6 par hai, beech me orders 3 aur 4 hain, aur unhe bhi shaamil karna padta hai.

**Example 2:** `4 9 9 4 2 2` → `2 2`.

**Kyun ye example?** Har code do baar aata hai, to saare 3 codes top codes hain. Code 4 ko orders 1 se 4 chahiye. Code 9 ko orders 2 se 3 aur code 2 ko orders 5 se 6. 2 span length 2 par tie hain, aur pehla wala, order 2 se shuru, jeetna chahiye. `<` ki jagah `<=` wala hal `2 5` print karta hai.

**Example 3:** `7 1 2 3 4` → `1 1`.

**Kyun ye example?** Har code alag hai, to top count 1 hai. Har akela order length 1 ka span hai jiska top count 1 hai. Ye sabse chhota mumkin jawab hai, aur tie ka niyam order 1 chunta hai.

Chalo Example 1 par index 0 se shuru karte hain aur orders padhte hue ek chhoti table rakhte hain. Har code ke liye uska count, pehli position aur aakhri position likhte hain (yahan 1-based, orders se match karne ke liye):

- Order 1, code 3: count 1, first 1, last 1.
- Order 2, code 5: count 1, first 2, last 2.
- Order 3, code 3: count 2, first 1, last 3.
- Order 4, code 8: count 1, first 4, last 4.
- Order 5, code 5: count 2, first 2, last 5.
- Order 6, code 5: count 3, first 2, last 6.
- Order 7, code 3: count 3, first 1, last 7.

Pass ke baad top count 3 hai. Count 3 wale codes 3 aur 5 hain. Code 3 ko orders 1 se 7 chahiye, length 7. Code 5 ko orders 2 se 6 chahiye, length 5. Jawab `5 2` hai.

Observations:

- **Span me 1 top code ki har copy honi chahiye.** Ye "hissa poore ko kabhi nahi hara sakta" se nikalta hai.
- **Top code `x` ke liye sabse chhota aisa span theek `first[x]` se `last[x]` tak hai.** Ye chhota nahi ho sakta, kyunki ise pehli aur aakhri dono copy tak pahunchna hai. Aur ye span sach me kaam karta hai, kyunki isme `x` ki saari `top` copies hain.
- **Span ke andar ke baaki codes maayne nahi rakhte.** Wo span ka top count din se upar nahi le ja sakte.
- **To har code ke liye sirf 3 numbers chahiye:** uska count, pehli position aur aakhri position. Ye saare 3 numbers 1 pass me milte hain.

### Brute force

Seedha tareeka statement ko shabd-dar-shabd follow karta hai: har span aazmao aur uska top count check karo.

```
top = top count of the whole day
best = none
for l = 1 to n:
    clear the counts, high = 0
    for r = l to n:
        add a[r] to the counts, high = max(high, count of a[r])
        if high == top:
            if best is none or r - l + 1 < best length: best = (r - l + 1, l)
            stop growing this l      // a longer span from l cannot be shorter
print best
```

Ye saaf taur par sahi hai. Fixed start `l` ke liye `a[l..r]` ka top count `r` badhne ke saath sirf badhta hai, to jo pehla `r` `top` tak pahunchta hai wo `l` se sabse chhota span deta hai. Hum har `l` order me aazmaate hain aur best ko sirf strictly chhoti length par badalte hain, to tie par sabse pehla start rehta hai.

Ye kitna slow hai? Har `l` ke liye andar ka loop `n` tak chal sakta hai. Socho `3 1 2 4 5 ... 3` jahan akela repeat hone wala code dono siron par hai: order 1 ke baad ke har start se andar ka loop kabhi top count tak nahi pahunchta aur end tak chalta hai. Ye lagbhag `n · n / 2` steps hain. `n = 2 · 10^5` ke liye ye **2 · 10^10 steps** hain, har ek me hash map update. C++ ko bhi iske liye 1 second se kahin zyada chahiye. Chhote tests par ye accha checker hai, aur yahi hamara `brute.py` hai.

> **Note:** "Har start ke liye tab tak badhao jab tak condition sach na ho, phir ruko" ek accha brute force hai jab condition span badhne ke saath sirf aasaan hoti hai. Ye sahi hai, par uska worst case phir bhi lagbhag `n^2 / 2` hai, aur tests usi case tak pahunchne ke liye bane hain.

### Optimal

Observations poora algorithm pehle hi de dete hain. Hume har code ke liye uska count, pehli position aur aakhri position chahiye. 3 hash maps, 1 pass me bhare hue:

```
for i = 0 to n - 1:
    x = a[i]
    if x is not in first: first[x] = i
    last[x] = i
    cnt[x] = cnt[x] + 1
top = largest value in cnt
for every code x, in order of first[x]:
    if cnt[x] == top:
        length = last[x] - first[x] + 1
        if length < best_len: best_len = length, best_start = first[x] + 1
print best_len, best_start
```

"`first[x]` ke order me" kyun? Kyunki tie ka niyam start ke baare me hai, aur `x` ke span ka start `first[x]` hai. Agar hum codes ko unki pehli position ke order me dekhein aur sirf strictly chhoti length par badlein, to sabse chhoti length wala pehla code jeet ta hai, aur wahi sabse pehla start hai. Python dicts aur JavaScript Maps insertion order rakhte hain, to `first` ki keys dekhna ye muft me kar deta hai. C++ aur Java me hum ek chhoti list `order` rakhte hain aur code ko pehli baar dekhne par usme jodte hain.

Chalo Example 2 ko 0-based positions ke saath chalate hain, `4 9 9 4 2 2`:

- `i = 0`, code 4: `first[4] = 0`, `last[4] = 0`, `cnt[4] = 1`.
- `i = 1`, code 9: `first[9] = 1`, `last[9] = 1`, `cnt[9] = 1`.
- `i = 2`, code 9: `last[9] = 2`, `cnt[9] = 2`.
- `i = 3`, code 4: `last[4] = 3`, `cnt[4] = 2`.
- `i = 4`, code 2: `first[2] = 4`, `last[2] = 4`, `cnt[2] = 1`.
- `i = 5`, code 2: `last[2] = 5`, `cnt[2] = 2`.

Top count 2 hai, aur har code ka yahi hai. Pehli position ke order me:

- Code 4: `3 - 0 + 1 = 4`. Shuruaati `n + 1 = 7` se chhota, to best order 1 par 4 hai.
- Code 9: `2 - 1 + 1 = 2`. Chhota, to best order 2 par 2 hai.
- Code 2: `5 - 4 + 1 = 2`. Chhota nahi, sirf barabar, to best order 2 par hi rehta hai.

Hum `2 2` print karte hain. Sahi.

**Ye sahi kyun hai?** Jis bhi span ka top count `top` ke barabar hai, usme kisi code `x` ki saari `top` copies hain jahan `cnt[x] = top`, to wo positions `first[x]` se `last[x]` tak dhakta hai aur uski length kam se kam `last[x] - first[x] + 1` hai. Doosri taraf, span `first[x]..last[x]` khud `x` ki saari `top` copies rakhta hai, aur usme koi code `top` se zyada baar nahi aa sakta, to uska top count theek `top` hai. To sabse chhota jawab top codes par sabse chhota `last[x] - first[x] + 1` hai, aur dekhne ka order tie sambhalta hai.

Ab lalchaane wale galat mod.

Pehla hai pehle top code par ruk jaana. Tum `top = 3` nikaalte ho, codes scan karte ho, dekhte ho ki code 3 ka count 3 hai, uska span print karte ho aur ruk jaate ho. Example 1 par ye `7 1` print karta hai. **Par ye galat jawab deta hai!** Code 5 ka count bhi 3 hai, aur uski copies zyada paas paas hain. Seekh: "sabse zyada count wala code" unique nahi hota. Jab problem "sabse chhota" kehti hai, to har candidate compare karna padta hai.

Doosra galat mod length hai. Position 1 se position 5 tak ka fark 4 hai, aur wo length jaisa lagta hai. Par span positions 1, 2, 3, 4 aur 5 rakhta hai: ye 5 orders hain. `last - first` likhne se har jawab 1 chhota ho jaata hai. 1 order ke saath jaldi check: `first = last`, to `last - first = 0`, par 1 order ke span ki length 1 hai.

Teesra galat mod seedha count array hai. Pichhli kai problems me values chhoti thi, jaise 0 se 100 tak marks, aur `int cnt[101]` perfect tha. Yahan code 10^9 ho sakta hai. Size 100001 ke array par `a[i] = 10^9` ke saath `cnt[a[i]]` array se bahut door likhta hai. C++ me ye undefined behaviour hai: crash ho sakta hai, ya chupchaap doosra data kharab kar sakta hai. Count array map ko tabhi harata hai jab values chhoti aur pata hon. Yahan aisa nahi hai, to hum hash map use karte hain.

Chautha galat mod comparison me `<=` hai. Ye sabse chhoti length phir bhi dhoondhta hai, par tie par baad wala code pehle wale ko badal deta hai, aur Example 2 `2 5` print karta hai. Jab problem me tie ka niyam ho, to operator jawab ka hissa hai.

**C++: 3 hash maps aur pehli baar dekhe gaye order me codes ki list.**

```cpp
unordered_map<long long, int> cnt, first, last;
cnt.reserve(2 * n); first.reserve(2 * n); last.reserve(2 * n);
vector<long long> order;
for (int i = 0; i < n; i++) {
    long long x = a[i];
    if (!first.count(x)) { first[x] = i; order.push_back(x); }
    last[x] = i;
    cnt[x]++;
}
int top = 0;
for (auto &kv : cnt) top = std::max(top, kv.second);
int bestLen = n + 1, bestStart = 0;
for (long long x : order) {
    if (cnt[x] == top) {
        int length = last[x] - first[x] + 1;
        if (length < bestLen) { bestLen = length; bestStart = first[x] + 1; }
    }
}
cout << bestLen << " " << bestStart << "\n";
```

`reserve` calls saari keys ke liye pehle se jagah bana dete hain, to 2 · 10^5 codes daalte waqt maps baar baar rehash nahi karte.

**Java: wahi `HashMap` aur `merge` ke saath.**

```java
HashMap<Integer, Integer> cnt = new HashMap<>(), first = new HashMap<>(), last = new HashMap<>();
ArrayList<Integer> order = new ArrayList<>();
for (int i = 0; i < n; i++) {
    int x = a[i];
    if (!first.containsKey(x)) { first.put(x, i); order.add(x); }
    last.put(x, i);
    cnt.merge(x, 1, Integer::sum);
}
int top = 0;
for (int c : cnt.values()) top = Math.max(top, c);
int bestLen = n + 1, bestStart = 0;
for (int x : order) {
    if (cnt.get(x) == top) {
        int length = last.get(x) - first.get(x) + 1;
        if (length < bestLen) { bestLen = length; bestStart = first.get(x) + 1; }
    }
}
System.out.println(bestLen + " " + bestStart);
```

`cnt.merge(x, 1, Integer::sum)` "`x` ke count me 1 jodo, 0 se shuru karke" likhne ka chhota tareeka hai. Ek Java jaal: `cnt.get(x) == top` ek `Integer` ko `int` se compare karta hai, to Java unbox karke numbers compare karta hai, jo hume chahiye. 2 `Integer` objects ko `==` se compare karna references compare karta hai aur 127 se upar ke counts par toot jaata hai.

## Code likho

Agar observations saaf hain, to ye hissa chhota hai. Pehle sanity checks:

- Kya maps ka key type 10^9 tak ke codes rakhta hai? (`int` lagbhag 2.1 · 10^9 tak rakhta hai, to `int` keys theek hain; `long long` bhi theek hai.)
- Kya `first[x]` sirf tab set hota hai jab `x` pehli baar aata hai, aur `last[x]` har baar?
- Kya length `last - first + 1` hai?
- Kya saare top codes compare hote hain, sirf pehla nahi?
- Kya codes unki pehli position ke order me dekhe jaate hain, strict `<` ke saath?
- Kya print hone wala start 1-based hai?

[[code-tabs]]

Python, C++, Java aur JavaScript programs hash maps ke saath 1 pass karte hain, phir codes par 1 chhota loop. C program ke paas hash map nahi hai, to wo (code, position) ke pairs sort karta hai: tab barabar codes position ke order me agal-bagal baithte hain, aur har run seedha count, pehli position aur aakhri position deta hai. Sorting O(n log n) leta hai, phir bhi brute force se bahut neeche. Java input `In` reader se padhta hai, kyunki `Scanner` se 2 · 10^5 numbers slow honge.

## Jaancho aur seekho

Chalo code ko Example 1 par chalate hain aur 3 maps ko bharte dekhte hain.

[[visual:rush-span-dry-run]]

Pass counts 3 → 3, 5 → 3 aur 8 → 1 par khatam hota hai. Code 3 pehle check hota hai aur 7 ka span deta hai. Code 5 5 deta hai, jo chhota hai, to jawab order 2 se shuru hone wala 5 ban jaata hai.

**Time complexity:** average me O(n). Pass `n` hash map updates karta hai, har ek average me O(1), aur doosra loop har alag code ko ek baar dekhta hai. `n = 2 · 10^5` ke liye ye kuch lakh map operations hain, brute force ke lagbhag 2 · 10^10 steps ke saamne. Sort karne wala C version O(n log n) hai.

**Space complexity:** O(d), jahan `d` alag codes ki ginti hai, zyada se zyada `n`: har code ke 3 numbers.

Dilchasp observations:

- **Hissa poore ko kabhi nahi hara sakta.** Ye ek baat "same top count wala span dhoondho" ko "1 top code ki har copy dhako" me badal deti hai.
- **Pehli aur aakhri positions counts jitni hi kaam ki hain.** Frequency map batata hai kitni baar; first/last map batata hai kahan. Kai span problems ko dono chahiye.
- **"Sabse zyada aane wali value" aksar unique nahi hoti.** Hamesha poocho ki kya hota hai jab kai values top count share karti hain.
- **Insertion order muft ka tie breaker hai.** Codes ko pehli baar aane ke order me dekhna aur `<` use karna bina extra comparison ke sabse pehla start deta hai.

Humne kaise test kiya:

- Brute force, har start se span badhane wala, har chhote test par check hua.
- Jin tests me pehle top code ka span sabse lamba hai, wo "pehle top code par ruko" wali galti pakadte hain.
- Jin tests me kai codes count aur span length dono par tie hain, jaise repeat hone wala block `1 2 3 1 2 3 ...`, wo `<=` pakadte hain.
- 10^9 ke paas ke codes wale tests seedha count array crash karte hain.
- 1 order, har code barabar, aur har code alag wale tests sabse chhote aur sabse bade jawab cover karte hain.
- `n = 2 · 10^5` wale tests speed check karte hain.

Aam galtiyan:

- Sirf pehle top code ka span print karna.
- `last - first + 1` ki jagah `last - first` likhna.
- `<=` use karke tie par sabse baad wala start print karna.
- Aise code se array index karna jo 10^9 ho sakta hai.
- 0-based start print karna.
- Java me 2 `Integer` objects ko `==` se compare karna.

Is chapter ki related problems: `matching-jersey-pairs` (frequency map ko barabar pairs ki ginti me badalna), `common-step-size` (sabse zyada aane wali value apne tie ke niyam ke saath) aur `equal-row-column-pairs` (numbers ki jagah poori rows par frequency map).

Interview follow-ups:

- **Agar span khud print karna ho to?** `a[s..s + L - 1]` print karo; `s` aur `L` tumhe pata hi hain.
- **Agar orders stream ki tarah aayein aur har order ke baad jawab dena ho to?** 3 maps ke saath abhi ka top count aur abhi ka best bhi rakho. Jab kisi code ka count top count paar karta hai, top count badhta hai aur best us code ka span ban jaata hai. Jab barabar hota hai, uska span best se compare karo. Har order O(1) hai.
- **Agar diye gaye `k` ke liye wo sabse chhota span chahiye jisme koi code kam se kam `k` baar aaye?** Har code ki positions ki list me `k` lagaatar copies ki har window dekho: span `pos[j + k - 1] - pos[j] + 1` hai. Saare codes par milakar ye O(n) hai.
- **Agar codes chhote hon, maan lo 1 se 100?** Tab size 101 ke 3 seedhe arrays maps ki jagah le lete hain aur code aasaan aur tez ho jaata hai. Theek yahi wo jagah hai jahan count array map ko harata hai.

**Revision card:** 1 pass `cnt[x]`, `first[x]`, `last[x]` bharta hai; `top` = sabse bada count; har top code ka span `last[x] - first[x] + 1` hai; sabse chhota rakho, codes pehli baar dikhne ke order me, sirf `<` par badlo; length aur `first + 1` print karo.

**Jab hisse ko poore se match karna ho, to poocho kaunsi disha impossible hai: yahan span din ko kabhi nahi hara sakta, to use 1 top code ki har copy nigalni padti hai, aur pehli aur aakhri positions wo span turant de deti hain.**
