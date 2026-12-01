## Samasya

**Integers ki 2 lists di hain, har ek non-decreasing order me aur har ek me repeats ho sakte hain. Gino ki 2 lists me se kam se kam 1 me kitni alag values hain.**

```
Input:
4 4
1 3 3 7
2 3 7 9

Output:
5
```

Board A par scores 1, 3, 3 aur 7 hain. Board B par 2, 3, 7 aur 9. Milakar alag scores 1, 2, 3, 7 aur 9 hain. Score 3 3 baar likha hai aur 7 do baar, par certificate design har score ke liye ek baar chahiye. To jawab 5 hai.

## Samasya samjho

Ye checkpoint problem hai, isliye koi tool nahi batata. Pehle theek se samajhte hain ki hum kya gin rahe hain.

Hum **values** ginte hain, positions nahi. Agar ek score board A par 3 baar hai aur board B par ek baar, to bhi wo 1 score hai. Aur score tab ginta hai jab wo **kam se kam 1** board par ho: sirf A par, sirf B par, ya dono par.

Set ki bhasha me, hume 2 boards ke **union** ka size chahiye. Par yahan set allowed nahi: hashing aur sorting aage ke modules me aate hain. Hume wahi use karna hai jo input pehle se deta hai.

Aur input bahut kuch deta hai. Statement phir se padho: **har board non-decreasing order me hai.** Ye line sajaavat nahi hai. Ye is problem ka sabse bada ishaara hai.

Kuch details jo code badalti hain:

- **Scores negative ya 0 ho sakte hain.** 0 ek asli score hai, aur wo sabse chhota bhi ho sakta hai. Jo program 0 ko "abhi kuch nahi" maanta hai, wo use kho dega.
- **Repeats 1 board ke andar ho sakte hain** (board A par `3 3`) **aur boards ke beech bhi** (3 dono par). Dono tarah ke repeats ek baar gine jaane chahiye.
- **Boards ki lambaai alag ho sakti hai.** Ek doosre se bahut pehle khatam ho sakta hai.
- **Har board par kam se kam 1 score hai,** isliye jawab kam se kam 1 hai.

Hal ka dhaancha, hal jaanne se pehle:

```
read A and B -> walk through all scores in some order -> count each value once -> print the count
```

> **Note:** Review problem me statement ka har vaada underline karo jo input ke baare me kiya gaya hai: "sorted", "positive", "distinct", "at most 26 kinds". Har vaada kisi wajah se hai, aur aksar wahi tool ka naam bata deta hai.

### Input ke baare me sawaal

- Har board kitna lamba hai? **1 se 10^5 scores tak.**
- Ek score kitna bada? **-10^9 se 10^9 tak.** Ye 32-bit `int` me aata hai, aur hum scores sirf compare karte hain, kabhi jodte nahi, to `int` kaafi hota. Hamara code phir bhi 64-bit use karta hai, jo kabhi galat nahi.
- Kya har board sorted hai? **Haan, non-decreasing:** barabar padosi allowed hain.

### Output ke baare me sawaal

- Kya jawab 1 ho sakta hai? **Haan,** jab dono boards par har score same ho.
- Ye kitna bada ho sakta hai? **`n + m = 2 · 10^5` tak,** jab saare scores alag hon.
- Kya kai output sahi ho sakte hain? **Nahi.** Ye ek hi ginti hai.

Ab theek pata hai ki kya ginna hai. Chalo raasta dhoondhte hain.

## Hal tak pahuncho

Chalo pehle kuch cases haath se nikaalte hain.

**Example 1:** A = `1 3 3 7`, B = `2 3 7 9` → `5`.

**Kyun ye example?** Isme board A ke andar repeat hai (3 ki 2 copies) aur boards ke beech bhi repeats hain (3 aur 7 dono par). Dono tarah ki copies 1 me simatni chahiye. Isme ek score, 9, aisa bhi hai jo board A khatam hone ke baad aata hai.

**Example 2:** A = `0 0 2`, B = `-5 -5 0 6 6` → `4`.

