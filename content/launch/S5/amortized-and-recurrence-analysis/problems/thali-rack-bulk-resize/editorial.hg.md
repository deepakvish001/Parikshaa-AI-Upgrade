## Samasya

**Ek rack (dynamic array) 1 slot se shuru hota hai. Jo thali use bhara paaye wo use double karti hai; jo thali use zyada se zyada ek chauthai bhara chhode wo use aadha karti hai. Har resize rack ki saari thalis move karta hai. Commands ek saath `k` thalis laate ya le jaate hain, `k` `10^9` tak. Saare moves gino aur aakhri rack ka size do.**

```text
Input              Output
3                  12 4
+ 5
- 4
+ 3
```

`+ 5` rack ke 8 tak badhte hue 1, 2 aur 4 thalis move karta hai. `- 4` rack ke 4 aur phir 2 tak ghatte hue 2 aur phir 1 move karta hai. `+ 3` rack ke 4 tak badhte hue 2 move karta hai. Kul 12 moves; aakhri rack me 4 slots hain.

## Samasya samjho

Seedha code par mat kudo. Ye samasya lesson ka dynamic array hai **dono** niyamon ke saath, badhna aur ghatna, aur aise commands ke saath jo thok me aate hain. Niyam ek-ek thali ke baare me hain; input lakhon thalis ke baare me hai. Poora kaam ek-thali ke niyam lagaana hai bina ek-ek thali ko chhue.

> **Note:** Interview me badhte aur ghatte array ka sawaal hamesha ek aur sawaal chhupaata hai: "aadhe par nahi, chauthai par kyun ghataate ho?". Ek chhote example se dikhane ke liye taiyaar raho ki aadhe wala niyam kinare par ek push aur ek pop ko har baar poore array ka kharcha kaise banata hai.

Statement ko uske **key parts** me todte hain:

- Rack **cap = 1** aur **size = 0** se shuru hota hai.
- **Ek thali jodo:** agar `size == cap`, to saari `size` thalis move karo aur `cap` double karo. Phir `size` 1 badhta hai.
- **Ek thali hatao:** `size` 1 ghatta hai. Phir agar `cap > 1` aur `4 · size ≤ cap`, to saari `size` thalis move karo aur `cap` aadha karo.
- `+ k` aur `- k` ye niyam **`k` baar, ek thali ke baad doosri** lagaate hain.
- Hum **kul moves** aur **aakhri cap** print karte hain.

Koi bhi logic se pehle, un functions ka shape likhte hain jinhe hum bharenge:

```python
def add_thalis(k):
    # apply the add rule k times, but without a loop of k rounds
    ...

def remove_thalis(k):
    # apply the remove rule k times, but without a loop of k rounds
    ...
```

### Input ke baare me sawaal

- Kya `- k` maujood thalis se zyada le sakta hai? **Nahi.** Input iski guarantee deta hai.
- Kya rack khaali ho sakta hai? **Haan**, aur phir wo dobara badh sakta hai.
- Numbers kitne bade hain? **`k ≤ 10^9`**, `5 · 10^4` commands tak. Rack lagbhag `5 · 10^13` thalis rakh sakta hai, to `cap` lagbhag `2^46` tak jaata hai.

### Niyamon ke baare me sawaal

- Ghatne ka test thali jaane se pehle hota hai ya baad me? **Baad me.** Pehle `size` ghatta hai, phir hum `4 · size` ko `cap` se compare karte hain.
- Kya 1 slot ka rack ghat sakta hai? **Nahi**: test ko `cap > 1` chahiye.
- Ek `+ k` me kya rack ek se zyada baar double ho sakta hai? **Haan**, kai baar: khaali rack se `+ 5` teen baar double hota hai.
- Ek `- k` me kya wo ek se zyada baar aadha ho sakta hai? **Haan**, pehle sample ka `- 4` do baar aadha hota hai.

### Output ke baare me sawaal

- Moves kitne bade ho sakte hain? Har doubling zyada se zyada current size move karti hai, aur sizes `5 · 10^13` tak jaate hain, to total lagbhag `10^14` hai: **64-bit**.
- Kya `cap` hamesha power of two hai? **Haan**: ye 1 se shuru hota hai aur sirf double ya aadha hota hai.

