## Samasya

**Small letters ke do words. Jitne kam ho sake utne letters hatao, kisi bhi word se ya dono se, taaki dono words me jo bache wo anagrams hon. Print karo ki kitne letters hataye. `lettersToDelete(a, b)` likho.**

```text
Input        Output
3            2
chai chat    4
pen paper    0
abc abc
```

`chai` aur `chat` me `c`, `h` aur `a` common hain. `chai` ke `i` aur `chat` ke `t` ki koi jodi nahi, to dono hatte hain: 2 deletions, aur dono words `cha` ban jaate hain. `pen` aur `paper` ke liye `pen` ka `n` aur `paper` ke `a`, `p`, `r` hatane honge: 4 deletions, aur `pe` aur `pe` bachte hain. `abc` aur `abc` pehle se anagrams hain.

## Samasya samjho

Turant code par mat koodo. Agar pehle ek system se samasya samjhoge, to baad me galti kam hogi.

> **Note:** Interview me code likhne se pehle apne sawaal poochho. Is samasya me ek sawaal sab kuch badal deta hai: "Kya main dono words se hata sakta hoon, ya sirf ek se?" Yahan galat andaaza aisa hal deta hai jo tumhare aazmaaye samples pass karta hai aur judge par fail hota hai.

Chalo statement ko uske **key hisson** me todte hain:

- Hume words ke `t` **jode** milte hain, har line me do words.
- Hum `a` se, `b` se, ya dono se **letters hata** sakte hain.
- Hatane ke baad dono words **anagrams** hone chahiye: wahi letters, har ek utni hi baar, kisi bhi kram me.
- Hume **kul milaakar sabse kam deletions** chahiye, aur hum sirf wo number print karte hain, kaunse letters ye nahi.

Koi logic likhne se pehle, chalo code ka dhaancha likh lete hain jise hum bharenge:

```cpp
int lettersToDelete(const string& a, const string& b) {
    // decide, for every letter, how many copies can stay
    // and return how many copies must go
}
```

Andar ka code abhi nahi pata. Par ye pata hai ki andar kya jaata hai (do words), bahar kya aata hai (ek ginti), aur ye ki letters ka kram maayne nahi rakhega, kyunki anagrams kram ko nazarandaaz karte hain.

### Words ke baare me sawaal

- Kya word khaali ho sakta hai? **Nahi**. Har word me kam se kam 1 letter hai.
- Kaunse characters? **Sirf small letters**, `a` se `z`, to 26 kism.
- Kya dono words ki lengths alag ho sakti hain? **Haan.**
- Kya word ke andar letters dohra sakte hain? **Haan**, kai baar.
- Word kitna lamba ho sakta hai? **4·10^5 letters tak**, aur input ke saare words milaakar zyada se zyada `8·10^5` letters.

> **Note:** Size batata hai ki kitni speed chahiye. 4·10^5 letters ke do words ka matlab hai ki jo bhi idea `a` ke har letter ko `b` ke har letter se compare karta hai wo lagbhag `1.6·10^11` kadam leta hai. Ye bahut dheema hai. Hume har word par lagbhag ek pass jaisa kuch chahiye.

### Deletions ke baare me sawaal

- Kya dono words se hata sakte hain? **Haan.**
- Kya jo bacha uska kram maayne rakhta hai? **Nahi**, anagrams sirf ginti dekhte hain.
- Kya sab kuch hata sakte hain? **Haan.** Do khaali words anagrams hain, to jawab hamesha hota hai.
- Kya hum print karte hain ki kaunse letters hatane hain? **Nahi**, sirf kitne.

### Output ke baare me sawaal

- Har jode ke liye ek number, 0 se `|a| + |b|` tak.
- Deletions ke kai alag sets barabar achhe ho sakte hain. Isse fark nahi padta, kyunki hum sirf size print karte hain, aur sabse chhota size ek hi number hai.

Ab input aur output samajh aa gaye. Chalo hal dhoondhte hain.

