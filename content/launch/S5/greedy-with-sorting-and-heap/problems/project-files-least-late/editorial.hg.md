## Samasya

**Ek student ko `n` files khatam karni hain, ek waqt me ek, ghante 0 se. File `i` ko `p[i]` ghante chahiye aur wo ghante `d[i]` tak due hai. Uski lateness `max(0, finish - d[i])` hai. Files ka kram aisa chuno ki sabse badi lateness jitni ho sake utni chhoti ho, aur use print karo.**

```text
Input      Output
1          2
4
5 6
1 3
2 4
3 9
```

Files ko unke due ghanton ke kram me karo: 3, 4, 6, 9. Wo ghante 1, 3, 8 aur 11 par khatam hoti hain. Pehli do jaldi hain. 5 ghante wali file ghante 6 tak due hai aur ghante 8 par khatam hoti hai: 2 late. Aakhri wali ghante 9 tak due hai aur ghante 11 par khatam hoti hai: 2 late. To sabse badi lateness 2 hai, aur koi kram isse behtar nahi karta.

## Samasya samjho

Seedhe code par mat koodo. Scheduling problems ke saath kai niyam aate hain jo "sahi lagte hain": sabse chhota pehle, sabse urgent pehle, sabse kam bacha time pehle. Inme se kuch doosre sawaalon ke liye sahi hain aur is sawaal ke liye galat. Agar pehle ek system se problem samjhein, to baad me galtiyan kam hoti hain.

> **Note:** Interview me poochho: "theek kya naapa ja raha hai?" Yahan late files ki ginti nahi, kul lateness nahi, balki **sabse badi** lateness. In teeno sawaalon ka sabse achha kram alag hai.

Statement ko uske **key parts** me todte hain:

- **Ek waqt me ek file**, **ghante 0** se, **bina break** aur bina file ko todhe.
- Agar file `i` se pehle ki files ne `T` ghante liye, to wo ghante **`T + p[i]`** par khatam hoti hai.
- Uski lateness **`max(0, finish - d[i])`** hai. **Theek** `d[i]` par khatam hona time par hai.
- **Har** file karni hai, late ho ya nahi. Hum files chhodte nahi.
- **Kram** hum chunte hain.
- Hum chahte hain ki **sabse badi** lateness jitni ho sake **chhoti** ho.
- `t` students, har ek alag.

Kisi bhi logic se pehle, us function ka dhaancha likhte hain jise hum bharenge:

```python
def least_lateness(hours, due):
    # hours[i]: hours file i needs
    # due[i]:   the hour at which file i is due
    # return:   the smallest possible largest lateness
    ...
```

Body abhi nahi pata. Par itna pata hai ki ise ek student milta hai aur ye ek number lautata hai.

### Input ke baare me sawaal

- Kitni files? Ek student ke liye **1 se `10^5`**, poori file me `10^5`.
- Kya wo sorted hain? **Nahi.**
- Kya do files ek hi ghante par due ho sakti hain? **Haan.**
- Kya koi file time par khatam hona namumkin ho sakta hai, jaise `p = 5, d = 1`? **Haan.** Uski bas kuch lateness hoti hai.
- Numbers kitne bade? Har ek **`10^9` tak**.

### Schedule ke baare me sawaal

- Kya break kabhi madad karta hai? **Nahi.** Break har baad wali file ko aage dhakelta hai.
- Kya kram badalne se aakhri file ke khatam hone ka time badalta hai? **Nahi.** Aakhri file hamesha `P = p[1] + ... + p[n]` par khatam hoti hai.
- To kram kya badalta hai? **Kaunsi file late khatam hoti hai, aur kitni.**

### Output ke baare me sawaal

- Kya jawab 0 ho sakta hai? **Haan**, jab har file time par ho sake. **Kabhi negative nahi**: jaldi wali file ki lateness 0 hai, negative nahi.
- Kitna bada ho sakta hai? Clock `10^5 · 10^9 = 10^14` tak pahunch sakta hai, `2147483647` se bahut aage. **64 bits lo.**
- Kya jawab hamesha hai? **Haan**, har kram allowed hai aur koi number deta hai.

> **Note:** Sawaal chhote hain par zaroori; ek jawab badla to hal badal jaata hai. Agar student files chhod sakta, ya marks late files ki **ginti** se katte, to hume alag tareeka chahiye hota, heap ke saath.

