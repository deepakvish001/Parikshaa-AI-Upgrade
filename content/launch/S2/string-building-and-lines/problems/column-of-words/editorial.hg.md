## Samasya

**Hume uneven spaces wali words ki `n` poori lines milti hain. `m` ko ek line me sabse zyada words maano. `m` lines print karni hain: line `j` me har us line ka `j`-va word jisme wo ho, line ke kram me, single spaces se juda hua. Function `columns(lines)` likho, jo poora output ek string ki tarah lautaye.**

```text
Input                    Output
3                        ram sita gita
ram  shyam               shyam meena
 sita                    reena
gita meena   reena
```

Sabse lambi bench par 3 naam hain, to hum 3 lines print karte hain. Teeno benches ke pehle naam `ram`, `sita` aur `gita` hain. Sirf bench 1 aur 3 me doosra naam hai: `shyam` aur `meena`. Sirf bench 3 me teesra hai: `reena`. Input ke double aur triple spaces output me nahi hain.

## Samasya samjho

Turant code par mat koodo. Agar pehle ek system se samasya samjhoge, to baad me galti kam hogi.

> **Note:** Interview me code likhne se pehle apne sawaal poochho. Jab rows ki lambai alag-alag ho sakti ho, to poochho ki ek row kitni chhoti aur kitni lambi ho sakti hai. Jo plan saaf-suthri table ke liye theek hai, wo tedhi-medhi table ke liye bahut dheema ho sakta hai.

Chalo statement ko uske **key hisson** me todte hain:

- Hume `n` **poori lines** milti hain. Har line ek bench hai aur usme **kam se kam ek word** hai.
- Words ke beech **ek ya zyada spaces** hain, aur line **spaces se shuru ya khatam** ho sakti hai.
- Lines me **alag-alag ginti** ke words hain. `m` unme **sabse badi** ginti hai.
- Output line `j` **har us line ka** `j`-va word leti hai jisme wo ho. Jo lines chhoti hain wo **chhoot jaati** hain, unki jagah kuch nahi bhara jaata.
- Output line ke andar words **line ka kram** rakhte hain, **theek ek space** se jude hue.
- Input **400000 characters** tak ho sakta hai, `10^5` lines tak.

Koi logic likhne se pehle, chalo code ka dhaancha likh lete hain jise hum bharenge:

```cpp
string columns(const vector<string>& lines) {
    vector<string> cols;
    // for each line, for each word at position j:
    //     put it at the end of column j
    // join the columns with '\n'
}
```

Har detail abhi nahi pata. Par ye pata hai ki andar kya jaata hai (lines ki list), bahar kya aata hai (`m` lines ki ek string), aur ye ki har column ke liye ek badhti hui string chahiye.

### Lines ke baare me sawaal

- Kya line me koi word na ho, aisa ho sakta hai? **Nahi.** Har bench par kam se kam ek naam hai.
- Kya do lines me words ki ginti alag ho sakti hai? **Haan.** Poori baat yahi hai.
- Kya words ke beech ya ends par kai spaces ho sakte hain? **Haan.**
- Kaunse characters? Sirf **lowercase letters aur spaces**.
- Ek line kitni lambi ho sakti hai? **Bahut lambi**: ek line 400000 characters ka zyada hissa le sakti hai, lagbhag 200000 ek-letter wale words.

### Output ke baare me sawaal

- Kitni output lines? **`m`**, kisi bhi line me sabse zyada words.
- Kya pehli output line me kabhi koi word kam hota hai? **Nahi**: har line ka pehla word hai, isliye output line 1 me `n` words hain.
- Kya output line me sirf ek word ho sakta hai? **Haan**, jab sirf ek bench utni lambi ho.
- Kya words sort hote hain? **Nahi.** Hamesha line ke kram me.

> **Note:** Output me theek utne hi words hain jitne input me. Har word theek ek column me jaata hai. Isse ek jaldi wala check milta hai, aur ye sabse tez plan ka ishaara bhi deta hai: agar har word ek baar sambhala jaaye, to kaam input ke size jitna hai.

Ab input aur output samajh aa gaye. Chalo hal dhoondhte hain.

## Hal tak pahuncho

Pehle kuch examples dekhte hain.

```text
ram  shyam / sita / gita meena   reena
->  ram sita gita / shyam meena / reena
```

**Kyun ye example?** 2, 1 aur 3 words wali lines, aur uneven spaces. Columns 2 aur 3 chhoti lines ko chhod dete hain.

