## Samasya

**Shabd `s` ka har alag non-empty subsequence dictionary order me print karo, har line par ek, aur phir wo kitne hain.**

```text
Input    Output
aba      a
         aa
         ab
         aba
         b
         ba
         6
```

Shabd `aba` me 3 letters hain, to unme se kuch rakhne ke `2^3 − 1 = 7` non-empty tareeke hain. Sirf pehla `a` rakhna aur sirf aakhri `a` rakhna dono `a` dete hain, to 6 alag shabd hain. Dictionary order me `a` `aa` se pehle aata hai (koi shabd un lambe shabdon se pehle aata hai jo usse shuru hote hain), aur `aba` `b` se pehle aata hai.

## Samasya samjho

Turant code par mat koodo. Agar pehle ek system se samasya samjhoge, to baad me galti kam hogi.

> **Note:** Interview me code likhne se pehle apne sawaal poochho. Yahan teen chhote sawaal jawab tay karte hain: "kya khaali shabd shaamil hai?" (**Nahi.**), "agar ek shabd do baar ban sakta hai, to kya use do baar print karein?" (**Nahi.**), aur "alag lambai ke shabdon ke liye sorted ka matlab kya hai?" (**Letter dar letter, to `a` < `ab` < `b`.**).

Chalo statement ko uske **key hisson** me todte hain:

- Ek **subsequence** `s` ke kuch letters rakhta hai aur baaki mitata hai, **unka kram badle bina**. Ye substring nahi hai: rakhe gaye letters ka paas-paas hona zaroori nahi.
- Har letter **rakha ya mitaya** jaata hai, to chunne ke `2^n` tareeke hain, jahan `n = |s|`. Ye is chapter ka **pick-ya-skip** tree hai.
- **Khaali shabd nahi gina jaata**. Ye zaroori hai: pick-ya-skip tree me hamesha ek leaf hoti hai jahan har letter mit gaya.
- Alag chunaav **ek hi shabd** bana sakte hain. Hum har shabd **ek baar** print karte hain.
- Shabd **dictionary order** me print hote hain, har language ka aam string kram: letter dar letter tulna, aur prefix pehle aata hai.
- Aakhri line **alag shabdon ki ginti** hai.

Koi logic likhne se pehle, chalo function ka dhaancha likh lete hain jise hum bharenge:

```cpp
void collectSubsequences(const string& s, int i, string& cur, set<string>& found) {
    // base case: i == |s|: add cur to found if it is not empty
    // skip s[i]; then keep s[i] (push, call, pop)
}
```

Har line abhi nahi pata. Par plan pata hai: recursion se har shabd banao, set ko dohraav hatane do, phir set ko kram me print karo.

### Input ke baare me sawaal

- Kya `s` me ek letter ho sakta hai? **Haan.** Tab akela shabd wahi letter hai.
- `s` kitna lamba hai? **Zyada se zyada 14**, to zyada se zyada `2^14 = 16384` chunaav.
- Kya letters dohra sakte hain? **Haan.** Dohraye shabd wahin se aate hain.
- Kya capital letters, digits ya spaces hain? **Nahi**, sirf `a` se `z`.

> **Note:** "Kya letters dohra sakte hain?" jaise chhote sawaal bekaar lagte hain, par wo tareeka badal dete hain. Saare letters alag hon to har chunaav alag shabd hai aur set ki zaroorat nahi. Dohraav ho to set hi sahi aur galat ka poora farq hai.

### Output ke baare me sawaal

- Kitni lines? **Alag shabdon ki ginti, jama ek.** Zyada se zyada `16383 + 1`.
- Kya jawab `2^n − 1` se chhota ho sakta hai? **Haan**, jab bhi koi letter dohraye: `aaa` ke sirf 3 alag shabd hain, `a`, `aa` aur `aaa`.
- Output kitna bada hai? Zyada se zyada 14 letters tak ke 16383 shabd: lagbhag 240 KB.

Ab hum input aur output samajh gaye. Chalo hal dhoondhte hain.

## Hal tak pahuncho

Chalo pehle kuch examples dekhte hain.

```text
s = ab
picks: b, a, ab        (skip a first, then keep a)
sorted: a, ab, b
answer: a / ab / b / 3
```

**Kyun ye example?** Ye do letters wala sabse chhota case hai, aur turant dictionary order dikhata hai: `ab` `a` aur `b` ke **beech** aata hai, dono ke baad nahi. Jo program chhote shabd pehle sort karta hai wo `a, b, ab` print karta hai aur galat hai.

