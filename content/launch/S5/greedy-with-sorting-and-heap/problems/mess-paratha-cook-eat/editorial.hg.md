## Samasya

**Ek tawa plates ek-ek karke banata hai. Plate `i` ko tawe par `c[i]` minute chahiye, aur phir dost `i` use `e[i]` minute khata hai, jab tak tawa agli plate bana raha hota hai. Plates ka kram aisa chuno ki aakhri dost jitna jaldi ho sake utna jaldi khana khatam kare, aur wo minute print karo.**

```text
Input      Output
1          14
4
2 3
4 10
3 1
1 6
```

Jo dost 10 minute khata hai use pehle serve karo: uski plate minute 4 par taiyaar hai aur wo minute 14 par khatam karta hai. Phir 6 minute khane wala (plate 5 par taiyaar, 11 par khatam), 3 minute khane wala (7 par taiyaar, 10 par khatam) aur 1 minute khane wala (10 par taiyaar, 11 par khatam). Sabse baad me khatam karne wala dost minute 14 par khatam karta hai. Input ke kram me shaam minute 16 par khatam hoti.

## Samasya samjho

Seedhe code par mat koodo. Jahan har cheez ke do numbers hon, wahan turant kisi ek se sort karne ka mann karta hai, aur jo number pehle dimaag me aata hai wo aksar galat hota hai. Agar pehle ek system se problem samjhein, to baad me galtiyan kam hoti hain.

> **Note:** Interview me poochho: "kya share hota hai, aur kya saath-saath chalta hai?" Yahan tawa share hai: ek waqt me ek hi plate. Khana saath-saath chalta hai: kitne bhi dost ek saath kha sakte hain. Yahi ek jawab poori problem ki chaabi hai.

Statement ko uske **key parts** me todte hain:

- **Ek hi tawa** hai. Plates **ek ke baad ek** banti hain, minute 0 se, **bina break** ke.
- Plate `i` ko `c[i]` minute lagte hain. Agar ye plate minute `T` par utarti hai, to `T` **is plate tak ki saari plates ke cooking times ka jod** hai.
- Dost `i` turant khana shuru karta hai aur **`T + e[i]` par khatam** karta hai.
- Khana **saath-saath** hota hai: dost ek doosre ka intezaar nahi karte, aur tawa unka intezaar nahi karta.
- Plates ka **kram** hum chunte hain.
- Jawab saare doston ke khatam hone ke minutes me **sabse bada** hai, aur hum use jitna ho sake **chhota** chahte hain.
- `t` shaamein, har ek alag.

Kisi bhi logic se pehle, us function ka dhaancha likhte hain jise hum bharenge:

```python
def finish_time(cook, eat):
    # cook[i]: minutes plate i needs on the tawa
    # eat[i]:  minutes friend i needs to eat it
    # return:  the earliest minute at which every friend is done
    ...
```

Body abhi nahi pata. Par itna pata hai ki ise ek shaam milti hai aur ye ek number lautata hai.

### Input ke baare me sawaal

- Kitne dost? Ek shaam me **1 se `10^5`**, poori file me `10^5`.
- Kya wo sorted hain? **Nahi.**
- Kya do doston ka khane ka time same ho sakta hai? **Haan.** Cooking time same? **Haan.**
- Kya koi time 0 ho sakta hai? **Nahi**, har time kam se kam 1 hai.
- Numbers kitne bade? Har ek **`10^9` tak** minute.

### Kram ke baare me sawaal

- Kya tawa kabhi khaali khada rehta hai? **Nahi.** Ek khaali minute sirf har baad wali plate ko aage dhakelta hai.
- Kya kram badalne se aakhri plate ke utarne ka time badalta hai? **Nahi.** Aakhri plate hamesha **saare cooking times ke jod** par utarti hai, har kram me.
- To kram kya badalta hai? **Aakhir me kaun abhi bhi kha raha hai.** Bas yahi cheez hamare haath me hai.

### Output ke baare me sawaal

- Har shaam ek number. Ye kam se kam `sum of c + (smallest e)` hai, kyunki kisi na kisi ki plate aakhir me utarti hai.
- Ye `10^5 · 10^9 + 10^9` tak, lagbhag `10^14` tak ja sakta hai. Ye 32-bit `int` me nahi aata (sabse bada `2147483647` hai). **64 bits lo.**
- Kya jawab hamesha hai? **Haan**, har shaam kam se kam ek dost hai.

> **Note:** Sawaal chhote hain par zaroori; ek jawab badla to hal badal jaata hai. Agar do tawe hote, to problem bahut mushkil ho jaati: tab plates ko dono me baantna bhi padta.

