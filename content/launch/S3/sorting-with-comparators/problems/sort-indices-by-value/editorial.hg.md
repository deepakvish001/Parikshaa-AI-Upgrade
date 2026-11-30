## Samasya

**Accounts 1 se `n` tak ke balances diye hain; account numbers sabse kam balance se sabse zyada tak print karo; barabar balance par chhota account number pehle.**

```
Input:
5
300 -50 300 0 -50

Output:
2 5 4 1 3
```

Sabse kam balance −50 hai, aur 2 accounts ka hai: account 2 aur account 5. Chhota number pehle jaata hai, to 2 aur phir 5. Phir aata hai account 4, 0 ke saath. Aakhir me accounts 1 aur 3, dono 300 ke saath, phir se number ke order me.

## Samasya samjho

Turant code par mat koodo. Numbers sort karna hume aata hai. Yahan twist ye hai ki hume print karna hai ki har number **kahan** tha, number khud nahi. Chalo statement dheere padhte hain.

Statement ko tod kar dekho:

- **Ek account ek number aur ek balance hai.** Account number bas input line me balance ki position hai: 1st balance account 1 ka hai, 2nd account 2 ka, aur aise hi aage.
- **Hum balance se sort karte hain, par account numbers print karte hain.** Balances order tay karte hain. Output me balance kabhi nahi dikhta.
- **Barabar balances ka ek rule hai.** Chhota account number pehle jaata hai. To order poori tarah fixed hai: kisi 2 accounts ka number same nahi.
- **Balances negative ho sakte hain.** Jis account ne jitna rakha usse zyada udhaar liya, uska balance 0 se neeche hai, aur wo 0 ya usse upar wale har account se pehle aata hai.

Hal pata nahi, par dhaancha pata hai:

```
read the balances -> sort the account numbers by their balances -> print the account numbers
```

> **Note:** Is kaam ka ek naam hai: **argsort**, "the arguments that sort" ka chhota roop. Matlab "mujhe sorted order me positions do, sorted values nahi". Python ki NumPy me to isi naam ka function bhi hai. Ye ranking me, results ko unki IDs ke saath print karne me, aur kai greedy problems me aata hai.

### Input ke sawaal

- Kitne accounts? **1 se 5 · 10^4 tak.**
- Balance kitna bada? **−2 · 10^9 se 2 · 10^9 tak.** 32-bit `int` 2147483647 tak ki values rakhta hai, to har balance usme aata hai. Par ye yaad rakho: 2 balances ka **farak** 4 · 10^9 tak ho sakta hai. Wo nahi aata. Hum dekhenge ye kyun maayne rakhta hai.
- Kya balances repeat ho sakte hain? **Haan.** Kai accounts me same rakam ho sakti hai.

### Output ke sawaal

- Kitne numbers? **`n`**, 1 line par, spaces se alag.
- Kya order unique hai? **Haan.** Balance faisla karta hai, aur jab tie ho, to account number faisla karta hai.

Ab kaam pata hai. Chalo hal dhoondhte hain.

## Hal tak pahuncho

Chalo kuch chhote banks ko haath se order me lagate hain.

**Example 1:** balances `300 -50 300 0 -50` → `2 5 4 1 3`.

**Kyun ye example?** Isme 2 ties hain, ek neeche (−50) aur ek upar (300). Dono ties me chhota account number pehle jaana chahiye. Isme ek negative balance aur ek 0 bhi hai, to balance ka sign maayne rakhta hai.

**Example 2:** balances `7 6 5 4` → `4 3 2 1`.

**Kyun ye example?** Har balance alag hai, aur wo ghat-te jaate hain. To jawab account numbers ulte kram me hai. Jo program account numbers input order me print kare, ya account numbers ko khud unhi se sort kare, wo yahan fail hota hai.

**Example 3:** balances `2000000000 -2000000000 0` → `2 3 1`.

**Kyun ye example?** Isme 2 extreme balances hain. Unke beech ka farak 4 · 10^9 hai, jitna `int` rakh sakta hai usse zyada. Jo comparator 2 balances ko minus karke faisla kare, use yahan galat sign milta hai, jaisa hum dekhenge.