```text
s = aba
picks (skip first):  a (pos 2), b, ba, a (pos 0), aa, ab, aba
different words:     a, b, ba, aa, ab, aba          6 words
sorted:              a, aa, ab, aba, b, ba
```

**Kyun ye example?** Ye pehla sample hai. Isme ek letter dohrata hai, to ek shabd, `a`, do baar banta hai. Isme lambaiyan bhi mili-juli hain, to sort theek se jaancha jaata hai.

```text
s = noon
picks: 15
made twice: n, o, no, on, non
different words: 15 - 5 = 10
sorted: n, nn, no, non, noo, noon, o, on, oo, oon
```

**Kyun ye example?** Ye doosra sample hai. Paanch shabd har ek do tareekon se ban sakte hain, to ek tihaai chunaav dohraav hain. Chunaav ginne se 15 aata; sahi jawab 10 hai.

Haath se chalaane aur dry run ke liye hum `aba` lenge: 8 leaves follow karne ke liye kaafi kam hain, aur usme ek dohraav hai.

Kuch observations:

- Har subsequence positions ke kam se kam ek chunaav se aata hai, to saare `2^n` chunaav list karne se har shabd mil jaata hai.
- Do alag chunaav ek hi shabd tabhi dete hain jab letters dohrayein.
- Khaali chunaav theek ek leaf hai: wo jo har letter skip karti hai.
- Strings ko language ki aam tulna se sort karna dictionary order deta hai. Hume khud tulna nahi likhni; bas galat tulna **nahi** likhni.

### Brute force

Positions ka har chunaav `1` se `2^n − 1` tak ka ek mask hai (mask `0` khaali chunaav hai). Har mask ke liye set bits ke letters index ke kram me rakho, aur shabd ko set me daalo.

Chalo `aba` par haath se chalaate hain, `m = 1` se (bit 0 position 0 hai):

```text
m = 1 = 001   positions 0       a      set {a}
m = 2 = 010   position 1        b      set {a, b}
m = 3 = 011   positions 0, 1    ab     set {a, ab, b}
m = 4 = 100   position 2        a      already there
m = 5 = 101   positions 0, 2    aa     set {a, aa, ab, b}
m = 6 = 110   positions 1, 2    ba     set {a, aa, ab, b, ba}
m = 7 = 111   positions 0, 1, 2 aba    set {a, aa, ab, aba, b, ba}
sorted: a, aa, ab, aba, b, ba     6
```

```python
words = set()
for m in range(1, 1 << n):
    words.add("".join(s[i] for i in range(n) if m >> i & 1))
```

Ye hamara `brute.py` hai. Ye sahi hai aur `n ≤ 14` ke liye kaafi tez. Neeche wala recursion wahi kaam karta hai, par uska dhaancha wo hai jise tum agli samasyaon me badhaoge: wahan dohraav ko aakhir me set se hatane ki jagah tum unhe banate **waqt** hi skip karoge, pehle sort karke aur ek hi level par barabar letters chhod kar.

### Optimal

Pichhle chapter ka **leap of faith** lagao. Hum ek vaada karte hain:

> `collectSubsequences(i, cur)` `found` me har wo non-empty shabd jodta hai jo `cur` ke letters se shuru hota hai aur `s[i..n−1]` ke kuch letters ke saath aage badhta hai.

Is vaade ke saath:

- **Base case:** `i == n`. Har letter ka faisla ho gaya. Agar `cur` khaali nahi, to use `found` me jodo. Lauto.
- **Recursive case:** `s[i]` skip: `i + 1` ke liye call. `s[i]` rakho: use `cur` par push karo, `i + 1` ke liye call karo, aur use phir **pop** karo.

```python
def collect_subsequences(s, i, cur, found):
    if i == len(s):
        if cur:
            found.add("".join(cur))
        return
    collect_subsequences(s, i + 1, cur, found)
    cur.append(s[i])
    collect_subsequences(s, i + 1, cur, found)
    cur.pop()
```

Phir main sort karke print karta hai:

```python
order = sorted(found)
print("\n".join(order))
print(len(order))
```

Yahan do calls ka kram **koi farq nahi** daalta, kyunki hum aakhir me sort karte hain. Ise is chapter ki pehli samasya se milao, jahan calls ka kram hi output ka kram tha.

