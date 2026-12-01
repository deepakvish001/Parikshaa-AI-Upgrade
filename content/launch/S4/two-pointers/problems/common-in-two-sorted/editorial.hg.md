## Samasya

**Roll numbers ki 2 sorted lists di hain, sheet A me `n` numbers aur sheet B me `m` numbers, jahan number repeat ho sakta hai. Har wo number jo dono sheets par hai, utni baar likho jitni baar wo dono par hai (uske 2 counts me se chhota), increasing order me. Pehle ginti print karo; agar kuch common nahi, to sirf 0 print karo.**

```
Input:
7 7
12 15 15 21 30 30 30
15 15 15 18 30 30 33

Output:
4 15 15 30 30
```

Roll 15 sheet A par 2 baar aur sheet B par 3 baar likha hai, to uske 2 laps confirmed hain: `min(2, 3) = 2`. Roll 30 A par 3 baar aur B par 2 baar hai: `min(3, 2) = 2`. Baaki numbers, 12, 21, 18 aur 33, sirf 1 sheet par hain. Isse 4 confirmed laps bante hain, jo `4 15 15 30 30` print hote hain.

## Samasya samjho

Turant code par mat koodo. System se bana plan galti ki jagah kam chhodta hai, to pehle statement ko tukdon me todte hain.

Har sheet ek **repeats wali sorted list** hai. Sheet par ek number ka matlab hai "is student ne 1 lap poora kiya, ye volunteer kehta hai". Lap tabhi confirmed hai jab **dono** volunteers ne use likha. To har roll number ke liye:

- agar wo A par `x` baar aur B par `y` baar hai, to wo **`min(x, y)` baar** confirmed hai;
- agar wo sirf 1 sheet par hai, to `min` 0 hai, aur wo print nahi hota.

Ye zaroori hai: hame har common number **ek baar nahi** chahiye. Jis student ke 2 confirmed laps hain use 2 baar aana chahiye. Set intersection aur hamari zaroorat me yahi fark hai, jise kabhi-kabhi multiset intersection kehte hain.

Output **1 line** hai: ginti `k`, phir `k` numbers non-decreasing order me. Agar kuch common nahi, to line sirf `0` hai.

Hal ka dhaancha, hal jaanne se pehle:

```
read sheet A and sheet B -> walk both, collect the common laps in order -> print the count, then the laps
```

Tareeka abhi nahi hai, par input, output aur "common" ka matlab saaf hai.

> **Note:** Interview me jab 2 lists ka "intersection" ho, to repeats ke baare me hamesha poochho: "Agar 15 dono lists me do baar hai, to ek baar chahiye ya do baar?" 2 jawab alag code ki taraf le jaate hain, aur interviewer aksar ise jaan-boojhkar chhod deta hai.

### Input ke baare me sawaal

- Har sheet kitni lambi? **1 se 10^5 tak.** 2 sheets ki length alag ho sakti hai.
- Kya sheets sorted hain? **Haan, non-decreasing order me.** Yahi asli baat hai; poora tareeka isi par tika hai.
- Kya ek sheet par number repeat ho sakta hai? **Haan.** Student kai laps daud sakta hai.
- Roll number kitna bada? **1 se 10^9 tak.** Ye 32-bit `int` me aata hai.
- Kya ek sheet poori doosri se neeche ho sakti hai? **Haan.** Tab kuch common nahi.

### Output ke baare me sawaal

- Kitne numbers print ho sakte hain? **Zyada se zyada `min(n, m)`, plus ginti.** Har confirmed lap har sheet ki 1 entry use karta hai.
- Agar kuch common nahi? **Sirf `0` print karo.** Khaali line nahi.
- Kya order tay hai? **Haan, non-decreasing.** To jawab unique hai.

Chhote sawaal, par har ek code badalta hai: "sorted" hame tareeka deta hai, "repeats gine jaate hain" set ko bahar karta hai, aur "0 print karo" wo line hai jo bhoolna aasan hai.

Ab basic samajh hai. Chalo hal ki taraf chalte hain.

## Hal tak pahuncho

