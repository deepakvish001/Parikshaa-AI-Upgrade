## Samasya

**Canteen ke menu me 25 tak items hain jinke daam repeat hote hain. Har alag order (har item zyada se zyada ek baar) print karo jiske daamon ka jod theek `k` ho, har ek uske sorted daamon ki tarah, lines dictionary order me, aur phir ginti. Ise ek recursive function `buildOrders(a, start, left, cur, out)` se likho jo ek hi daam-list kabhi do baar nahi banata.**

```text
Input        Output
5 6          1 2 3
3 1 3 2 1    3 3
             2
```

Sort karne par daam `1 1 2 3 3` hain. Do orders ka total 6 hai: `1 2 3` aur `3 3`. Order `1 2 3` dono 1s me se kisi se bhi aur dono 3s me se kisi se bhi ban sakta hai, kul chaar tareeke, par wo ek order hai, to ek baar print hota hai.

## Samasya samjho

Seedhe code par mat koodo. Agar hum pehle samasya ko ek system se samajh lein, to baad me galtiyan kam hoti hain.

> **Note:** Interview me "do jawab kab same hain?" ke baad poochho "`n` kitna bada hai?". Yahan `n = 25` khatre ka nishaan hai: `2^25` lagbhag 33.5 million hai, aur items ka har set dekhne waali search Python me bahut dheemi hai aur har jagah fizool.

Statement ko uske **key parts** me todte hain:

- Har **item** **zyada se zyada ek baar** use hota hai. Daam **repeat** ho sakte hain.
- Order ke daamon ka jod **theek** `k` hai.
- Do orders **same** hain agar unki **daamon ki list** same hai: har alag order **ek baar** print karo.
- Har line sorted hai, aur lines **dictionary order** me hain, daamon ko **numbers ki tarah** compare karke.
- Aakhri line **ginti** hai; koi order na ho to output sirf `0` hai.
- Tests do numbers ka **vaada** karte hain: total `k` waale zyada se zyada 5000 orders, aur total zyada se zyada `k` waali zyada se zyada 100000 alag daam-lists.

Koi bhi logic se pehle, us function ka dhaancha likhte hain jise hum bharenge:

```cpp
void buildOrders(const vector<int>& a, int start, int left, vector<int>& cur, vector<string>& out) {
    // base case: left == 0, cur is an order: save it
    // loop i from start: which item comes next in cur?
    //   skip a price equal to the one before it in this same loop
    //   stop when a[i] is more than left
    //   push a[i], recurse with i + 1 and left - a[i], pop
}
```

Abhi har line nahi pata. Par iska vaada pata hai: "**`cur` ko `start` se aage ke items se poora karne ka har alag tareeka save karo, taaki unke daamon ka jod `left` ho.**" Pehli call `buildOrders(a, 0, k, [], out)` hai.

### Input ke baare me sawaal

- Kya daam repeat ho sakte hain? **Haan**, bahut: sirf 100 sambhav daam hain aur 25 tak items.
- Kya daam sorted hain? **Nahi.** Hum unhe sort karte hain.
- Kya `k` saare items ke total se zyada ho sakta hai? **Haan.** Tab jawab `0` hai.
- Kya ek item poora order ho sakta hai? **Haan**, agar uska daam `k` hai.
- Doosre vaade ka matlab kya hai? Ye **daam-lists** ginta hai, jaise `1 1 3`, items ke sets nahi. Daam 1 ke 25 items aur `k = 12` ke saath, total zyada se zyada 12 waali sirf 13 daam-lists hain (`[]`, `1`, `1 1`, …), par items ke lakhon sets.

### Output ke baare me sawaal

- Kya barabar orders ek baar print hote hain? **Haan.**
- Kya `9 21`, `10 20` se pehle hai? **Haan**: numbers ki tarah 9 < 10.
- Kya zero orders ho sakte hain? **Haan**: tab sirf `0` print karo.
- Kya khaali order kabhi print hota hai? **Nahi**: `k ≥ 1`.

