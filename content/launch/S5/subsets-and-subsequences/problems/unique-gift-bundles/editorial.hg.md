## Samasya

**Simran ke paas `n` items hain jinke daam repeat ho sakte hain. Items ka har alag bundle (har item zyada se zyada ek baar) print karo jiske daamon ka jod theek `k` ho, har bundle uske sorted daamon ki tarah, lines dictionary order me, aur phir bundles ki ginti. Ise sorted daamon par ek recursive function `buildBundles(a, start, left, cur, out)` se likho.**

```text
Input        Output
4 5          1 2 2
2 1 2 3      2 3
             2
```

Sort karne par daam `1 2 2 3` hain. Do bundles ka total 5 hai: `1 2 2` aur `2 3`. Bundle `2 3` dono 2s me se kisi ko bhi le sakta hai, par wo ek hi bundle hai, to ek baar print hota hai.

## Samasya samjho

Seedhe code par mat koodo. Agar hum pehle samasya ko ek system se samajh lein, to baad me galtiyan kam hoti hain.

> **Note:** Interview me yahan pehla sawaal hai "do jawab kab same maane jaate hain?" Poori samasya isi ek niyam par tiki hai. Doosra hai "lines kis kram me chahiye?"

Statement ko uske **key parts** me todte hain:

- Har **item** **zyada se zyada ek baar** use hota hai. Daam **repeat** ho sakte hain.
- Bundle ke daamon ka jod **theek** `k` hona chahiye.
- Do bundles **same** hain agar unki **daamon ki list** same hai. Har alag bundle hum **ek baar** print karte hain.
- Har line ek bundle ke daam hai, **badhte** kram me.
- Lines **dictionary order** me hain, daamon ko **numbers ki tarah** compare karke.
- Aakhri line **ginti** hai. Koi bundle na ho to output sirf `0` hai.

Koi bhi logic se pehle, us function ka dhaancha likhte hain jise hum bharenge:

```cpp
void buildBundles(const vector<int>& a, int start, int left, vector<int>& cur, vector<string>& out) {
    // base case: left == 0, cur is a bundle: save it
    // loop i from start: which item comes next in cur?
    //   skip a price equal to the one before it at this level
    //   stop when a[i] is more than left
    //   push a[i], recurse with i + 1 and left - a[i], pop
}
```

Abhi har line nahi pata. Par iska vaada pata hai: "**`cur` ko `start` se aage ke items se poora karne ka har alag tareeka save karo, taaki unka jod `left` ho.**" Pehli call `buildBundles(a, 0, k, [], out)` hai.

### Input ke baare me sawaal

- Kya daam repeat ho sakte hain? **Haan.** Yahi samasya ka dil hai.
- Kya daam sorted hain? **Nahi.** Wo shelf ke kram me aate hain, to hum khud sort karte hain.
- Kya `k` saare daamon ke jod se bada ho sakta hai? **Haan.** Tab jawab `0` hai.
- Kya ek item poora bundle ho sakta hai? **Haan**, agar uska daam `k` hai.
- `n` kitna bada hai? **Zyada se zyada 18.** To `2^n` zyada se zyada 262,144 hai.

### Output ke baare me sawaal

- Kya barabar bundles ek baar print hote hain? **Haan**, ek baar.
- Kya `1 1 3`, `1 2 2` se pehle hai? **Haan**: doosre daam 1 aur 2 hain, aur 1 chhota hai.
- Kya `10 20`, `9 21` se pehle hai? **Nahi**: hum numbers compare karte hain, aur 9, 10 se chhota hai. (Text ki tarah "10" pehle aata. Hum text compare nahi karte.)
- Kitni lines ho sakti hain? **Zyada se zyada 5000** bundles, plus ginti ki line.

Ab hum input aur output samajh gaye. Chalo hal dhoondhte hain.

## Hal tak pahuncho

Pehle kuch examples dekhte hain. Har ek ke bundles haath se likho, phir socho ki program har ek ko theek ek baar kaise bana sakta hai.

