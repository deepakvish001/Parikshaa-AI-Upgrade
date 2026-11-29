## Samasya

**Ek shelf `n` packet codes ke saath shuru hoti hai. Phir `q` kaam aate hain: `I p x` `x` ko packet number `p` bana kar rakhta hai, `D p` packet number `p` hata deta hai, aur `R` shelf ulti kar deta hai. Shelf ko ek array aur ek counter `size` me rakhna hai, `insertAt`, `deleteAt` aur `reverseShelf` likhne hain, aur aakhir me shelf print karni hai.**

```text
Input          Output
4 6            2 21 8 6 5
5 8 13 21
I 2 6
D 4
I 5 34
R
D 1
I 1 2
```

Shelf aise chalti hai: `5 8 13 21` → `5 6 8 13 21` → `5 6 8 21` → `5 6 8 21 34` → `34 21 8 6 5` → `21 8 6 5` → `2 21 8 6 5`.

## Samasya samjho

Turant code par mat koodo. Agar pehle ek system se samasya samjhoge, to baad me galti kam hogi.

> **Note:** Interview me code likhne se pehle apne sawaal poochho. Simulation wali samasya me sawaal har operation ke niyamon ke baare me hote hain: jagah kahan se shuru hoti hai, siron par kya hota hai, kya cheez khaali ho sakti hai?

Chalo statement ko uske **key hisson** me todte hain:

- Hum left se right `n` **packet codes** ke saath shuru karte hain.
- **Teen tarah ke kaam** hain, aur wo kram me aate hain. Har kaam shelf par **us pal jaisi wo hai** waise chalta hai.
- Jagah **1 se** gini jaati hai. "Packet number `p`" array ke box `p - 1` me rehta hai. Ye zaroori hai: input jagah ki bhasha bolta hai, array boxes ki.
- Lambai **badalti hai**: `I` ek packet jodta hai, `D` ek hatata hai, `R` lambai waisi rakhta hai.
- Hum shelf ko khaali jagah wale **ek array** aur ek **counter `size`** me rakhte hain, jaise lesson ne insert aur delete ke liye kiya tha.
- Aakhir me hum pehle `size` boxes print karte hain. Shelf **khaali ho sakti hai**, aur tab hum ek khaali line print karte hain.

Koi logic likhne se pehle, chalo code ka dhaancha likh lete hain jise hum bharenge:

```cpp
int insertAt(vector<int>& a, int size, int p, int x) {
    // make a hole at box p - 1, put x there
    return size + 1;
}

int deleteAt(vector<int>& a, int size, int p) {
    // close the hole at box p - 1
    return size - 1;
}

void reverseShelf(vector<int>& a, int size) {
    // reverse a[0..size - 1] only
}
```

Loops abhi nahi pata. Par har function ka vaada humein pehle se pata hai: andar kya aata hai (reference se array, abhi ka `size`, jagah), kya badalta hai (`a` ke boxes), aur wapas kya aata hai (naya `size`). Bulane wale ko wo lautaya hua size **rakhna** hai, warna lambai ka badlaav kho jaata hai.

### Shelf ke baare me sawaal

- Kya ye khaali shuru ho sakti hai? **Nahi**. `n ≥ 1`.
- Isme kitne packets aa sakte hain? Zyada se zyada `n + q`, kyunki har kaam zyada se zyada ek packet jodta hai. `n, q ≤ 2000` ke saath ye **zyada se zyada 4000 boxes** hain.
- Kya do packets ka code same ho sakta hai? **Haan**. Hum jagah se kaam karte hain, codes se nahi, isliye isse kuch nahi badalta.
- Kya shelf khaali ho sakti hai? **Haan**, kaafi `D` kaamon ke baad. Aur uske baad phir bhar bhi sakti hai.

### Kaamon ke baare me sawaal

- `I` ke liye `p` kya ho sakta hai? **1 se `size + 1` tak.** `p = 1` packet ko left sire par rakhta hai; `p = size + 1` use aakhri wale ke theek baad.
- `D` ke liye `p` kya ho sakta hai? **1 se `size` tak.** Jab shelf khaali ho, tab `D` kabhi nahi aata.
- Khaali shelf ya ek packet wali shelf par `R` kya karta hai? **Kuch dikhne wala nahi**, aur hamara code wahan tootna nahi chahiye.

> **Note:** "Jagah 0 se shuru hoti hai ya 1 se?" jagah wali kisi bhi samasya me sabse zaroori sawaal hai. Yahan ye 1 se shuru hoti hai, isliye har jagah `- 1` ke saath box banti hai. Ye badlaav ek tay jagah par likho, aur har taraf `+ 1` aur `- 1` mat chhidko.