Ab hum input aur output samajh gaye. Chalo hal ki taraf badhte hain.

## Hal tak pahuncho

Pehle kuch examples dekhte hain.

```text
(4, 10)            ->  0
```

**Kyun ye example?** Ek file jo ghante 4 par khatam hoti hai, chhe ghante pehle. Uski lateness 0 hai, -6 nahi. Hamara code yahan 0 print kare, aur jo code `max(0, ...)` bhool jaata hai wo -6 print karta hai.

```text
(1, 1) (3, 2)      ->  2
```

**Kyun ye example?** Sabse chhota case jahan "sabse kam bacha time pehle" fail hota hai. Bacha time, ya slack, `d - p` hai: pehli file ka 0, doosri ka -1. Sabse kam slack pehle 3 ghante wali file pehle karta hai: wo 3 par khatam (1 late), aur 1 ghante wali 4 par khatam (3 late). Jawab 3. Due ghanta pehle 1 ghante wali file pehle karta hai: wo 1 par khatam (time par), aur 3 ghante wali 4 par khatam (2 late). Jawab 2.

```text
(1, 10) (1, 10) (8, 9)   ->  0
```

**Kyun ye example?** Yahan "sabse chhota pehle" fail hota hai. Wo dono 1 ghante wali files pehle karta hai, aur 8 ghante wali file ghante 10 par khatam hoti hai, 1 late. Due ghanta pehle 8 ghante wali file pehle karta hai (due 9, khatam 8), phir chhoti files 9 aur 10 par khatam hoti hain, theek time par. Jawab 0.

```text
(5, 1) (5, 1) (5, 1)     ->  14
```

**Kyun ye example?** Har file namumkin hai, aur jawab bada hai. Kram kuch bhi ho, aakhri file ghante 15 par khatam hoti hai, aur wo ghante 1 tak due thi: 14 late. Jawab kul se tay hota hai, kisi chaalaak kram se nahi.

Haath se chalane ke liye hum pehla sample lenge, `(5, 6) (1, 3) (2, 4) (3, 9)`. Isme 4 files hain: dimaag me rakhne layak chhota, par input ka kram (sabse badi lateness 4), sabse chhota pehle (5), sabse kam slack pehle (4) aur sahi kram (2) sab alag jawab dete hain.

Kuch observations:

- Aakhri file hamesha `P` par khatam hoti hai, saare ghanton ke jod par. To jawab kam se kam `P - (the latest due hour)` hai.
- Har file `i` ghante 0 ke kam se kam `p[i]` ghante baad khatam hoti hai: har `i` ke liye jawab kam se kam `p[i] - d[i]` hai.
- **Jaldi due ghante** wali file kram me der se aaye to khatre me hai. **Der se due** wali file intezaar kar sakti hai.
- File ki lambai sirf clock ke zariye maayne rakhti hai: har file har baad wali file ko apne ghanton se aage dhakelti hai, hum kuch bhi karein.

### Brute force

Index 0 se shuru karte hain, jaise kaagaz par. `n` files ke `n!` kram hain. Har kram ke liye clock chalao, har file ke liye `max(0, clock - d)` nikaalo, aur sabse bada lo. Saare kramon ke in "sabse bade" values me jo sabse chhota hai wahi jawab hai.

```python
best = None
for order in permutations(files):
    clock = 0
    worst = 0
    for p, d in order:
        clock += p
        worst = max(worst, clock - d)
    if best is None or worst < best:
        best = worst
```

Pehle sample ke kuch kram haath se chalate hain. Files hain `A = (5, 6)`, `B = (1, 3)`, `C = (2, 4)`, `D = (3, 9)`.

```text
order A B C D:  A ends 5 (late -1); B ends 6 (late 3); C ends 8 (late 4); D ends 11 (late 2)  -> 4
order B C D A:  B ends 1 (late -2); C ends 3 (late -1); D ends 6 (late -3); A ends 11 (late 5) -> 5
order B C A D:  B ends 1 (late -2); C ends 3 (late -1); A ends 8 (late 2); D ends 11 (late 2)  -> 2
```

Doosra kram "sabse chhota pehle" hai, aur teeno me sabse bura hai: 5 ghante wali file, jo ghante 6 tak due hai, bilkul aakhir me dhakel di jaati hai. Teesra kram "due ghanta pehle" hai, aur 2 deta hai. Saare 24 kram aazmane se 2 pakka hota hai.