Chalo pehle kuch cases haath se nikaalte hain.

**Example 1:** A = `12 15 15 21 30 30 30`, B = `15 15 15 18 30 30 33` → `4 15 15 30 30`.

**Kyun ye example?** Isme dono siron par aur beech me aise numbers hain jo sirf 1 sheet par hain, ek number jiski B par zyada copies hain (15) aur ek number jiski A par zyada copies hain (30). Neeche ka dry run isi example par hai.

**Example 2:** A = `4 9 11`, B = `1 5 10 12` → `0`.

**Kyun ye example?** Kuch common nahi, bhale 2 sheets ke numbers ek-doosre ke beech aate hain. Ye khaali jawab aur khaas `0` wali line check karta hai.

**Example 3:** A = `6 6 9`, B = `6 6 6 9 9` → `3 6 6 9`.

**Kyun ye example?** Dono numbers dono sheets par alag counts ke saath repeat hote hain. Set wala jawab, `2 6 9`, yahan galat hai, aur wo tareeka bhi jo 2 sheets ko side by side chalata hai.

**Example 4:** A = `1 5 9`, B = `1 2 3 4 5 9` → `3 1 5 9`.

**Kyun ye example?** Partners alag positions par baithe hain: 5 A me index 1 par hai par B me index 4 par. Ye is soch ko pakadta hai ki 2 sheets "line me" hain.

Chalo Example 1 par index 0 se shuru karte hain, waise hi jaise desk par 2 sorted sheets milaate ho: har sheet par 1 ungli.

- A 12 dikhata hai, B 15. 12 chhota hai. B me baaki sab 15 ya zyada hai, to 12 kabhi match nahi ho sakta. A wali ungli badhao.
- A 15 dikhata hai, B 15. Barabar: 15 ka 1 confirmed lap. Dono ungliyan badhti hain, kyunki A ki ye copy aur B ki ye copy ab use ho chuki.
- A 15 dikhata hai, B 15. Phir barabar: 15 ka doosra lap. Dono badhti hain.
- A 21 dikhata hai, B 15. Ab B chhota hai. B ke teesre 15 ka A par koi partner nahi, kyunki A me baaki sab 21 ya zyada hai. B badhao.
- A 21 dikhata hai, B 18. B phir chhota hai. B badhao.
- A 21 dikhata hai, B 30. A chhota hai. A badhao.
- A 30 dikhata hai, B 30: ek lap. Dono badhti hain.
- A 30 dikhata hai, B 30: ek lap. Dono badhti hain.
- A 30 dikhata hai, B 33. A chhota hai. A badhao. Sheet A khatam, to hum rukte hain.

Confirmed laps `15 15 30 30` hain. Kul 4. Mel khaata hai.

Observations:

- **2 current numbers me se chhota wala aage kabhi match nahi ho sakta.** Doosri sheet yahan se sirf badhti hai. To use phenk sakte hain.
- **Barabar numbers par har sheet se 1 copy use karna hamesha safe hai.** Ye 1 lap ko 1 lap se jodta hai. Repeats tab apne aap `min(x, y)` aate hain: kam copies wali sheet ki copies pehle khatam hoti hain.
- **Laps muft me increasing order me aate hain,** kyunki dono sheets increasing order me padhi jaati hain.
- **Jab 1 sheet khatam ho, hum ruk sakte hain.** Doosri sheet par kisi ka partner nahi bacha.

### Brute force

Sabse seedha tareeka wo hai jaise koi insaan 2 unsorted kaagazon se check kare: A ke har lap ke liye, B me wahi number dhoondho jo abhi use nahi hua, aur us par tick laga do.

```
used = all false (size m)
for each i in 0..n-1:
    for each j in 0..m-1:
        if not used[j] and b[j] == a[i]:
            used[j] = true
            add a[i] to the answer
            break
print the count, then the answer
```

Ye sahi hai. A ka har lap B se zyada se zyada 1 partner leta hai, aur B ka har lap zyada se zyada ek baar use hota hai, to number `min(x, y)` baar match hota hai. Kyunki A sorted hai, jawab order me aata hai.