### Tareeke ke baare me sawaal

- Kya thalis store karni hain? **Zaroorat nahi.** Sirf `size`, `cap` aur moves ki ginti maayne rakhte hain; kaunsi thali kahan hai, ye jawab kabhi nahi badalta.
- Kya poore command ka ek closed formula hai? `+ k` ke liye lagbhag (powers of two ka jod), par hataane wala hissa aur commands ka mel ek chhote loop ko aasaan aur surakshit banate hain.
- Ek command kitne resizes karwa sakta hai? Purane aur naye size ke beech har power of two par zyada se zyada ek: lagbhag 47.

Kaam ko apne shabdon me dobara kehte hain: **double hone aur chauthai par ghatne wale array ko thok pushes aur pops ke saath simulate karo, par time sirf un palon par lagao jab wo resize hota hai.**

Ab hum input aur output samajh gaye. Chalo hal dhoondhte hain.

## Hal tak pahuncho

Pehle kuch examples dekhte hain aur thalis ko ek-ek karke follow karte hain.

```text
+ 5 from an empty rack:
thali 1: size 0 < cap 1, put            size 1 cap 1
thali 2: full, move 1, cap 2, put       size 2 cap 2   moves 1
thali 3: full, move 2, cap 4, put       size 3 cap 4   moves 3
thali 4: put                            size 4 cap 4
thali 5: full, move 4, cap 8, put       size 5 cap 8   moves 7
```

**Kyun ye example?** Ye dikhata hai ki ek command ke andar rack kai baar double ho sakta hai, aur 5 me se sirf 3 thalis koi move karwati hain. Thalis 1 aur 4 bas khaali slot bharti hain.

```text
- 4 with size 5, cap 8:
leave -> size 4: 16 <= 8? no
leave -> size 3: 12 <= 8? no
leave -> size 2:  8 <= 8? yes: move 2, cap 4
leave -> size 1:  4 <= 4? yes: move 1, cap 2
```

**Kyun ye example?** Aadha hona bhi ek command me do baar ho sakta hai, aur har aadha hona **us pal** maujood thalis ko move karta hai: 2, phir 1, aakhri 1 do baar nahi.

```text
+ 8, then + 1, - 1, + 1, - 1, + 1
after + 8:  size 8,  cap 8,   moves 7
after + 1:  size 9,  cap 16,  moves 15
after - 1:  size 8,  32 <= 16? no
after + 1:  size 9,  room left, no move
... and so on: no more moves
```

**Kyun ye example?** Ye doosra sample hai, wo "kinara" jo laaparwah ghatne ke niyam ko todta hai. Chauthai niyam ke saath pehli doubling ke baad kuch nahi hota: kul 15. Hum dekhenge ki aadhe wala niyam yahan har ek command par 8 ya 16 moves deta hai.

Kuch observations:

- Moves sirf **resizes** par hote hain. Do resizes ke beech thalis bas aati ya jaati hain.
- `+ k` command har us power of two par zyada se zyada ek doubling karta hai jise wo paar karta hai. `- k` neeche jaate hue har power of two par zyada se zyada ek baar aadha karta hai. To ek command me zyada se zyada lagbhag 47 resizes hain, kabhi `k` nahi.
- Doubling ke baad rack aadhe se thoda zyada bhara hai. Aadha hone ke baad wo theek aadha bhara hai. Chauthai niyam resize ke turant baad kabhi nahi chalta.

### Brute force

Brute force har ek thali par niyam lagata hai:

```python
for _ in range(k):
    if op == "+":
        if size == cap:
            copies += size
            cap *= 2
        size += 1
    else:
        size -= 1
        if cap > 1 and 4 * size <= cap:
            copies += size
            cap //= 2
```

Ye bilkul statement hai, to ye hamara checker hai. Par saare commands ki thalis milkar `5 · 10^4 · 10^9 = 5 · 10^13` tak ho sakti hain. Ek arab seedhe steps har second karne wala C++ bhi lagbhag 14 ghante lega.

### Optimal

Time sirf resizes par lagao. Unke beech bahut si thalis ek arithmetic step me move karo.