Ab hum input aur output samajh gaye. Chalo hal ki taraf badhte hain.

## Hal tak pahuncho

Pehle kuch examples dekhte hain.

```text
(5, 5)              ->  10
```

**Kyun ye example?** Ye sabse aasan shaam hai: ek dost. Plate 5 par utarti hai aur wo 10 tak khata hai. Hamara code `n = 1` ko bina kisi special case ke sambhaale.

```text
(1, 1) (10, 10)     ->  20
```

**Kyun ye example?** Ye sabse chhota case hai jahan seedha niyam fail hota hai. "Jaldi banne wali plate pehle" se: plate 1 minute 1 par utri, 2 par khatam; plate 2 minute 11 par utri, 21 par khatam. Doosre kram me: plate 2 minute 10 par utri, 20 par khatam; plate 1 minute 11 par utri, 12 par khatam. To 20, 21 se behtar hai. Dheere khane wale ko plate jaldi chahiye thi.

```text
(10, 5) (1, 1)      ->  15
```

**Kyun ye example?** Yahan sabse baad me khatam karne wala dost wo **nahi** hai jiski plate sabse baad me utri. 5 minute khane wale ko plate 10 par milti hai aur wo 15 par khatam karta hai; 1 minute khane wale ko plate 11 par milti hai aur wo 12 par khatam karta hai. Jo program sirf aakhri plate dekhta hai wo 12 print karta hai, jo galat hai.

```text
(3, 5) (3, 5) (3, 5) ->  14
```

**Kyun ye example?** Saare dost ek jaise hain, to har kram same jawab deta hai: aakhri plate 9 par utarti hai aur 14 tak kha li jaati hai. Ties se code ko confuse nahi hona chahiye.

Haath se chalane ke liye hum pehla sample lenge, `(2, 3) (4, 10) (3, 1) (1, 6)`. Isme 4 dost hain, to ye dimaag me rakhne layak chhota hai, par input ka kram, "jaldi plate pehle" ka kram aur sabse achha kram teeno alag jawab dete hain: 16, 20 aur 14.

Kuch observations:

- Kul cooking time `C = c[1] + ... + c[n]` har kram me same hai. To **aakhri plate hamesha minute `C` par utarti hai**.
- Jise aakhri plate milti hai wo apne `e` ke hisaab se `C + e` par khatam karta hai. To jawab **kam se kam `C + (the smallest e)`** hai: sabse jaldi khane wale ko aakhir me rakho.
- Har dost ko apni plate aur apna khana bhi chahiye: har `i` ke liye jawab kam se kam `c[i] + e[i]` hai.
- **Lambe khane** wala dost kram me der se aaye to khatarnaak hai: uska khana der se shuru hota hai aur der se khatam. **Chhote khane** wala dost der se aaye to koi nuksaan nahi.
- Cooking times tay karte hain ki plates **kab** utarti hain, par har plate apne minute har baad wali plate me jodti hi hai. Eating times tay karte hain ki **kaun** sabse baad me khatam karta hai.

### Brute force

Index 0 se shuru karte hain, jaise kaagaz par. `n` doston ke `n!` kram hain. Har kram ke liye clock chalao: har plate ka `c` jodo, `clock + e` nikaalo, aur sabse bada rakho. Saare kramon ke in "sabse bade" values me jo sabse chhota hai, wahi jawab hai.

```python
best = None
for order in permutations(plates):
    clock = 0
    last = 0
    for c, e in order:
        clock += c
        last = max(last, clock + e)
    if best is None or last < best:
        best = last
```

Pehle sample ke kuch kram haath se chalate hain. Plates hain `A = (2, 3)`, `B = (4, 10)`, `C = (3, 1)`, `D = (1, 6)`.

```text
order A B C D:  A off 2, done 5;  B off 6, done 16;  C off 9, done 10;  D off 10, done 16  -> 16
order D A C B:  D off 1, done 7;  A off 3, done 6;   C off 6, done 7;   B off 10, done 20  -> 20
order B D A C:  B off 4, done 14; D off 5, done 11;  A off 7, done 10;  C off 10, done 11  -> 14
```

Doosra kram "jaldi plate pehle" hai, aur teeno me sabse bura hai, kyunki 10 minute khane wale ko plate sabse aakhir me milti hai. Teesra kram doston ko sabse lambe khane se sabse chhote tak serve karta hai, aur 14 deta hai. Saare 24 kram aazmane se pakka hota hai ki 14 hi sabse achha hai.