> **Note:** Agar statement dobara padhne par upar ka koi jawab galat nikla, to sirf jawab theek mat karo. Poochho ki galat andaaza kis wajah se laga, aur wo sawaal agli baar ke liye apni checklist me jod lo.

## Hal tak pahuncho

Pehle kuch examples dekhte hain.

```text
a a        ->  0
```

**Kyun ye example?** Sabse aasan case: words pehle se anagrams hain, to kuch nahi hatta. Ye yaad dilata hai ki 0 bhi ek sahi jawab hai.

```text
ab abc     ->  1
```

**Kyun ye example?** Ek word doosra word plus ek letter hai. Sirf `c` hatta hai, aur wo lambe word se aata hai. Yahan jawab lengths ke fark ke barabar hai, jo hume galat formula ki taraf le ja sakta hai.

```text
xyz abc    ->  6
```

**Kyun ye example?** Lengths barabar hain, par dono words me ek bhi letter common nahi. Har letter hatana padega. Lengths par bana formula yahan 0 kehta hai.

```text
chai chat  ->  2
```

**Kyun ye example?** Lengths phir barabar hain, aur zyaadatar letters match karte hain. **Har** word se ek letter hatna chahiye. Sirf ek word se hatana kaam nahi kar sakta.

Haath se chalane ke liye hum `pen paper` lenge. Isme ek letter hai jo ek word me do baar aata hai (`paper` me `p`), aise letters jo sirf ek word me hain (`n`, `a`, `r`), aise letters jo dono me hain (`p`, `e`), aur alag lengths. Ye itna chhota hai ki dimaag me aa jaaye.

Kuch observations:

- Kram kabhi maayne nahi rakhta. Is samasya ke liye `paper` aur `aeppr` ek hi hain, kyunki hum sirf ginti compare karte hain.
- Kisi letter ki copy tabhi **bach** sakti hai jab doosra word usi letter ki ek copy uske liye rakhe. Ise **jodiyan** banana socho: `a` se ek copy aur `b` se ek copy.
- Jo copy kisi jodi me nahi, use hatana hi padega, aur jodi wali har copy bach sakti hai. To jawab `|a| + |b| - 2 · (jodiyon ki ginti)` hai.
- Sabse kam hatane ke liye hume **jitni zyada ho sake utni jodiyan** chahiye.

### Brute force

Jodiyan banane ka sabse seedha tareeka: `a` ke letters ek-ek karke lo. Har ek ke liye `b` par chalo aur aisa barabar letter dhoondho jo abhi use nahi hua. Mil jaaye to use kaat do (used mark karo) aur ek jodi gino.

```python
def letters_to_delete(a, b):
    used = [False] * len(b)
    matched = 0
    for c in a:
        for k in range(len(b)):
            if not used[k] and b[k] == c:
                used[k] = True
                matched += 1
                break
    return len(a) + len(b) - 2 * matched
```

Chalo `pen paper` par haath se chalate hain, `a` ke index 0 se shuru karke:

- `a[0] = p`. `b` par chalo: `b[0] = p`, use nahi hua, barabar. Kaat do. `matched = 1`.
- `a[1] = e`. `b` par chalo: `b[0]` use ho chuka, `b[1] = a` nahi, `b[2] = p` nahi, `b[3] = e` haan. Kaat do. `matched = 2`.
- `a[2] = n`. Poore `b` par chalo: kahin `n` nahi. Koi jodi nahi.
- Jawab `3 + 5 - 2 · 2 = 4` hai. Sahi.

Kya pehla khaali barabar letter kaatna hamesha surakshit hai? Haan: same letter ki koi bhi khaali copy kisi doosri jitni hi achhi hai, to pehli chunne se aage koi behtar jodi nahi rukti.

Ab kharch. `a` ke har letter ke liye andar ka loop poore `b` par chal sakta hai. Sabse bure case me ye `|a| · |b|` kadam hain, jo tab hota hai jab words me common letters kam hon: har khoj `b` ke end tak chalti hai aur kuch nahi milta. 4·10^5 letters ke do words ke saath ye `1.6·10^11` kadam hain. **Sahi, par bahut zyada dheema.**