**`k` thalis jodna.** Kisi bhi pal `cap - size` khaali slots hain. Agli `cap - size` thalis bas unhe bharti hain. Uske baad wali thali rack bhara paati hai aur use double karti hai.

```python
def add_thalis(k):
    global cap, size, copies
    while k > 0:
        if size == cap:          # the next thali finds the rack full
            copies += size
            cap *= 2
        take = min(cap - size, k)
        size += take             # these thalis only fill free slots
        k -= take
```

Loop ka har round ya to command khatam karta hai ya bhare rack par khatam hota hai, aur agla round use double karta hai. To rounds zyada se zyada doublings ki ginti plus ek hain.

**`k` thalis hataana.** Agla aadha hona kab hota hai? Thali jaane ke baad rack aadha hota hai agar `4 · size ≤ cap`, yaani `size ≤ cap / 4`. Kyunki `cap` power of two hai, `cap // 4` `cap ≥ 4` ke liye exact hai, aur `cap = 2` ke liye 0 hai. To agla aadha hona theek tab hota hai jab `size` `low = cap // 4` tak pahunche. Tab tak thalis bas jaati hain.

```python
def remove_thalis(k):
    global cap, size, copies
    while k > 0:
        if cap == 1:             # the smallest rack never shrinks
            size -= k
            break
        low = cap // 4
        need = size - low        # thalis that must leave before the next halving
        if k < need:
            size -= k
            k = 0
        else:
            size = low
            k -= need
            copies += size       # the thalis present at this moment move
            cap //= 2
```

Kya `need` hamesha kam se kam 1 hai? Haan, aur ye zaroori hai, warna loop bina thali hataaye aadha kar sakta tha. Niyam ye hai: **kisi bhi** command ya resize ke turant baad, ya to `cap == 1` ya `4 · size > cap`, yaani `size > low`. Haalat badalne ke har tareeke ko jaancho:

- Doubling aur uske baad wale jodne ke baad, `size = old cap + 1` aur `cap = 2 · old cap`, to `4 · size = 4 · old cap + 4 > 2 · old cap = cap`.
- `size = cap / 4` par aadha hone ke baad naya cap `cap / 2` hai, aur `4 · size = cap > cap / 2`.
- `low` se pehle rukne wale hataav paribhasha se `size > low` chhodte hain.
- Jodna sirf `size` badhata hai.

To jab bhi hum `need = size - low ≥ 1` nikaalte hain, ye sach hai. Iska matlab ye bhi hai ki ek thali kabhi do baar aadha nahi karwa sakti: aadha hone ke baad rack aadha bhara hai, aur agle se pehle kam se kam `cap / 4` aur thalis jaani chahiye. Hamari chhalaang iska dhyaan rakhti hai, kyunki hataane wale loop ka har round aadha karne se pehle kam se kam ek thali hatata hai.

Aadha hone ke moves `low` kyun hain, kuch aur kyun nahi? Aadha hone ke pal rack par theek `low` thalis hain: abhi gayi thali ne `size` ko `low` ke barabar kiya. Wo sab chhote rack me move hoti hain. Ek-ek karke chalne wala brute force bhi usi pal yahi number jodta hai.

Pehle sample par ise haath se chalate hain, pehle command se:

```text
+ 5:  not full (size 0, cap 1); take 1 -> size 1
      full: copies += 1 = 1, cap 2; take 1 -> size 2
      full: copies += 2 = 3, cap 4; take 2 -> size 4
      full: copies += 4 = 7, cap 8; take 1 -> size 5, k = 0
- 4:  low = 2, need = 3, k = 4 >= 3: size 2, k = 1, copies += 2 = 9, cap 4
      low = 1, need = 1, k = 1 >= 1: size 1, k = 0, copies += 1 = 10, cap 2
+ 3:  size 1 < cap 2: take 1 -> size 2, k = 2
      full: copies += 2 = 12, cap 4; take 2 -> size 4, k = 0
```

Jawab `12 4` hai, upar ke examples ke ek-ek trace jaisa hi, ghatna dar ghatna. `+ 5` ka pehla round ek baareeki dikhata hai: 1 slot ka khaali rack bhara nahi hai, to pehli thali bas use bharti hai, aur doubling doosri thali ka intezaar karti hai. Yahan aath loop rounds ne baarah ek-thali steps ki jagah li, aur `+ 1000000000` ke liye wo ek arab steps ki jagah 31 rounds lete hain.