Chhoti calls par bharosa kyun kar sakte hain? `i` wali call me `n − i` letters bache hain, aur uske neeche ki dono calls me ek kam. `i == n` par base case pakka sahi hai: `cur` ek poora shabd hai. Agar vaada `i + 1` ke liye sach hai, to dono calls `s[i]` ke bina wale shabd aur `s[i]` ke saath wale shabd dhak leti hain, aur `cur` se aage badhne wala har shabd in do groups me se ek me hai. Ye induction hai.

#### aba ka recursion tree

Har node ek call `f(i, cur)` hai. Baayan bachcha `s[i]` skip karta hai, daayan use rakhta hai.

```text
                               f(0, "")
                skip a /                    \ keep a
             f(1, "")                        f(1, "a")
       skip b /      \ keep b         skip b /      \ keep b
      f(2, "")      f(2, "b")        f(2, "a")      f(2, "ab")
     /      \       /      \         /      \        /      \
  f(3,"")  f(3,"a") f(3,"b") f(3,"ba") f(3,"a") f(3,"aa") f(3,"ab") f(3,"aba")
  empty    add a   add b   add ba   a again  add aa   add ab   add aba
```

Leaves, baayein se daayein, 8 chunaav hain: ek khaali, saat shabd, aur `a` do baar aata hai. Tree me `2^3 = 8` leaves aur `2^4 − 1 = 15` calls hain, aur ye 4 calls gehra hai.

#### Stack frames, kadam dar kadam

```text
f(0, cur="")          skip a: call f(1)
  f(1, cur="")          skip b: call f(2)
    f(2, cur="")          skip a: call f(3)
      f(3, "")              leaf: empty, add nothing
    f(2)                  keep a: push, cur="a", call f(3)
      f(3, "a")             leaf: add "a", found has 1
    f(2)                  pop, cur=""; return
  f(1)                  keep b: push, cur="b", call f(2)
    f(2, cur="b")         skip a: f(3, "b") adds "b" (2); keep a: f(3, "ba") adds "ba" (3); pop
  f(1)                  pop, cur=""; return
f(0)                  keep a: push, cur="a", call f(1)
  f(1, cur="a")         skip b: f(2, "a"): f(3, "a") is already in found (3); f(3, "aa") adds (4)
  f(1)                  keep b: cur="ab": f(3, "ab") adds (5); f(3, "aba") adds (6); pop
f(0)                  pop, cur=""; return
main                  sorted: a, aa, ab, aba, b, ba; prints 6
```

Stack par zyada se zyada 4 frames hain, aur jab sabse upar ki call lautti hai to `cur` phir khaali hai: har push ka apna pop hai.

#### noon ko vaade se jaancho

Chalo doosre sample par do calls ko follow karne ki jagah unpar bharosa karte hain. Sabse upar ki call pehle letter, `n`, par bant-ti hai.

- **Skip** wali taraf sirf `oon` ke shabd banati hai: `o`, `oo`, `oon`, `on` aur `n`. Ye 5 alag shabd hain (`oon` ke andar `o` aur `on` har ek do baar ban sakte hain, par set ek rakhta hai).
- **Keep** wali taraf `n` ke baad `oon` ka koi bhi shabd, ya kuch nahi, banati hai: `n`, `no`, `noo`, `noon`, `non` aur `nn`. Ye 6 shabd hain.

Dono taraf milakar `5 + 6 = 11` shabd hain, par `n` **dono** taraf hai: ek baar akele aakhri letter ke roop me, ek baar akele pehle letter ke roop me. To set aakhir me `11 − 1 = 10` shabdon ke saath khatam hota hai, expected jawab. Isse ek zaroori baat dikhti hai: dohraav sirf ek branch ke andar nahi hote. Ek hi shabd skip wali taraf se aur keep wali taraf se aa sakta hai, to set **poori search me shared** hona chahiye, har call me naya nahi.

#### Dictionary order, haath se jaancha

Niyam wahi hai jo dictionary use karti hai. Pehle letters milao; alag hon to chhota letter jeet-ta hai. Barabar hon to agle letter par jao. Agar ek shabd pehle khatam ho jaaye, to chhota shabd jeet-ta hai.

```text
a   vs aa    a = a, then a has no letter left       a comes first
aa  vs ab    a = a, then a < b                      aa comes first
ab  vs aba   a = a, b = b, then ab runs out          ab comes first
aba vs b     a < b at the first letter              aba comes first
b   vs ba    b = b, then b runs out                  b comes first
```