Ab hum input aur output samajh gaye. Chalo hal dhoondhte hain.

## Hal tak pahuncho

Pehle kuch examples dekhte hain. Har ek ke orders haath se likho, aur ye bhi gino ki ek search kitna kaam karegi.

```text
a = 3 1 3 2 1, k = 6   ->  sorted 1 1 2 3 3   ->  1 2 3 / 3 3 / count 2
```

**Kyun ye example?** Ye pehla sample hai. Order `1 2 3` chaar tareekon se ban sakta hai (do 1s guna do 3s), aur `3 3` ek tareeke se. Laaparwaah search `1 2 3` chaar baar dhoondhti hai.

```text
a = 2 2 1 1 3 4, k = 5   ->  sorted 1 1 2 2 3 4   ->  1 1 3 / 1 2 2 / 1 4 / 2 3 / count 4
```

**Kyun ye example?** Repeat daam ek order ke **andar** do baar use ho sakta hai: `1 1 3` dono 1s use karta hai aur `1 2 2` dono 2s. To "barabar daam kabhi do baar mat lo" galat hoga. Hume orders ke **beech** repeats rokne hain, ek ke andar nahi.

```text
a = 1 1 1 … 1 (25 times), k = 12   ->  1 1 1 1 1 1 1 1 1 1 1 1 / count 1
```

**Kyun ye example?** Ye speed ka jaal hai. 12 items ke `C(25, 12) = 5,200,300` sets hain, sab ek hi order. Items ke sets par chalne waali search ek line print karne ke liye lakhon raaste chalti hai. Daam-lists par chalne waali 13.

Kuch observations:

- Order is se tay hota hai ki wo har daam ki **kitni copies** use karta hai. Kaunsi copies, isse farak nahi padta.
- **Sort** karne ke baad barabar daam saath-saath baithte hain, aur har order, badhte kram me likha hua, barabar daamon ke har run ki **left se** copies lekar banaya ja sakta hai. Isse har order ko banane ka theek **ek** tareeka milta hai.
- Saare daam **positive** hain, to jaise hi koi daam bache hue se zyada ho, wo aur baad ka har (bada) daam kabhi fit nahi ho sakta.
- Achhi search ka kaam un **daam-lists** ki ginti hai jahan tak wo pahunch sakti hai, **items ke sets** ki nahi. Repeats ke saath pehli ginti kaafi chhoti hai.

### Brute force

Sabse seedha idea: items ke saare `2^n` sets try karo. Total `k` waale har set ke daam sort karke tuple ko ek **set** me daalo, taaki repeats mil jaayein. Phir sort karke print karo.

```python
seen = set()
for mask in range(1 << n):
    picked = sorted(a[i] for i in range(n) if mask >> i & 1)
    if sum(picked) == k:
        seen.add(tuple(picked))
for order in sorted(seen):
    print(*order)
print(len(seen))
```

Ye sahi hai, aur `n ≤ 16` ke liye jaldi hai. Par `n = 25` ke saath loop `2^25 = 33,554,432` baar chalta hai, aur har baar 25 bits dekhta hai. Python me ye 3 seconds se bahut aage hai, tab bhi jab jawab ek akeli line ho. Aur bura ye ki kaam daam kuch bhi hon, **wahi** rehta hai: ye repeats aur break dono ko nazarandaaz karta hai. Hume aisi search chahiye jiska kaam **jawab** ke peechhe chale, `2^n` ke nahi.

### Optimal

Hum orders ek-ek item karke recursion ke **loop form** me banate hain. Call `build(start, left)` poochhti hai: **`cur` me agla item kaunsa aayega?** Ye `i` ko `start` se `n − 1` tak loop karti hai, `a[i]` try karti hai, aur `build(i + 1, left − a[i])` par recurse karti hai, to agla item hamesha abhi liye item ke **baad** aata hai. Is tree ka har node badhte kram me daamon ki ek list hai.