Ye kitna dheema hai? Sabse bure case me A ke lap ko koi partner nahi milta aur wo poora B padhta hai. Agar kuch bhi common nahi, to ye `n · m` checks hain: `n = m = 10^5` ke liye, **10^10 checks**. C++ me bhi isme kai second lagte hain, aur hamare tests me theek yahi case hai, 2 sheets jinme kuch common nahi. Hamara `brute.py` ek alag aasan idea use karta hai jo chhote tests ke liye kaafi tez hai: dictionary se dono sheets par har number gino, phir har number `min` baar print karo.

> **Note:** Yahan ka brute force sheets ke sorted hone ka fayda nahi uthaata. Jab problem "sorted" kahe aur tumhara plan use nazarandaaz kare, to plan shayad bahut dheema hai. Poochho: "1 comparison ke baad main kya phenk sakta hoon?"

### Optimal

Haath wala run hi tez tareeka hai. Sheet A par `i` aur sheet B par `j` rakho, dono 0 par. Har kadam par `a[i]` ko `b[j]` se milao:

- **`a[i] < b[j]`:** `a[i]` ka B par koi partner nahi bacha, kyunki B me `j` se aage sab kam se kam `b[j]` hai. `i` badhao.
- **`a[i] > b[j]`:** isi wajah se `b[j]` ka A par koi partner nahi bacha. `j` badhao.
- **`a[i] == b[j]`:** 1 confirmed lap. Use likho aur dono badhao.

Jaise hi koi bhi sheet khatam ho, ruk jao.

```
i = 0, j = 0, common = empty
while i < n and j < m:
    if a[i] < b[j]: i = i + 1
    else if a[i] > b[j]: j = j + 1
    else:
        append a[i] to common
        i = i + 1
        j = j + 1
print len(common), then common
```

Ye merge sort ka merge step hai, bas kya rakhna hai uska niyam alag hai: merge sab kuch rakhta hai, aur hum sirf barabar jode rakhte hain.

Chalo Example 3 ko indices ke saath chalate hain. A = `6 6 9`, B = `6 6 6 9 9`.

- `i = 0, j = 0`: 6 aur 6, barabar. common = `6`. `i = 1, j = 1`.
- `i = 1, j = 1`: 6 aur 6, barabar. common = `6 6`. `i = 2, j = 2`.
- `i = 2, j = 2`: 9 aur 6. `b[j]` chhota hai: `j = 3`.
- `i = 2, j = 3`: 9 aur 9, barabar. common = `6 6 9`. `i = 3, j = 4`.
- `i = 3`, `n` ke barabar hai: ruko.

Hum `3 6 6 9` print karte hain. B ka teesra 6 chhoot gaya kyunki A me sirf 2 chhakke the, aur B ke doosre 9 ki zaroorat hi nahi padi. `min(2, 3) = 2` aur `min(1, 2) = 1`, jaisa niyam kehta hai.

**Ye sahi kyun hai?** Us pal ko dekho jab hum `i` badhaate hain kyunki `a[i] < b[j]`. `b[j]` ya uske baad ka har number kam se kam `b[j]` hai, yaani `a[i]` se bada, aur B me `j` se pehle ka har number use ho chuka ya phenka ja chuka. To `a[i]` ki is copy ka koi unused partner nahi; use chhodne se kuch nahi khota. `a[i] > b[j]` wala case wahi hai, sheets badal ke. Jab dono barabar hon, in 2 copies ko jodna kisi aur jode se kabhi bura nahi, kyunki ek number ki barabar copies ek jaisi hain. Har kadam 1 sahi faisla leta hai aur kam se kam 1 pointer badhata hai, to loop khatam hota hai aur jawab theek confirmed laps hain.

**Kitne kadam?** Har kadam `i`, `j` ya dono ko badhata hai. `i` zyada se zyada `n` baar aur `j` zyada se zyada `m` baar badh sakta hai, to loop zyada se zyada `n + m` baar chalta hai. Ye lagbhag 2 · 10^5 kadam hain, jabki brute force 10^10.