Ye theek pehle sample ka kram hai: `a, aa, ab, aba, b, ba`. Dhyaan do ki lamba shabd `aba` chhote shabd `b` se pehle baitha hai: lambai tabhi faisla karti hai jab ek shabd doosre ki shuruaat ho.

#### Ek galat raasta jo dekhne laayak hai

Pehla galat raasta shabdon ko **list** me jama karna hai. Saare alag letters wale `abc` ke liye ye perfect hai, aur bina dohraye letters wala har test pass karta hai. `aba` par ye `a` do baar aur ginti 7 print karta hai. **Seekh: jab samasya "alag" kahe, to khud se poochho ki kaunse do inputs ek hi cheez bana sakte hain, aur dohraav set se ya skip karke hatao.**

Doosra galat raasta khaali leaf bhoolna hai. Agar base case `cur` ko bina jaanche jodta hai, to set me khaali string aa jaati hai. Zyadatar languages use sabse pehle sort karti hain, to output ek **khaali line** se shuru hota hai, aur ginti ek zyada aati hai. Aankh se ise pakadna mushkil hai, kyunki khaali line dikhti hi nahi. **Seekh: pick-ya-skip tree me hamesha khaali leaf hoti hai. Jaan-boojh kar tay karo ki wo jawab me aati hai ya nahi.**

Teesra galat raasta sort ka hai. Bahut log sochte hain "sorted" matlab "chhota pehle" aur lambai se, phir letters se, ek comparator likhte hain:

```java
order.sort((x, y) -> x.length() != y.length() ? x.length() - y.length() : x.compareTo(y));
```

`ab` ke liye ye `a, b, ab` print karta hai. Dictionary order `a, ab, b` hai: pehle letters milao; wo barabar hain (`a` aur `a`), to agla milao; `a` ka agla letter hai hi nahi, to wo chhota hai. **Seekh: jo comparator nahi chahiye use mat likho. Default string kram hi dictionary order hai.**

#### Set ke bina dohraav hatana

C me built-in set nahi hai, aur kabhi tum ek chahte bhi nahi. Ek doosra tareeka hai, aur wo sorting ke chapters ka ek idea use karta hai: **sort ke baad barabar items paas-paas baithte hain**. To har shabd, dohraav samet, zyada se zyada `2^n − 1` shabdon ke ek array me jama karo. Use `strcmp` se sort karo. Phir ek baar usme chalo aur shabd tabhi print karo jab wo apne theek pehle wale shabd se alag ho. `aba` ke liye sorted array `a, a, aa, ab, aba, b, ba` hai; doosra `a` apne pehle wale ke barabar hai aur chhoot jaata hai, to 6 shabd print hote hain. Iska kharcha set jitna hi `O(2^n · n log(2^n))` hai, aur hamara C reference theek yahi karta hai.

## Code likho

Agar examples aur plan taiyaar hain, to ye hissa aasan hai. Likhne se pehle kuch sanity checks:

- Kya base case `i == |s|` hai? Haan.
- Kya khaali shabd bahar hai? Haan: `if cur` / `if (!cur.empty())` / `if (cur.length() > 0)`.
- Kya `found` ek set hai, taaki har shabd ek baar rahe? Haan. C++ me `set<string>` aur Java me `TreeSet<String>` pehle se sorted hain. Python aur JavaScript me hum aakhir me set sort karte hain. C me hum har chunaav jama karte hain, `strcmp` se sort karte hain, aur shabd tabhi print karte hain jab wo pichhle se alag ho.
- Kya Java `cur.toString()`, ek nayi string, jodta hai, `StringBuilder` khud nahi? Haan: builder badalta rehta hai, to use jodne se ek aisa object jama hota jo hamare neeche badalta rehta.
- Kya har push ke liye ek pop hai? Haan.
- Kya ginti **alag** shabdon ki hai? Haan: set ka size.

[[code-tabs]]

Dekho ye hissa kitna chhota hai. Asli kaam sochne me tha.

## Jaancho aur seekho

Chalo pehle sample `aba` par code ko chalte dekhte hain. Frames dikhate hain ki har non-empty leaf apna shabd jodti hai, doosra `a` set ko 3 shabdon par hi chhodta hai, aur aakhir me sorted list.

[[visual:subseq-dry-run]]

