## Samasya

**Ek register me `n` bachche usi order me likhe hain jisme wo aaye, har ek ka naam aur 1 se 12 tak ki class. Unhe class ke hisaab se group karke print karo, sabse chhoti class pehle. Ek class ke andar register ka order rakho.**

```
Input:
6
ravi 5
anu 3
zoya 5
kabir 3
anu 4
dev 5

Output:
anu 3
kabir 3
anu 4
ravi 5
zoya 5
dev 5
```

Class 3 pehle aati hai: anu, phir kabir, jaise register me. Phir class 4 ki anu. Phir class 5 register order me: ravi, zoya, dev. dev ko ravi se pehle nahi khiskaya jaata, bhale hi "d" "r" se pehle aata hai.

## Samasya samjho

Kuch bhi likhne se pehle dheere padho aur sawaal poochho.

> **Note:** Is problem me sirf **ek** key hai, class. Doosra rule, "register ka order rakho", koi key nahi jise hum compare karein. Ye khud sort ki ek property hai, jise **stability** kehte hain.

Statement ko tod kar dekho:

- **Class se group karo**, class 1 se class 12 tak.
- **Class ke andar register order.** Jo bachcha pehle aaya, use pehle bulao.
- **Naam kabhi compare mat karo.** Naam sirf saath chalta hai.

Hal ka dhaancha:

```
list of (name, class) -> the same list, sorted by class only, ties in input order
```

### Input ke sawaal

- Kitne bachche? **1 se 5 × 10^4.**
- Classes? **1 se 12 tak poore numbers.** Inhe numbers ki tarah padho: text ki tarah "12" "6" se pehle aa jaata.
- Kya 2 bachchon ka naam same ho sakta hai? **Haan.** Wo 2 alag lines hi rehte hain.

### Output ke sawaal

- Har bachche ki ek line: naam, ek space, class.

## Hal tak pahuncho

Chalo kuch roll calls haath se karte hain.

**Example 1:** upar ke 6 bachche → `anu 3, kabir 3, anu 4, ravi 5, zoya 5, dev 5`.

**Kyun ye example?** Class 5 me 3 bachche hain, aur unka register order (ravi, zoya, dev) unka dictionary order nahi hai. Jo program naam bhi sort kare wo dev ko pehle rakh dega.

**Example 2:** meera 7, aditi 7, zain 7, bela 7 → wahi 4 lines, bina badle.

**Kyun ye example?** Sab class 7 me hain, to kuch bhi nahi hilna chahiye.

**Example 3:** om 12, sid 1, om 12, pari 1, raj 6 → `sid 1, pari 1, raj 6, om 12, om 12`.

**Kyun ye example?** Class 12 ko class 6 ke baad aana hai, to classes numbers ki tarah compare hoti hain. Aur sid pari se pehle rehta hai, kyunki sid ne pehle sign kiya.

Observations:

- **Stable** sort barabar elements ko usi order me rakhta hai jo sort se pehle tha.
- Agar class se stable sort karein, to har class ke andar register order muft me mil jaata hai.

### Brute force

Insertion sort. Har bachche ko left khiskao jab tak aage wale bachche ki class **strictly** badi ho.

```
for i from 1 to n - 1:
    j = i
    while j > 0 and class(p[j - 1]) > class(p[j]):
        swap p[j - 1] and p[j]
        j = j - 1
```

Kyunki test `>` hai, `>=` nahi, koi bachcha kabhi apni hi class ke doosre bachche ke upar se nahi koodta. To ye sort stable aur sahi hai. Par ye lagbhag n²/2 swaps kar sakta hai: 5 × 10^4 bachchon ke liye 10^9 se zyada.

### Optimal

Aisa library sort use karo jo **guarantee** se stable ho, aur comparator sirf class par.

- **C++:** `stable_sort(p.begin(), p.end(), [](const pair<string, int>& x, const pair<string, int>& y) { return x.second < y.second; });`. Lambda kehta hai "x y se pehle jab x ki class chhoti ho". Ek hi class ke 2 bachchon ke liye ye dono taraf `false` deta hai, to wo barabar gine jaate hain, aur `stable_sort` vaada karta hai ki barabar elements apne purane order me rahenge. Ye O(n log n) me chalta hai.
- **Java:** `Child[]` par `Arrays.sort(p, (x, y) -> Integer.compare(x.cls, y.cls));`. Objects ke array par `Arrays.sort` ek merge sort (TimSort) hai, aur contract se stable hai. `Collections.sort` aur `List.sort` bhi stable hain.
- **Python:** `sort(key=lambda q: q[1])`. Python ka sort hamesha stable hai.

```
stable sort p by class only
print p
```