Ab lubhaane wale galat raaste.

Pehla hai **set** ki taraf haath badhaana: sheet A ko set me daalo, B ke wo numbers rakho jo usme hain. Chhota hai aur tez hai. Example 1 par ye `2 15 30` print karta hai. **Lekin ye galat jawab hai!** Roll 15 wale student ke 2 confirmed laps the, aur set sirf 1 rakhta hai. Seekh: set "kya wo hai?" ka jawab deta hai, "kitni baar?" ka nahi. Jab repeats gine jaate hain, to sorted data par 2 pointers use karo, ya counts ki dictionary.

Doosra galat raasta ye sochna hai ki 2 sheets **position by position line me hain**, aur har kadam par dono pointers badhaana: `a[0]` ko `b[0]` se milao, phir `a[1]` ko `b[1]` se, aur aage. Example 1 sanyog se sahi nikalta hai, jo is bug ko chalaak banata hai. Example 4 nahi: `1` aur `1` match, phir `5` milta hai `2` se, `9` milta hai `3` se, aur A khatam. Ye `1 1` print karta hai, par 5 aur 9 dono sheets par the. Mismatch par sirf chhote number wala pointer badh sakta hai.

Teesra hai output jab kuch common na ho. Jo program ginti sirf positive hone par print kare, ya khaali line print kare, wo Example 2 par fail hota hai. Format kehta hai line `0` hai.

> **Note:** 2 sorted lists par har two-pointer walk me, har comparison par poochho: "2 current items me se kaunsa ab kabhi kaam ka nahi?" Sirf wahi pointer badhao. Mismatch par dono badhaana is parivaar ka sabse aam bug hai.

**C++: har sheet par 1 pointer, chhota wala badhao.**

```cpp
int i = 0, j = 0;
vector<int> common;
while (i < n && j < m) {
    if (a[i] < b[j]) {
        i++;
    } else if (a[i] > b[j]) {
        j++;
    } else {
        common.push_back(a[i]);
        i++;
        j++;
    }
}
cout << common.size();
for (int x : common) cout << ' ' << x;
cout << '\n';
```

Agar `common` khaali hai, to ye sirf `0` print karta hai, jaisa format maangta hai.

**Java: wahi loop, jawab ke liye ek array ke saath.**

```java
int i = 0, j = 0, k = 0;
int[] common = new int[Math.min(n, m)];
while (i < n && j < m) {
    if (a[i] < b[j]) {
        i++;
    } else if (a[i] > b[j]) {
        j++;
    } else {
        common[k++] = a[i];
        i++;
        j++;
    }
}
```

Jawab me kabhi `min(n, m)` se zyada numbers nahi ho sakte, to us size ka fixed array kaafi hai. `k` aur pehli `k` entries `StringBuilder` se print karo.

## Code likho

Agar haath wala run saaf hai, to code chhota hai. Pehle sanity checks:

- Kya loop tab rukta hai jaise hi **koi bhi** sheet khatam ho?
- `a[i] < b[j]` par kya sirf `i` badhta hai? `a[i] > b[j]` par sirf `j`?
- Barabar numbers par kya dono badhte hain, taaki har copy ek baar use ho?
- Kya ginti pehle print hoti hai, aur kuch match na ho to kya `0` akela print hota hai?
- Kya numbers diye gaye order me padhe jaate hain, bina phir se sort kiye? (Wo pehle se sorted hain.)

[[code-tabs]]

Saare 5 programs 2 sheets padhte hain, har ek par 1 pointer se chalte hain, aur ginti ke baad confirmed laps print karte hain. C++ aur Java line ko buffer me banate hain, aur JavaScript ek array ko spaces se jodta hai.

## Jaancho aur seekho

Chalo code ko Example 1 par chalakar dekhte hain ki har kadam par kaunsa pointer badhta hai.

[[visual:laps-dry-run]]

Pehle 12 chhoot-ta hai. A ke 2 pandrah me se har ek ko B par pandrah milta hai, aur phir B ka teesra pandrah 18 ke saath chhoot jaata hai. 21 tab chhoot-ta hai jab wo 30 se milta hai. 2 tees jud jaate hain, A ka aakhri 30, 33 se chhota hai, aur sheet A khatam ho jaati hai.