### Time complexity kya hai?

Tree me `2^(n+1) − 1` calls hain. Har leaf `n` letters tak ka shabd banati hai aur use set me jodti hai; tree set ke saath tulnaon ka kharcha `O(n log(2^n)) = O(n^2)` hai, hash set ke saath `O(n)`. Zyada se zyada `2^n` shabdon ko sort karne me `O(2^n · n · log(2^n))` letter tulnayein lagti hain. To Time complexity lagbhag `O(2^n · n^2)` hai. `n = 14` ke liye ye 14 letters ke lagbhag 16384 shabd hain tulnaon ke 14 levels ke saath: kuch million kadam, turant. Output khud `2^n − 1` shabd ho sakta hai, to kuch bhi bahut tez nahi ho sakta.

### Space complexity kya hai?

Stack `n + 1` frames ka hai aur `cur` zyada se zyada `n` letters: `O(n)`. Set me `n` letters tak ke `2^n − 1` shabd tak hain: `O(2^n · n)`, output jitna hi.

### Dilchasp observations

- Jab saare letters alag hon, to jawab theek `2^n − 1` hai. Jab saare letters barabar hon, to theek `n`.
- Dohraav sirf dohraye letters se aate hain. Do chunaav ek hi shabd tab dete hain jab wo alag positions par wahi letters rakhte hain.
- `a` se shuru hone wala har shabd `b` se shuru hone wale har shabd se pehle aata hai. `a` group ke andar akela shabd `a` sabse pehle aata hai.
- Aakhir me sort karna do recursive calls ke kram ko be-maani bana deta hai. Is chapter ki pehli samasya me wahi poora jawab tha.
- Tree set (`set<string>`, `TreeSet<String>`) apne shabd hamesha sorted rakhta hai, to wo dohraav hatana aur sort karna ek hi structure me karta hai. Hash set (Python me `set`, JavaScript me `Set`, Java me `HashSet`) sirf dohraav hatata hai, to tumhe phir bhi sort karna padta hai.

### Aam galtiyan

- Set ki jagah list: dohraye shabd.
- Khaali shabd jodna: pehli line khaali aur ginti ek zyada.
- Pehle lambai se sort karna.
- Java me `cur.toString()` ki jagah `StringBuilder` jodna.
- Alag shabdon ki jagah chunaav (`2^n − 1`) ginna.
- Subsequence ko substring samajhna: `aa` `aba` ka subsequence hai par substring nahi.

### Hamare tests kaunse edge cases jaanchte hain

Ek letter, do barabar letters (`aa`), girte kram me do letters (`ba`), 14 barabar letters (sirf 14 shabd), 14 alag letters (16383 shabd, sabse lamba output), girte kram me 14 alag letters, palindromes, ek letter ki lambi lines (`mississippi`, `zzza`), aur 2, 3 aur 5 letters par bane random shabd jinme bahut dohraav hain.

### Interview follow-ups

- "Sirf alag subsequences gino, `n` 10^5 tak." List karna namumkin hai. Ek jaana-maana ginti ka tareeka hai jo har letter ki aakhri position yaad rakh kar dohraav sambhalta hai; wo dynamic programming use karta hai, ek baad ka stage.
- "Bina set ke, banate waqt hi dohraav skip karo." Har level par "agla letter kaunsa" ka chunaav karo, aur ek level par ek hi letter do baar kabhi mat lo. Ye is chapter ka duplicates-skip idea hai.
- "Sirf wo subsequences print karo jo palindromes hain." Har shabd ko jodne se pehle leaf par jaancho.
- "Theek `k` lambai ke alag subsequences print karo." Leaf par `len(cur) == k` ka check jodo, ya behtar, branch tabhi rok do jab `cur` `k` se lamba ho jaaye, ya bache letters ke saath `k` tak pahunchne ke liye bahut chhota ho: ye pruning hai.
- "Dictionary order me `k`-va shabd do, sab list kiye bina." Gino ki har letter se kitne shabd shuru hote hain aur neeche chalo; ye bhi baad ke liye ginti ki samasya hai.

**Reflection ek naye idea ko purane se jodta hai: is chapter ka pick-ya-skip tree positions ka har subset banata hai, aur jab letters dohrate hain to alag subsets ek hi shabd likhte hain, to "alag" ka matlab hai dohraav hatana, pehle aakhir me set se, aur is chapter me aage banate waqt hi skip karke.**