### Output ke baare me sawaal

- Codes ke saath ek line, single spaces. Agar `size = 0`, to line khaali hai par newline phir bhi print karte hain.

Ab input aur output samajh aa gaye. Chalo hal dhoondhte hain.

## Hal tak pahuncho

Pehle kuch examples dekhte hain.

```text
5 8 13 21 | I 2 6, D 4, I 5 34, R, D 1, I 1 2   ->  2 21 8 6 5
```

**Kyun ye example?** Isme teeno kaam hain, insert beech me, right sire par aur left sire par hota hai, delete beech me aur left sire par, aur lambai badalne ke baad reverse hota hai. Ye pehla sample hai, aur haath se chalane ke liye hum isi ko lenge.

```text
7 9 | D 1, R, D 1   ->  (empty line)
```

**Kyun ye example?** Shelf khaali ho jaati hai. Ye jaanchta hai ki ek packet par `R` nuksaan nahi karta aur hum ek khaali line print karte hain, na kuch bhi nahi aur na `0`.

```text
1 2 3 | I 2 7, R, D 4, R   ->  7 2 3
```

**Kyun ye example?** `R` ek baar tab aata hai jab shelf shuru se lambi hai aur ek baar tab jab wo wapas shuru ki lambai par hai. Jo reverse `size` ki jagah shuru ki lambai `n` use karta hai, wo yahan galat ho jaata hai.

Kuch observations:

- Jagah `p` par `I p x` box `p - 1` se box `size - 1` tak ke har packet ko ek box right khiskaata hai. Agar `p = size + 1`, to kuch nahi khiskta.
- `D p` box `p` se box `size - 1` tak ke har packet ko ek box left khiskaata hai. Agar `p = size`, to kuch nahi khiskta.
- `R` sirf boxes `0` se `size - 1` ko chhoota hai. Unke baad ke khaali boxes shelf ka hissa nahi.
- Har kaam zyada se zyada `size` kadam leta hai, aur `size ≤ 4000`. `2000` kaamon ke saath ye zyada se zyada `8·10^6` saadhe kadam hain. To har kaam seedha, ek-ek shift karke, kaafi tez hai. Constraints jaan-boojh kar chhote hain.

### Brute force

Sabse seedha idea: list se kaam karwao. Python list me `insert`, `pop` aur `reverse` hote hain.

```python
shelf.insert(p - 1, x)
shelf.pop(p - 1)
shelf.reverse()
```

Ye sahi hai, aur tests me jawab jaanchne ke liye hum yahi karte hain. Par ye theek wahi cheez chhupa deta hai jiska abhyaas ye samasya chahti hai: array ka size tay hota hai, aur beech me insert ya delete ka matlab hai values ko **khiskaana**. C++ ke `vector` me bhi `insert` aur `erase` hain, aur Java me `ArrayList`, par har ek andar wahi shifting karta hai. Chalo wo shifting khud likhte hain, ek baar, dhyaan se.

### Optimal

**Array aur counter.** Hum `n + q` boxes ka array banate hain, `n` codes ko boxes `0` se `n - 1` me copy karte hain, aur `size = n` rakhte hain. `size` se aage ke boxes khaali jagah hain. Unki values se fark nahi padta, kyunki hum unhe kabhi print nahi karte.

**Jagah `p` par insert.** Hume box `p - 1` par ek chhed chahiye. Lesson ka niyam: **aakhir se khiskaao**. Box `size` (pehla khaali box) ko box `size - 1` milta hai, phir box `size - 1` ko box `size - 2`, aur aise hi neeche, jab tak box `p` ko box `p - 1` na mil jaaye. Tab box `p - 1` khaali hai, aur hum wahan `x` likhte hain.

```python
def insert_at(a, size, p, x):
    for i in range(size, p - 1, -1):
        a[i] = a[i - 1]
    a[p - 1] = x
    return size + 1
```

Aakhir se kyun? Agar aage se chalte, to `a[p] = a[p - 1]` `a[p]` ko khiskaane se pehle hi mita deta, phir `a[p + 1] = a[p]` wahi value phir copy karta, aur poori poonch ek hi packet ki copies ban jaati.

**Jagah `p` par delete.** Hum box `p - 1` ka chhed band karte hain. Ab hum **aage se khiskaate hain**: box `p - 1` ko box `p` milta hai, box `p` ko box `p + 1`, jab tak box `size - 2` ko box `size - 1` na mile. Tab aakhri istemaal hua box ek purani copy hai, aur `size - 1` sabko batata hai ki wo ab shelf ka hissa nahi.