**Time complexity:** O(n + m). Har kadam kam se kam 1 pointer badhata hai, aur paar karne ko `n + m` positions hain. `n = m = 10^5` ke liye ye zyada se zyada 2 · 10^5 kadam hain, jabki sab-kuch-scan wala brute force 10^10.

**Space complexity:** input aur jawab ke alawa O(1). Jawab khud `min(n, m)` numbers tak rakh sakta hai.

Dilchasp observations:

- **Sorted input 1 comparison ke baad phenkne deta hai.** Chhoti value ko aage partner nahi mil sakta.
- **Match par dono badhaana bina gine `min(x, y)` deta hai.** Kam copies wali sheet bas pehle khatam hoti hai.
- **Ye merge sort ka merge hai, ek filter ke saath.** Wahi pointers, wahi chaalein, rakhne ka alag niyam.
- **Loop tab ruk sakta hai jab koi bhi sheet khatam ho.** Bache hue kisi ka partner nahi.

Humne kaise test kiya:

- Dictionary se ginne wale brute force ne har chhota test check kiya.
- Samples aur repeat wale tests, jaise `6 6 9` ke saamne `6 6 6 9 9`, set wale version ko pakadte hain.
- Jin tests me partners alag positions par hain, jaise `1 5 9` ke saamne `1 2 3 4 5 9`, mismatch par dono pointers badhaane ko pakadte hain.
- Jin tests me 1 sheet poori doosri se neeche hai, ya akela match bilkul end me hai, wo rukne ki shart check karte hain.
- 10^5 numbers ki 2 sheets jinme kuch common nahi, scan wale brute force se 10^10 checks karwati hain.
- Jis test me sheet B, sheet A ki copy hai, wo sabse bada jawab print karta hai, 10^5 numbers.

Aam galtiyan:

- Set use karna aur har common number ek baar print karna.
- Numbers alag hon tab dono pointers badhaana.
- A ke har number ke liye poora B scan karna.
- `0` ki jagah khaali line print karna.
- Bhoolna ki loop kisi bhi sheet ke khatam hone par rukna chahiye, aur end ke paar padhna.

Is chapter ke related problems: `is-subsequence-word` (2 sequences par 2 pointers, jahan mismatch par sirf 1 pointer badhta hai), `smallest-gap-two-lists` (wahi walk, par barabar ki jagah sabse paas wala joda), aur `three-shops-closest-prices` (ek saath 3 sorted lists).

Interview follow-ups:

- **Agar sheets sorted na hon?** Ya to pehle dono sort karo, O(n log n + m log m), phir chalo; ya ek sheet ko hash map me gino aur doosri padhte waqt counts ghatao, average O(n + m).
- **Agar har common number ek baar print karna ho?** Match par use likho, phir dono pointers ko us number ki har copy ke paar le jao.
- **Agar sheet A bahut chhoti aur sheet B bahut badi ho?** A ke har number ke liye B me binary search karo: O(n log m), jo O(n + m) se behtar hai jab `n`, `m` se bahut chhota ho.
- **3 sheets ho to?** 3 pointers rakho; agar saare 3 numbers barabar hain, likho aur sab badhao; warna har wo pointer badhao jo in 3 ke sabse bade se chhoti value par hai.
- **Agar sheets 2 streams me aayein jinhe store nahi kar sakte?** 2-pointer walk har stream ko baayein se daayein ek baar padhta hai, to ye O(1) extra memory me chalta hai.

**Revision card:** A par `i`, B par `j`; chhota badhta hai; barabar par 1 likho aur dono badhao; koi bhi khatam ho to ruko; ginti print karo, ya akela `0`. O(n + m) time, repeats bina gine `min(x, y)` aate hain.

**2 sorted lists me har comparison batata hai ki kaunsa item ab kabhi match nahi hoga: use chhodo, aur poora intersection ek hi pass me ho jaata hai.**