Ye hamara `solutions/brute.py` hai. Sahi hai, par `n!` phat jaata hai: 10 files 3628800 kram deti hain, 20 files lagbhag `2.4 · 10^18`. `10^5` files ke liye ye bekaar hai.

Ab **complexity ke dabbe** dekhte hain:

- `O(n log n)`: sahi key se sort karna. Badhiya, agar wo mil jaaye.
- `O(n)`: bina sort ek pass. Mushkil lagta hai: kram saaf taur par maayne rakhta hai.
- `O(n! · n)`: jo abhi hamare paas hai.

> **Note:** Abhi mat socho kaunsa observation kaam aayega; sab dekho. "Jaldi due ghante wali file kram me der se aaye to khatre me hai" wahi observation hai jo key tak le jaata hai.

### Optimal

Pehle natural greedies aazmate hain, aur har ek ko brute force se jaanchte hain.

**Galat raasta 1: "sabse chhoti file pehle".** Ye kai files jaldi khatam karta hai, aur **average** khatam hone ke ghante ke liye sabse achha niyam hai. Ise `(1, 10) (1, 10) (8, 9)` par chalao: 8 ghante wali file 10 par khatam, 1 late. **Lekin ye galat jawab hai!** Jawab 0 hai. Sabse chhota pehle kabhi due ghante nahi dekhta, to jaldi due lambi file aakhir me jaati hai.

**Galat raasta 2: "sabse kam slack pehle".** Slack `d - p` hai, wo ghante jitna file shuru hone se pehle ruk sakti hai. Ye sabse chaalaak niyam lagta hai. Ise `(1, 1) (3, 2)` par chalao: slack 0 aur -1, to 3 ghante wali file pehle jaati hai, aur jawab 3 aata hai. **Lekin ye bhi galat jawab hai!** Jawab 2 hai. 3 ghante wali file dono tarah namumkin hai; use pehle karne se bas chhoti file bhi late ho jaati hai.

Hamare auzaar ke thaile ke liye seekh: **chaalaak lagne wali key proof nahi hai. Key ko swap se sabit karo, ya brute force se test karo.**

To chalo ek key sabit karte hain. Hum **padosiyon par exchange argument** lagate hain. Koi bhi kram lo, aur do files `i` aur `j` dekho jo bagal me hain, `i` theek `j` se pehle. Maan lo inse pehle ki files ghante `T` par khatam hoti hain.

Agar `i` pehle jaaye:

```text
i ends at T + p[i],          lateness T + p[i] - d[i]
j ends at T + p[i] + p[j],   lateness T + p[i] + p[j] - d[j]
```

Agar `j` pehle jaaye:

```text
j ends at T + p[j],          lateness T + p[j] - d[j]
i ends at T + p[i] + p[j],   lateness T + p[i] + p[j] - d[i]
```

(Hum lateness `max(0, ...)` ke bina likhte hain; aakhir me 0 jodne se tulna nahi badalti.) Jodi se pehle sab same hai. Jodi ke baad bhi sab same hai, kyunki jodi **hamesha ghante `T + p[i] + p[j]` par khatam hoti hai**, kisi bhi kram me.

Ab maan lo `d[i] ≤ d[j]`. `i` pehle ho to dono lateness values `T + p[i] - d[i]` aur `T + p[i] + p[j] - d[j]` hain. Dono zyada se zyada `T + p[i] + p[j] - d[i]` hain: pehli isliye kyunki `p[j] ≥ 0`, aur doosri isliye kyunki `d[j] ≥ d[i]`. Aur `T + p[i] + p[j] - d[i]` theek **doosre** kram me `i` ki lateness hai. To `i` pehle hone par jodi ki do lateness values me badi wali, `j` pehle hone wali badi value se **zyada nahi** hoti.

Shabdon me: **jodi hamesha ek hi ghante par khatam hoti hai, to wahan khatam hone wali file wo ho jo baad me due hai.** Do padosiyon me jo pehle due hai wo pehle jaaye. Is niyam ko todne wali jodi ko swap karne se jawab kabhi bura nahi hota.

**Recap**:

1. Koi bhi kram, niyam todne wale padosiyon ko swap karke, "due ghante se sorted" me badla ja sakta hai, bubble sort ki tarah.
2. Aisa har swap sabse badi lateness ko kabhi bada nahi karta.
3. To due ghante se sorted kram sabse achhe kram jitna achha hai: ye ek sabse achha kram **hai**.