Har baar haath se humne kya kiya? Humne balances ko **nahi** hilaya. Humne account numbers dekhe aur unme se 2 ke liye poocha: kiska balance kam hai? Agar balances same the, to poocha: kiska number chhota hai? Phir account numbers us order me likhe.

Observations:

- Jo cheez hum order me lagate hain wo **account numbers** ki list hai, balances ki list nahi.
- 2 account numbers compare karne ke liye hum unke balances dekhte hain. Account number balance list me ek pointer jaisa hai.
- Jab balances tie hon, to account numbers khud tie todte hain.

### Brute force

Seedha tareeka wahi hai jaise haath se list banaoge. Bache hue saare accounts dekho, jo agla aana chahiye use chuno, uska number likho, use kaat do, aur dohraao.

```
left = all accounts
while left is not empty:
    best = the first account in left
    for each account a in left:
        if bal[a] < bal[best], or (bal[a] == bal[best] and a < best):
            best = a
    print best and remove it from left
```

Ye **selection sort** hai, aur saaf taur par sahi hai: har baar wahi account print karta hai jo agla hona chahiye.

Isme lagbhag n · (n − 1) / 2 checks lagte hain. n = 5 · 10^4 par ye lagbhag 1.25 · 10^9 checks hain. Python me isme kai minute lagte hain. Hum ise sirf chhote tests par tez hal jaanchne ke liye rakhte hain.

Ab pehla lalchaane wala galat mod. "Sorting tez hai, to balances sort karte hain, aur phir har balance ka account number dobara dhoondh lete hain." Example 1 me sorted balances hain −50, −50, 0, 300, 300. Ab hum dhoondhte hain "−50 kis account ka hai?" Maan lo hum balance se account number ka ek map rakhte hain. Account 2 aur account 5 dono ka −50 hai, to map unme se sirf 1 rakh sakta hai, jo aakhir me likha gaya: 5. **Lekin ye galat jawab deta hai!** Ye `5 5 4 3 3` print karta hai. Account 5 2 baar aata hai aur account 2 kabhi nahi. Ek baar khaali balances sort kar diye, to balance aur uske account ka rishta toot jaata hai, aur ties ki wajah se use wapas paana namumkin hai.

Isi idea ka ek roop har sorted balance ko input line me dhoondhta hai, C++ me `find` se ya Java me `indexOf` se. Ye doosri taraf se waise hi fail hota hai: ye hamesha us balance wala **pehla** account dhoondhta hai, to `2 2 4 1 1` print karta hai. Aur har search poori line par chalti hai, to ye O(n^2) bhi hai. "Account ko used mark karo" se patch karne par ye sahi ho jaata hai, par phir bhi dheema. Asli dikkat ye hai ki humne galat cheez sort ki.

### Optimal

Fix hamara observation hi hai: **account numbers sort karo, aur comparator ko balances padhne do.**

Hum positions ka ek array banate hain `order = [0, 1, 2, …, n − 1]`. Phir `order` ko 2 positions `i` aur `j` ke liye is rule se sort karte hain:

- agar `bal[i] != bal[j]`: `i` pehle jaata hai jab `bal[i] < bal[j]`;
- warna: `i` pehle jaata hai jab `i < j`.

Aakhir me har position + 1 print karte hain, kyunki positions 0 se shuru hoti hain aur account numbers 1 se.

**C++: reference se capture karne wala lambda.** Comparator ko `bal` vector dekhna hai. Lambda apne aas paas ke variables ko "capture" kar sakta hai. `[&]` unhe **reference se** capture karta hai: lambda wahi `bal` use karta hai, uski copy nahi banata.

```cpp
vector<int> order(n);
iota(order.begin(), order.end(), 0);       // 0, 1, 2, ..., n - 1
auto before = [&](int i, int j) {
    if (bal[i] != bal[j]) return bal[i] < bal[j];
    return i < j;
};
sort(order.begin(), order.end(), before);
```

