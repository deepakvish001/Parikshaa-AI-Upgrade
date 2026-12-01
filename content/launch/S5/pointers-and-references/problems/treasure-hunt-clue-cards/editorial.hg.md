## Samasya

**Card `s` se shuru karo. Arrows `nxt` ke saath card se card tak chalo jab tak `0` na aaye, aur har padhe gaye card ki value print karo.**

```text
Input                  Output
6 3                    10 25 40 30 15
40 15 10 99 25 30
6 0 5 1 1 2
```

Team card 3 (10), card 5 (25), card 1 (40), card 6 (30) aur card 2 (15) padhti hai. Card 2 `0` bolta hai, to hunt khatam. Card 4 kabhi nahi padha jaata.

## Samasya samjho

Turant code par mat koodo. Agar pehle ek system se samasya samjhoge, to baad me galti kam hogi.

> **Note:** Interview me code likhne se pehle apne sawaal poochho. Yahan sabse kaam ka sawaal hai: "mujhe kaise pata chalega ki chain kahan khatam hoti hai?"

Chalo statement ko uske **key hisson** me todte hain:

- Cards **nodes** hain. `val[i]` node `i` ki value hai.
- `nxt[i]` node `i` ka **arrow** hai. Isme kisi doosre node ka number hota hai, jaise pointer me address hota hai.
- `0` **null** hai: matlab "koi agla node nahi".
- Hum `s` se shuru karte hain aur values **usi kram me** print karte hain jisme padhi gayi, card numbers ke kram me nahi.

Koi logic likhne se pehle, chalo function ka dhaancha likh lete hain jise hum bharenge:

```cpp
vector<int> walkChain(int start, const vector<int>& val, const vector<int>& nxt) {
    // cur starts at start
    // while cur is a real card: take val[cur], then move cur to nxt[cur]
}
```

Har line abhi nahi pata, par input (ek start aur do arrays), output (values ki ek list) aur mota idea (ek variable jo chalta hai) pata hai.

### Input ke baare me sawaal

- Kya chain sirf ek card ki ho sakti hai? **Haan**, jab `nxt[s] = 0`.
- Kya card `s` asli card hai? **Haan**, `1 ≤ s ≤ n`.
- Kya chain wapas loop kar sakti hai? **Nahi**, wo hamesha `0` par khatam hoti hai.
- Kya chain se bahar ka card usme point kar sakta hai? **Haan**, aur usse fark nahi padta.
- Kitne cards? **50000 tak.**

### Output ke baare me sawaal

- Kya jawab khaali ho sakta hai? **Nahi**, card `s` hamesha padha jaata hai.
- Kitne numbers? **1 aur `n` ke beech.**

Ab input aur output samajh aa gaye. Chalo hal dhoondhte hain.

## Hal tak pahuncho

Pehle kuch examples dekhte hain.

```text
n = 1, s = 1, val = [7], nxt = [0]   ->  7
```

**Kyun ye example?** Ye sabse chhoti chain hai. Pehla card hi aakhri card hai, aur use bhi print karna hai.

```text
n = 4, s = 1, val = [5, 8, 2, 6], nxt = [0, 1, 2, 3]   ->  5
```

**Kyun ye example?** Cards 2, 3 aur 4 sab ghoom kar card 1 tak le jaate hain, par team card 1 se shuru karti hai, jiska arrow `0` hai. Yahan arrows **peeche ki taraf** point karte hain, to index kram `1, 2, 3, 4` me chalna galat cards print karega.

```text
n = 6, s = 3, val = [40, 15, 10, 99, 25, 30], nxt = [6, 0, 5, 1, 1, 2]   ->  10 25 40 30 15
```

**Kyun ye example?** Chain idhar-udhar koodti hai: 3, 5, 1, 6, 2. Ek card (4) chain se bahar hai aur usme point karta hai.

Kuch observations:

- Har card ka **theek ek** arrow hai. To kisi bhi card se aage ka sirf ek raasta hai. Koi choice nahi, koi search nahi.
- Loop tab rukna chahiye jab **current card** `0` ho, tab nahi jab agla `0` ho.
- Hume card numbers kram me kabhi nahi chahiye. Sirf `nxt` chahiye.

### Brute force

Sabse seedha idea pehle asli objects banana hai. Har `i` ke liye ek `Card` object banao, phir `cards[i].next = cards[nxt[i]]` set karo (ya `null` jab `nxt[i]` `0` ho). Phir ek reference se chalo:

```python
cur = cards[s]
while cur is not None:
    print(cur.value)
    cur = cur.next
```

Ye bilkul lesson wali boxes-aur-arrows tasveer hai. Ye sahi hai. Isme `O(n)` extra objects lagte hain, jo yahan theek hai. Yahi hamara `brute.py` hai.

### Optimal

Hume objects nahi chahiye. Arrays **hi** nodes hain: index `i` address ka kaam karta hai, `nxt[i]` `cur->next` ka, aur `0` `nullptr` ka. Yahi CP array pool hai.

- Shuru: `cur = s`.
- Jab tak `cur != 0`: `val[cur]` note karo, phir `cur = nxt[cur]`.