```text
a = 2 1 2 3, k = 5   ->  sorted 1 2 2 3   ->  1 2 2 / 2 3 / count 2
```

**Kyun ye example?** Ye pehla sample hai. Bundle `2 3` do tareekon se ban sakta hai, pehle 2 se ya doosre 2 se. Saadi search use do baar dhoondhti hai. Hume use ek baar print karna hai.

```text
a = 5 1 1 3 2 1, k = 5   ->  sorted 1 1 1 2 3 5   ->  1 1 1 2 / 1 1 3 / 2 3 / 5 / count 4
```

**Kyun ye example?** Repeat hone waala daam ek bundle ke **andar** ek se zyada baar use ho sakta hai: `1 1 3` teen 1s me se do use karta hai. To "barabar daam kabhi do baar mat lo" galat hai. Hume bundles ke **beech** repeats rokne hain, bundle ke **andar** ke repeats nahi.

```text
a = 2 2 2 2 2 2, k = 6   ->  2 2 2 / count 1
```

**Kyun ye example?** Saare daam barabar hain. Chhe items me se teen chunne ke 20 tareeke hain, aur sab ek hi bundle `2 2 2` hain. Achha method use ek baar banaye aur baaki 19 ko dekhe bhi nahi.

Kuch observations:

- **Sort** karne ke baad barabar daam paas-paas baithte hain, aur har bundle, badhte kram me likha hua, sorted list ka ek **subsequence** hai.
- Bundle is se tay hota hai ki wo har daam ki **kitni** copies use karta hai. Teen 1s ke saath bundle zero, ek, do ya teen use kar sakta hai, par kaunse 1s, ye maayne nahi rakhta.
- To sahi choice hai "ek daam ki **pehli** `c` copies lo". Agar hamari search hamesha barabar daamon ki run ke aage se copies le, to har bundle theek ek tareeke se banta hai.
- Saare daam **positive** hain. Jaise hi bachi rakam kisi daam se kam ho, wo daam aur usse bada har daam kabhi fit nahi ho sakta.

### Brute force

Sabse seedha idea: items ke saare `2^n` sets try karo. Jis set ka total `k` ho, uske daam sort karo aur sorted tuple ek **set** me daalo. Set har tuple ki ek hi copy rakhta hai, to repeats mil jaate hain. Phir tuples sort karke print karo.

```python
seen = set()
for mask in range(1 << n):
    picked = sorted(a[i] for i in range(n) if mask >> i & 1)
    if sum(picked) == k:
        seen.add(tuple(picked))
for b in sorted(seen):
    print(*b)
print(len(seen))
```

Numbers ke tuples sort karna unhe daam-daam karke numbers ki tarah compare karta hai, jo bilkul wahi dictionary order hai jo hume chahiye.

Ye sahi hai. `n ≤ 18` ke saath ye kaafi tez bhi hai: `2^18 · 18` lagbhag 4.7 million steps hain. Par ye ek zaroori tareeke se fizool hai: chhe barabar items ke liye ye ek hi bundle ki 20 copies banata hai aur 19 phenk deta hai. Aur use poore set ki memory chahiye. 40 items ke saath, ya aise sawaal me jo bundles ek-ek karke maange, ye idea toot jaata hai. Chalo wo method seekhte hain jo **kabhi repeat banata hi nahi**.

### Optimal

Pehle dekhte hain ki pick / not-pick tree repeats **kyun** banata hai. Sorted daam `1 2 2` lo aur har subset maango. Pick / not-pick pehle item 0, phir item 1, phir item 2 ka faisla karta hai:

```text
                      { }
            pick 1 /       \ skip 1
           {1}                 { }
      pick 2a / \ skip 2a  pick 2a / \ skip 2a
       {1,2}   {1}          {2}      { }
       /  \    /  \         /  \     /  \
 {1,2,2} {1,2} {1,2} {1}  {2,2} {2} {2}  { }
```

Leaves `{1, 2}` aur `{2}` do-do baar aate hain: ek baar pehle 2 ke saath aur ek baar doosre ke saath. Tree value se dono 2s ko alag nahi bata sakta, par unhe alag items maanta hai.