Bina kisi extra check ke ye tree **items ke sets** ka tree hai: 25 ones ke liye isme 12 tak items ke har set ka ek node hai, `2^24 ≈ 16.8` million nodes. Do checks ise **daam-lists** ke tree tak kaat dete hain.

**Check 1, skip.** Ek loop ke andar har choice `cur` ki **same position** bharta hai. Agar `a[i] == a[i − 1]` aur dono is loop ke choices hain, to yahan `a[i]` chunna sirf wahi orders bana sakta hai jo yahan `a[i − 1]` chunna bhi banata hai: `a[i − 1]` ke baad `i` se aage ke items abhi bhi allowed hain, aur unme `a[i]` ke baad ka sab kuch hai. To sirf kisi daam ki **pehli** copy ye position le sakti hai:

```python
if i > start and a[i] == a[i - 1]:
    continue
```

Test `i > start` hai, `i > 0` nahi. `i == start` par `a[i]` is loop ka **pehla** choice hai, chahe `a[start − 1]` ka daam same ho: wo copy yahan choice nahi, wo ek level upar ka item hai, pehle se `cur` me. Ab `a[start]` lena matlab "same daam ki ek aur copy", aur theek isi tarah `1 1 3` ko uska doosra 1 milta hai.

**Check 2, break.** Daam sorted hain. Agar `a[i] > left`, to baad ka har daam kam se kam `a[i]` hai, to uske baad kuch bhi fit nahi hota. Loop rok do:

```python
if a[i] > left:
    break
```

Ye raha poora function, plan ke chaar hisson ke saath:

- **Vaada.** `build(start, left)` `cur` ko `start` se aage ke items se poora karne ka har alag tareeka save karta hai jinka jod `left` ho.
- **Base case.** `left == 0`: `cur` ek order hai. Save karo aur return karo (aur items sirf total badhayenge).
- **Bharosa.** Har allowed agle item ke liye: use push karo, `build(i + 1, left − a[i])` par bharosa karo ki wo `cur + a[i]` se shuru hone waala har order poora karega, pop karo.
- **Skip aur stop.** Same loop me barabar daam skip karo; pehle mehnge daam par break karo.

```python
def build_orders(a, start, left, cur, out):
    if left == 0:
        out.append(" ".join(map(str, cur)))
        return
    for i in range(start, len(a)):
        if i > start and a[i] == a[i - 1]:
            continue
        if a[i] > left:
            break
        cur.append(a[i])
        build_orders(a, i + 1, left - a[i], cur, out)
        cur.pop()
```

Har alag order **theek ek baar** kyun aata hai? Badhte kram me koi bhi order lo, jaise `1 1 2 3 3` se `1 2 3`. Ise **sabse left** copies se banao: index 0 ka 1, index 2 ka 2, index 3 ka 3. Har level par jo index chahiye wo ya to khud `start` hai ya `start` ke baad uske run ka pehla index, to wo kabhi skip nahi hota; aur raaste me koi daam `left` se zyada nahi, kyunki order ka baaki hissa abhi fit hona hai. To raasta maujood hai. Ise banane ka koi aur tareeka kisi loop me aisi copy use karega jo apne run ki **pehli** nahi, aur skip theek unhe hi hatata hai. To ek raasta hai, kabhi do nahi.

Lines bina aakhri sort ke **dictionary order** me kyun hain? Har loop me try hone waale daam strictly badhte hain (skip barabar waale hatata hai), to is position me chhote daam waala har order bade daam waale kisi bhi order se pehle poora hota hai. Ek order kabhi doosre ki shuruaat nahi hota, kyunki dono ka total same hai aur daam positive hain. To output position dar position sorted hai: yahi dictionary order hai.