Aur doosra sample, jahan pehle command ke baad code lagbhag kuch nahi karta:

```text
+ 8:  4 rounds: copies 1 + 2 + 4 = 7, cap 8, size 8 (full, but nobody else came)
+ 1:  full: copies += 8 = 15, cap 16; take 1 -> size 9
- 1:  low = 4, need = 5, k = 1 < 5: size 8
+ 1:  not full: take 1 -> size 9
- 1:  size 8
+ 1:  size 9
answer: 15 16
```

16 tak doubling ke baad size 8 aur 9 ke beech chalta hai. Agli doubling ko 16 thalis chahiye aur agle aadhe hone ko 4, to koi bhi paas nahi aata. Chauthai niyam theek yahi doori kharidta hai.

Ek akela `+ k` kitne rounds leta hai? Har doubling ka ek round, plus ek. Khaali rack se `+ k` tab tak double hota hai jab tak `cap ≥ k`, to wo lagbhag `log2 k` baar double hota hai: `k = 10^9` ke liye 30 baar. `- k` har aadhe hone ka ek round plus ek leta hai, sabse bade racks ke liye bhi kul zyada se zyada lagbhag 47. To `5 · 10^4` commands ke poore input ko zyada se zyada kuch million rounds chahiye.

Ek galat mod dekhne laayak hai: "pehle saari `k` thalis hatao, phir jab tak rack chauthai bhara ho aadha karte raho".

```python
size -= k
while cap > 1 and 4 * size <= cap:
    copies += size
    cap //= 2
```

Aakhri size aur aakhri cap sahi hain. Par har aadhe hone par **aakhri** thalis ki ginti chukaayi jaati hai. Pehle sample me `- 4` 1 thali par khatam hota hai, to ye code 2 + 1 ki jagah 1 + 1 chukaata hai, aur 12 ki jagah 11 print karta hai. Ek-ek karke, pehla aadha hona tab hua jab rack par abhi 2 thalis thi, aur dono ko move hona pada. **Seekh: jab niyam ek-ek item par chalta hai, to uska thok version har ghatna par haalat dobara banaaye, sirf ant ki haalat nahi.**

> **Note:** Doosra thok jaal jodne ki taraf hai: seedha aakhri size tak double karna aur purani thalis ka ek hi move ginna. Ye ek chaalak rack hai jo order ka size pehle se jaanta hai. Hamara Bablu nahi jaanta: thalis ek-ek karke aati hain, to raaste ki har doubling unhe phir move karti hai. Thok input niyam nahi badalta; ye sirf badalta hai ki hume unhe kitni tezi se lagaana hai.

Doosra galat mod khud niyam ke baare me hai: "aadha khaali hone par ghatao, isse sabse zyada memory bachti hai". Us niyam ke saath doosra sample ye raha:

```text
command   size   cap   moves this command   why
+ 8       8      8     7                    doublings at 1, 2, 4
+ 1       9      16    8                    full rack of 8 doubles
- 1       8      8     8                    2 · 8 <= 16: halves at once
+ 1       9      16    8                    full rack of 8 doubles again
- 1       8      8     8
+ 1       9      16    8
total                  47
```

Pehle ke baad har command poore rack ka kharcha hai. `2^20` ke rack par aise 25000 jodon se `5 · 10^4` aati-jaati thalis ke liye lagbhag `2.6 · 10^10` moves hote hain. Chauthai niyam unhi commands ke liye bilkul kuch nahi chukaata. **Seekh: resize niyam ko dono taraf jagah chhodni chahiye. Resize ke baad agle resize se pehle bahut saste operations aane chahiye.**

## Code likho

Agar examples aur plan ho gaye, to ye hissa aasaan hai. Likhne se pehle kuch sanity checks:

- Kya `add` thalis rakhne se **pehle** `size == cap` jaanchta hai, taaki command ke ant me bilkul bhara rack double na ho? Haan: `+ 8` `cap 8` par khatam hota hai, 16 par nahi.
- Kya `remove` `low = cap // 4` use karta hai aur `cap == 1` par ghatna rokta hai? Haan.
- Kya aadhe hone ke moves **us pal** ka size (`low`) hain? Haan.
- Kya `cap`, `size` aur `copies` 64-bit hain? Haan: `long long` / `long`. JavaScript me ye `2^53` se neeche rehte hain, to saadha `Number` exact hai.
- Kya input har line par do tokens, sign aur `k`, ki tarah padha jaata hai? Haan.

[[code-tabs]]

Dekho ye hissa kitna chhota hai. Asli kaam badlaav ka agla pal dhoondhne aur ye saabit karne me tha ki wahan ki chhalaang hamesha kam se kam ek thali ki hai. Dono functions ka shape ek jaisa hai: dekho agla resize kitna door hai, command wahan tak pahunche to wahan kudo, warna command ke ant tak kudo. Ye shape, "agli ghatna tak kudo", ek-ek step ke simulation ko ghatnaon ke simulation me badalne ka standard tareeka hai, aur tum ise bahut badi ginti wali kai samasyaon me phir use karoge.

## Jaancho aur seekho

Pehle sample par code ko chalte dekho: sirf resizes frames hain, chaar doublings aur do aadhe hona, har ek ke baad ke moves ke saath.

[[visual:thali-rack-dry-run]]

Tasveer me har frame ke baad `cap` dekho: upar jaate 2, 4, 8, phir neeche aate 4, 2, phir dobara 4. Har frame loop ka ek round aur ek resize hai; jo thalis sirf slots bharti ya khaali karti hain unhe apna frame nahi milta.

### Time complexity kya hai?

Har loop round rack ko double ya aadha karta hai, ya command khatam karta hai. `cap` 1 aur lagbhag `2^47` ke beech rehta hai, to ek command zyada se zyada lagbhag 48 rounds karta hai. Time complexity `O(q · log S)` hai, jahan `S ≤ 5 · 10^13` rack par kabhi bhi sabse zyada thalis hain: kuch million seedhe steps. Brute force `O(sum of k)` hai, `5 · 10^13` tak.

### Space complexity kya hai?

`O(1)`: teen numbers. Hum thalis kabhi store nahi karte.

### Khaali rack se `+ k` ki cost, formula ki tarah

Khaali rack se ek command ke liye loop ek saaf jod deta hai. Maan lo `2^m` sabse chhoti power of two hai jiske liye `2^m ≥ k`. Rack sizes 1, 2, 4, ..., `2^(m-1)` par double hota hai, aur wo doublings `1 + 2 + ... + 2^(m-1) = 2^m - 1` thalis move karti hain. `k = 5` ke liye: `2^3 = 8`, to 7 moves, jaise pehle sample me. `k = 10^9` ke liye: `2^30 = 1073741824`, to 1073741823 moves, jo hamare boundary tests me se ek hai. Kyunki `2^m < 2k`, moves hamesha `2k` se kam hain: har thali par 2 se kam moves, lesson ki aggregate seema. Hamara loop theek yahi jod nikaalta hai, har round me ek term.

### Chauthai niyam kyun: bank ke coins

"Chauthai kyun?" ka jawab lesson ki bank daleel hai. Kisi bhi resize ke turant baad rack **theek ya thoda zyada aadha bhara** hai. Agli doubling tak pahunchne ke liye size ko lagbhag `cap / 2` se `cap` tak chadhna padta hai: kam se kam `cap / 2` jodna. Agle aadhe hone tak pahunchne ke liye use lagbhag `cap / 2` se `cap / 4` tak girna padta hai: kam se kam `cap / 4` hataana. Dono tarah, agle resize se pehle lagbhag `cap / 4` saste operations hote hain, aur wo resize zyada se zyada `cap` thalis move karta hai. Agar har jodna ya hataana bank me kuch coins de, to wo `cap / 4` operations move ka bhugtaan karne laayak bacha lete hain. To har operation ki cost **amortized** `O(1)` hai, kisi bhi kram me.