To hum **tree ki shakal badalte hain**. Har call ab "item `i` lo ya nahi?" nahi poochhti. Wo poochhti hai: **`cur` me agla item kaunsa aayega?** Call `build(start, left)` `i` ko `start` se `n − 1` tak loop karti hai, `a[i]` ko agla item bana kar try karti hai, aur `build(i + 1, left − a[i])` par recurse karti hai. Is tree ka har node badhte kram ki ek list hai, aur uske children uske baad ek aur item jodte hain.

Ab wo niyam jo repeats khatam karta hai. **Ek** loop ke andar saare choices `cur` ki **ek hi position** bharte hain. Agar `a[i] == a[i − 1]` aur dono isi loop ke choices hain, to yahan `a[i]` chunna sirf wahi bundles bana sakta hai jo yahan `a[i − 1]` chunna bhi banata hai: `a[i − 1]` ke baad `i` se aage ke items ab bhi allowed hain, aur unme `a[i]` ke baad aane waala sab kuch shaamil hai. To barabar daamon ki run me sirf **pehle** ko is position par try karne dete hain:

```python
if i > start and a[i] == a[i - 1]:
    continue
```

`i > start` kyun aur `i > 0` kyun nahi? `i == start` par item `a[i]` is loop ka **pehla** choice hai. Agar `a[start] == a[start − 1]` ho bhi, to `a[start − 1]` is loop ka choice **nahi** hai: wo wahi item hai jo humne ek level upar `cur` me daala. Ab `a[start]` lena matlab "same daam ki ek aur copy lo", aur isi tarah `1 1 3` aur `2 2` bante hain. Test `i > start` kehta hai "**isi level** par repeat skip karo", aur **ek level neeche** ke repeat ko jaane deta hai.

Ab **break**. Daam sorted hain. Agar `a[i] > left`, to `j > i` waala har `a[j]` kam se kam `a[i]` hai, to wo bhi zyada bada hai. Is loop me try karne ko kuch nahi bacha:

```python
if a[i] > left:
    break
```

Ye `break` hai, `continue` nahi. `continue` bhi sahi hota, par wo aise daam check karta rehta jo kabhi fit nahi ho sakte.

Ye raha poora function, plan ke chaar hisson ke saath:

- **Vaada.** `build(start, left)` `cur` ko `start` se aage ke items se poora karne ka har alag tareeka save karta hai jiska jod `left` ho.
- **Base case.** `left == 0`: `cur` ek bundle hai. Save karo aur lautao. (Hum yahan rukte hain: aur items total ko bada kar denge.)
- **Bharosa.** Har allowed agle item `a[i]` ke liye: use push karo, bharosa rakho ki `build(i + 1, left − a[i])` `cur + a[i]` se shuru hone waale saare bundles poore kar dega, phir use pop karo.
- **Skip aur stop.** Isi level par barabar daam skip karo. Pehle zyada bade daam par break karo.

```python
def build_bundles(a, start, left, cur, out):
    if left == 0:
        out.append(" ".join(map(str, cur)))
        return
    for i in range(start, len(a)):
        if i > start and a[i] == a[i - 1]:
            continue
        if a[i] > left:
            break
        cur.append(a[i])
        build_bundles(a, i + 1, left - a[i], cur, out)
        cur.pop()
```

Lines pehle se **dictionary order** me kyun hain? Har level par loop agla daam badhte kram me try karta hai, aur skip in daamon ko **strictly** badhta bana deta hai. To jis bundle ka agla daam chhota hai wo har us bundle se pehle poora hota hai jiska agla daam bada hai. Yahi dictionary order ka niyam hai, position-position lagaya hua. Ek aur baat: koi bundle kabhi doosre ki shuruaat nahi hota, kyunki daam positive hain aur dono ka total same `k` hai. To "chhota pehle" kabhi aata hi nahi. Hume output kabhi sort nahi karna padta.