```python
def walk_chain(start, val, nxt):
    seen = []
    cur = start
    while cur != 0:
        seen.append(val[cur])
        cur = nxt[cur]
    return seen
```

Chalo pehle sample par shuru se haath se chalate hain:

```text
cur = 3   val[3] = 10   seen = [10]               next is nxt[3] = 5
cur = 5   val[5] = 25   seen = [10, 25]           next is nxt[5] = 1
cur = 1   val[1] = 40   seen = [10, 25, 40]       next is nxt[1] = 6
cur = 6   val[6] = 30   seen = [10, 25, 40, 30]   next is nxt[6] = 2
cur = 2   val[2] = 15   seen = [..., 30, 15]      next is nxt[2] = 0
cur = 0   stop
```

Paanch cards, paanch values, aur loop `cur = 0` par rukta hai.

> **Note:** `cur = nxt[cur]` sirf variable `cur` ko hilata hai. Arrays kabhi nahi badalte. Yahi lesson ka niyam hai: "arrow hilana object badalna nahi hai".

Ek galat raasta jo dekhna chahiye: "jab agla card na ho tab ruko".

```cpp
while (nxt[cur] != 0) {
    print(val[cur]);
    cur = nxt[cur];
}
```

Pehle sample par ye `10 25 40 30` print karta hai aur 15 chhod deta hai, kyunki card 2 ka `nxt = 0` hai aur loop use print karne se pehle khatam ho jaata hai. **Seekh: jis node par khade ho use jaancho (`cur != 0`), uske padosi ko nahi.** Condition `cur->next != nullptr` sirf tab ke liye hai jab tum aakhri node **par** rukna chahte ho, jaise uske baad ek node jodne ke liye.

Doosra galat raasta `cur = cur + 1` hai. Array me agla element bagal me hota hai. Chain me agla node kahin bhi ho sakta hai. Sirf arrow sach hai.

## Code likho

Agar examples aur plan ho gaye, to ye hissa aasan hai. Likhne se pehle kuch sanity checks:

- Kya loop `cur != 0` jaanchta hai, taaki aakhri card print ho? Haan.
- Kya wo `cur = nxt[cur]` se chalta hai, kabhi `cur + 1` se nahi? Haan.
- Kya index 0 ek surakshit dummy hai, jo kabhi padha nahi jaata? Haan, loop use padhne se pehle ruk jaata hai.
- Kya values `int` ke liye kaafi chhoti hain? Haan, zyada se zyada `10^6`.

[[code-tabs]]

Dekho ye hissa kitna chhota hai. Asli kaam sochne me tha.

## Jaancho aur seekho

Chalo pehle sample par code ko kadam-kadam chalte dekhte hain: `cur` arrows ke saath card se card koodta hai, aur har value list me judti hai.

[[visual:treasure-dry-run]]

### Time complexity kya hai?

Chain ka har card ek baar padha jaata hai, to walk me `O(L)` lagta hai, jahan `L ≤ n` chain ki lambai hai. Input padhna `O(n)` hai, to Time complexity `O(n)` hai.

### Space complexity kya hai?

Do arrays aur jawab ke liye `O(n)`. Walk ko khud sirf ek variable chahiye, `cur`.

### Dilchasp observations

- Yahi teen lines har linked list par chalti hain jo tumhe milegi: shuru, null jaancho, aage badho.
- Index 0 ko null rakhne se arrays 1-based ho jaate hain. Kai CP programs iski jagah 0-based arrays ke saath `-1` ko null lete hain. Dono chalte hain; bas ek jaisa rakho.
- Agar chain loop kar sakti, to ye walk kabhi khatam nahi hota. Samasya vaada karti hai ki loop nahi hai; loop pakadna ek aage ka chapter sikhata hai.

### Aam galtiyan

- `while (nxt[cur] != 0)`: aakhri card kho jaata hai.
- `cur = cur + 1`: arrows nahi, memory par chalna.
- Theek `n` baar chalna: ant ke baad `cur` `0` hai aur dummy value 0 baar-baar print hoti hai.
- `cur = nxt[s]` se shuru karna: pehla card chhoot jaata hai.

### Edge cases jo hamare tests jaanchte hain

Ek card ki chain, peeche point karte arrows, har card use karne wali chain, chain se bahar ke cards jo usme point karte hain ya apne loop banate hain, alag cards par barabar values, aur 50000 cards.

### Interview follow-ups

- "Iski jagah cards ki ginti lautao." Usi loop me gino.
- "Arrows loop kar sakte hain. Tab kya?" Visited mark rakho aur pehli repeat par ruko, ya fast aur slow pointer chapter ka intezaar karo.
- "Ise asli pointers se banao." `new` se `n` nodes banao, unhe jodo, aur loop `for (Node* p = head; p != nullptr; p = p->next)` ban jaata hai.

**Reflection: array ka index ek address ho sakta hai. Jab tum `nxt[cur]` ko `cur->next` aur `0` ko `nullptr` ki tarah dekhne lagte ho, har chain wali samasya wahi chhota sa loop ban jaati hai.**