Is niyam ko **earliest due first** kehte hain. Dhyaan do ki tulna me ghante `p` aaye hi nahi. Isiliye "sabse chhota pehle" aur "sabse kam slack pehle", jo dono `p` use karte hain, jaal hain.

Ye raha pseudocode:

```text
sort files by due hour, earliest first
clock = 0, worst = 0
for each file (p, d) in this order:
    clock = clock + p
    worst = max(worst, clock - d)
return worst
```

`worst` ko 0 se shuru karna hamare liye `max(0, ...)` kar deta hai: agar har file jaldi hai, to `worst` 0 hi rehta hai.

Pehle sample par haath se chalate hain, sorted list ke index 0 se. Due ghante se sorted: `(1, 3) (2, 4) (5, 6) (3, 9)`.

```text
file (1, 3):  clock 0 + 1 = 1     late 1 - 3 = -2     worst 0
file (2, 4):  clock 1 + 2 = 3     late 3 - 4 = -1     worst 0
file (5, 6):  clock 3 + 5 = 8     late 8 - 6 = 2      worst 2
file (3, 9):  clock 8 + 3 = 11    late 11 - 9 = 2     worst 2
answer: 2
```

Ye 2 hai, brute force jaisa hi. Do files sabse badi lateness par barabar hain; koi baat nahi, hum sirf number print karte hain.

Ab `(1, 1) (3, 2)` chalate hain, sabse kam slack pehle ka jaal. Due ghante se sorted: `(1, 1) (3, 2)`.

```text
file (1, 1):  clock 1    late 0     worst 0
file (3, 2):  clock 4    late 2     worst 2
answer: 2
```

Aur `(4, 10)`, akeli jaldi wali file:

```text
file (4, 10): clock 4    late -6    worst 0
answer: 0
```

Lateness -6 hai, par `worst` 0 se shuru hua aur 0 hi raha. Yahi niyam hai "kabhi negative nahi".

**Bacha masla #1: clock bada hai.** Ye `10^5` tak values ka jod hai, har ek `10^9` tak. C aur C++ me `long long`, Java me `long` lo. Python kabhi overflow nahi hota. JavaScript me yahan har value `2^53` se neeche rehti hai, to `Number` exact hai.

**Bacha masla #2: `worst` ki shuruaati value.** 0 se shuru karo, sabse chhote number se nahi aur pehli file ki lateness se bhi nahi. Ye dono negative jawab de sakte hain.

**Bacha masla #3: due ghante par ties.** Ek hi ghante par due files kisi bhi kram me ja sakti hain: `d[i] = d[j]` ho to swap argument dono taraf chalta hai. To due ghante se koi bhi sort theek hai, stable ho ya nahi.

## Code likho

Agar examples aur pseudocode ho gaye, to ye hissa aasan hai. Likhne se pehle kuch sanity checks:

- Kya hum **due ghante** se sort karte hain, sabse pehla pehle? Haan.
- Kya sort me `p` ko nazarandaaz karte hain? Haan, `p` sirf clock chalata hai.
- Kya `worst` **0** se shuru hota hai? Haan.
- Kya clock **64-bit** hai? Haan.
- Kya theek `d` par khatam hone wali file time par gini jaati hai? Haan: `clock - d = 0`.
- Kya sort karte waqt jode `(p, d)` saath rehte hain? Haan: hum indices sort karte hain, ya C me structs.

[[code-tabs]]

> **Note:** Dekho loop kitna chhota hai: jodo, ghatao, sabse bada rakho. Asli kaam swap tha, jisne dikhaya ki kram sirf due ghante tay karte hain. Swap ke dono cases ko bagal-bagal likhna, jaise humne upar kiya, aise proofs ko lagbhag mashini bana deta hai.

> **Note:** Greedy ko brute force se test karna galat idea ko maarne ka sabse tez tareeka hai. Is editorial ke dono galat raaste sirf 2 ya 3 files wale random tests par fail hote hain, aur chhota fail hone wala case turant kami dikha deta hai.

## Jaancho aur seekho

Chalo code ko pehle sample par chalte dekhte hain. Har kadam clock me ek file jodta hai, phir clock ko uske due ghante se milata hai aur sabse buri lateness rakhta hai.

[[visual:project-files-dry-run]]

### Time complexity kya hai?