Har alag bundle **kam se kam ek baar** kyun aata hai? Koi bhi bundle lo, badhte kram me likha, jaise `1 1 1 2 3 5` me se `1 1 3`. Use **sabse left** copies se banao: pehla 1 index 0, doosra 1 index 1, 3 index 4. Har level par jo index chahiye wo ya to khud `start` hai, ya `start` ke baad apni run ka pehla index. Dono kabhi skip nahi hote. Aur raaste me koi daam `left` se bada nahi, kyunki bundle ka baaki hissa abhi fit hona hai. To raasta maujood hai, aur bundle save hota hai.

Pehle sample par haath se chalaate hain, sorted `a = 1 2 2 3`, `k = 5`, `build(0, 5)` aur `cur = []` se shuru. Ye raha poora tree jo ye dekhta hai:

```text
build(0, 5)  cur = []
├── i=0, a=1: build(1, 4)  cur = [1]
│   ├── i=1, a=2: build(2, 2)  cur = [1, 2]
│   │   ├── i=2, a=2: build(3, 0)  cur = [1, 2, 2]   left 0: save "1 2 2"
│   │   └── i=3, a=3 > 2: break
│   ├── i=2, a=2 == a[1], i > start: skip
│   └── i=3, a=3: build(4, 1)  cur = [1, 3]    loop is empty
├── i=1, a=2: build(2, 3)  cur = [2]
│   ├── i=2, a=2: build(3, 1)  cur = [2, 2]
│   │   └── i=3, a=3 > 1: break
│   └── i=3, a=3: build(4, 0)  cur = [2, 3]    left 0: save "2 3"
├── i=2, a=2 == a[1], i > start: skip
└── i=3, a=3: build(4, 2)  cur = [3]    loop is empty
```

Ab zaroori frames, ek-ek step:

1. `build(0, 5)` `i = 0` try karta hai: 1 push karke `build(1, 4)` call karta hai.
2. `build(1, 4)` `i = 1` try karta hai: 2 push karke `build(2, 2)` call karta hai.
3. `build(2, 2)` `i = 2` try karta hai. Yahan `i == start`, to doosra 2 skip **nahi** hota. Wo 2 push karke `build(3, 0)` call karta hai.
4. `build(3, 0)`: `left == 0`. `1 2 2` save karo. Lautao. Caller pop karta hai, to `cur = [1, 2]`.
5. Wapas `build(2, 2)` me: `i = 3`, aur `3 > 2`. Break. Lautao. Pop, `cur = [1]`.
6. Wapas `build(1, 4)` me: `i = 2`. Ab `i > start = 1` aur `a[2] == a[1]`. Skip. Bundles "1 aur doosra 2 aur aage" wahi hain jo "1 aur pehla 2 aur aage", jinhe step 2 pehle hi dekh chuka.
7. `build(1, 4)` `i = 3` try karta hai: `cur = [1, 3]` ke saath `build(4, 1)` ke paas koi item nahi bacha. Lautao.
8. `build(0, 5)` `i = 1` try karta hai: `cur = [2]`, `build(2, 3)`. Ye doosra 2 try karta hai (`build(3, 1)`, jahan 3 bahut bada hai, break), phir 3: `build(4, 0)` `2 3` save karta hai.
9. `build(0, 5)` `i = 2` par pahunchta hai: top level par repeat. Skip.
10. `build(0, 5)` `i = 3` try karta hai: `cur = [3]`, kuch fit nahi hota. Khatam.

Output `1 2 2`, `2 3`, aur ginti 2 hai. Search ne **9 calls** kin. 4 items par pick / not-pick `2^5 − 1 = 31` calls karta hai aur `2 3` ko do baar save karta.

> **Note:** Step 3 aur step 6 ko saath dekho. Dono ek 2 ke theek baad doosra 2 dekhte hain. Step 3 me pehla 2 **`cur` me hai** (ek level upar chuna gaya), to doosra 2 ek nayi copy hai aur allowed hona chahiye. Step 6 me pehla 2 **isi loop ka doosra choice** tha, to doosra 2 repeat hai aur skip hona chahiye. `i > start` theek yahi fark hai.