**Kyun ye example?** Isme ek negative score hai, score 0 dono boards par hai, aur board A tab khatam hota hai jab board B par abhi 2 scores bache hain. Jo program 1 board khatam hote hi ruk jaata hai wo yahan 3 print karta hai, kyunki wo 6 kabhi nahi ginta.

**Example 3:** A = `4 4 4`, B = `4` → `1`.

**Kyun ye example?** Har score same hai, to jawab sabse chhota mumkin hai: 1. Jo program sirf boards ke beech ki copies jodta hai, aur ek hi board ki copies nahi, wo 3 print karta hai.

Chalo Example 1 par haath se waise chalte hain jaise koi insaan chalega, bina kisi chaalaak idea ke: har score lo, aur peeche dekho ki kya use pehle gin chuke hain.

- A ka 1: isse pehle kuch nahi. Naya, count 1.
- A ka 3: pehle nahi dekha. Naya, count 2.
- A ka 3 phir se: 3 dekh chuke. Chhodo.
- A ka 7: naya, count 3.
- B ka 2: A par nahi. Naya, count 4.
- B ka 3: A par hai. Chhodo.
- B ka 7: A par hai. Chhodo.
- B ka 9: naya, count 5.

Jawab 5 hai. Dekho har "peeche dekhna" kitna mehenga pada: score se pehle sab kuch scan kiya. Ye bhi dekho ki hum chhote aur bade numbers ke beech koodte rahe: 7, phir 2. Sorted order ka koi use nahi kiya.

### Brute force

Seedha idea, code ki tarah:

```
put A and B one after the other in a list c of length n + m
count = 0
for k = 0 to n + m - 1:
    if c[k] does not appear in c[0..k-1]: count = count + 1
print count
```

Ye saaf sahi hai: har value apni pehli jagah par gini jaati hai, aur sirf wahin. Yahi hamara `brute.py` hai.

Ye kitna dheema hai? Position `k` wala score `k` tak pichhle scores scan karta hai. Jab saare scores alag hon, har scan poora chalta hai, to kul `0 + 1 + ... + (N - 1)` hai, `N = n + m` ke liye lagbhag `N^2 / 2`. `N = 2 · 10^5` ke saath ye **2 · 10^10 checks** hai, aur hamare sabse bade tests, jinme 1.2 · 10^5 alag scores hain, unhe bhi lagbhag 7 · 10^9 chahiye. Limit 1 second hai, to brute force fail hota hai.

> **Note:** "Peeche dekho ki ye pehle dekha hai ya nahi" kai brute forces ka dheema dil hai. Jab bhi ye likho, poochho ki input ki kaunsi property "dekha hai?" ko sirf **pichhle** item ka sawaal bana sakti hai.

### Optimal

Ab pattern pehchaante hain. Statement me ishaare:

- **Ishaara 1: "har board non-decreasing order me hai".** Sorted input.
- **Ishaara 2: 2 sorted lists, aur dono me se chalna hai.** Ye **two pointers merge** ki jagah hai: har list ka 1 pointer, hamesha chhoti value wala aage badhao.
- **Ishaara 3: "alag values gino".** Sorted list me barabar values **ek doosre ke bagal me** khadi hoti hain. To "kya ye dekha hai?" ban jaata hai "kya ye theek pichhle wale ke barabar hai?"

Ishaare 2 aur 3 ko milao. Agar hum A aur B ko 1 sorted order me merge karein, to ek score ki saari copies, dono boards se, 1 block me aa jaati hain. Alag scores ginne ke liye bas blocks gino: score naya block tab shuru karta hai jab wo pichhle gine hue score se alag ho.

Aur merged list banane ki zaroorat hi nahi. 2 pointers `i` (A me) aur `j` (B me) use 1 baar me 1 score karke banate hain:

```
i = 0, j = 0, count = 0
while i < n or j < m:
    if j == m or (i < n and A[i] <= B[j]): x = A[i], i = i + 1
    else:                                   x = B[j], j = j + 1
    if count > 0 and x == last: skip it
    else: count = count + 1, last = x
print count
```