```text
a b c / d e f / g h i   ->   a d g / b e h / c f i
```

**Kyun ye example?** Poori bhari table: har line me `m` words hain. Yahan output table ko karwat dila dena hai. Jo plan maanta hai ki har line me `m` words hain, wo yahan chalta hai aur kahin nahi.

```text
q / w e r t y / u   ->   q w u / e / r / t / y
```

**Kyun ye example?** Sirf beech wali line lambi hai. Paanch me se chaar output lines me ek word hai, aur wo beech ki line se aate hain, pehli se nahi.

```text
   ravi     kiran    /  meera   ->   ravi meera / kiran
```

**Kyun ye example?** Shuru me, beech me aur end me spaces. Agar khaali "words" ghus jaayein, to `ravi` word 1 nahi rehta.

Hum pehle example ko haath se chalayenge. Usme teeno tarah ke column hain: poora bhara, aadha bhara, aur sirf ek line se bana.

Kuch observations:

- Word ka column sirf **uski apni line me uski position** par nirbhar hai. Position `j` wala word hamesha column `j` me jaata hai.
- Lines kram se padhi jaati hain, aur har word apne column ke **end** me jaata hai. To har column bina extra kaam ke line ka kram rakhta hai.
- Column `j` tab paida hota hai jab pehli line `j`-ve word ke saath aati hai. Kyunki line me positions `0, 1, 2, ...` chalti hain, agla naya column hamesha number `len(cols)` hota hai.
- Todte waqt spaces ki **koi bhi kataar** chhodni hai. C++ me `stringstream`, Java me `StringTokenizer` aur Python me bina argument ka `split()` yahi karte hain. Java `split(" ")` nahi karta.

### Brute force

Sabse seedha idea statement ko shabd-dar-shabd follow karta hai. Har line ko words ki list me todo. `m` dhoondho. Phir har `j` ke liye `0` se `m - 1` tak, saari `n` lines par chalo aur jis line me word `j` ho usse lo.

```python
words = [line.split() for line in lines]
m = max(len(w) for w in words)
for j in range(m):
    col = [w[j] for w in words if j < len(w)]
    print(" ".join(col))
```

Chalo ise pehle example par chalate hain. `words = [[ram, shyam], [sita], [gita, meena, reena]]`, `m = 3`. `j = 0` ke liye teeno lines me word hai: `ram sita gita`. `j = 1` ke liye lines 1 aur 3: `shyam meena`. `j = 2` ke liye sirf line 3: `reena`. Sahi.

Ab kaam gino. Har column ke liye ye har line dekhta hai: `m · n` checks. Jab saari lines lagbhag barabar lambi hon to theek hai. Par ek tedha input dekho jo limits allow karti hain: ek bench par 150000 ek-letter wale naam, aur 50000 benches par ek-ek naam. Tab `m = 150000` aur `n = 50001`, aur brute force lagbhag **7.5 billion** checks karta hai. Lagbhag sab ek chhoti line se aisa word maangte hain jo uske paas hai hi nahi. Ye bahut dheema hai.

Ise dheema kya banata hai? Ye line ko **har column** ke liye ek baar dekhta hai, line ke words khatam hone ke baad bhi. Ek word wali line ka kharch ek ki jagah `m` checks hai.

### Optimal

Chalo loops ulat dete hain. "Har column ke liye har line dekho" ki jagah, "har line ke liye uske har word ko uske column me bhejo".

1. `cols` rakho, columns ki ek list. Ye khaali shuru hoti hai.
2. Har line ko words me todo. Position `j` wale word ke liye:
   - agar `j == len(cols)`, to pehle kisi line me `j`-va word nahi tha: is word se **naya column** shuru karo;
   - warna column `j` ke **end** me ek space aur word jodo.
3. End me har column apni line par print karo.

```python
def columns(lines):
    cols = []
    for line in lines:
        words = line.split()
        for j in range(len(words)):
            if j == len(cols):
                cols.append([words[j]])
            else:
                cols[j].append(words[j])
    out = []
    for col in cols:
        out.append(" ".join(col))
    return "\n".join(out) + "\n"
```

Ab chhoti line ka kharch sirf uske apne words hain. Har word ek tay ginti me chhua jaata hai: ek baar jab line tooti, ek baar jab wo apne column me juda, ek baar jab print hua. To kaam input ke size jitna hai.