Doosre sample ke liye, sorted `1 1 1 2 3 5` aur `k = 5`, wahi niyam `1 1 1 2`, phir `1 1 3`, phir `2 3`, phir `5` dete hain. Dekho skips kahan hote hain: top level par doosra aur teesra 1 skip hote hain, kyunki pehla 1 wo position try kar chuka. Par ek level neeche, `build(1, 4)` ke andar, doosra 1 `a[start]` hai aur allowed hai; isi tarah `1 1 …` bundles shuru hote hain.

Teesra example bhi check karte hain, chhe 2s aur `k = 6`, kyunki ye dikhata hai ki skip kitna kaam bachata hai:

```text
build(0, 6)  i=0: push 2
  build(1, 4)  i=1: push 2
    build(2, 2)  i=2: push 2
      build(3, 0)  left 0: save "2 2 2"
    build(2, 2)  i=3, 4, 5: equal to a[i - 1], skip
  build(1, 4)  i=2, 3, 4, 5: skip
build(0, 6)  i=1, 2, 3, 4, 5: skip
```

Sirf **4 calls**, aur ek line `2 2 2`. Chhe items par pick / not-pick `2^7 − 1 = 127` calls karta hai aur bundle tak 20 baar pahunchta hai. Har level sirf apna pehla 2 rakhta hai. Ek level ke pehle 2 ke andar, agla level phir sirf apna pehla 2 rakhta hai. To search seedhe ek raaste neeche chalti hai: ek 2, do 2s, teen 2s, aur teesra bundle poora kar deta hai.

Aam taur par loop form kitni calls karta hai? Badhte kram ki har alag list ke liye ek call jo wo bana sakta hai, matlab **ginti** ke har choice ke liye ek call: har daam ki kitni copies lo. Agar koi daam `c` baar aata hai, to uske liye `c + 1` choices hain. Chhe barabar items ke liye ye sirf 7 lists hain (zero se chhe 2s tak), aur `left == 0` par rukna ise 4 kar deta hai. 18 alag daamon ke liye ye `2^18` tak ho sakta hai, subsets jitna, kyunki tab hatane ko koi repeat hi nahi.

Skip ko dekhne ka ek aur tareeka. Barabar daamon ki run `2 2 2` ko ek chhoti seedhi socho. Search pehli seedhi par chadh sakti hai, phir doosri, phir teesri, hamesha kram se. Wo zameen se seedhe doosri seedhi par kabhi nahi kood sakti. "Zameen se doosri seedhi par koodna" bilkul `a[i]` chunna hai jab `a[i − 1]` isi loop ka doosra choice tha.

Ab kuch galat raaste jo dekhne layak hain.

**Galat raasta 1: koi skip nahi.** Function sort aur break karta hai, par `i > start` check nahi hai. Doosre sample ke liye ye `1 1 3` teen baar print karta hai: 1s ki har jodi ke liye ek baar jo wo chun sakta hai. Ginti 4 ki jagah 6 ho jaati hai. **Seekh: sirf sort karna repeats nahi hatata. Wo bas unhe paas-paas rakhta hai, taaki ek check unhe hata sake.**

**Galat raasta 2: `i > 0` se skip.**

```cpp
if (i > 0 && a[i] == a[i - 1]) continue;
```

Ye saaf dikhta hai, aur repeats rokta bhi hai. Par ye `build(1, 4)` me doosre 1 ko bhi skip kar deta hai, jahan wo apne loop ka pehla choice hai. To koi bundle kabhi ek daam do baar use nahi kar sakta. Doosre sample ke liye ye sirf `2 3` aur `5` print karta hai, aur pehle ke liye `1 2 2` kho deta hai. **Seekh: duplicate sirf ek loop ke choices ke beech duplicate hai. `start` se compare karo, 0 se nahi.**