**Kitna kaam hai?** Is search ki har call total zyada se zyada `k` waali ek **alag daam-list** hai: alag skip ki wajah se (har daam-list ka ek raasta), aur zyada se zyada `k` break ki wajah se (hum call me tabhi ghuste hain jab `a[i] ≤ left`). To calls ki ginti zyada se zyada `L` hai, total zyada se zyada `k` waali alag daam-lists ki ginti. Yahi statement ka doosra vaada hai: `L ≤ 100000`. 25 ones aur `k = 12` ke liye `L = 13`. Brute force ke `2^25` se milao. Skip aur break ke maayne rakhne ki asli wajah yahi hai: wo "items ke saare sets" ko "saari daam-lists jo abhi fit ho sakti hain" me badal dete hain.

Chalo pehle sample par haath se chalate hain, sorted `a = 1 1 2 3 3`, `k = 6`. Ye rahi har call jo ye karta hai:

```text
build(0, 6)  cur = []
├── i=0, a=1: build(1, 5)  cur = [1]
│   ├── i=1, a=1: build(2, 4)  cur = [1, 1]
│   │   ├── i=2, a=2: build(3, 2)  cur = [1, 1, 2]
│   │   │   └── i=3, a=3 > 2: break
│   │   ├── i=3, a=3: build(4, 1)  cur = [1, 1, 3]
│   │   │   └── i=4, a=3 > 1: break
│   │   └── i=4, a=3 == a[3], i > start: skip
│   ├── i=2, a=2: build(3, 3)  cur = [1, 2]
│   │   ├── i=3, a=3: build(4, 0)  cur = [1, 2, 3]   left 0: save "1 2 3"
│   │   └── i=4, a=3 == a[3], i > start: skip
│   ├── i=3, a=3: build(4, 2)  cur = [1, 3]
│   │   └── i=4, a=3 > 2: break
│   └── i=4, a=3 == a[3], i > start: skip
├── i=1, a=1 == a[0], i > start: skip
├── i=2, a=2: build(3, 4)  cur = [2]
│   ├── i=3, a=3: build(4, 1)  cur = [2, 3]
│   │   └── i=4, a=3 > 1: break
│   └── i=4, a=3 == a[3], i > start: skip
├── i=3, a=3: build(4, 3)  cur = [3]
│   └── i=4, a=3: build(5, 0)  cur = [3, 3]   left 0: save "3 3"
└── i=4, a=3 == a[3], i > start: skip
```

Ab khaas frames kadam dar kadam:

1. `build(0, 6)` pehla 1 leta hai aur `build(1, 5)` call karta hai.
2. `build(1, 5)` `i = 1 = start` par hai. Doosra 1 `a[0]` ke barabar hai, par `a[0]` `cur` me hai, is loop ka choice nahi, to ye **allowed** hai: `cur = [1, 1]` ke saath `build(2, 4)`.
3. `build(2, 4)` 2 try karta hai, 2 bachta hai; wahan 3 mehnga hai: **break**. Ye pehla 3 try karta hai, 1 bachta hai; phir break. Doosra 3 pehle 3 ke barabar hai, jo isi loop ka choice hai: **skip**.
4. `build(1, 5)` me wapas, ye 2 try karta hai: `build(3, 3)`, jo pehla 3 leta hai aur `left = 0` tak pahunchta hai: `1 2 3` **save**. Doosra 3 skip hota hai.
5. `build(1, 5)` pehla 3 try karta hai (`[1, 3]`, 2 bacha, agla 3 mehnga) aur doosra skip karta hai.
6. Upar wapas, `i = 1`: doosra 1 **isi** loop ke ek choice ka repeat hai. **Skip**: jo kuch ye bana sakta tha, `build(1, …)` pehle hi bana chuka.
7. Upar waala 2 try karta hai (`[2, 3]` 1 chhodta hai, break), phir pehla 3: `build(4, 3)` doosre 3 ko `a[start]` ki tarah leta hai aur 0 tak pahunchta hai: `3 3` **save**. Aakhir me upar waala doosra 3 skip karta hai.

Output `1 2 3`, `3 3` hai, aur ginti 2. Search ne **12 calls** kiye, total zyada se zyada 6 waali 12 alag daam-lists ke liye. Brute force `2^5 = 32` sets dekhta hai, aur bina skip ki search 23 calls karti hai aur `1 2 3` chaar baar dhoondhti hai.