Aadhe wale niyam me ye toot jaata hai. Doubling ke turant baad 16 ke rack me 9 thalis hain. Ek hataana use 8 par laata hai, jo aadha hai, to wo turant aadha hota hai aur 8 move karta hai. Ek jodna use 8 ke rack me 9 par laata hai: bhara, to wo double hota hai aur phir 8 move karta hai. Beech me koi sasta operation nahi hota, to koi coin nahi bachta, aur har ek command poore rack ka kharcha hai. Doosre sample par aadha niyam 15 ki jagah 47 moves deta hai, aur lambe kinare wale test par ye farak bina seema ke badhta hai.

### Wahi baat potential ke saath

Lesson ka potential bank ka formula deta hai. Maan lo `Φ = |2 · size - cap|` (ek constant factor tak). Resize ke turant baad `size` lagbhag `cap / 2` hai, to `Φ` lagbhag 0 hai. Ek jodna ya hataana `Φ` ko zyada se zyada 2 badalta hai. Doubling `size = cap` par hoti hai, jahan `Φ = cap`, aur move ki cost `size = cap` hai: jama potential use chukaata hai. Aadha hona `size = cap / 4` par hota hai, jahan `Φ = cap / 2`, aur move ki cost `cap / 4` hai: phir chukaaya gaya. To saare operations ki asli cost unki ginti ke ek constant guna se zyada nahi.

### Har thali par kitne coins?

Bank par numbers lagaate hain. Chauthai niyam ke saath har jodne ke **3 coins** aur har hataane ke **2 coins** lo. Jodna 1 coin khud par kharch karta hai aur 2 bachaata hai; hataana 1 kharch karta hai aur 1 bachaata hai. Resize ke baad rack aadha bhara hai aur bank khaali ho sakta hai. Agli doubling se pehle kam se kam `cap / 2` jodne hote hain, jo kam se kam `cap` coins bachaate hain: `cap` moves ke liye kaafi. Agle aadhe hone se pehle kam se kam `cap / 4` hataane hote hain, jo kam se kam `cap / 4` coins bachaate hain: `cap / 4` moves ke liye kaafi. To poore input ke moves zyada se zyada jodi gayi thalis ka 3 guna plus hataayi gayi thalis ka 2 guna hain. Do resizes ke beech jodne aur hataane ka mel sirf madad karta hai, kyunki dono tarah coins bachte hain.

### Asli libraries kya karti hain

Python ki `list`, Java ki `ArrayList` aur C++ ka `std::vector` sab bhare hone par ek **factor** se badhte hain (library ke hisaab se lagbhag 1.125 se 2 ke beech), to push amortized `O(1)` hai, bilkul hamare rack ki tarah. Koi bhi har pop par nahi ghatta: `vector` aur `ArrayList` khud kabhi nahi ghatte, aur Python ki list, aadhe se neeche girne par, kuch extra jagah wale size tak ghatti hai, taaki agle hi push ko use phir badhana na pade. Ye sab hamare chauthai niyam wala hi sabak maanti hain: jis level par badhte ho usi par kabhi mat ghatao, warna kinare par push aur pop mehenge ho jaate hain.

### Kaunsa test kaunsi galti pakadta hai

- **Ek-ek karke**: sirf bade tests pakadte hain; anti tests me `10^9` ke paas `k` wale `5 · 10^4` commands hain.
- **Aadha niyam**: power of two ke kinare par mandraane wale tests, jaise doosra sample aur `k ≤ 1000` wala kinare ka anti test.
- **Aakhri size se chukaaya gaya aadha hona**: do baar aadha karne wala koi bhi hataav, jaise pehla sample.
- **Thok jodne par ek move**: ek se zyada baar double karne wala koi bhi `+ k`, phir pehla sample.
- **32-bit counters**: boundary tests, jahan moves `2^31` paar karte hain.

### Dilchasp observations

- Khaali rack se `+ 2^m` ki cost `2^m - 1` moves hai aur ye `cap = 2^m` par khatam hota hai; ek thali aur `2^m` extra moves ki hai. Output edge test `+ 1000000` hai: 1048575 moves aur `2^20` ka rack.
- Khaali se poora chakkar `+ k`, `- k` `k` aur `3k` ke beech moves ka hai: upar jaate hue zyada se zyada lagbhag `2k`, aur neeche aate hue sabse bade rack ka lagbhag aadha. `k = 10^9` ke liye ye 1610612734 hai.
- Aakhri `cap` sirf sizes ke itihaas par nirbhar hai, ek command ke andar ke kram par nahi.
- Aadha hone ke baad rack theek aadha bhara hai: dono dishaon ke liye sabse sasti mumkin haalat.
- Do resizes ke beech jodne aur hataane ka mel chahe jaisa ho, moves wahi rehte hain: sirf wo sizes maayne rakhte hain jin par resize hota hai, beech ka raasta kabhi nahi.