Har kadam aage wala chhota score leta hai. Jab 1 board khatam ho jaata hai, to condition `j == m` (ya `else` ke raaste `i == n`) baaki scores doosre board se dilwaati hai. Har score theek ek baar liya jaata hai, to loop `n + m` baar chalta hai.

Chalo Example 1 chalaate hain. A = `1 3 3 7`, B = `2 3 7 9`.

- `A[0] = 1` vs `B[0] = 2`: 1 lo. Abhi kuch nahi gina, to naya. Count 1, last 1.
- `A[1] = 3` vs `B[0] = 2`: 2 lo. 1 se alag, naya. Count 2, last 2.
- `A[1] = 3` vs `B[1] = 3`: barabar, A se lo (hum `<=` use karte hain). 3 2 se alag, naya. Count 3, last 3.
- `A[2] = 3` vs `B[1] = 3`: A ka 3 lo. Last ke barabar, chhodo.
- `A[3] = 7` vs `B[1] = 3`: B ka 3 lo. Last ke barabar, chhodo.
- `A[3] = 7` vs `B[2] = 7`: A ka 7 lo. Naya. Count 4, last 7.
- A khatam: B ka 7 lo. Last ke barabar, chhodo.
- B ka 9 lo. Naya. Count 5.

Hum 5 print karte hain. Merged order `1 2 3 3 3 7 7 9` tha: 5 blocks, 5 alag scores.

Example 2 board ke khatam hone ko test karta hai. A = `0 0 2`, B = `-5 -5 0 6 6`. Merge B se -5 aur -5 leta hai (naya, phir chhodo), phir A se 0 (naya), A se 0 (chhodo), B se 0 (chhodo), phir A se 2 (naya). Ab `i = n`, to A khatam, par `j < m` loop ko zinda rakhta hai. `j == m` check false hai aur `i < n` false hai, to `else` B ka 6 leta hai (naya) aur B ka doosra 6 (chhodo). Count 4, jaisa chahiye.

Kya farak padta hai ki tie par hum A pehle lein (`<=`) ya B pehle (`<`)? Nahi. Tie par 2 aage wale same score hain, aur dono agle 2 kadmon me ek ke baad ek liye jaayenge. Jo pehle aata hai wo block shuru karta hai ya aage badhaata hai; doosra copy hai. Ginti dono tarah same hai. Hum `<=` sirf isliye chunte hain taaki code ka 1 pakka niyam ho.

**Ye sahi kyun hai?** Merge har baar aage wala chhota leta hai, aur dono boards sorted hain, to scores non-decreasing order me nikalte hain. Non-decreasing sequence me ek value ki saari copies lagaatar hoti hain: agar ek value aayi, phir usse badi, to pehli value baad me phir nahi aa sakti. To har alag score 1 akhand block banata hai, aur wo theek ek baar gina jaata hai, apne block ke pehle score par, jahan wo `last` se alag hai. Block ka har doosra score `last` ke barabar hai aur chhod diya jaata hai.

Ab lalchaane wale galat mod.

Pehla hai intersection problems wala "classic merge": jab `A[i] < B[j]` to `i` badhao, jab `A[i] > B[j]` to `j` badhao, barabar ho to dono, aur har baar 1 jodo. Ye dono boards par mile score ko jod deta hai. Example 1 par pehle kadam theek lagte hain. **Par ye galat jawab deta hai!** Ye **ek hi** board ki 2 copies kabhi nahi jodta. Example 3 par, `4 4 4` aur `4`, ye pehli jodi ginta hai, phir A par bache 2 4s, aur 3 print karta hai. Seekh: yahan 2 tarah ki copies hain, aur "last se compare" wala niyam dono ko ek saath sambhaalta hai.

