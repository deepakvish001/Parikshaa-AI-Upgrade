## Samasya

**`x` se aur `y` se arrows `nxt` ke saath unke last stops (wo nodes jinka arrow `0` hai) tak chalo. Agar dono ek hi node hain to `YES` print karo, warna `NO`. Node numbers ki tulna karo, values ki kabhi nahi.**

```text
Input                Output
3                    YES
6 1 4                NO
30 40 50 30 60 50    YES
2 3 0 5 3 0
4 1 3
7 8 5 8
2 0 4 0
5 2 5
10 20 30 40 50
0 1 0 1 4
```

Test 1: `1 → 2 → 3` aur `4 → 5 → 3` dono point 3 par rukte hain. Test 2: stops points 2 aur 4 hain; dono ka area code 8 hai, par wo alag points hain. Test 3: `2 → 1` aur `5 → 4 → 1` ki lambai alag hai aur phir bhi point 1 par milte hain.

## Samasya samjho

Turant code par mat koodo. Agar pehle ek system se samasya samjhoge, to baad me galti kam hogi.

> **Note:** Interview me code likhne se pehle apne sawaal poochho. Yahan asli sawaal ye hai: "*same* ka matlab kya hai: wahi node, ya barabar value wale nodes?"

Chalo statement ko uske **key hisson** me todte hain:

- Har point ek **node** hai; `nxt[i]` uska **arrow** hai; `0` **null** hai.
- **Last stop** wo node hai jiska arrow null hai. Hume **uspar rukna** hai, uske aage nahi jaana.
- Hum **pehchaan** (point numbers) ki tulna karte hain, values (area codes) ki nahi.
- Do raaston ki **lambai alag** ho sakti hai.

Koi logic likhne se pehle, chalo function ka dhaancha likh lete hain jise hum bharenge:

```cpp
int lastNode(int start, const vector<int>& nxt) {
    // follow arrows while the current node has a next node
    // return the node we stopped on
}
```

Har line abhi nahi pata, par ye pata hai ki ise do baar chahiye, ek `x` ke liye aur ek `y` ke liye, aur phir ek tulna.

### Input ke baare me sawaal

- Kya `x` `y` ke barabar ho sakta hai? **Haan**, tab jawab `YES` hai.
- Kya `x` pehle se last stop ho sakta hai? **Haan**, tab `lastNode(x)` `x` hi hai.
- Kya raaste loop kar sakte hain? **Nahi.**
- Kya do alag points ka area code ek ho sakta hai? **Haan**, jaan-boojh kar.
- Kitna bada? **Saare tests milakar 50000 points tak.**

### Output ke baare me sawaal

- Har test ka ek shabd: **`YES` ya `NO`**.

Ab input aur output samajh aa gaye. Chalo hal dhoondhte hain.

## Hal tak pahuncho

Pehle kuch examples dekhte hain.

```text
x = y = 1, one point with nxt = 0   ->  YES
```

**Kyun ye example?** Sabse chhota case. Shuruaat pehle se apna last stop hai, aur dono dabbe ek hi hain.

```text
1 -> 2 -> null,  3 -> 4 -> null,  val[2] = val[4] = 8   ->  NO
```

**Kyun ye example?** Barabar values wale do alag last stops. Jo bhi hal `val` ki tulna karta hai wo yahan `YES` bolta hai. Ye Java me `==` banaam `equals` hai.

```text
2 -> 1 -> null,  5 -> 4 -> 1 -> null   ->  YES
```

**Kyun ye example?** Raaston me 2 aur 3 points hain par point 1 par judte hain. Dono ko "saath-saath" chalana aur chhote ke khatam hone par rukna 1 ki tulna 4 se karta hai.

Kuch observations:

- Har raaste ka theek **ek** last stop hai, kyunki har node ka ek arrow hai aur koi loop nahi.
- To do dabbe ant me **tabhi aur sirf tabhi** milte hain jab unke last stops ek hi node hon.
- Hume ye dhoondhne ki zaroorat nahi ki raaste kahan judte hain. Sirf ant maayne rakhta hai.

### Brute force

Sabse seedha tareeka: asli objects banao. Har point ke liye `next` reference wala ek `Station` object banao. Har raaste ko us object tak chalao jiska `next` `None` hai. Phir do objects ki tulna **pehchaan** se karo (Python me `is`, Java me references par `==`).

```python
def last(s):
    while s.next is not None:
        s = s.next
    return s
print("YES" if last(st[x]) is last(st[y]) else "NO")
```

Ye sahi hai aur yahi hamara `brute.py` hai. Ye ye bhi dikhata hai ki pehchaan hi sahi sawaal kyun hai: `is` poochhta hai "wahi object?", "barabar content?" nahi.

### Optimal

Array pool me node ki pehchaan **hi** uska index hai. To "wahi object?" sawaal "wahi index?" ban jaata hai.

```python
def last_node(start, nxt):
    cur = start
    while nxt[cur] != 0:
        cur = nxt[cur]
    return cur
```