> **Note:** Step 2 aur step 6 ko milao. Dono doosra 1 dekhte hain. Step 2 me pehla 1 **`cur` me** hai, to doosra 1 nayi copy hai aur use ijaazat milni chahiye. Step 6 me pehla 1 **isi loop ka ek aur choice** tha, to doosra 1 sirf uska subtree dohrayega. `i > start` theek yahi farak hai.

Doosre sample ke liye, sorted `1 1 2 2 3 4` aur `k = 5`, wahi niyam `1 1 3`, `1 2 2`, `1 4` aur `2 3` dete hain. Dekho skips kahan chalte hain. Upar doosra 1 aur doosra 2 skip hote hain, kyunki pehli copy wo position le chuki. Ek level neeche, `build(1, 4)` ke andar (pehle 1 ke baad), doosra 1 `a[start]` hai aur allowed hai: isi tarah `1 1 3` shuru hota hai. `build(3, 2)` ke andar (`1 2` ke baad), doosra 2 phir `a[start]` hai, aur `1 2 2` poora karta hai. Order ke andar har repeat daam isi tarah aata hai: apne judwe ke theek baad waale loop ke **pehle** choice ki tarah.

Kya hum pehle sample ke liye vaade ka number `L` haath se check kar sakte hain? Search jin daam-lists me ghusi, total zyada se zyada 6 waali, unhe likho: `[]`, `1`, `1 1`, `1 1 2`, `1 1 3`, `1 2`, `1 2 3`, `1 3`, `2`, `2 3`, `3`, `3 3`. Ye 12 hain, aur search ne theek 12 calls kiye. Jin lists me wo kabhi nahi ghusi, jaise `2 3 3` (total 8) ya `1 1 2 3` (total 7), unhe call hone se pehle hi break kaat deta hai. To break **total** ko simit karta hai, aur skip har list ko **ek baar** aane deta hai; dono milkar "calls = `L`" sach banate hain.

Ab speed ke jaal ko naapte hain, daam 1 ke 25 items aur `k = 12`:

```text
with the skip:     build(0,12) -> build(1,11) -> build(2,10) -> ... -> build(12,0)   13 calls
                   every other 1 in every loop is skipped at once
without the skip:  one call for every set of at most 12 of the 25 items
                   C(25,0) + C(25,1) + ... + C(25,12) = 2^24 = 16,777,216 calls
```

Skip ke saath har level sirf apna pehla 1 rakhta hai, to search seedha ek raaste par neeche chalti hai. Uske bina Python ko sirf calls karne me kai seconds lagte hain, aur phir ek order ki lakhon copies phenkne ke liye ek set. Hamare anti tests theek aise hi bane hain.

Ab kuch galat mod jo dekhne layak hain.

**Galat mod 1: items ka har set try karna.** Ye brute force hai. Sahi hai, par daam kuch bhi hon, `2^25` sets Python ke liye bahut zyada hain. **Sabak: jab `n` 25 ya zyada ho, search ko poori branches kaatni chahiye; har set dekhna sirf lagbhag 20 tak ke `n` ke liye hai.**

**Galat mod 2: skip nahi, aur safaai ke liye ek set.** Skip ke bina program repeats print karta hai, aur koi use orders ko ek set me ikattha karke aur aakhir me sort karke "theek" karta hai. Output ab sahi hai, par kaam abhi bhi **items ke sets** ki ginti hai: 25 ones ke liye 16.8 million calls. **Sabak: repeats banane ke baad hatana bahut der hai; skip unhe banne se hi rokta hai.**

**Galat mod 3: `start + 1` ke saath recurse karna.**

```java
buildOrders(a, start + 1, left - a[i], cur, out);
```