"`j == len(cols)`" ye jaanne ke liye kaafi kyun hai ki column naya hai? Kyunki ek line ke andar `j` har baar ek badhta hai. Jab line position `j` tak pahunchti hai, wo positions `0` se `j - 1` paar kar chuki hoti hai, to columns `0` se `j - 1` maujood hain. Column `j` ya to pehle se hai, ya theek agla hai, number `len(cols)`.

Chalo pehle sample par haath se chalate hain, line 0 se shuru karke:

- Line 0, `ram  shyam`: words hain `ram`, `shyam` (double space todne me chhoot jaata hai).
  - `j = 0`: `cols` khaali hai, `0 == 0`, to column 1 shuru: `[ram]`.
  - `j = 1`: `1 == 1`, to column 2 shuru: `[shyam]`.
- Line 1, ` sita`: ek word, `sita`.
  - `j = 0`: column 1 maujood hai. Wo ban jaata hai `ram sita`.
- Line 2, `gita meena   reena`: teen words.
  - `j = 0`: column 1 ban jaata hai `ram sita gita`.
  - `j = 1`: column 2 ban jaata hai `shyam meena`.
  - `j = 2`: `2 == 2`, to column 3 shuru: `[reena]`.
- End me: `ram sita gita`, `shyam meena`, `reena`.

Chhah words andar gaye, aur chhah words teen lines me bahar aaye. Check pass hota hai.

#### Har language column kaise badhati hai

Har column ek string hai jo end par badhti hai, isliye is chapter ke banane wale niyam lagte hain.

- **C++**: `vector<string> cols`; `cols[j] += ' '; cols[j] += w;` string ko bina poori copy ke end par badhata hai. `cols[j] = cols[j] + " " + w` likhna har baar poora column copy karta, aur ek column me 50000 words ho sakte hain.
- **Java**: `List<StringBuilder> cols`; `cols.get(j).append(' ').append(w)`. `String` ki list ke saath `+=` har baar poora column copy karta.
- **Python**: **words ki lists** ki ek list, end me ek baar joined. Strings ki list par `cols[j] += " " + w` tez in-place wala case nahi hai, kyunki string ek list ke andar rehti hai, isliye wo column baar-baar copy kar sakta hai.

End me saare columns ek output string me jaate hain, jo ek baar print hoti hai.

#### Teen galat mod

Chalo galtiyan jama karte hain, kyunki har ek asli aadat hai.

- **Maan lena ki har line me `m` words hain.** `for j in range(m): for each line: take words[k][j]` likhne ka mann karta hai. Poori table `a b c / d e f / g h i` par ye chalta hai. Pehle sample par line 1 me word 2 nahi hai, aur `words[1][1]` end ke aage hai: C++ me ye undefined behaviour hai ya `.at()` ke saath exception, Python me `IndexError`, Java me `ArrayIndexOutOfBoundsException`. **Seekh: jab rows tedhi-medhi hon, to har "item j lo" ke saath "agar is row me item j hai" chahiye.**
- **`split(" ")` se todna.** Java `line.split(" ")` **har** single space par kaatta hai. `ram  shyam` par ye deta hai `ram`, ek khaali word, aur `shyam`. Khaali word column 2 le leta hai, `shyam` column 3 me chala jaata hai, aur output me double spaces aa jaate hain. Shuru ka space ek khaali pehla word banata hai, to us line ka har naam ek column right khisak jaata hai. **Seekh: uneven spaces ke liye aisa tokenizer use karo jo spaces ki kataar chhod de.**
- **Har column ke liye har line dekhna.** Ye brute force hai, aur ye sahi jawab deta hai. Tedhe input par iska time khatam ho jaata hai. **Seekh: agar tumhare zyadatar checks "yahan kuch nahi" jawab dete hain, to loops ulat do taaki sirf wahi dekho jo maujood hai.**

#### Saar

1. Poori lines padho aur har ek ko aise tokenizer se todo jo spaces ki koi bhi kataar chhod de.
2. Position `j` wala word column `j` ke end me jaata hai; jab `j == len(cols)` ho, wo naya column shuru karta hai.
3. Columns C++ me `+=`, Java me `StringBuilder`, Python me word lists se badhao. Saare columns ek baar print karo.

Pseudocode ki tarah:

```text
cols = empty list
for each line:
    j = 0
    for each word w of the line (any spaces between):
        if j == len(cols): add a new column [w]
        else: append " " + w to cols[j]
        j += 1
print each column on its own line, once
```

