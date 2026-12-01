## Samasya

**Boxes ki ek pile do commands leti hai: `add w` ek box upar rakhta hai (1 unit), aur `sell k` upar se boxes bechta hai jab tak `k` na bik jaayein ya pile khaali na ho (sach me beche har box ka 1 unit). Kul kaam aur ant me upar wala box print karo. `k` `10^9` ho sakta hai.**

```text
Input              Output
7                  9
add 3              4
add 7
add 5
sell 2
add 9
sell 10
add 4
```

Paanch adds ki cost 5. `sell 2` do boxes bechta hai. `sell 10` ko sirf do boxes milte hain, to cost 2. Kul 9, aur box 4 upar hai.

## Samasya samjho

Seedha code par mat kudo. Ye amortized analysis ka sabse classic example hai: ek stack jiska ek operation ek saath **bahut** items pop karta hai. Code chhota hai, par do chhoti galtiyan, ek cost ki aur ek time ki, bahut aam hain.

> **Note:** Interview me sawaal "ek `sell` ki cost kya hai?" ke do imaandaar jawab hain: **ek** call ke liye pile ke size tak, aur calls ke kisi bhi kram par `O(1)` **amortized**. Dono kaho, aur batao ki doosra kyun sahi hai.

Statement ko uske **key parts** me todte hain:

- Pile ek **stack** hai: `add` upar rakhta hai, `sell` upar se leta hai.
- `add w` ki cost **1** hai.
- `sell k` `min(k, size)` boxes bechta hai aur theek utne units ka hai. **Jitne boxes hain usse zyada maangne ki koi extra cost nahi.**
- Saare commands ke baad hum **kul kaam** print karte hain, aur phir **upar wala box** ya `EMPTY`.
- `k` pile se **bahut bada** ho sakta hai.

Koi bhi logic se pehle, un functions ka shape likhte hain jinhe hum bharenge:

```python
def add_box(w):
    # put w on top, add 1 to the work
    ...

def sell_boxes(k):
    # sell min(k, size) boxes from the top, add that to the work,
    # return how many were sold
    ...
```

### Input ke baare me sawaal

- Kya pile khaali hone par `sell` aa sakta hai? **Haan.** Wo kuch nahi bechta aur cost 0 hai.
- Kya `k` pile se bada ho sakta hai? **Haan**, `10^9` tak, jabki pile me zyada se zyada `4 · 10^4` boxes hain.
- Kya box numbers dohra sakte hain? **Haan.** Hum sirf upar wala number print karte hain.

### Output ke baare me sawaal

- Kya kul kaam bada ho sakta hai? Har box add karne me 1 aur bechne me zyada se zyada 1 hai, to zyada se zyada `2q = 8 · 10^4`. Normal integer kaafi hai. **Par sirf tab jab hum sach me beche boxes ginein, maange gaye nahi.** `k` ginne par ye `4 · 10^4 · 10^9` tak ja sakta hai.
- Agar ant me pile khaali ho to? Doosri line `EMPTY` hai.

### Tareeke ke baare me sawaal

- Kya har box sach me pop karna hai? C aur Java me hum top index ko bas `m` se ghata sakte hain; Python me `m` pops ka loop ya slice theek hai. Dono tarah kaam lagbhag `m` hai.
- Kya `k` rounds ka loop chalega? **Nahi.** Yahi is samasya ka jaal hai.

Kaam ko apne shabdon me dobara kehte hain: **aisa stack chalao jahan multi-pop `min(k, size)` items hatata hai; push aur pop hue items gino; top batao.**

Ab hum input aur output samajh gaye. Chalo hal dhoondhte hain.

## Hal tak pahuncho

Pehle kuch examples dekhte hain. Pile ko hum neeche se upar likhte hain, to **aakhri** number upar wala hai.

```text
add 1, add 2, add 3     pile: 1 2 3       work 3
sell 3                  pile: (empty)     work 3 + 3 = 6
```