Ye `i + 1` jaisa hi dikhta hai, par iska matlab hai "agla item `start` ke theek baad se aa sakta hai", na ki "abhi liye item ke baad". `i > start` ke saath `a[i]` lene ke baad, agla level khud `a[i]` dobara, ya usse pehle ka item chun sakta hai. Items do baar use hote hain aur orders unsorted aur repeat hokar aate hain. **Sabak: agla item abhi liye item ke baad aana chahiye: `i + 1`.**

**Galat mod 4: pop bhool jaana.** Call se pehle ke push ke baad koi pop nahi. Item `cur` me reh jaata hai, to agli branch galat list se shuru hoti hai, aur baad ka har order extra daam saath le jaata hai. **Sabak: har push ko uska pop chahiye. Unhe jodi ki tarah likho, beech me kuch bhi likhne se pehle.**

## Code likho

Agar examples aur plan ho gaye, to ye hissa aasaan hai. Likhne se pehle kuch sanity checks:

- Kya pehli call se pehle daam **sort** karte hain? Haan.
- Kya base case `left == 0` hai, aur kya save ke baad **return** karta hai? Haan.
- Kya skip `i > start && a[i] == a[i − 1]` hai? Haan, `start` ke saath, 0 nahi.
- Kya `a[i] > left` par `break` hai, `continue` nahi? Haan.
- Kya hum `i + 1` ke saath recurse karte hain? Haan.
- Kya har push ka pop hai? Haan.
- Kya hum ginti print karte hain, `0` hone par bhi? Haan.

Kuch language notes. C++ me `cur` aur `out` reference se jaate hain, to poori search ek `cur` share karti hai; hum use text line me tabhi badalte hain jab order mile. Java me `cur` ek `ArrayList<Integer>` hai, `cur.remove(cur.size() - 1)` se pop hota hai (index waala roop, object waala nahi), aur har order seedha ek `StringBuilder` me jaata hai, aakhri line ke liye ek counter ke saath. C me `cur` ek array hai jiski lambai `len` neeche jaati hai, to call return hote hi "pop" apne aap hota hai; `stdout` ko bada buffer milta hai kyunki 5000 lines ho sakti hain. Python aur JavaScript me `cur` ek list hai `append` / `push` aur `pop` ke saath.

[[code-tabs]]

Dekho ye hissa kitna chhota hai. Asli kaam sochne me tha.

## Jaancho aur seekho

Chalo pehle sample par code ko kadam dar kadam dekhte hain: `left = 0` par saves, same loop me barabar daam ke skips, aur mehnge daam par breaks.

[[visual:order-totals-dry-run]]

### Time complexity kya hai?

Search total zyada se zyada `k` waali har alag daam-list ke liye ek call karti hai; us ginti ko `L` kaho. Har call zyada se zyada `n` items par loop karti hai aur, save karte waqt, zyada se zyada `n` daam likhti hai. To time complexity `O(L · n)` hai, plus sort ke liye `O(n log n)`. Tests `L ≤ 100000` rakhte hain, to ye zyada se zyada kuch million kadam hai. Brute force daam kuch bhi hon `O(2^n · n)` hai: `n = 25` ke liye lagbhag `8 · 10^8` kadam.

### Space complexity kya hai?

Stack zyada se zyada `n + 1 = 26` frames gehra hai, aur `cur` me zyada se zyada `n` daam: `O(n)`. Output 5000 lines tak hai. Hum saare orders ka koi set nahi rakhte.

### Dilchasp observations