Ye hamara `solutions/brute.py` hai. Sahi hai, par `n!` bahut tezi se badhta hai: 10 dost 3628800 kram dete hain, aur 20 dost lagbhag `2.4 · 10^18`. `10^5` doston ke liye to socha bhi nahi ja sakta.

Ab **complexity ke dabbe** dekhte hain:

- `O(n log n)`: kisi key se sort karna. Agar sahi key mil jaaye to ye badhiya hoga.
- `O(n)`: bina sort ek pass. Mushkil lagta hai: kram saaf taur par maayne rakhta hai, aur input kisi kram me nahi hai.
- `O(n! · n)`: jo abhi hamare paas hai.

> **Note:** Abhi mat socho kaunsa observation kaam aayega; sab dekho. "Lamba khana kram me der se khatarnaak hai" wala observation hi key ka beej hai.

### Optimal

Pehle sabse natural greedy aazmate hain.

**Galat raasta: "sabse jaldi banne wali plate pehle".** Ticket counter aise hi chalta hai, aur ye plates ke **average intezaar** ko sach me kam karta hai. Ise `(1, 1) (10, 10)` par chalao: jaldi plate pehle jaati hai, aur shaam 21 par khatam hoti hai. **Lekin ye galat jawab hai!** Sabse achha 20 hai. Jaldi-pehle sirf tawe ki parwaah karta hai, par tawa masla nahi hai: dono kramon me aakhri plate minute 11 par utarti hai. Masla wo dost hai jo abhi bhi kha raha hai. Hamare auzaar ke thaile ke liye seekh: **kisi number se sort karne se pehle poochho ki jawab kaunsa number tay karta hai.**

To sahi key kaunsi hai? Hum andaaza nahi lagate. Is chapter ka auzaar lagate hain: **padosiyon par exchange argument**. Koi bhi kram lo, aur do dost `i` aur `j` dekho jo **ek doosre ke bagal me** hain, `i` theek `j` se pehle. Maan lo inse pehle ki plates minute `T` par khatam hoti hain.

Agar `i` pehle jaaye:

```text
i off at T + c[i],          i done at T + c[i] + e[i]
j off at T + c[i] + c[j],   j done at T + c[i] + c[j] + e[j]
```

Agar `j` pehle jaaye:

```text
j off at T + c[j],          j done at T + c[j] + e[j]
i off at T + c[j] + c[i],   i done at T + c[i] + c[j] + e[i]
```

Jodi se pehle sab same hai, aur jodi ke baad bhi sab same hai: jodi ki doosri plate hamesha `T + c[i] + c[j]` par utarti hai. To sirf ye do khatam hone ke times badalte hain.

Ab maan lo `e[i] ≥ e[j]`, aur tulna karo. `i` pehle ho to dono khatam hone ke times `T + c[i] + e[i]` aur `T + c[i] + c[j] + e[j]` hain. Dono zyada se zyada `T + c[i] + c[j] + e[i]` hain: pehla isliye kyunki `c[j] ≥ 0`, aur doosra isliye kyunki `e[j] ≤ e[i]`. Aur `T + c[i] + c[j] + e[i]` theek **doosre** kram ka ek khatam hone ka time hai. To `i` pehle ho to jodi ke do times me baad wala, `j` pehle hone par baad wale se **zyada nahi** hota.

Shabdon me: **do padosiyon me, dheere khane wala pehle jaaye.** Aisi jodi ko swap karne se shaam kabhi lambi nahi hoti.

**Recap**:

1. Koi bhi kram, is niyam ko todne wale padosiyon ko swap karke, "khane ke time se sorted, sabse bada pehle" me badla ja sakta hai, bubble sort ki tarah.
2. Aisa har swap jawab ko kabhi bada nahi karta.
3. To sorted kram kisi bhi kram jitna achha hai, sabse achhe kram ko milakar. Ye ek sabse achha kram **hai**.

Barabar khane ke time wale dost aapas me kisi bhi kram me ho sakte hain: `e[i] = e[j]` ho to argument dono taraf chalta hai, to unhe swap karne se kuch nahi badalta.

Ise equation me likhte hain. Dost `e` se sorted hon, sabse bada pehle, aur `T_k` wo minute ho jab `k`-vi plate utarti hai:

```text
T_k = c[1] + c[2] + ... + c[k]      (in the sorted order)
answer = max over k of (T_k + e[k])
```

Ye raha pseudocode:

```text
sort friends by e, largest first
clock = 0, best = 0
for each friend (c, e) in this order:
    clock = clock + c
    best = max(best, clock + e)
return best
```