**Kyun ye example?** `k` theek pile ke size ke barabar hai: sab bik jaata hai, aur jawab `6` aur `EMPTY` hai.

```text
add 10, add 20, add 30  pile: 10 20 30    work 3
sell 999999999          sells 30, 20, 10  work 3 + 3 = 6     (not 3 + 999999999)
add 40                  pile: 40          work 7
```

**Kyun ye example?** Chhoti pile par bahut bada `k`. Cost sach me beche gaye 3 boxes hain, aur loop `999999999` baar nahi chalna chahiye.

```text
add 7, add 3            pile: 7 3
sell 1                  sells 3 (the top)  pile: 7
```

**Kyun ye example?** Ye **disha** jaanchta hai. Pile ek stack hai: sabse naya box pehle bikta hai. Sabse purana box bechne se 3 upar rehta, jo galat hai.

Kuch observations:

- Ek `sell` sach me `m = min(k, size)` boxes sambhaalta hai. Sab kuch `m` se tay hota hai, kabhi akele `k` se nahi.
- Jo box bik gaya wo hamesha ke liye gaya. Wo do baar nahi bik sakta.
- To poore din me beche gaye boxes zyada se zyada add kiye gaye boxes hain.

### Brute force

Sabse seedha sahi idea hai kabhi bhi add kiye gaye har box ko ek flag "abhi pile me" ke saath rakhna. `sell` ke liye sabse naye box se neeche chalo aur jo boxes abhi hain unhe becho:

```python
sold = 0
j = len(boxes) - 1
while j >= 0 and sold < k:
    if here[j]:
        here[j] = False
        sold += 1
    j -= 1
work += sold
```

Ye sahi hai: ye ya to `k` bikri ke baad rukta hai ya neeche pahunchkar. Par har chalna **pehle** beche gaye boxes ko phir paar karta hai, to bahut sells wala lamba din `O(q^2)` ka ho sakta hai. Hum ise sirf chhote tests ke checker ki tarah rakhte hain.

Ek chhote din par barbaadi dekho: `add 1`, `add 2`, `add 3`, `sell 1`, `sell 1`, `sell 1`.

```text
sell 1:  walk 3 (sold)                         1 step
sell 1:  walk 3 (gone), 2 (sold)               2 steps
sell 1:  walk 3 (gone), 2 (gone), 1 (sold)     3 steps
```

Har chalna phir se sabse naye box se shuru hota hai aur pehle beche boxes paar karta hai. `n` adds ke baad 1 ke `n` sells par chalne `1 + 2 + ... + n` steps lete hain, lagbhag `n^2 / 2`. Beche boxes ko sach me hataana, stack me, har sell ko seedha agle box se shuru karwata hai.

Doosra lubhaane wala idea wahi hai jiske baare me samasya chetaavni deti hai:

```python
for _ in range(k):
    if pile:
        pile.pop()
        work += 1
```

Ye bhi sahi hai, aur ye kabhi purane boxes par nahi chalta. Par ye `k` rounds chalta hai, aur `k` `10^9` ho sakta hai. Pile me 3 boxes ho to unme se `999999997` rounds kuch karte hi nahi. Aise hazaaron sells bekaar hain. Time is par nirbhar ho jaata ki customers kya maangte hain, is par nahi ki dukaan me kya hai.

### Optimal

Gino ki sach me kitne boxes bikte hain, aur sirf utna kaam karo:

```python
def sell_boxes(k):
    global cost
    m = min(k, len(pile))
    for _ in range(m):
        pile.pop()
    cost += m
    return m
```

`add_box(w)` `w` append karta hai aur 1 jodta hai. Ant me hum `cost` print karte hain, aur pile ka upar wala ya `EMPTY`.

