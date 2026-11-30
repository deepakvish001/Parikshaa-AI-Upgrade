## Samasya

**Ek dukaan ka stock records ki list hai: code aur quantity. `m` updates "code delta" kram se lagao, par jo update quantity ko negative bana de use ignore karo. Har item ko uski final quantity ke saath, input ke kram me print karo. `applyUpdate` likho, jo list ko wahin (in place) badalta hai.**

```text
Input          Output
3              RICE 15
RICE 10        DAL 1
DAL 4          OIL 0
OIL 0
4
DAL -3
OIL -1
RICE 5
DAL -2
```

DAL `4` se `1` hota hai. OIL `0` se `-1` ho jaata, isliye wo update ignore hota hai. RICE `15` hota hai. DAL `1` se `-1` ho jaata, isliye wo update bhi ignore hota hai.

## Samasya samjho

Turant code par mat koodo. Pehle problem ko ek system se samjho, to baad me galtiyan kam hoti hain.

> **Note:** Interview me code likhne se pehle sawaal poochho. "Jo badlav allowed nahi, uska kya hota hai?" code ki ek poori branch tay karta hai.

Chalo statement ko uske **key hisson** me todte hain:

- Hume `n` **items** milte hain. Har item **ek record** hai jisme do fields hain: `code` aur `qty`.
- Phir `m` **updates** milte hain, har ek me code aur `delta`, jo **kram se** lagte hain.
- Quantity **0 se neeche nahi** ja sakti. Kharab update **ignore** hota hai, `0` par kaata nahi jaata. Ye zaroori hai.
- Function list ko **wahin** badalta hai aur kuch nahi lautata. Isliye badlav `main` tak pahunchna chahiye.
- Hum **saare** items print karte hain, **input ke kram** me, wo bhi jo kabhi nahi badle.

Koi logic likhne se pehle, code ka dhaancha likh lete hain:

```cpp
struct Item {
    string code;
    int qty;
};

void applyUpdate(vector<Item>& stock, const string& code, int delta) {
    // find the item with this code and change its qty
}
```

Body abhi nahi pata. Par `&` ko dekho. C++ me `&` ke bina parameter ek **copy** hai: function apni copy badalta, aur `main` ko kabhi pata nahi chalta. `&` ke saath `stock`, `main` wale vector ka hi doosra naam hai. Java me `Item[] stock` pehle se hi wahi objects `main` ke saath share karta hai, isliye `stock[i].qty = ...` wahan dikhta hai.

### List ke baare me sawaal

- Kya stock list khaali ho sakti hai? **Nahi**. Kam se kam `1` item hota hai.
- Kya koi update na ho, ye ho sakta hai? **Haan**. `m = 0` par list jaisi aayi waisi print karo.
- Kya do items ka code same ho sakta hai? **Nahi**. Saare codes alag hain.
- Kya koi update aisa code use kar sakta hai jo list me nahi? **Nahi**.

### Fields ke baare me sawaal

- Kya quantity `0` ho sakti hai? **Haan**, shuru me bhi aur update ke baad bhi.
- Kya `delta` negative ho sakta hai? **Haan**, `-10^5` se `10^5` tak. Ye `0` bhi ho sakta hai.
- Kya quantity `2^31 - 1` ke paar ja sakti hai? **Nahi**. Sabse badi `10^5 + 2000 × 10^5` hai, lagbhag `2·10^8`, isliye `int` kaafi hai.

> **Note:** "Ignore" aur "0 par kaatna" sunne me paas lagte hain, par jawab alag dete hain. `5` me `-7` ignore karne par `5` rehta hai, aur kaatne par `0` ho jaata hai.

### Output ke baare me sawaal

- `n` lines, har item ki ek, pehle code phir quantity.

Ab input aur output samajh aa gaye. Chalo hal dhoondhte hain.

## Hal tak pahuncho

Pehle kuch examples dekhte hain.

```text
PEN 3, update PEN -4   ->  PEN 3
```

**Kyun ye example?** Akela update `3 - 4 = -1` bana deta, isliye wo ignore hota hai. Ye niyam ka sabse chhota case hai.

```text
JAM 5, TEA 3, updates JAM -7, TEA -3   ->  JAM 5, TEA 0
```

**Kyun ye example?** JAM dikhata hai "ignore, kaato nahi": wo `5` hi rehta hai. TEA dikhata hai ki theek `0` allowed hai.

```text
RICE 10, DAL 4, OIL 0, updates DAL -3, OIL -1, RICE 5, DAL -2   ->  RICE 15, DAL 1, OIL 0
```

**Kyun ye example?** Isme allowed aur ignore hone wale dono updates hain, ek hi item par do updates hain, aur ek item shuru se `0` par hai. Haath se chalane ke liye hum isi ko lenge.

Kuch observations:

- Har update **ek** item ko chhoota hai, jiska code match karta hai.
- Pehle nayi quantity **nikalni** hai, aur tabhi **tay** karna hai ki use rakhein ya nahi.
- Updates input ke kram me chalne chahiye: yahan DAL `-3` phir `-2` aur `-2` phir `-3` ek jaisa nahi, kyunki doosra ignore ho sakta hai.