Pehle sample par haath se chalate hain, sorted list ke index 0 se. Khane ke time se sorted, sabse bada pehle: `(4, 10) (1, 6) (2, 3) (3, 1)`.

```text
friend (4, 10):  clock 0 + 4 = 4     done 4 + 10 = 14    best 14
friend (1, 6):   clock 4 + 1 = 5     done 5 + 6 = 11     best 14
friend (2, 3):   clock 5 + 2 = 7     done 7 + 3 = 10     best 14
friend (3, 1):   clock 7 + 3 = 10    done 10 + 1 = 11    best 14
answer: 14
```

Ye 14 hai, brute force jaisa hi. Dhyaan do ki jawab **pehle** dost se aaya, aakhri se nahi. Aakhri plate minute 10 par utri, jo `C` hai, aur uska dost 11 par khatam hua, par lambe khane wala dost 14 tak kha raha tha.

Ab shaam `(10, 5) (1, 1)` bhi chalate hain. Sorted: `(10, 5) (1, 1)`.

```text
friend (10, 5):  clock 10    done 15    best 15
friend (1, 1):   clock 11    done 12    best 15
answer: 15
```

Agar hum sirf aakhri dost ka `clock + e` print karte, to 12 print hota. Isiliye hum `best` ko chalta hua maximum rakhte hain.

Aur shaam `(1, 1) (10, 10)`. Sorted: `(10, 10) (1, 1)`.

```text
friend (10, 10): clock 10    done 20    best 20
friend (1, 1):   clock 11    done 12    best 20
answer: 20
```

**Bacha masla #1: numbers ka size.** Clock `10^5` tak cooking times ka jod hai, har ek `10^9` minute tak. Sirf 3 plates of `10^9` hi `3 · 10^9` deti hain, `2147483647` se aage. Clock aur jawab 64-bit hone chahiye: C aur C++ me `long long`, Java me `long`. Python ke integers kabhi overflow nahi hote, aur JavaScript me yahan har value `2^53` se neeche rehti hai, jahan `Number` exact hai.

**Bacha masla #2: sahi disha me sort.** Sabse bada khane ka time **pehle**. C++ me comparator `eat[x] > eat[y]`; Java me `Long.compare(eat[y], eat[x])`; Python me `key=lambda i: -eat[i]`. `e` ko badhte kram me sort karne se sabse achha nahi, sabse bura kram milta hai.

**Bacha masla #3: ek dost ke do numbers saath rakhna.** Hum doston ko sort karte hain, do alag lists ko nahi. References **indices** ki array ko `eat` se sort karte hain, taaki `cook[i]` aur `eat[i]` joda bane rahein. C reference iski jagah structs ki array sort karta hai.

## Code likho

Agar examples aur pseudocode ho gaye, to ye hissa aasan hai. Likhne se pehle kuch sanity checks:

- Kya hum **khane ke time** se sort karte hain, cooking time se nahi? Haan.
- Kya **sabse bada pehle** hai? Haan.
- Kya jawab saare `clock + e` ka **maximum** hai, sirf aakhri ka nahi? Haan.
- Kya `clock` aur `best` **64-bit** hain? Haan.
- Kya ek dost chalta hai? Haan: loop ek baar chalta hai aur `c + e` lautata hai.
- Kya har shaam ke liye `clock` aur `best` reset hote hain? Haan: wo function ke andar rehte hain.

[[code-tabs]]

> **Note:** Dekho loop kitna chhota hai: jodo, tulna karo, sabse bada rakho. Asli kaam do padosiyon ka swap tha, jisne key batayi. Jab bhi jawab ek **kram** ho, yahi swap uthao.

> **Note:** Agar pakka nahi ki key sahi hai, to sasta tareeka aazmao. `n!` wala brute force likho, 1 se 7 doston wali kuch hazaar shaamein banao, aur tulna karo. "Jaldi plate pehle" jaisi galat key pehle kuch cases me hi fail hoti hai, aur fail hone wala case aksar chhota aur samajhne me aasan hota hai.

## Jaancho aur seekho

Chalo code ko pehle sample par chalte dekhte hain. Har kadam clock me ek plate jodta hai, phir nikaalta hai ki wo dost kab khatam karta hai aur sabse der wala khatam rakhta hai.

[[visual:paratha-dry-run]]

### Time complexity kya hai?

`n` doston ko sort karne me `O(n log n)` lagta hai. Loop `O(n)` hai, har dost par `O(1)` kaam. Time complexity har shaam `O(n log n)` hai, aur poori file par `O(N log N)`, jahan `N ≤ 10^5`. Sabse buri haalat me ye lagbhag 1.7 million comparisons hain, kisi bhi time limit se bahut neeche, jabki brute force ko `10^5!` kram chahiye hote.