Phir `YES` agar `last_node(x, nxt) == last_node(y, nxt)`.

Loop ki condition dekho. "Har node visit karo" wali walk me hum `while cur != 0` chalate hain. Yahan hume aakhri node **par rukna** hai, to hum `while nxt[cur] != 0` chalate hain. Ye surakshit hai kyunki `cur` kabhi 0 nahi hota: `start ≥ 1`, aur hum `nxt[cur]` par tabhi jaate hain jab wo 0 nahi hai.

Chalo pehle sample par, test 1 se, haath se chalate hain:

```text
test 1: from 1: 1 -> 2 -> 3, nxt[3] = 0, stop at 3
        from 4: 4 -> 5 -> 3, nxt[3] = 0, stop at 3
        3 == 3  ->  YES
test 2: from 1: 1 -> 2, stop at 2      from 3: 3 -> 4, stop at 4
        2 != 4  ->  NO   (val[2] = val[4] = 8 does not matter)
test 3: from 2: 2 -> 1, stop at 1      from 5: 5 -> 4 -> 1, stop at 1
        1 == 1  ->  YES
```

> **Note:** Asli nodes ke saath, C++ jawab do `Node*` values par `lastNode(a) == lastNode(b)` hai: addresses ki tulna. `lastNode(a)->val == lastNode(b)->val` ki tulna test 2 wala bug hai.

Ek galat raasta jo dekhna chahiye: aam walk dobara use karo, `while (cur != 0) cur = nxt[cur];`. Ye aakhri node par nahi rukta; uske aage `0` tak chala jaata hai. Tab dono walks `0` par khatam hoti hain, aur `0 == 0` har jawab `YES` bana deta hai. Pointers ke saath ye `nullptr == nullptr` hai, hamesha true. **Seekh: tay karo ki tumhara loop aakhri node par khatam hona chahiye ya uske baad, aur condition usi ke liye likho.**

Doosra galat raasta: dono raaston ko ek-ek step saath chalao aur jab koi bhi ant tak pahunche tab ruk jao. Test 3 par ye `x` ko 1 par aur `y` ko 4 par rokta hai. **Seekh: alag lambai ki do chains ko har ek ko apne ant tak chalana padta hai.**

## Code likho

Agar examples aur plan ho gaye, to ye hissa aasan hai. Likhne se pehle kuch sanity checks:

- Kya loop us node **par** rukta hai jiska `nxt` 0 hai? Haan.
- Kya loop ke andar `cur` kabhi 0 ho sakta hai? Nahi, to `nxt[cur]` surakshit hai.
- Kya hum indices ki tulna karte hain, `val` ki nahi? Haan; `val` padha jaata hai aur kabhi use nahi hota.
- Kya `x == y` `YES` deta hai? Haan.

[[code-tabs]]

Dekho ye hissa kitna chhota hai. Asli kaam sochne me tha.

## Jaancho aur seekho

Chalo pehle sample par code ko kadam-kadam chalte dekhte hain: har raasta apne last stop par khatam hota hai, aur tulna sirf point numbers dekhti hai.

[[visual:dabba-dry-run]]

### Time complexity kya hai?

Har raasta ek baar chalaya jaata hai, zyada se zyada `n` steps, to ek test `O(n)` leta hai, aur Time complexity `O(sum of n)` hai.

### Space complexity kya hai?

Arrays ke liye `O(n)`; har walk ko ek variable chahiye.

### Dilchasp observations

- Values input me sirf tumhe lalchane ke liye hain. Sahi hal unhe kabhi nahi padhta.
- Kai list problems "wahi node?" poochhti hain: kya do lists intersect karti hain, kya pointer head par wapas aata hai. Jawab hamesha pehchaan ki jaanch hai.
- Agar do raaste apna last stop share karte hain, to wo judne ki jagah se ant tak har node share karte hain, kyunki har node ka ek arrow hai.

### Aam galtiyan

- Nodes ki jagah values ki tulna.
- Aakhri node ke aage null tak chalna, to har jawab `YES`.
- Dono raaston ko saath-saath chalana.
- Walk `nxt[x]` se shuru karna, jo `0` hai jab `x` pehle se last stop ho.

### Edge cases jo hamare tests jaanchte hain

`x == y`, pehle se last stop wali shuruaat, ek hi area code wale alag last stops, bahut alag lambai ke judne wale raaste, 50000 points se guzarta ek lamba raasta, aur 10000 chhote tests.

### Interview follow-ups

- "Wo pehla point dhoondho jahan do raaste judte hain." Dono lambaiyan lo, lambe wale ko fark jitna aage badhao, phir dono ko saath chalao jab tak mil na jaayen.
- "Java me asli nodes wali lists: yahan `a == b` sahi hai ya `a.equals(b)`?" `==`, kyunki hume wahi object chahiye.

**Reflection: code me "same" ke do matlab hain, wahi cheez ya barabar cheez. Pointers aur references tumhe chunne par majboor karte hain, aur yahan sahi chunaav khud node hai.**