`for` loop hume nuksaan kyun nahi karta, jabki `k` rounds wala loop karta tha? Kyunki iski lambai `m` hai, aur `m` boxes sach me pile chhodte hain. Is loop ka har round ek box hamesha ke liye hatata hai; `k` loop ka round shayad kuch na hataye. Loop kul me sasta hai jab **har round kuch khatam karta hai**.

Pehle sample par ise haath se chalate hain, pehle command se:

```text
command     m    pile after        cost
add 3            3                 1
add 7            3 7               2
add 5            3 7 5             3
sell 2      2    3                 5     (sold 5, 7)
add 9            3 9               6
sell 10     2    (empty)           8     (asked 10, only 9 and 3 were there)
add 4            4                 9
```

Print hua: `9` aur `4`, jaisa chahiye.

Aur doosra sample:

```text
command          m    pile after   cost
add 1                 1            1
sell 1000000000  1    (empty)      2
sell 5           0    (empty)      2
add 2                 2            3
add 2                 2 2          4
sell 1000000000  2    (empty)      6
```

Print hua: `6` aur `EMPTY`.

Ab zaroori sawaal: isme kitna time lagta hai? Ek `sell` phir bhi bahut boxes pop kar sakta hai; `4 · 10^4` adds aur phir ek `sell` par wo akela command sab pop karta hai. Par **ek box** ko follow karo: wo ek baar push hota hai, aur zyada se zyada ek baar pop, kyunki pop ke baad wo chala jaata hai. To poore run me pops zyada se zyada pushes hain, zyada se zyada `q`. Saare sells ke saare `for` loops milkar zyada se zyada `q` baar chalte hain. Poora program `O(q)` hai, yaani har command par amortized `O(1)`, `k` chahe kitna bhi bada ho.

Ye bilkul lesson ka aggregate method hai: humne ek `sell` ko seemit nahi kiya, humne **saare** sells ko milakar seemit kiya, ye ginkar ki wo kya khatam karte hain.

Ek galat mod dekhne laayak hai: "customer ne `k` maange, to kaam `k` hai".

```python
m = min(k, len(pile))
del pile[len(pile) - m:]
cost += k          # pays for boxes that were never there
```

Pehle sample par ye `sell 10` ke liye 2 ki jagah 10 jodta hai, aur 17 print karta hai. Doosre sample par ye `2000000008` print karta hai. **Seekh: operation ki cost wo kaam hai jo wo sach me karta hai. Maangna kaam nahi hai. Cost ko structure me jo badalta hai uske hisaab se likho, yahan wo boxes jo pile chhodte hain.**

> **Note:** Dono jaal ek hi galti ko do taraf se dekhte hain. `k` baar loop **time** ko `k` par nirbhar banata hai; `k` jodna **jawab** ko `k` par nirbhar banata hai. Dono me ilaaj `sell` ki shuruaat me hi `k` ko `m = min(k, size)` se badalna hai.

### Sirf ek counter kyun nahi?

Agar samasya sirf kul kaam maangti, to hume pile ki zaroorat hi nahi thi: `size` rakho, aur `sell k` ke liye `m = min(k, size)` jodo aur use `size` se ghatao. Ye worst case me bhi har command `O(1)` hai. Doosri line, upar wala box, hi hume ye yaad rakhne par majboor karti hai ki pile me **kaunse** boxes hain. Achhi aadat: structure banane se pehle poochho ki use kaunse sawaalon ke jawab dene hain. Yahan ek sawaal ko sirf ek number chahiye, doosre ko poora stack.

## Code likho

Agar examples aur plan ho gaye, to ye hissa aasaan hai. Likhne se pehle kuch sanity checks:

- Kya hum kisi bhi loop se **pehle** `m = min(k, size)` nikaalte hain? Haan.
- Kya cost `m` se badhti hai, `k` se nahi? Haan.
- Kya hum **upar** se bechte hain? Haan: Python me `pop()`, C++ me `pop_back()`, Java aur C me `top--`.
- Kya `k` 64-bit number ki tarah padha jaata hai, ya kam se kam surakshit compare hota hai? `k ≤ 10^9` `int` me aata hai, par `min` me surakshit rehne ke liye hum `long long` / `long` lete hain.
- Kya pile khaali hone par aakhri line `EMPTY` hai? Haan.