Chalo sochte hain ki kaunse behtar dabbe tak pahunch sakte hain:

- `O(n log n)` ka aam matlab **sorting** hai. Agar dono words sorted hote, to barabar letters saath baithte aur hum unhe do indices se match kar sakte the. Par sorting course me baad me aati hai, aur hum waise bhi isse behtar kar sakte hain.
- `O(n)` ka matlab hai har word par **ek pass**, har letter par `O(1)` kaam. Iske liye hume "kya `b` me abhi bhi ek khaali `p` hai?" ka jawab `O(1)` me dena hoga, `b` par chale bina.

> **Note:** Is jagah par jaldi tay mat karo ki kaunsa observation jeetega. Sab ki list banao: kram maayne nahi rakhta, jodiyan hi bachti hain, sirf 26 letters hain. Aakhri wala chhota lagta hai, par wahi chaabi hai.

### Better

Sawaal "kya `b` me abhi bhi ek khaali `p` hai?" sirf is par nirbhar hai ki `b` me **kitne** `p` hain, is par nahi ki wo kahan hain. To chalo ek baar me ek letter dekhte hain.

`pen paper` me letter `p` lo. `a` me 1 copy hai, `b` me 2 copies. Hum `p` ki `min(1, 2) = 1` jodi bana sakte hain. Baaki `2 - 1 = 1` copy ki koi jodi nahi aur use hatana padega.

Aam taur par, ek letter ke liye:

```text
x = copies in a,  y = copies in b
pairs that stay  = min(x, y)
copies that go   = x + y - 2 · min(x, y) = |x - y|
```

To **har letter akela** `|x - y|` deletions ka kharch karta hai, aur letters ek doosre par asar nahi daalte: `p` hatane se `e` ko na fayda hota hai na nuksaan. Kul jawab 26 letters par jod hai.

**Recap:**

1. Kram maayne nahi rakhta, sirf ginti.
2. Har letter ke liye `min(x, y)` copies jodi banakar bach sakti hain, aur `|x - y|` copies hatani hongi.
3. Letters ek doosre se azaad hain, to jawab saare 26 letters par `|x - y|` ka jod hai.

Ye sabse kam kyun hai, sirf ek sambhav jawab kyun nahi? Hatane ka har tareeka dono words me har letter ki barabar ginti chhodta hai. Jis letter ki `a` me `x` copies aur `b` me `y` hain, uski har word me zyada se zyada `min(x, y)` copies bach sakti hain, to us letter ki kam se kam `|x - y|` copies hatani hi padengi. Hamara plan theek utni hi hatata hai, zyada nahi, to isse behtar kuch nahi ho sakta.

Ise nikaalne ka pehla tareeka: 26 letters me se har ek ko `a` me aur `b` me ek-ek poore pass se gino.

```python
def letters_to_delete(a, b):
    total = 0
    for ch in "abcdefghijklmnopqrstuvwxyz":
        total += abs(a.count(ch) - b.count(ch))
    return total
```

Ye sahi hai aur `O(26 · (|a| + |b|))` me chalta hai, jo kaafi tez hai. Par ye dono words par 26 baar chalta hai, har letter ke liye ek baar, jabki ek hi baar chalne se saari 26 ginti mil sakti hain.

Final version likhne se pehle do galat raaste dekhne layak hain.

**Galat raasta 1: "extra length hatani hai".** `ab abc` par jawab 1 hai, jo `3 - 2` hai, theek lengths ka fark. `|len(a) - len(b)|` print karne ka mann karta hai. **Par ye galat jawab hai!** `xyz abc` par lengths barabar hain, to formula 0 kehta hai, jabki saare 6 letters hatane honge. **Seekh: barabar lengths ka matlab barabar letters nahi. Lengths ka fark sirf sabse chhota sambhav jawab hai, jawab nahi.**