### Brute force

Sabse seedha idea records chhod deta hai: do lists rakho, `codes` aur `qty`, aur har update ke liye code ki position dhoondho.

```python
j = codes.index(code)
if qty[j] + delta >= 0:
    qty[j] += delta
```

Ye sahi hai. Par ab ek item ka code aur quantity do jagah rehte hain. Ek list me item jodo ya hatao aur doosri bhool jao, to aage ka har jawab galat item ke baare me hoga. Record unhe saath rakhta hai.

### Optimal

Chalo record ke saath `applyUpdate` likhte hain. List par chalo, same code wala item dhoondho, `newQty` nikalo, aur use tabhi rakho jab wo `0` se neeche na ho.

```python
def apply_update(stock, code, delta):
    for i in range(len(stock)):
        if stock[i].code == code:
            new_qty = stock[i].qty + delta
            if new_qty >= 0:
                stock[i].qty = new_qty
            return
```

Chalo teesre example par haath se chalate hain, stock `RICE 10, DAL 4, OIL 0` se shuru karke:

- `DAL -3`: index `1` match karta hai. `4 + (-3) = 1`. Kya `1 >= 0`? Haan. DAL ab `1` hai.
- `OIL -1`: index `2` match karta hai. `0 + (-1) = -1`. Kya `-1 >= 0`? Nahi. Ignore; OIL `0` hi rehta hai.
- `RICE 5`: index `0` match karta hai. `10 + 5 = 15`. Rakho. RICE ab `15` hai.
- `DAL -2`: index `1` match karta hai. `1 + (-2) = -1`. Nahi. Ignore; DAL `1` hi rehta hai.
- `main` list ko kram se print karta hai: `RICE 15`, `DAL 1`, `OIL 0`.

Ek galat raasta dekhne laayak hai: C++ me pehli koshish aksar `void applyUpdate(vector<Item> stock, ...)` likhti hai. Ye compile hota hai, aur function ke andar quantities sach me badalti hain. Par `stock` ek copy hai, `return` par phenk di jaati hai, aur `main` `RICE 10, DAL 4, OIL 0` print karta hai. **Seekh: jis function ko caller ka data badalna hai, wo C++ me use reference (`&`) se leta hai; `const&` sirf padhne ke liye hai.**

## Code likho

Agar examples aur plan ho gaye, to ye hissa aasan hai. Likhne se pehle kuch sanity checks:

- Kya C++ parameter `vector<Item>&` hai, `&` ke saath aur `const` ke bina? Haan.
- Kya kuch bhi rakhne se pehle `newQty` nikalte hain? Haan.
- Kya check `newQty >= 0` hai, taaki theek `0` allowed ho? Haan.
- Kya matching item ke baad ruk jaate hain? Haan, `return`: codes unique hain.

[[code-tabs]]

Dekho ye hissa kitna chhota hai. Asli kaam sochne me tha.

## Jaancho aur seekho

Chalo pehle sample par code ko chalte hue dekhte hain: har update, wo rakha gaya ya ignore hua, aur print hui list.

[[visual:stock-update-dry-run]]

### Time complexity kya hai?

Har update zyada se zyada `n` items scan karta hai, isliye saare updates `O(n · m)` lete hain, zyada se zyada `1000 × 2000 = 2·10^6` kadam. Print karna `O(n)` hai. Time complexity `O(n · m)` hai.

### Space complexity kya hai?

List `O(n)` leti hai. `applyUpdate` ko sirf `O(1)` extra chahiye, kyunki wo records ko copy karne ki jagah wahin badalta hai.

### Dilchasp observations

- Yahan reference se bhejna sirf speed ki baat nahi: iske bina jawab seedha galat hai.
- Java aur C++ alag hain: Java ka objects wala array share hota hai, C++ ka vector `&` ke bina copy hota hai.
- "Nikalo, tay karo, phir rakho" niyam ko ek `if` me rakhta hai.

### Aam galtiyan

- C++ vector ko by value lena, jisse koi badlav `main` tak nahi pahunchta.
- Bina check ke `delta` jodna, jisse quantity negative ho jaati hai.
- `max(0, qty + delta)` likhna, jo ignore karne ki jagah `0` par kaat deta hai.
- `>= 0` ki jagah `> 0` likhna, jo theek `0` par khatam hone wale update ko galti se ignore kar deta hai.

### Edge cases jo hamare tests check karte hain

Koi update nahi, pehla hi update ignore, `0` ka badlav, ek item par kai updates theek `0` se hote hue, `10`-character codes, aur `2000` updates ke saath `1000` items.

### Interview follow-ups

- "Kitne updates ignore hue, print karo." `applyUpdate` se `true` ya `false` lautao aur `main` me `false` wale gino.
- "`10^5` items hain." Har update ka scan bahut dheema ho jaata hai; code se index tak ka ek map (aage ka chapter) item ko ek kadam me dhoondh leta hai.

**Reflection naye idea ko purane se jodta hai: ye wahi reference ka niyam hai jo humne functions me arrays ke liye use kiya, aur ab ye tay karta hai ki record ka field sach me badalta hai ya nahi.**