## Code likho

Agar examples aur pseudocode taiyaar hain, to ye hissa aasan hai. Likhne se pehle kuch sanity checks:

- C++ me kya `cin >> n` ke turant baad ek `getline` hai, taaki pehli bench khaali line na ban jaaye? Haan.
- Kya har line `stringstream` ya `StringTokenizer` se tooti, kabhi `split(" ")` se nahi? Haan.
- Kya **har** line ke liye `j` 0 se shuru hota hai? Haan.
- Kya naya column theek tab shuru hota hai jab `j == cols.size()`? Haan.
- Kya baaki har word apne column ke **end** me **ek** space ke saath judta hai? Haan.
- Kya har column bina copy kiye badhta hai (`+=`, `StringBuilder`, list)? Haan.
- Kya poora output ek string me banta hai aur ek baar print hota hai? Haan.

[[code-tabs]]

Dekho ye hissa kitna chhota hai. Asli kaam sochne me tha.

## Jaancho aur seekho

Chalo code ko pehle sample par step-by-step dekhte hain: har word, wo jis column me judta hai, aur kab naya column shuru hota hai.

[[visual:column-of-words-dry-run]]

### Time complexity kya hai?

Line todne ka kharch uski lambai hai. Har word apne column me ek baar judta hai, aur badhti string ya list ke end me jodna average me ek jaldi wala step hai. Print karna har column par ek baar chalta hai. To Time complexity `O(total characters)` hai, yahan zyada se zyada 400000, lines kitni bhi tedhi hon. Brute force iske upar `O(m · n)` tha, jo ek lambi line aur bahut si chhoti lines par billions tak pahunchta hai.

### Space complexity kya hai?

`O(total characters)`: columns milkar har word ek baar rakhte hain, aur output string unhe dobara rakhti hai.

### Dilchasp observations

- Do loops ulatne se ("har column, har line" ko "har line, har word" banane se) kharch `m · n` se input ke size jitna ho gaya. Jawab bilkul nahi badla.
- Word ka column bas uski line me uski position hai, isiliye ek pass kaafi hai.
- End me jodna kram muft me rakhta hai: lines kram se padhi jaati hain, to har column line ke kram me hai.
- Poori table par ye 2D arrays wala jaana-pehchana "grid ko karwat dilao" hai. Tedhi-medhi rows ise naya problem banati hain.

### Aam galtiyan

- Har line se word `j` lena, jaise har line me `m` words hon.
- `split(" ")` se todna, jo khaali words aur extra spaces rakhta hai.
- Lines `cin >> w` se padhna, jisse gadbad hoti hai ki kaunsa word kis line ka hai.
- C++ me `cin >> n` ke baad `getline` bhoolna.
- Har column ke liye saari lines dekhna, jo tedhe input par bahut dheema hai.
- Column ko `s = s + " " + w` se badhana, jo har baar poora column copy karta hai.
- Output line ke shuru ya end me extra space print karna.

### Hamare tests kaunse edge cases jaanchte hain

Ek bench, ek naam, ek-ek naam wali benches, sirf beech wali bench lambi, shuru, beech aur end me spaces, poori square tables, lambaiyon ki seedhi, sabse lambi bench aakhri, ek naam wali `10^5` benches, lagbhag `10^5` naamon wali ek bench, aur 50000 chhoti benches ke saath 150000 ek-letter naamon wali ek bench, jahan har column ke liye har line dekhne ka time khatam ho jaata hai.

### Interview follow-ups

- "Chhoti benches ko `-` se bharo taaki har output line me `n` entries hon." Ab `m · n` output khud jawab hai, to `O(m · n)` theek hai.
- "Columns corridor ki taraf se print karo." Har line ke end se positions gino: `len(words) - 1 - j`.
- "Ise phir se karo, phir se." Output ko ek baar aur karwat dilane par asli lines tabhi wapas milti hain jab table poori bhari ho.

### Related problems

`line-by-line-lengths` khaali lines aur spaces ke saath poori lines padhta hai; `sum-numbers-in-line` ek line ko words me todta hai; `zigzag-merge` bhi alag lambaiyon wale sequences sambhaalta hai.

**Reflection naye idea ko purane se jodta hai: tedhi-medhi table ko columns me padhna 2D-grid wala "karwat dilao" hai, aur naya hissa ye hai ki har word ko apna column khud dhoondhne do, taaki chhoti rows ka koi extra kharch na ho.**