Ye comparator sahi kyun hai? Ye jawab deta hai "kya `i` `j` se pehle jaata hai?" aur hamare 2 rules order me follow karta hai. Ye **strict** hai: `i == j` ke liye dono checks false hain, to ye kabhi "i pehle i" nahi kehta. Aur ye 2 alag positions ko kabhi barabar nahi kehta, kyunki wo hamesha `i < j` me alag hoti hain. To theek 1 sorted order hai, aur `sort` ko wahi milna hai.

`[=]` kyun nahi, `[&]` kyun? `[=]` `bal` ki copy lambda me daal deta. Usse bura, `sort` apne code ke andar comparator ko value se idhar udhar pass karta hai, to copy kai baar ban sakti hai. 5 · 10^4 balances ke saath ye dheema aur bekaar hai. `[&]` kuch copy nahi karta.

> **Note:** `std::sort` **stable nahi** hai: jin items ko comparator barabar kehta hai wo kisi bhi order me nikal sakte hain. Agar lambda sirf `bal[i] < bal[j]` check karta, to Example 1 me accounts 2 aur 5 5, 2 ban kar nikal sakte the. Hamara tie-break `i < j` rule se har jodi ka faisla karwata hai, to stability ab maayne nahi rakhti.

Chalo rule ko Example 1 par check karte hain. Balances hain `bal = [300, -50, 300, 0, -50]` positions 0 se 4 par. Positions 1 aur 4 compare karo: dono balances −50 hain, to tie-break faisla karta hai, aur 1 < 4 1 ko pehle rakhta hai. Positions 4 aur 3 compare karo: −50 < 0, to 4 3 se pehle jaata hai. Positions 0 aur 2 compare karo: dono 300, aur 0 < 2. Sorted positions hain 1, 4, 3, 0, 2, aur 1 jodne par `2 5 4 1 3` milta hai. Yahi expected output hai.

**Java: ek `Integer[]` aur `Integer.compare`.** Java ka `Comparator` objects par kaam karta hai, to positions `Integer` honi chahiye, `int` nahi:

```java
Integer[] order = new Integer[n];
for (int i = 0; i < n; i++) order[i] = i;
Arrays.sort(order, (i, j) -> bal[i] != bal[j] ? Integer.compare(bal[i], bal[j]) : Integer.compare(i, j));
```

Lambda `bal` padh sakta hai kyunki bharne ke baad wo kabhi nahi badalta; Java ise "effectively final" kehta hai. `Integer.compare(x, y)` negative number lautata hai jab `x < y`, 0 jab barabar, aur positive number jab `x > y`. Negative result ka matlab "pehla argument pehle jaata hai".

Yahan aata hai doosra lalchaane wala galat mod: `Integer.compare` ki jagah `bal[i] - bal[j]` likhna. Ye chhota hai, aur chhote numbers par chalta hai. Example 3 lo: `bal[0] = 2000000000` aur `bal[1] = -2000000000`. Asli farak 4 · 10^9 hai. `int` use rakh nahi sakta, to wo ghoom jaata hai: 4000000000 − 4294967296 = −294967296. Ye negative hai, to comparator kehta hai "account 1 account 2 se pehle jaata hai", aur sabse ameer account sabse gareeb ke aage aa jaata hai. Java shayad "Comparison method violates its general contract!" bhi phenk de, kyunki rule ab consistent nahi.

Java me objects par `Arrays.sort` stable hai, to wahan `i` wala tie-break sach me zaroori nahi. Hum phir bhi likhte hain: tab rule theek wahi kehta hai jo statement kehta hai, aur har language me ek jaisa chalta hai.

**Boxing ke bina Java: 2 numbers ko 1 `long` me pack karo.** 5 · 10^4 positions ko `Integer` objects me boxing yahan theek hai, par ek tez trick hai. Har balance ko khiska kar kam se kam 0 banao, use `long` ke upar wale hisse me rakho, aur position ko neeche wale hisse me:

```java
long[] key = new long[n];
for (int i = 0; i < n; i++) key[i] = ((long) bal[i] + 2000000000L) * 65536 + i;
Arrays.sort(key);
// the position is key[i] % 65536
```