**Galat raasta 2: "sirf lambe word se hatao".** Lambe word ko tab tak kaatna jab tak wo fit na ho, swabhavik lagta hai. `ab abc` par ye chalta hai. `chai chat` par lengths barabar hain; kisi bhi word ko "lamba" kaho, hum sirf uska extra letter hatate hain aur 1 milta hai. Par `chai` me abhi bhi ek `i` hai jo `chat` me nahi, aur `chat` me ek `t` hai jo `chai` me nahi. **Har** word se ek letter hatna chahiye, to jawab 2 hai. **Seekh: jis box me `a` ke zyada hain aur jis box me `b` ke zyada hain, dono deletions maangte hain. Absolute value jodo, sirf positive hissa nahi.**

### Optimal

Ab hum ginti ko 26 boxes ke ek array me rakhte hain, jo **har word par ek pass** me bharta hai. `a` ke har letter par **upar** jao aur `b` ke har letter par **neeche**. Tab box `k` me letter `'a' + k` ke liye theek `x - y` hai, aur uski absolute value us letter ke deletions ki ginti hai.

Pseudocode:

```text
cnt = 26 zeros
for each letter c of a:  cnt[c - 'a'] += 1
for each letter c of b:  cnt[c - 'a'] -= 1
answer = sum of |cnt[k]| for k = 0 .. 25
```

Python me:

```python
def letters_to_delete(a, b):
    cnt = [0] * 26
    for c in a:
        cnt[ord(c) - ord("a")] += 1
    for c in b:
        cnt[ord(c) - ord("a")] -= 1
    total = 0
    for k in range(26):
        total += abs(cnt[k])
    return total
```

Chalo `pen paper` par haath se chalate hain, `a` ke pehle letter se shuru karke:

- `pen` ke baad: box 15 (`p`) 1 hai, box 4 (`e`) 1 hai, box 13 (`n`) 1 hai.
- `paper` ke baad: `p` box 15 ko 0 karta hai, `a` box 0 ko -1, `p` box 15 ko -1, `e` box 4 ko 0, `r` box 17 ko -1.
- Jo boxes 0 nahi: box 0 -1 hai, box 13 1 hai, box 15 -1 hai, box 17 -1 hai.
- Jawab `1 + 1 + 1 + 1 = 4` hai. Brute force jaisa hi.

Har box apni kahani batata hai. Box 13 `+1` hai: `a` ke ek `n` ki koi jodi nahi. Box 15 `-1` hai: `b` me `a` se ek `p` zyada hai. Sign batata hai ki **kaunsa** word hatayega; absolute value batati hai ki **kitne**.

> **Note:** Ye wahi array hai jo anagram check me tha, naye tareeke se padha hua. Wahan hum poochhte the "kya saare boxes 0 hain?". Yahan poochhte hain "har box 0 se kitna door hai?". Anagram check bas yahi samasya hai is sawaal ke saath ki "kya jawab 0 hai?".

## Code likho

Agar examples aur pseudocode ho gaye, to ye hissa aasan hai. Likhne se pehle kuch sanity checks:

- Kya array theek 26 boxes ka hai, sab 0 se shuru, aur har jode ke liye naya? Haan.
- Kya hum `a` ke liye upar aur `b` ke liye neeche jaate hain, box ke liye `c - 'a'` lekar? Haan.
- Kya hum har box ki **absolute value** jodte hain, negative wale bhi? Haan. C++ me `cnt[k] < 0 ? -cnt[k] : cnt[k]` likh sakte hain, Java me `Math.abs`.
- Kya jawab `int` se overflow ho sakta hai? Nahi: ye zyada se zyada `|a| + |b| ≤ 8·10^5` hai.
- Kya hum words kaafi tez padhte hain? Haan: C++ me `sync_with_stdio(false)` ke saath `cin`, Java me `In` reader.

[[code-tabs]]