- Skip **items ke sets** ke tree ko **daam-lists** ke tree me badalta hai. Bahut repeats ke saath doosra bahut chhota hai: 25 barabar items kul 26 daam-lists dete hain, `2^25` sets ke muqable.
- Break sirf isliye madad karta hai kyunki daam sorted aur positive hain. Negative daamon ke saath ye galat hota.
- Vaada "total zyada se zyada `k` waali zyada se zyada 100000 daam-lists" theek hamari search ke calls ki ginti hai, to "ye search kaafi tez hai" kehne ka yahi sahi tareeka hai. Test banane waale ne ise ek chhoti ginti table se nikaala; is tarah ki ginti (dynamic programming) tum course me aage seekhoge.
- Jab saare 25 daam alag hon, skip kabhi nahi chalta aur sirf break madad karta hai. Isliye alag daamon waale tests chhota `k` use karte hain: warna achhi search bhi dheemi hoti, kyunki jawab khud bahut bada hota.
- Dictionary order muft milta hai: sorted input, badhta loop, aur koi order doosre ki shuruaat nahi.
- Is skip ko is chapter ke pehle aaye repeat letters waali **arrangements** ke skip se milao. Wahan loop hamesha 0 se shuru hota hai, to compare karne ke liye koi `start` nahi, aur niyam iski jagah `used[i − 1]` poochhta hai: "kya mera judwa pehle se rakha hai?". Yahan loop `start` se shuru hota hai, aur `start` se pehle ka sab kuch ya to `cur` me hai ya hamesha ke liye skip, to `i > start` wahi sawaal saste tareeke se poochhta hai. Dono niyam ek hi baat kehte hain: barabar copies sirf left se right li ja sakti hain.
- Ek jaldi self-test: apna code `6 5 / 2 2 1 1 3 4` par aur `k = 12` ke saath 25 ones par chalao. Pehla 4 orders print kare jisme `1 1 3` pehla ho; doosra baarah 1s ki ek line aur ginti 1 print kare, turant. Agar doosra atak jaaye, to tumhara skip gayab hai ya galat jagah hai.

### Aam galtiyan

- Skip nahi: orders repeat hote hain, ya, safaai ke set ke saath, search bahut dheemi hai.
- `i > start` ki jagah `i > 0`: repeat daam waale orders, jaise `1 1 3`, kho jaate hain.
- Pehle sort na karna: skip repeats chook jaata hai aur break achhe orders phenk deta hai.
- Mehnge daam par `break` ki jagah `continue`: sahi, par dheema.
- Break me `a[i] >= left`: har order ka aakhri item mana hota hai, aur jawab hamesha 0.
- Call me `i + 1` ki jagah `start + 1`.
- Bina pop ka push.
- Lines ko text ki tarah compare karna, to `10 20`, `9 21` se pehle aa jaata hai.

### Hamare tests kaunse edge cases check karte hain

Ek item jo order hai ya bahut mehnga hai; do barabar items jo `k` banate hain; daam 1 ke 25 items `k = 1`, `k = 12`, `k = 25` ke saath; daam 100 ke 25 items `k = 2500` ke saath; saare daam barabar; repeats ke saath unsorted input; bahut copies waale do daam; ghatta input; `k` har daam se kam; `k` total ke barabar; bahut saare even daam aur odd `k` ke saath koi order nahi; total zyada se zyada `k` waali 99503 daam-lists waala input, vaade me allowed sabse zyada kaam; aur daam `1 … 25` ke saath `k = 55`, 4646 orders, kisi bhi test ki sabse zyada lines.

### Interview follow-ups

- "Har item **kitni bhi baar** order ho sakta hai." `i + 1` ki jagah `i` ke saath recurse karo, aur pehle menu se repeat daam hata do.
- "`n = 100` ke liye sirf alag orders ki **ginti** print karo." List banana bahut dheema hai; totals par ek table se gino (dynamic programming).
- "**Theek** `m` items ke orders." Size ko base case me jodo, aur jab bahut kam items bachein to jaldi ruko.
- "**Sabse kam** items waala order print karo." Ab tak ki sabse achhi lambai rakho aur jo branch pehle hi utni lambi ho use kaat do.
- "Daam negative ho sakte hain." Break ab surakshit nahi; tumhe koi aur seema chahiye, ya alag method.

**Reflection ek naye idea ko purane se jodta hai: brute force items ke sets ginta hai, achhi search daam-lists ginti hai, aur skip dono ke beech ka pul hai; jab bhi bahut items "same" hon, apni search ko un cheezon par chalao jo tum sach me print karte ho, unhe banane ke tareekon par nahi.**