Ab wo lalchane wala galat mod. "Sort to sort hai", to ek C++ programmer usi lambda ke saath `sort` likhta hai. Saare 3 samples par wo sahi jawab print karta hai. **Lekin ye galat jawab deta hai!** `std::sort` stable nahi hai. GNU library me 16 ya kam items ki range insertion sort se sort hoti hai, jo ittefaq se order rakhta hai, to chhote tests kismat se pass ho jaate hain. Bade register par wo quicksort jaise partitions use karta hai, jo ek hi class ke bachchon ko ek doosre ke paar swap kar dete hain. 5 × 10^4 bachchon wale hamare hidden tests par classes ke andar ka order gadbad ho gaya.

> **Note:** Samples pass hona stability ke baare me kuch saabit nahi karta. Agar barabar elements ka order maayne rakhta hai, to jaan-boojh kar `stable_sort` chuno; kabhi ye ummeed mat karo ki `sort` use rakhega.

Doosra galat mod ek "safe" tie-break hai: class se sort karo, phir naam se. Ye saaf-suthra lagta hai, aur ek fixed jawab deta hai. Par sawaal ne register order maanga tha, dictionary order nahi. Example 1 par ye program dev ko ravi se pehle print karta hai, aur example 3 par pari ko sid se pehle. Jo tie-break statement ne nahi maanga, wo jawab ko badalna hai.

> **Note:** Java me `int[]` par `Arrays.sort` ek quicksort use karta hai jo stable nahi hai. Saade `int` values ke liye ye dikhta nahi, kyunki barabar ints ek jaise hote hain. Jaise hi har item ke saath aur data ho, jaise naam, objects sort karo, jo stable tarike se sort hote hain.

C me `qsort` stability ka koi vaada nahi karta. C solution input position ko doosri key ki tarah jodta hai: barabar classes position se order hoti hain, jo theek register order hai.

## Code likho

Pehle sanity checks:

- Kya class number ki tarah compare hoti hai?
- Kya sort stable hai, ya input position tie-breaker hai?
- Kya naam kabhi compare nahi hote?
- Kya output ek string me banke ek baar print hota hai?

[[code-tabs]]

C++ pairs ko `vector<pair<string, int>>` me padhta hai aur `stable_sort` call karta hai. Java `BufferedReader` aur `StringTokenizer` se `Child[]` me padhta hai aur `Integer.compare` ke saath `Arrays.sort` call karta hai. Python class par key se tuples sort karta hai. JavaScript ka `sort` ES2019 se stable hai, aur 1 se 12 tak ki classes ke liye `x[1] - y[1]` safe hai. C `qsort` ko position doosri key bana kar use karta hai.

## Jaancho aur seekho

Chalo code ko pehle sample par chalate hain. Dekho class 5 ravi, zoya, dev ki tarah nikalti hai: register order, dictionary order nahi.

[[visual:stable-roll-call-dry-run]]

**Time complexity:** `stable_sort` aur Java ke object sort ke liye O(n log n). Brute force O(n²) tha.

**Space complexity:** O(n). Stable sort ko aam taur par n extra items tak ka buffer chahiye.

Dilchasp baatein:

- **Stability ek vaada hai, aadat nahi.** `stable_sort` ye vaada karta hai; `sort` nahi karta, bhale hi chhote inputs par order rakhta dikhe.
- **Stable sort input position se muft ka tie-break hai.** Isiliye C version position haath se jodta hai.
- **Extra keys galat ho sakti hain.** Sirf wahi tie-break jodo jo statement maange.

Aam galtiyan:

- `std::sort` use karke samples par bharosa karna.
- Class se aur phir naam se sort karna.
- Class ko string ki tarah padhna, jisse "12" "6" se pehle aa jaata hai.

Is chapter ke related problems: `team-stable-groups` (doosri key ke saath stable grouping) aur `sort-words-by-length` (jahan tie-break dictionary order hai, input order nahi).

Interview follow-ups:

- **Kya comparison sort ke bina kar sakte hain?** Haan. Sirf 12 classes hain: 12 lists banao, har bachche ko register order me uski class ki list me jodo, aur lists ek ke baad ek print karo. Ye O(n) hai, aur design se hi stable hai.
- **2 stable sorts se 2 keys par kaise sort karein?** Pehle doosri key se sort karo, phir main key se stable sort karo. Doosra sort har tie ke andar pehle sort ka order rakhta hai.

**Revision card:** tie ke andar ka order input jaisa rehna chahiye: C++ `x.second < y.second` ke saath `stable_sort`; Java `Arrays.sort(Object[], Comparator)` (stable); Python `sort` (stable); C `qsort` plus input position ek key ki tarah. `std::sort` stable nahi hai (bade tests par WA); naam ko tie-break banana jawab badal deta hai (WA).

**Jab input order jawab ka hissa ho, jaan-boojh kar stable sort chuno.**