```python
def delete_at(a, size, p):
    for i in range(p - 1, size - 1):
        a[i] = a[i + 1]
    return size - 1
```

**Reverse.** Lesson ke do pointers, par **abhi ke** `size` ke saath: `left = 0`, `right = size - 1`, swap karo aur `left < right` tak andar chalo. `size = 0` ya `size = 1` par `left < right` turant false hai, aur kuch nahi hota.

```python
def reverse_shelf(a, size):
    left, right = 0, size - 1
    while left < right:
        a[left], a[right] = a[right], a[left]
        left += 1
        right -= 1
```

**Main loop** har kaam padhta hai aur sahi function bulata hai, aur **naya size rakhta hai**: `size = insert_at(a, size, p, x)`.

Chalo pehle sample par haath se chalate hain, index `0` se shuru karke. Capacity `4 + 6 = 10` boxes hai; hum sirf istemaal hue boxes likhte hain.

- Shuru: boxes `0..3` me `5 8 13 21`, `size = 4`.
- `I 2 6`: box `p - 1 = 1`. Shift `i = 4, 3, 2`: `a[4] = 21`, `a[3] = 13`, `a[2] = 8`. `a[1] = 6` likho. Shelf `5 6 8 13 21`, `size = 5`.
- `D 4`: box `3` me `13` hai. Shift `i = 3`: `a[3] = a[4] = 21`. Shelf `5 6 8 21`, `size = 4`. Box `4` me ab bhi purana `21` hai, par wo shelf ke bahar hai.
- `I 5 34`: `p = size + 1`, box `4`. `i` ka loop `4` se neeche `5` tak nahi chalta. `a[4] = 34` likho. Shelf `5 6 8 21 34`, `size = 5`.
- `R`: boxes `0` aur `4` swap, phir `1` aur `3`; box `2` wahin rehta hai. Shelf `34 21 8 6 5`.
- `D 1`: box `0`. Shift `i = 0, 1, 2, 3`: shelf `21 8 6 5` ban jaati hai, `size = 4`.
- `I 1 2`: box `0`. Shift `i = 4, 3, 2, 1`, phir `a[0] = 2`. Shelf `2 21 8 6 5`, `size = 5`.

Hum pehle `5` boxes print karte hain: `2 21 8 6 5`, expected output jaisa hi.

**Galat raaste jo dekhne chahiye.** Har ek kuch tests pass karta hai aur baaki me fail hota hai, isiliye ye khatarnaak hain.

1. **`p` ko box number maan lena.** Agar hum `a[p] = x` likhein aur box `p` tak khiskaayein, to `I 2 6` `6` ko box `2` me rakhta hai: `5 8 6 13 21`. Har insert ek jagah zyada right girta hai aur har delete sahi packet ke baad wala hata deta hai. `I size + 1 x` par ye shelf ke ek box aage likhta hai aur shelf ke andar ek purana box chhod deta hai; bhare hue array par Java `ArrayIndexOutOfBoundsException` bhi phenkta hai.
2. **`D` ke baad naya size na rakhna.** Shifting sahi hai, par `D 4` ke baad `size` `5` hi rehta hai, isliye box `4` ka purana `21` ab bhi gina jaata hai: shelf `5 6 8 21 21` padhi jaati hai. Har agla kaam phir ek bhoot packet wali shelf par chalta hai.
3. **Purani lambai se reverse.** Agar `R` pehle `n = 4` boxes ulta kare, to `I 5 34` ke baad ye `5 6 8 21` ulta karta hai aur `34` ko aakhir me chhod deta hai: `21 8 6 5 34`. Deletes ke baad aur bura hai: ye purane boxes ko wapas shelf me kheench laata hai.

**Seekh: simulation me har function ko state wahi use karni hai jo abhi hai. Abhi ki lambai ek variable me rehti hai, har function use leta hai, aur usme har badlaav rakha jaata hai.**

Chalo jo mila uska recap karte hain:

1. `n + q` boxes ka ek array aur ek counter `size`; shelf hai `a[0..size - 1]`.
2. Jagah `p` box `p - 1` hai.
3. Insert aakhir se khiskaata hai aur `size + 1` lautata hai; delete aage se khiskaata hai aur `size - 1` lautata hai; reverse abhi ka `size` use karta hai.

## Code likho

Agar examples aur plan ho gaye, to ye hissa aasan hai. Likhne se pehle kuch sanity checks:

- Kya array kaafi bada hai? `n + q` boxes, isliye lagaatar `q` inserts bhi aa jaate hain.
- Kya insert **aakhir se** khiskaata hai, `i` `size` se neeche `p` tak? Haan.
- Kya delete **aage se** khiskaata hai, `i` `p - 1` se upar `size - 2` tak? Haan.
- Kya `main` `size = insertAt(...)` aur `size = deleteAt(...)` likhta hai? Haan, dono.
- Kya `reverseShelf` ko `size` milta hai, `n` nahi? Haan.
- Kya khaali shelf newline ke saath khaali line ki tarah print hoti hai? Haan: print loop `0` baar chalta hai aur phir `'\n'` print karta hai.

[[code-tabs]]

Dekho ye hissa kitna chhota hai. Asli kaam sochne me tha.

## Jaancho aur seekho

Chalo pehle sample par code ko kaam-dar-kaam chalte dekhte hain: har kaam ke baad shelf, jagah `p`, code `x` aur size.

[[visual:shelf-operations-dry-run]]

### Time complexity kya hai?

`I` aur `D` zyada se zyada `size` boxes khiskaate hain, aur `R` zyada se zyada `size / 2` jodiyan swap karta hai. Size kabhi `n + q` se aage nahi jaata. To har kaam `O(n + q)` hai, aur saare `q` kaam milkar `O(q · (n + q))`: yahan ki limits ke saath zyada se zyada lagbhag `2000 · 4000 = 8·10^6` kadam, jo har bhasha me time limit ke andar aaram se chalta hai. Padhna aur print karna `O(n + q)` hai.

### Space complexity kya hai?

Khaali jagah ke saath array ke liye `O(n + q)`. Baaki sab kuch integers hain.

### Dilchasp observations

- Khiskaane ki disha hi poori trick hai: **insert aakhir se khiskaata hai, delete aage se**. Dono me hum box mitaane se pehle uski value copy kar lete hain.
- Aakhir par insert aur aakhir par delete muft hain. Aage kaam karna sabse mehenga hai. Isiliye jo asli programs aage bahut jodte-hataate hain, wo doosre structures use karte hain, jo course me aage aayenge.
- `size` ke baad ki purani values kabhi nuksaan nahi karti, kyunki shelf kahan khatam hoti hai, iska ek hi sach `size` hai.
- Functions input format ke baare me kuch nahi jaante. `main` kahani ko calls me badalta hai, aur functions sirf boxes aur sizes jaante hain. Is bantwaare se har hissa akele test karna aasan hai.

### Aam galtiyan

- `p` ko 0-based maanna.
- Insert par aage se khiskaana, jo ek packet ko poori poonch par copy kar deta hai.
- `D` (ya `I`) ke baad naya size na rakhna.
- `size` boxes ki jagah `n` boxes ya poori capacity ulta karna.
- Array sirf `n` boxes ka banana, jisse bhare array par pehla insert aakhir ke aage likhta hai.
- Shelf khaali ho to khaali line ki jagah kuch bhi print na karna.

### Edge cases jo hamare tests jaanchte hain

Har kaam ke saath ek packet, dono siron par inserts, dono siron se shelf khaali hone tak deletes, khaali shelf jo phir bharti hai, lagaatar do reverses, lambai badhne aur ghatne ke baad reverses, barabar codes, sabse bada code `1000000`, aur `2000` packets par `2000` kaam: aage inserts, aakhir par inserts, zyaadatar deletes, aur bahut saare reverses.

### Interview follow-ups

- "Agar `q` `10^5` hota aur zyaadatar inserts aage hote to?" Tab `O(q · (n + q))` bahut dheema hai, aur aisa structure chahiye jo khiskaata nahi, jaise linked list ya deque, jo aage aayenge.
- "`R l r` bhi do, jo sirf jagah `l` se `r` tak ulta kare." Wahi two-pointer loop `left = l - 1` aur `right = r - 1` ke saath bulao. Ye `reverse-each-block` problem ka `reverseRange` auzaar hai.
- "Aakhri kaam undo karo." Har kaam ne kya badla (jagah aur code) wo rakho, aur ulta kaam lagao: `I` ko usi jagah `D` undo karta hai, `D` ko `I`, aur `R` ko ek aur `R`.

Hamare bank ke related problems: `insert-at-position` aur `delete-at-position` ek-ek kaam ka abhyaas karaate hain, `reverse-the-shelf` reverse ka, aur ye samasya teeno ko saath laati hai.

**Reflection naye idea ko purane se jodta hai: simulation bas lesson ke insert, delete aur reverse hain, kram se bulaye hue, ek imaandaar counter ke saath jise har kadam padhta aur badalta hai.**