### Space complexity kya hai?

Hum do arrays aur indices ki ek array rakhte hain: `O(n)`. Clock aur best do numbers hain. `n` ke saath aur kuch nahi badhta.

### Dilchasp observations

- **Cooking** times kabhi kram tay nahi karte. Wo sirf clocks ko khiskaate hain. Har kram me aakhri plate minute `C` par utarti hai; khane ke times tay karte hain ki kaun sabse baad me khatam karta hai.
- Jawab `max(T_k + e[k])` hai. Sorted kram me jo dost ise tay karta hai wo **kahin bhi** ho sakta hai: pehla (sample 1), aakhri (barabar khana), ya beech me.
- Exchange argument ne `i` aur `j` ki tulna baaki sab se nahi, sirf aapas me ki. Yahi padosi swap ki taakat hai: ek baar me do dost, aur jodi ke bahar sab fixed.
- "Jaldi plate pehle" ek **alag** sawaal ke liye sahi hai: plates ke utarne ke minutes ka sabse chhota **jod**. Alag sawaal, alag key. Isiliye key proof se aani chahiye, aadat se nahi.
- Yahi shakal doosri jagah bhi aati hai: ek printing press aur uske baad kai workers ki binding, ya exams jo ek teacher banata hai aur kai students ek saath likhte hain. Pehla kadam share, phir doosre kadam saath-saath: doosre kadam se sort karo, sabse lamba pehle.

### Aam galtiyan

- **Cooking time se sort karna.** Natural lagta hai, aur galat hai: `(1, 1) (10, 10)` par 20 ki jagah 21. Hamare `trap` tests aisi jodiyon se bhare hain.
- **Khane ke time se sort, sabse chhota pehle.** Ye sabse bura kram hai, sabse achha nahi.
- **Sirf aakhri dost ka khatam hone ka time print karna.** `(10, 5) (1, 1)` par 15 ki jagah 12.
- **`int` clock.** Hamare boundary test me `10^9` minute ki 3 plates hain, to clock `3 · 10^9` tak pahunchta hai.
- **`cook` aur `eat` ko do alag lists ki tarah sort karna.** Jode toot jaate hain, aur jawab un doston ka aata hai jo hain hi nahi.
- **Shaamon ke beech reset bhoolna.** Pichhli shaam ki value se shuru hone wala clock har baad wale jawab ko bahut bada kar deta hai.

### Hamare tests kaunse edge cases dekhte hain

Ek dost; do barabar dost; sabse badi values jisme clock `2147483647` se aage jaata hai; chhoti plate aur bahut lamba khana banaam badi plate aur chhota khana; jodiyan jahan jaldi-plate-pehle der se khatam hota hai; shaamein jahan aakhri plate shaam khatam nahi karti; barabar khane ke time; dheere khane wala input ke aakhir me; barabar plates alag khane ke saath; aur ek file me `2000` chhoti shaamein.

### Interview follow-ups

- "Sirf minute nahi, kram print karo." Sorted indices lautao; jis bhi kram me khane ke time ghat-te (ya barabar) hon, wo sabse achha kram hai.
- "Do tawe hain." Ab plates ko tawon me baantna bhi padta hai, aur aam taur par problem bahut mushkil ho jaati hai. Achha jawab hai ye kehna, aur ek heuristic dena, jaise sabse dheere khane wale pehle, har ek us tawe par jo pehle khaali ho, aur chhote cases par tulna ke liye ek brute force.
- "Sabse bade ki jagah khatam hone ke times ka jod kam karo." Tab exchange argument alag key deta hai: wo sirf `c[i]` aur `c[j]` ki tulna karta hai, to jaldi plates pehle jaati hain. Padosi swap khud karke dekho.
- "Koi dost der se aa sakta hai, minute `r[i]` par." Release times seedha swap tod dete hain, kyunki tawe ko intezaar karna pad sakta hai. Ye version bahut mushkil hai, aur design se pehle limits poochhna theek hai.
- "Pehla hissa ek tawa nahi, ek counter ki line hai, aur doosra hissa doosra counter." Ye line me do machines hain, is idea ka agla kadam; is chapter me T-shirts print aur pack karne wali problem dekho.

**Reflection naye idea ko purane se jodta hai: jab jawab ek kram ho, do padosiyon ko swap karo aur dekho kya badalta hai; yahan khane ke time ke siva sab cancel ho jaata hai, to sabse dheere khane wale ko pehli plate milti hai, wahi exchange argument jisne lesson me ratio wali key di thi.**