**Galat raasta 3: sort bhool jaana.** Skip `a[i]` ko uske padosi `a[i − 1]` se compare karta hai. Sort ke bina barabar daam padosi nahi hote, to skip unhe chook jaata hai, aur same bundle `2 1` aur `1 2` dono ki tarah nikal sakta hai. Break bhi galat ho jaata hai: beech ka ek bada daam loop ko uske baad ke chhote daamon se pehle rok deta hai. **Seekh: skip aur break dono sort par tike hain. Pehle sort karo, hamesha.**

**Galat raasta 4: ek step pehle break.**

```python
if a[i] >= left:
    break
```

Ye safe lagta hai: "agar daam sab kuch khatam kar de, to ruko". Par `left` ke barabar daam hi wo item hai jo bundle **poora** karta hai. `>=` ke saath har bundle ka aakhri item mana ho jaata hai, to kabhi kuch save nahi hota aur jawab hamesha `0` hai. **Seekh: shabdon me bolo ki break ka matlab kya hai: "ye daam fit nahi hota". Daam tab fit hota hai jab wo zyada se zyada `left` ho.**

## Code likho

Agar examples aur plan ho gaye, to ye hissa aasaan hai. Likhne se pehle kuch sanity checks:

- Kya pehli call se pehle hum daam **sort** karte hain? Haan.
- Kya base case `left == 0` hai, aur kya wo save karke turant **lautata** hai? Haan.
- Kya skip `i > start && a[i] == a[i − 1]` hai, `start` ke saath, 0 nahi? Haan.
- Kya `a[i] > left` (strictly bada) par `break` hai? Haan.
- Recursive call ke baad kya hum `a[i]` **pop** karte hain? Haan, har push ka pop hai.
- Kya hum `i + 1` ke saath recurse karte hain, `start + 1` nahi? Haan: agla item abhi liye gaye item ke **baad** aata hai.
- Kya hum ginti `0` hone par bhi print karte hain? Haan, tab wahi akeli line hai.

Kuch language notes. C++ me `cur` aur `out` reference se jaate hain (`vector<int>&`, `vector<string>&`), to poori search ek hi `cur` share karti hai; hum `cur` ko line me tabhi badalte hain jab bundle mile. Java me `cur` ek `ArrayList<Integer>` hai, `cur.remove(cur.size() - 1)` se pop hota hai, aur bundles seedhe ek `StringBuilder` me jaate hain, aakhri line ke liye ek counter ke saath. Agar Java me bundles lists ki tarah jama karo, to `new ArrayList<>(cur)` jodna zaroori hai, ek copy: khud `cur` jodna baar-baar wahi list rakhta hai, aur aakhir me har save kiya "bundle" khaali list hota hai. C me `cur` ek array hai aur uski lambai `len` neeche bheji jaati hai, to call lautne par "pop" apne aap ho jaata hai. Python aur JavaScript me `cur` ek list hai, `append` / `push` aur `pop` ke saath.

[[code-tabs]]

Dekho ye hissa kitna chhota hai. Asli kaam sochne me tha.

## Jaancho aur seekho

Chalo pehle sample par code ko step by step dekhte hain: `left = 0` par saves, isi level par barabar daam ka skip, aur daam zyada mehnga hone par break.

[[visual:gift-bundles-dry-run]]

### Time complexity kya hai?

Naye tree ki har call badhte kram ka ek alag chhota bundle hai jiska total zyada se zyada `k` hai. Ye zyada se zyada utne hain jitne subsets, `2^n`, aur repeat daamon ke saath bahut kam: chhe barabar items sirf 7 alag lists dete hain, 64 nahi. Har call zyada se zyada `n` items par loop karti hai aur save par zyada se zyada `n` daam likhti hai. To worst case me Time complexity `O(2^n · n)` hai, `n = 18` ke liye lagbhag 4.7 million steps, plus sort, `O(n log n)`. Skip aur break aam taur par ise bahut kam kar dete hain.

### Space complexity kya hai?