[[code-tabs]]

Dekho ye hissa kitna chhota hai. Asli kaam `k` ko `m` se badalne me tha, aur ye dekhne me ki pops milkar zyada kyun nahi ho sakte. Jo reviewer ye code padhe, use `sell` ki pehli line par `min` dikhe aur turant pata chale ki dono jaal bach gaye.

## Jaancho aur seekho

Pehle sample par code ko chalte dekho: paanch adds, do sells, aur har command ke baad cost.

[[visual:peda-dry-run]]

### Time complexity kya hai?

Har box ek baar push aur zyada se zyada ek baar pop hota hai, to saare commands milkar zyada se zyada `2q` stack steps karte hain. Time complexity kul `O(q)` hai, har command par amortized `O(1)`. `k` rounds wala loop `O(q · k)` hota, worst case me lagbhag `4 · 10^13`.

### Space complexity kya hai?

Pile ke liye `O(q)`.

### Bank ke coins se ek jaanch

Lesson ka bank method ek-ek command karke yahi kehta hai. Har `add` **2 coins** de: 1 apne push ke liye, aur 1 jo uske rakhe box par rehta hai. `sell` **kuch nahi** deta: wo jo bhi box bechta hai, us box par pada coin use karta hai. Bank kabhi 0 se neeche nahi jaata, kyunki box zyada se zyada ek baar bikta hai aur theek wahi ek coin rakhta hai jo uski bikri ko chahiye. To `q` commands ke kisi bhi kram ka asli kaam zyada se zyada `2q` coins hai, yaani har command par amortized `O(1)`. Hazaar boxes ka `sell` hazaar saste adds ne, ek-ek coin karke, pehle hi chuka diya tha.

### Wahi saboot potential se

Lesson bank ko **potential** bhi kehta hai. Maan lo `Φ` pile me boxes ki ginti hai, aur command ki amortized cost uski asli cost plus `Φ` ka badlaav hai:

```text
add w:    real 1,  Φ grows by 1         amortized 1 + 1 = 2
sell k:   real m,  Φ shrinks by m       amortized m - m = 0
```

`Φ` 0 se shuru hota hai aur kabhi negative nahi hota. To asli total zyada se zyada amortized total hai, jo zyada se zyada `2 · adds ≤ 2q` hai. Potential bas boxes par pade coins hain, ek saath gine hue: pile ke har box par ek coin.

### Sabse mehenga din, numbers me

Sabse mehenga din kaisa dikhta hai? Har box add karne me 1 aur bechne me 1 hai, to kaam sabse zyada tab hai jab har box bike: `q / 2` adds aur phir pile khaali karne wale sells, lagbhag `q = 4 · 10^4` units. Sabse mehenga akela command lagbhag `q` boxes ki pile khaali karne wala `sell` hai, lagbhag `4 · 10^4` units. Aur anti tests par slow loop? `10^8` se `10^9` ke hazaaron sells: `10^12` se zyada rounds, jabki asli kaam phir bhi `8 · 10^4` se kam hai.

### Dilchasp observations

- Kul kaam theek `adds + sold` hai, aur `sold = adds - boxes left`. To jawab `2 · adds - final size` hai. Is formula se apna output jaancho.
- Sirf sells wala din 0 ka hai, numbers `k` chahe jo hon. Maangna muft hai; sirf sach me hilne wale boxes ki cost hai.
- Mehenge sells hamesha bahut saste adds ke baad aate hain. Amortized seema **poore din** ka vaada hai, kisi ek customer ka nahi.
- Box numbers kaam par kabhi asar nahi daalte; wo sirf doosri line ko jaanchne laayak banate hain, taaki galat sire se bechna pakda jaaye.