Doosra galat mod hai loop condition `while (i < n && j < m)`. 2-pointer loop ki ye aam condition hai jahan dono taraf chahiye, to haath aadat se likh deta hai. Par merge tab tak chalna chahiye jab tak **dono** boards khatam na hon. `&&` ke saath loop chhota board khatam hote hi ruk jaata hai, aur Example 2 par 6 kho jaate hain: ye 3 print karta hai. Ya to `||` ke saath andar guard rakho, jaise hum karte hain, ya main loop ke baad 2 "baaki copy karo" loops jodo.

Teesra galat mod hai `last` ki shuruaati value. `last = 0` likhna aur phir "`x` gino agar `x != last`", bina `count > 0` check ke, lalchaata hai. Jab har score positive ho to ye chal jaata hai. Par 0 asli score hai. Test `0 1 1` aur `0 0` par pehla liya gaya score 0 hai, jo nakli `last = 0` ke barabar hai, to wo chhoot jaata hai, aur program 2 ki jagah 1 print karta hai. Ilaaj hai "abhi kuch nahi gina" ko alag se yaad rakhna, yahan `count > 0` se.

> **Note:** `last = 0` ya `best = -1` jaisa sentinel tabhi safe hai jab wo kabhi kisi asli value ke barabar na ho sake. Jab input range me tumhara sentinel aata ho, to alag flag use karo, ya pehle asli item se shuru karo.

**C++: 2 pointers, aage wala chhota lo, pichhli gini value se compare karo.**

```cpp
int i = 0, j = 0;
long long count = 0, last = 0;
while (i < n || j < m) {
    long long x;
    if (j == m || (i < n && a[i] <= b[j])) { x = a[i]; i++; }
    else { x = b[j]; j++; }
    if (count > 0 && x == last) continue;
    count++;
    last = x;
}
cout << count << "\n";
```

`if` me checks ka order maayne rakhta hai. `j == m` pehle aata hai, to `b[j]` kabhi B ke end ke baad nahi padha jaata. Isi wajah se `i < n` `a[i]` se pehle aata hai. Agar dono checks fail hon, to B par abhi score hai aur A ya to khatam hai ya bada hai, to `b[j]` lena safe hai.

**Java: wahi.**

```java
int i = 0, j = 0;
long count = 0, last = 0;
while (i < n || j < m) {
    long x;
    if (j == m || (i < n && a[i] <= b[j])) { x = a[i]; i++; }
    else { x = b[j]; j++; }
    if (count > 0 && x == last) continue;
    count++;
    last = x;
}
System.out.println(count);
```

Java array bounds check karta hai aur `b[m]` par exception phenkega, to Java me guard ka order sirf sahi jawab ki baat nahi, crash na hone ki baat bhi hai.

## Code likho

Agar merge saaf hai, to code chhota hai. Pehle sanity checks:

- Kya loop tab tak chalta hai jab tak **kisi bhi** board par scores bache hon?
- Kya har array access guarded hai: `b[j]` se pehle `j == m`, `a[i]` se pehle `i < n`?
- Kya har kadam theek 1 pointer badhaata hai, taaki har score ek baar liya jaaye?
- Kya "abhi kuch nahi gina" bina `last = 0` jaisi nakli value ke sambhala gaya hai?
- Kya ek board ke andar ki aur boards ke beech ki copies dono ek hi `x == last` test se chhoot jaati hain?

[[code-tabs]]

Saare 5 programs 2 boards ko 2 pointers se merge karte hain aur score tab ginte hain jab wo apne block ka pehla ho. Wo scores 64-bit integers me rakhte hain, jo zaroorat se zyada hai par kabhi galat nahi. Java `In` reader se padhta hai, kyunki `Scanner` se 2 · 10^5 numbers dheeme honge.

## Jaancho aur seekho

Chalo Example 1 par code chalaate hain aur merged order ko har kadam 1 score karke guzarte dekhte hain.

[[visual:either-board-dry-run]]

Merge 1, 2, 3, 3, 3, 7, 7, 9 leta hai. Pehle 1, 2, 3, 7 aur 9 naye hain, aur 3 extra copies chhoot jaati hain. Count 5 par khatam hota hai.