`n` files sort karne me `O(n log n)` lagta hai. Loop `O(n)` hai. Time complexity har student `O(n log n)` hai, aur poori file par `O(N log N)` jahan `N ≤ 10^5`: har language me ek second se kaafi kam.

### Space complexity kya hai?

Do arrays aur indices ki array: `O(n)`. Clock aur sabse buri lateness do numbers hain.

### Dilchasp observations

- Sabse achha kram **sirf due ghante** use karta hai. Ghante `p` clock badalte hain, par kram kabhi nahi. Ye kai logon ko hairaan karta hai, aur yahi proof ka dil hai.
- Teen milte-julte sawaal, teen alag keys: sabse badi lateness ko **earliest due first** chahiye; average khatam hone ke ghante ko **sabse chhota pehle** chahiye; sabse zyada files time par ke liye due kram **plus ek max-heap** chahiye jo sabse lambi file hataye, jaise lesson me.
- Jodi wala argument ek baat par chala: jodi hamesha ek hi ghante par khatam hoti hai. Yahi baat paratha problem me "sabse dheere khane wala pehle" deti thi. Jab do padosi milkar hamesha ek hi pal par khatam hon, to poochho ki unme se kaun wahan khatam hona sabse achhe se seh sakta hai.
- Earliest due first ek haan/na sawaal ka jawab bhi deta hai: "kya har file time par ho sakti hai?" Haan theek tab jab jawab 0 ho. Lesson me yahi jaanch sabse chhoti press speed ke binary search ke andar baithi hai.
- Barabar due ghante wali files ke aapsi kram par jawab nirbhar nahi karta, to kai kram sabse achhe ho sakte hain. Hum number print karte hain, to chunna nahi padta.

### Aam galtiyan

- **Sabse chhota pehle.** Hamare `trap` tests me lambi files jaldi due hain.
- **Sabse kam slack pehle.** Hamare `slack` tests `(1, 1) (3, 2)` jaisi jodiyon se bane hain.
- **Negative jawab.** `worst` ko sabse chhote number se shuru karna, sab jaldi hon to negative lateness print karta hai. Hamare `early` tests aur doosra sample ise pakadte hain.
- **`int` clock.** Bade tests par clock `2147483647` paar karta hai.
- **`>=` wali soch.** Jo file theek `d` par khatam ho wo time par hai; yahan ye apne aap hota hai, kyunki `clock - d = 0` `worst` ko 0 se upar nahi le jaata.
- **`p` aur `d` ko do alag lists ki tarah sort karna.** Tab ghante aur due ghante alag files ke ho jaate hain.

### Hamare tests kaunse edge cases dekhte hain

Ek file time par, ek file jo late hogi hi, do barabar files; sabse badi values jisme clock `2147483647` paar karta hai; ghante 1 tak due ek bahut badi file; slack jaal `(1, 1) (3, 2)` aur `(4, 3) (1, 1)`; sabse-chhota-pehle jaal; har file theek time par; har file namumkin; ek shared due ghanta; aur ek file me `2000` chhote students.

### Interview follow-ups

- "Kram print karo." Due ghante se sorted indices lautao.
- "Iski jagah late files ki **ginti** kam karo." Tab due kram ke saath ghanton ka max-heap lo, aur jab bhi clock due ghante se aage nikle, sabse lambi file hatao; hati hui files hi late wali hain. Ye lesson ka regret greedy hai.
- "**Kul** lateness kam karo." Ye bahut mushkil hai (iska koi seedha greedy nahi); chhote `n` ke liye subsets par DP lo, aur interview me ye kaho.
- "Kuch files tumhe ghante `r[i]` par hi milti hain." Release ghante swap argument tod dete hain: tab sabse achha niyam hai hamesha us uplabdh file par kaam karo jo sabse pehle due hai, aur exact rehne ke liye usme bhi file ko rokna padta hai. Poochho ki rokna allowed hai ya nahi.
- "Do students files baant rahe hain." Do machines saath-saath: aam taur par mushkil problem. Achha jawab mushkil ka naam leta hai aur chhote cases ke liye brute force deta hai.

**Reflection naye idea ko purane se jodta hai: jab do padosi hamesha saath khatam hon, to jo ant ko sabse achhe se seh sake wo baad me jaaye; lateness ke liye wo sabse der se due file hai, to poora kram earliest due first hai, usi padosi swap se sabit jo is chapter ki har kram key ke peeche hai.**