Dekho ye hissa kitna chhota hai. Asli kaam sochne me tha.

## Jaancho aur seekho

Chalo pehle sample par code ko kadam-kadam chalte dekhte hain: dono words gin lene ke baad, har wo box jo 0 nahi apne deletions total me jodta hai.

[[visual:letters-to-delete-dry-run]]

### Time complexity kya hai?

`a` par ek pass, `b` par ek pass, aur aakhir me 26 boxes: har jode ke liye `O(|a| + |b| + 26)`. Poore input par time complexity `O(total length + 26 · t)` hai, zyada se zyada lagbhag das lakh kadam. Brute force har jode ke liye `O(|a| · |b|)` tha, do lambe words ke liye lagbhag `10^11` kadam.

### Space complexity kya hai?

26 boxes, to `O(1)` extra, words ki length chahe jo ho.

### Dilchasp observations

- Brute force ek-ek karke jodiyan banata tha. Count array ek letter ki saari jodiyan ek saath bana deta hai, kyunki sirf copies ki **ginti** maayne rakhti hai, ye nahi ki wo kahan baithi hain.
- Samasya ko **letter-dar-letter** todna isliye chala kyunki letters azaad hain: `p` ke saath jo karte hain wo `e` ka kharch kabhi nahi badalta. Jab samasya ke hisse ek doosre par asar na daalein, to har hissa alag hal karo aur jod do.
- Box ka sign muft me mili extra jaankari hai: ye batata hai ki kis word ko wo letter khona hai.
- Wahi array sawaalon ke ek parivaar ka jawab deta hai: "kya ye anagrams hain?" (saare boxes 0), "kitne deletions?" (absolute values ka jod), "kitne letters common hain?" (chhoti ginti ka jod).

### Hamare bank ke related problems

- `anagram-check`: is samasya ka haan/nahi wala roop.
- `common-letters-two-words`: jo common nahi uski jagah wo gino jo dono words me common hai.
- `can-form-palindrome`: wahi 26 boxes, is alag niyam ke saath ki kaunsi ginti allowed hain.

### Aam galtiyan

- `|len(a) - len(b)|` print karna, jo sirf tab sahi hai jab ek word doosre ke andar ho.
- Sirf lambe word se hatana, jo un letters ko bhool jaata hai jo chhote word me extra hain.
- Sirf positive boxes jodna, jo array ke saath likhi wahi galti hai.
- Kaatne wala loop, jo sahi jawab deta hai par `|a| · |b|` hai.
- Jodon ke beech array reset karna bhool jaana, jisse ek jode ki ginti agle me chali jaati hai.

### Edge cases jo hamare tests jaanchte hain

Jo words pehle se anagrams hain; ek-letter words, barabar aur alag; ek word doosre ke andar, dono kram me; barabar lengths bina kisi common letter ke; barabar lengths ek letter alag ke saath; kai baar dohraaya letter; bina common letter ke 4·10^5 letters ke do words (jawab 800000); do lambe anagrams (jawab 0); aur ek test me 10,000 chhote jode.

### Interview follow-ups

- "Sirf kitne nahi, ye bhi print karo ki kaunse letters hatane hain." 26 boxes par chalo: positive box `k` ka matlab hai `a` se letter `k` ki `cnt[k]` copies hatao, negative box ka matlab `b` se hatao.
- "Tum sirf `b` se hata sakte ho. Kya `b` ko `a` ka anagram bana sakte ho?" Sirf tab jab koi box positive na ho; tab jawab negative boxes ka jod hai.
- "Words me sirf small letters nahi, koi bhi character ho sakta hai." Saare character codes ke liye 256 boxes lo, ya character se ginti ka map.

**Reflection naye idea ko purane se jodta hai: sabse kam deletions wahi anagram count array hai jise absolute values ke saath padha gaya, aur `10^11` kadam se ek pass tak ki chhalaang is baat ko dekhne se aayi ki har letter ki sirf copies ki ginti maayne rakhti hai.**