**Time complexity:** O(n + m). Har loop kadam 1 score leta hai aur 1 pointer badhaata hai, to theek `n + m` kadam hain, har ek O(1). `n + m = 2 · 10^5` ke liye ye 2 · 10^5 kadam hain, jabki brute force ko lagbhag 2 · 10^10 chahiye.

**Space complexity:** 2 boards rakhne ke liye O(n + m), aur pointers, `count` aur `last` ke liye O(1) extra.

Dilchasp baatein:

- **"Sorted" "pehle dekha?" ko "pichhle jaisa?" bana deta hai.** Yahi poori speed-up hai.
- **2 sorted lists ko merge karne se wo sorted rehti hain,** to 1-list wali chaal 2 lists par chalti hai.
- **1 test dono tarah ki copies sambhaalta hai.** Board ke andar ho ya boards ke beech, copy `last` ke barabar hoti hai.
- **Merge tab khatam hota hai jab dono lists khatam hon,** pehli ke khatam hone par nahi.
- **Sentinels khatarnaak hain** jab value range me wo aate hon.

Humne kaise test kiya:

- Brute force, jo har pichhle score me peeche dekhta hai, ne har chhota test check kiya.
- Tests jahan 1 board par 1 score ki kai copies hain, "sirf boards ke beech jodo" wala merge pakadte hain.
- Tests jahan 1 board doosre se bahut pehle khatam hota hai, jisme 1 score ka board 10^5 ke saamne bhi hai, loop me `&&` pakadte hain.
- Tests jinka sabse chhota score 0 hai, `last = 0` pakadte hain.
- Alag-alag boards, ek doosre me gunthe boards aur ek jaise boards, wo 3 tareeke cover karte hain jinse lists ek doosre ke saamne baith sakti hain.
- 1.2 · 10^5 alag scores wale tests brute force se lagbhag 7 · 10^9 checks karwaate hain.

Aam galtiyan:

- Boards ke beech ki copies chhodna par ek hi board ki copies nahi.
- Chhota board khatam hote hi merge rok dena.
- "Abhi kuch nahi" ke liye `last = 0` (ya koi asli score) use karna.
- `j` ke `m` tak pahunchne ke baad `b[j]` padhna.
- Har naye score ke liye saare pichhle scores me peeche dekhna.

Is chapter ke related problems: `row-col-total-match` (ek aur "statement me ishaara pehchaano" warm-up, grid ke saath), `farthest-cheaper-earlier-day` (2 helper arrays par chalte 2 pointers), aur `shortest-k-different-crops` (chalti window ke andar alag values ginna).

Interview follow-ups:

- **Agar alag scores khud chahiye, sirf ginti nahi?** Jis pal `x` gino, use print karo. Output muft me sorted nikalta hai.
- **Agar wo scores chahiye jo dono boards par hain (intersection)?** Waise hi merge karo, par block tabhi gino jab use dono boards se scores mile hon. Har block ke liye 2 flags rakho: "A par dekha" aur "B par dekha".
- **Agar `k` boards hon to?** Unhe 2 ke jodon me merge karna chalta hai. Har kadam `k` aage walon me sabse chhota lene ke liye heap chahiye, jo course me aage aata hai.
- **Agar boards sorted na hote to?** Tab ishaara gaya. Tum pehle sort karte, ya hash set use karte, dono aage ke modules se.
- **Agar memory kam ho aur boards stream ki tarah aayein?** Merge ko sirf 2 maujooda aage wale chahiye, to ye saath saath padhi gayi 2 streams par chalta hai.

**Revision card:** 2 pointers se merge karo, `i < n || j < m` tak aage wala chhota lo; `x` gino jab abhi kuch na gina ho ya `x != last`; O(n + m).

**Jab input sorted ho, copies bagal bagal khadi hoti hain, to "kya ye dekha hai?" simat kar "kya ye pichhle jaisa hai?" ban jaata hai.**