### Aam galtiyan

- Thali jaane ke baad ki jagah pehle ghatne ka test karna.
- 1 slot ke rack ko 0 slots tak ghatana.
- `cap = 2` ke saath `cap // 4`: ye 0 hai, jo sahi hai (2 ka khaali rack 1 tak aadha hota hai), par kuch code isse bhaag dete hain ya 0 ko "koi seema nahi" maan lete hain.
- Pehle saari `k` hataana aur baad me aakhri size se aadha karna.
- Ek move me seedha aakhri size tak double karna.
- `int` counters: do `+ 10^9` wala boundary test hi `2^31` moves paar kar jaata hai.
- Aisa loop jo beech me thali hataaye bina `size <= cap / 4` rehne tak aadha karta rahe: ye ek thali ke liye do baar aadha kar sakta hai, jo ek-ek wale niyam kabhi nahi karte.

### Apna code kaise test karo

Ek-ek wala brute force likho aur chhote `k` (1 se 70) wali kuch hazaar random chhoti command lists par milao. Aisi lists rakho jo rack khaali karein, jo power of two par mandraayein, aur akele `+ 1` aur `- 1` wali. Phir `+ 10^9` aur `- 10^9` ke mile-jule `5 · 10^4` commands time karo: turant khatam hona chahiye. Ant me sabse bade test par apne code ke loop rounds print karo; wo zyada se zyada kuch million hone chahiye. Agar wo thalis ki ginti ke paas hain, to kahin ek chhalaang chhoot gayi hai.

### Hamare tests kaunse edge cases jaanchte hain

Ek thali, 1 ka rack jo kabhi nahi ghatta, 2 ka rack jo khaali hone par aadha hota hai, `+ 8` (bilkul bhara, koi doubling nahi) aur `+ 9`, ek command ke andar do baar aadha hona, chauthai ki rekha par mandraana, khaali karke dobara bharna, paanch `+ 1` jo ek `+ 5` ke barabar hain, sabse bada `k`, `2^31` se upar ke totals, aur badhne, lehron, khaali hone aur kinare par mandraane ke lambe tests.

### Interview follow-ups

- "Teesre hisse par kyun nahi ghataate?" Aadhe se neeche koi bhi constant chalta hai: aadha hone ke baad rack ghatne ke level se strictly zyada hona chahiye, kuch jagah ke saath. Chauthai aam chunaav hai kyunki numbers powers of two hain.
- "`std::vector` kya karta hai?" Ye ek factor se badhta hai (libstdc++ me 2, kuch doosron me 1.5) aur khud **kabhi** nahi ghatta; `shrink_to_fit` ek darkhwaast hai jo tum haath se karte ho.
- "Kya copy karna bilkul bachaa sakte ho?" Sizes 1, 2, 4, ... ke blocks ki list rakho; badhna ek block jodta hai aur purane items kabhi move nahi karta. Tab indexing ko sahi block dhoondhne ke liye thoda hisaab chahiye.
- "Moves ki jagah resizes gino." Wahi loop, ek counter ke saath jo har doubling aur aadhe hone par badhe.
- "Agar rack 2 ki jagah 1.5 se badhe to?" Wahi loop `cap = cap * 3 / 2` (round karke) ke saath chalta hai, aur ghatne ka level aisa chunna padta hai ki resize dono taraf jagah chhode; amortized cost thode bade constant ke saath `O(1)` rehti hai.

**Reflection: niyam ek baar me ek thali ki baat karte hain, par cost sirf resizes par rehti hai, aur har command me wo sirf kuch darjan hain. Ek resize se agle tak kudna, har ek par theek haalat rakhte hue, `10^13` steps ko kuch million bana deta hai; aur chauthai niyam hi guarantee deta hai ki resizes kam rahein, waiters chahe jo karein.**