Khiskaya hua balance 0 aur 4 · 10^9 ke beech hai, aur 65536 kisi bhi position se bada hai, to neeche wala hissa kabhi upar wale me nahi failta. 2 keys compare karna pehle balances compare karta hai aur phir positions: bilkul hamara rule. Sabse badi key lagbhag 2.6 · 10^14 hai, `long` ke bahut andar. Jodne se pehle `(long)` dhyan do; uske bina `bal[i] + 2000000000` pehle `int` ki tarah overflow ho jaata.

**Python aur JavaScript.** Python me `order.sort(key=lambda i: (bal[i], i))` positions ko tuple key se sort karta hai: pehle balance, phir position. JavaScript me `order.sort((i, j) => (bal[i] !== bal[j] ? bal[i] - bal[j] : i - j))` chalta hai, kyunki JavaScript numbers 4 · 10^9 ko exact rakhte hain; koi 32-bit ghoomna nahi.

Ek shortcut bhi jaanne laayak hai: pairs `(bal[i], i)` ko default order se sort karo. Ye wahi idea hai, comparator ki jagah data ke roop me likha. Index array tab behtar hai jab har record bada ho, kyunki tab sort sirf chhote integers hilata hai.

## Code likho

Rule saaf ho to code chhota hai. Pehle sanity checks:

- Kya hum **positions** sort kar rahe hain, balances nahi?
- Kya comparator `bal[i]` ko `bal[j]` se compare karta hai, aur uske baad hi `i` ko `j` se?
- C++ me kya capture `[&]` hai?
- Java me kya `Integer.compare` hai, kabhi subtraction nahi?
- Kya hum position + 1 print karte hain?
- Kya input tez padha ja raha hai, minus sign ke saath, aur output 1 string me ban raha hai?

[[code-tabs]]

C++ aur Java code milte hain: padho, positions bharo, unhe 2 kadam wale rule se sort karo, print karo. Dono readers minus sign haath se sambhalte hain: wo kisi digit ya `-` tak skip karte hain, sign yaad rakhte hain, digits padhte hain, aur aakhir me sign lagate hain. C me `qsort` lambda nahi le sakta, to reference balances ka ek global pointer rakhta hai, aur compare function usi se `bal[i]` aur `bal[j]` padhta hai. Ye `(x > y) - (x < y)` lautata hai, jo −1, 0 ya 1 hai aur kabhi overflow nahi hota.

Output 1 line par 5 · 10^4 tak numbers hai. Har reference use 1 string ya `StringBuilder` me banata hai, har number ke baad ek space ke saath, aur phir aakhri space ko newline bana deta hai. Is tarah line ke end me koi extra space nahi rehta, aur poori line ek saath likhi jaati hai.

> **Note:** Compare function se kabhi `a - b` mat lautao jab `a` aur `b` door door ho sakte hon. Ye chaalaak lagta hai, par overflow hota hai. C++ me comparator `bool` lautata hai, to ye dikkat aati hi nahi; Java aur C me, jahan compare `int` lautata hai, `Integer.compare` ya `(a > b) - (a < b)` use karo.

## Jaancho aur seekho

Chalo code ko 5 balances par chalate hain: `40 -10 40 -70 -10`. Hum positions, sort, aur print hote account numbers dekhte hain.

[[visual:argsort-dry-run]]

Positions 0, 1, 2, 3, 4 se shuru hoti hain, aur balances apni jagah rehte hain. Sort ke baad position 3 pehli hai, kyunki uska balance −70 sabse kam hai. Phir positions 1 aur 4 −10 par tie hain, aur 1 < 4 1 ko pehle rakhta hai. Phir positions 0 aur 2 40 par tie hain, aur 0 pehle jaata hai. To order hai 3, 1, 4, 0, 2, aur 1 jodne par 4, 2, 5, 1, 3 print hota hai.

**Time complexity:** sort ke liye O(n log n), n = 5 · 10^4 par lagbhag 8 · 10^5 comparisons. Har comparison 2 balances aur shayad 2 positions padhta hai, to O(1) hai. Padhna aur print karna O(n) hai.

**Space complexity:** balances, positions aur output ke liye O(n).

Dilchasp observations:

- **Jo print karte ho wahi sort karo.** Hum positions print karte hain, to positions sort karte hain. Values sirf comparator ke andar kaam aati hain.
- **Position se tie-break kisi bhi sort ko stable jaisa bana deta hai.** Isiliye C++ code sahi hai, bhale hi `std::sort` stable nahi.
- **Subtraction comparison nahi hai.** `a - b` ka sign tabhi sahi hai jab tak wo type me aata hai.

Humne kaise test kiya:

- Brute force, rule likhe hue selection sort, ne har chhota test jaancha.
- Bahut barabar balances wale tests "har balance ki 1 position" wala lookup aur bina tie-break wala comparator, dono pakadte hain.
- Gayab tie-break chhote inputs par chhup jaata hai. Lagbhag 16 ya kam items ke liye aam `std::sort` insertion sort se khatam hota hai, jo sanyog se barabar items ko order me rakhta hai. To bug sirf lambi lists par dikhta hai, aur hamare tests me 30, 40 aur 5 · 10^4 accounts ki lists hain, bahut ties ke saath.
- 2 · 10^9 aur −2 · 10^9 balances wale tests Java me `bal[i] - bal[j]` pakadte hain.
- Ghat-te balances, aur sirf negative balances, order aur sign jaanchte hain.

Aam galtiyan:

- Balances sort karke account numbers kho dena.
- Tie-break chhod dena aur `std::sort` par input order rakhne ka bharosa karna.
- Java comparator se `bal[i] - bal[j]` lautana.
- `bal` ko value se capture karna, `[=]`, jo use baar baar copy karta hai.
- Position + 1 ki jagah position print karna.

Is chapter ki related problems: `stable-roll-call` (barabar keys ko apna input order rakhna hai) aur `kth-after-sort` (1 sort, phir bahut saare sawaal).

Interview follow-ups:

- **Agar har account ka rank chahiye: "account 1 4th hai"?** `order` sort karne ke baad uspar chalo: `rank[order[p]] = p + 1`. Ye "inverse" array har account ke liye list me uski jagah batata hai. Ye O(n) extra hai.
- **Agar order sabse zyada balance se neeche ho, par ties phir bhi chhote number se?** Sirf pehla rule badlo: alag hon to `return bal[i] > bal[j];`. Ties ke liye `i < j` rakho. Poori list bas ulti mat karo, kyunki usse ties bhi ulat jaayengi.
- **Kya `stable_sort` tie-break hata sakta hai?** Haan, yahan. `stable_sort` barabar items ko unke shuruaati order me rakhta hai, aur `order` 0, 1, 2, … se shuru hota hai, jo pehle se hi hamara chahiya hua tie order hai. To sirf `bal[i] < bal[j]` ke saath `stable_sort` same jawab deta hai. Saaf likha tie-break phir bhi zyada clear hai.
- **Agar har account ka naam aur branch bhi ho, aur ye 3 cheezein print karni hon to?** Positions ko waise hi sort karo aur har position ke liye `name[i]`, `branch[i]` aur `bal[i]` print karo. Data kabhi nahi hilta; sirf chhota index array hilta hai.
- **Agar values balances ki jagah naam hon to?** Dhaanche me kuch nahi badalta. Lambda `name[i]` ko `name[j]` se compare karta hai (Java me `name[i].compareTo(name[j])`), aur ties phir bhi `i < j` se. Positions sort karna yahan aur bhi kaam ka hai, kyunki lambi strings hilana chhote integers hilane se dheema hai.
- **Agar sirf 10 sabse kam wale accounts chahiye to?** `order` par same lambda ke saath `partial_sort` use karo. Ye pehle 10 ko lagbhag O(n log 10) time me jagah par rakh deta hai.

**Revision card:** values padhne wale comparator se index array sort karo: C++ `[&](int i, int j) { return bal[i] != bal[j] ? bal[i] < bal[j] : i < j; }`, Java `Integer[]` `Integer.compare` ke saath; O(n log n); khaali values kabhi sort mat karo, tie-break kabhi mat chhodo, kabhi minus mat karo.

**Jab jawab "kahan" ho, to positions sort karo aur comparator ko values dekhne do.**
