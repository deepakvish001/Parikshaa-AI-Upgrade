## Samasya

**Ek parcel clerk weights ka log rakhta hai. `add x` log ke end me `x` likhta hai, `undo` log me bachi sabse nayi entry hata deta hai (log khaali ho to kuch nahi karta), aur `last` sabse nayi entry print karta hai, ya `EMPTY`. Saare `q` operations chalao.**

```
Input:
8
add 40
add 25
last
undo
last
undo
undo
last

Output:
25
40
EMPTY
```

2 adds ke baad log `40 25` hai, to `last` 25 print karta hai. Ek undo ke baad `40` bachta hai. Agla undo log khaali kar deta hai, aur uske baad wale undo ko hatane ke liye kuch nahi milta, isliye aakhri `last` `EMPTY` print karta hai.

## Samasya samjho

Kuch bhi likhne se pehle dheere padho aur sawaal poochho.

> **Note:** Interview me poochho "badlaav kis end par hote hain?" Jawab hi container tay karta hai. Yahan har badlaav aur har read **ek hi end** par hota hai: sabse nayi entry par.

Statement ko tod kar dekho:

- **`add x`** naya weight baaki sab ke baad rakhta hai.
- **`undo`** sabse naya weight hatata hai. Sabse purana nahi, aur value se chuna hua bhi nahi.
- **`last`** sirf padhta hai. Ye kuch nahi hatata.
- **Khaali log allowed hai.** Us par `undo` kuch nahi karta, aur `last` `EMPTY` print karta hai.

Hal ka dhaancha:

```
list of weights, changed only at its end -> one line per last
```

### Input ke sawaal

- Kitne operations? **1 se 10^5.** Har ek apni line par.
- Weight kitna bada? **1 se 10^6.** Normal 32-bit `int` kaafi hai.
- Kya `undo` kisi `add` se pehle aa sakta hai? **Haan.** Program crash nahi hona chahiye.

### Output ke sawaal

- Kitni lines? **Har `last` ke liye ek.** Kam se kam 1 `last` hai, to output kabhi khaali nahi.

## Hal tak pahuncho

Chalo kuch logs haath se chalate hain.

**Example 1:** add 40, add 25, last, undo, last, undo, undo, last → 25, 40, EMPTY.

**Kyun ye example?** Ye entries tab tak hatata hai jab tak log khaali na ho jaaye, aur phir ek aur undo maangta hai. Jo program bina dekhe hatata hai, wo yahan crash hota hai.

**Example 2:** last, add 7, add 7, undo, last, last → EMPTY, 7, 7.

**Kyun ye example?** Ye khaali log par `last` se shuru hota hai. Isme ek hi weight 2 baar hai, to undo ko ek entry hatani hai, har 7 nahi. Aur lagatar 2 `last` dikhate hain ki `last` kuch nahi hatata.

**Example 3:** add 3, add 9, add 4, undo, undo, add 6, last → 6.

**Kyun ye example?** 2 undos ke baad sirf 3 bachta hai, aur phir 6 upar aata hai. Ab log `3 6` hai, to jawab 6 hai. Ye jaanchta hai ki naya add bache hue ke baad jaata hai.

Observations:

- Weights ek list banate hain, usi order me jisme add hue.
- `add`, `undo` aur `last` teeno sirf us list ke **end** ko chhoote hain.
- To hume aisa container chahiye jo apne end par tez ho. Beech ya front ki kabhi zaroorat nahi.

### Brute force

Ab tak add hua har weight rakho, ek flag ke saath "abhi log me hai". `undo` aur `last` ke liye sabse nayi entry se peeche chalo jab tak aisi entry na mile jiska flag abhi on hai.

```
for each op:
    if add x: history.append(x), alive.append(true)
    else:
        j = last index; while j >= 0 and not alive[j]: j = j - 1
        if undo and j >= 0: alive[j] = false
        if last: print history[j] or EMPTY
```

Ye sahi hai, par bahut undos ke baad peeche ki walk lambi ho jaati hai. Socho 50000 adds, phir 50000 undos: har undo pehle saari mari hui entries par chalta hai, to kaam lagbhag q · q / 8 kadam hai. q = 10^5 ke liye ye 10^9 se zyada hai, bahut dheema.

### Optimal

Mari hui entries rakho hi mat. Undo par sach me sabse nayi entry hata do. Tab list ka end hamesha `last` ka jawab hota hai.

Yahi kaam ek badhne wala array achhe se karta hai:

- **C++ `vector<int>`:** `push_back(x)` end me jodta hai, `pop_back()` end hatata hai, `back()` use padhta hai. Har ek O(1) hai. `push_back` ko kabhi-kabhi sab kuch ek bade block me le jaana padta hai, par wo har baar size double karta hai, isliye average cost phir bhi O(1) hai.
- **Java `ArrayList<Integer>`:** `add(x)`, `remove(size() - 1)` aur `get(size() - 1)` wahi karte hain, ye bhi O(1). Har weight ek boxed `Integer` object ki tarah rakha jaata hai. Isme `int[]` se thodi zyada memory lagti hai, jo 10^5 items ke liye theek hai.

```
items = empty list
for each op:
    if add x: items.push_back(x)
    if undo:  if items is not empty: items.pop_back()
    if last:  print items.back(), or EMPTY if items is empty
```

Ab lalchane wala galat raasta. "Log" shabd sunke bahut log queue sochte hain, jisme cheezein ek end se aati hain aur doosre se jaati hain. To wo C++ me `queue<int>` likhte hain aur undo ke liye `pop()` bulaate hain. **Lekin ye galat jawab deta hai!** Queue **sabse purani** entry hatati hai. add 1, add 2, undo, last par queue 1 ko phenk deti hai aur 2 print karti hai. Sahi jawab 1 hai, kyunki undo ko 2 hatana tha.

> **Note:** Last in, first out ek stack hai, aur sirf end par use hone wala `vector` ek stack hai. First in, first out ek queue hai. Container chunne se pehle zor se bolo ki cheezein kis end se nikalti hain.

Ek doosra jaal bhi hai. Khaali `vector` par `pop_back()` C++ me undefined behaviour hai. Java ka `remove(size() - 1)` khaali list par `IndexOutOfBoundsException` phenkta hai, aur Python ka `pop()` `IndexError` deta hai. Sabko ek hi guard chahiye: hatane se pehle check karo ki list khaali nahi hai.

> **Note:** Khaali `vector` par `back()` bhi utna hi khatarnaak hai jitna `pop_back()`. Dono se pehle `empty()` check karo. Output me `EMPTY` isi guard ki wajah se hai.

## Code likho

Pehle sanity checks:

- Kya har badlaav list ke end par hota hai?
- Kya `undo` hatane se pehle khaali list check karta hai?
- Kya `last` bina hataye padhta hai?
- Kya output ek string me banke ek baar print hota hai? 10^5 lines tak ho sakti hain.

[[code-tabs]]

C++ `reserve(q)` bulata hai taaki vector ko kabhi badhna na pade; ye zaroori nahi par sasta hai. Java `StreamTokenizer` se words aur numbers padhta hai, jo word `sval` me aur number `nval` me rakhta hai. Python aur JavaScript built-in list ko `append`/`push` aur `pop` ke saath use karte hain. C ek seedha array aur ek `size` counter rakhta hai: `size--` hi poora undo hai.

## Jaancho aur seekho

Chalo code ko pehle sample par chalate hain. Dekho list apne end par kaise badhti aur ghatti hai, aur aakhri undo kaise kuch nahi karta.

[[visual:last-item-dry-run]]

**Time complexity (samay):** O(q): har operation average me O(1) hai. Brute force worst case me O(q²) tha.

**Space complexity:** list ke liye O(q), kyunki worst case me har operation ek add hai.

Dilchasp observations:

- **End hi container tay karte hain.** Badlaav sirf ek end par: vector ya ArrayList. Dono end par: deque, jo is chapter me aage aata hai.
- **Sach me hatana mark karne se aasaan hai.** Brute force ne mari hui entries rakhi aur unke paar chalne ki keemat chukaayi.
- **Khaali container ek normal haalat hai**, error nahi. Har remove aur har read ko iski ummeed karni chahiye.

Aam galtiyan:

- Queue use karna, jo sabse purani entry hatati hai.
- Khaali list par `pop_back()`, `remove()` ya `pop()` bulana.
- `last` me bhi entry hata dena, jaise wo pop ho.

Is chapter ke related sawaal: `two-ended-line` (wahi idea dono end ke saath, deque se) aur `drop-the-negatives` (list ke beech se hatana, jo mehnga case hai).

Interview follow-ups:

- **Agar `redo` bhi chahiye?** Ek doosra vector rakho. `undo` hatayi hui entry us par daalta hai, `redo` use wapas laata hai, aur koi bhi naya `add` use khaali kar deta hai.
- **Agar `last` ko log ka sabse bada weight print karna ho?** Pairs rakho: weight aur us tak ka sabse bada weight. Tab list ka end jawab rakhta hai, phir bhi O(1) me.

**Revision card:** sirf end par badalne wala log ek stack hai; `vector` (`push_back`, `pop_back`, `back`) ya `ArrayList` (`add`, `remove(size() - 1)`, `get(size() - 1)`) use karo, aur hatane ya padhne se pehle khaali check karo.

**Container us end se chuno jo badalta hai, aur khaali case ko hamesha sambhalo.**