### Aam galtiyan

- `k` baar loop: sahi, par har sell par `10^9` khaali rounds.
- Cost me `k` jodna: un boxes ka bhugtaan jo kabhi the hi nahi.
- Neeche se bechna (stack ki jagah queue): galat box upar rehta hai.
- Khaali pile ka top padhna: uski jagah `EMPTY` print karo.
- `k` jodne wali cost ke liye `int`: galat jawab ke upar overflow.

### Apna code kaise test karo

Har test par formula `cost = 2 · adds - final size` jaancho. Phir 50 commands tak ke kuch hazaar random dinon par flag wale brute force se milao, `k` chhota (1 se 5) aur bahut bada (`10^9` tak) dono chunkar. Ant me `4 · 10^4` commands ka aisa din time karo jahan har sell `10^9` maange; wo turant khatam hona chahiye.

### Kaunsa test kaunsi galti pakadta hai

Har galat idea ko apni tarah ka test chahiye, to unki yojana banana faayde ka hai:

- **`k` chukaana**: koi bhi sell jo pile se zyada maange. Pehla sample hi ise pakad leta hai (do boxes par `sell 10`).
- **`k` baar loop**: sirf bade tests pakadte hain, kyunki chhota `k` waise bhi tez hai. `10^9` ke paas `k` wale sells se bhara din anti test hai.
- **Neeche se bechna**: aisa din jahan sabse purane aur sabse naye box ke number alag hon aur kuch boxes pile me rahein, jaise `add 7`, `add 3`, `sell 1`.
- **Khaali pile bhoolna**: sabse pehla command `sell`, aur khaali khatam hone wala din.

Sirf random chhote dinon wala test set slow loop ko pass hone deta. Isiliye hidden tests me bade maangon ke poore din hain.

### Hamare tests kaunse edge cases jaanchte hain

Khaali pile par sell, pile ke size ke theek barabar `k`, ek kam `k`, chhoti pile par bahut bada `k`, lagaataar bahut bade sells, barabar box numbers, sabse bade `w` aur `k`, khaali khatam hone wali aur bhari khatam hone wali pile, aur har tarah ke `4 · 10^4` commands.

### Interview follow-ups

- "`peek(i)` jodo, upar se `i`-va box." Array wale stack me ye `pile[size - 1 - i]` hai, `O(1)`.
- "`undo` jodo, jo pichhle sell ke boxes wapas laaye." Ab boxes wapas aa sakte hain, to "zyada se zyada ek baar pop" daleel toot jaati hai: `sell 10^9` aur `undo` ka chakkar har baar poori pile ka kharcha kar sakta hai. Beche boxes ko ek block ki tarah rakhkar wapas lagana padega, ya kharcha maanna padega.
- "Iski jagah **neeche** se `k` boxes becho." Tab ye multi-dequeue wali queue hai; wahi daleel deque ya front index ke saath chalti hai.
- "Agar har add sirf 1 coin de to amortized cost kya hai?" Kaafi nahi: pehle sell par hi bank 0 se neeche chala jaata. Har add ko 2 coins chahiye, isiliye total `2q` tak hai.
- "Kai piles, aur ek command jo `k` boxes ek pile se doosri par le jaaye." Ab har move ek stack se pop aur doosre par push karta hai, to box kai baar safar kar sakta hai. Seedhi seema toot jaati hai, aur sochna padta hai ki asal me kya khatam hota hai.

**Reflection: multi-pop mehenga dikhta hai, aur ek call ho bhi sakti hai. Par har box pile ko sirf ek baar chhod sakta hai, to poore din ke pops ka bhugtaan pushes karte hain. Maang `k` ko asli kaam `min(k, size)` se badlo, poore run par khatam hone wali cheez gino, aur "mehenga" operation average me `O(1)` nikalta hai.**