Stack zyada se zyada `n + 1` frames gehra hai, aur `cur` me zyada se zyada `n` daam: `O(n)`. Output khud 5000 lines tak hai. Brute force ke ulat, hum saare bundles ka koi set nahi rakhte; har bundle ek baar likha jaata hai, jab wo milta hai.

### Dilchasp observations

- **Loop form** aur **pick / not-pick form** same subsets dete hain, par unke trees ki shakal alag hai. Loop form me har node ek sambhavit jawab hai, aur node ke children "agla item" hain. Yahi shakal duplicate niyam ko ek line ka check banati hai.
- Niyam "har daam ki sabse left copies lo" hi wajah hai ki skip kaam karta hai. Har alag bundle ko banane ka theek ek sabse left tareeka hai, aur skip baaki har tareeka phenk deta hai.
- Dictionary order **muft me** milta hai: sorted input, badhta loop, aur koi line doosri ki shuruaat nahi.
- Is samasya me, `n ≤ 18` ke saath, brute force bhi tez hai. Test data **sahi hone** ke baare me hai: repeats, khoye bundles aur kram. Bade inputs par, jaise chhote daamon ke 40 items, skip aur break hi search ko tez rakhte hain, kyunki brute force ko `2^40` sets chahiye honge.
- Ginti bas lines ki ginti hai. Agar sirf ginti maangi jaati, to bhi skip chahiye hota, kyunki hum **alag** bundles ginte hain.

### Aam galtiyan

- Same bundle ek se zyada baar print karna (skip nahi).
- `i > start` ki jagah `i > 0` likhna aur repeat daam waale bundles kho dena.
- Pehle sort kiye bina skip karna.
- Bade daam par `break` ki jagah `continue`: sahi, par dheema.
- Break me `a[i] >= left`: har bundle kho jaata hai.
- `i + 1` ki jagah `start + 1` ke saath recurse karna: ek item do baar use ho sakta hai, ya items galat kram me try hote hain.
- Java me `new ArrayList<>(cur)` ki jagah khud `cur` save karna.
- Lines ko text ki tarah compare karna, taaki `10 20`, `9 21` se pehle aa jaaye.
- Ginti ki line bhool jaana, ya koi bundle na hone par `0` print na karna.

### Hamare tests kaunse edge cases check karte hain

Ek item jo bundle hai ya bahut mehnga hai; do barabar items jo milkar `k` banate hain; 50 ke 18 barabar daam aur `k = 900` (saare items ka ek bundle); 1 ke 18 barabar daam aur `k = 1`; saare daam barabar aur `k` unka multiple; bahut repeats ke saath shuffled input; do bade groups me daam, jaise chaar 3s aur chaar 4s; ghatta hua input; `k` har daam se kam; 18 alag daamon ke saath koi bundle nahi (tree ka zyada hissa dekha jaata hai); `k` total ke barabar; aur 18 daam `1 … 18` aur `k = 85`, is samasya ke kisi bhi input ke sabse zyada bundles, 4441 lines.

### Interview follow-ups

- "Har daam **kitni bhi baar** use ho sakta hai." Tab `i + 1` ki jagah `i` ke saath recurse karo, aur input ke repeats maayne nahi rakhte: pehle unhe hata do.
- "`n = 100` aur chhote `k` ke liye sirf alag bundles ki **ginti** print karo." Tab list banana bahut dheema hai; ginne ka ek method (dynamic programming) tum baad me seekhoge.
- "Saare alag subsets print karo, **kisi bhi** total ke." `left` hatao, har node par `cur` save karo, skip rakho.
- "Theek `m` items ke bundles." Size ko base case me jodo, aur jab bahut kam items bachein to jaldi break karo.
- "Daam negative ho sakte hain." Tab break galat hai: baad ka negative daam total ko wapas neeche la sakta hai. Sort ke baad skip phir bhi kaam karta hai.

**Reflection ek naye idea ko purane se jodta hai: sorted array se repeats hatana matlab "element tabhi rakho jab wo apne pichhle se alag ho"; yahan wahi check recursion ke har loop ke andar chalta hai, to ye repeat numbers nahi, repeat bundles hatata hai.**
