## Samasya

**Ek toy train ke coaches dono end par jode ya hataye ja sakte hain. `pf x` coach `x` ko front par jodta hai, `pb x` back par. `of` front coach hatata hai aur `ob` back coach; dono coach ka number print karte hain, ya koi coach na ho to `EMPTY`. Saare `q` operations chalao.**

```
Input:
7
pb 4
pb 6
pf 2
of
ob
ob
ob

Output:
2
6
4
EMPTY
```

3 joins ke baad train `2 4 6` hai. `of` front se 2 leta hai, `ob` back se 6 leta hai, agla `ob` 4 leta hai, aur aakhri `ob` ko koi coach nahi milta.

## Samasya samjho

Kuch bhi likhne se pehle dheere padho aur sawaal poochho.

> **Note:** Interview me har wo jagah likho jahan data badalta hai. Yahan 4 jagah hain: front me jodo, back me jodo, front se hatao, back se hatao. Jo container inme se ek par bhi dheema ho, wo galat container hai.

Statement ko tod kar dekho:

- **`pf x` aur `pb x`** ek end par coach jodte hain. Baaki coaches ka order wahi rehta hai.
- **`of` aur `ob`** ek end se coach hata kar print karte hain.
- **Khaali train allowed hai.** Us par hatana `EMPTY` print karta hai aur kuch nahi badalta.

Hal ka dhaancha:

```
sequence changed at both ends -> one line per of / ob
```

### Input ke sawaal

- Kitne operations? **1 se 2 · 10^5.** Kam se kam 1 `of` ya `ob` hai.
- Coach number kitna bada? **1 se 10^9.** 32-bit `int` use rakh leta hai.
- Kya ek hi number 2 baar aa sakta hai? **Haan.** Hum value se kabhi dhoondhte nahi, to fark nahi padta.

### Output ke sawaal

- Kitni lines? **Har `of` ya `ob` ke liye ek.**

## Hal tak pahuncho

Chalo kuch trains haath se chalate hain.

**Example 1:** pb 4, pb 6, pf 2, of, ob, ob, ob → 2, 6, 4, EMPTY.

**Kyun ye example?** Ye jodne aur hatane dono ke liye dono end use karta hai, aur khaali train par hatane se khatam hota hai.

**Example 2:** of, pf 10, pf 20, pf 30, ob, ob → EMPTY, 10, 20.

**Kyun ye example?** Naye coaches sirf front par aate hain, to train `30 20 10` hai, aur back par **sabse purana** coach hai. Jo program ends ulta kar de, wo pehle 30 print karta hai.

**Example 3:** pb 1000000000, pf 1, ob, of, of → 1000000000, 1, EMPTY.

**Kyun ye example?** Isme sabse bada coach number hai, aur train alag-alag ends se 2 coaches se khaali tak jaati hai.

Observations:

- Hume **dono** ends par tez kaam chahiye.
- Hum beech ko kabhi nahi chhoote, aur kabhi dhoondhte nahi.
- To sahi auzaar double-ended queue hai: ek **deque**.

### Brute force

Ek seedhi list use karo. Back par jodna sasta hai. Front par jodne ka matlab nayi list banana: naya coach, phir saare purane. Front se hatana bhi wahi kahani hai.

```
pf x: line = [x] + line          // copies everything
pb x: line.append(x)
of:   print line[0]; line = line[1:]
ob:   print line[-1]; line.pop()
```

Ye sahi hai, par har front operation poori train copy karta hai. Lagatar 2 · 10^5 `pf` par copies milkar lagbhag 2 · 10^10 item moves ho jaati hain.

### Optimal

Aisa container use karo jo dono ends par O(1) ho.

- **C++ `deque<int>`:** `push_front`, `push_back`, `pop_front` aur `pop_back` sab O(1) hain. Andar se deque apne items fixed-size blocks me rakhta hai, block pointers ki ek chhoti table ke saath, to naya front item front wale block me jaata hai aur kuch nahi khiskata. `vector` ke ulat, ye memory ka ek block nahi hai, isliye `d[i]` indexing thodi dheemi hai, par phir bhi O(1).
- **Java `ArrayDeque<Integer>`:** `addFirst`, `addLast`, `pollFirst` aur `pollLast` O(1) hain. Andar se ye ring buffer hai: ek array aur ek head index jo ghoom kar wapas aata hai. Khaali deque par `pollFirst` aur `pollLast` `null` lautaate hain, jisse `EMPTY` case aasaan hai. `removeFirst` iski jagah exception phenkta.

```
for each op:
    pf x: line.push_front(x)
    pb x: line.push_back(x)
    of:   if empty print EMPTY, else print front and pop_front
    ob:   if empty print EMPTY, else print back and pop_back
```

C aur JavaScript references wahi ring buffer haath se banate hain: q + 1 size ka array, ek `head` index aur ek `size` count. JavaScript ko iski zaroorat hai kyunki array par `unshift` O(n) hai.

Ab lalchane wala galat raasta. `vector` hum pichhli problem se jaante hain, to `pf` ke liye `line.insert(line.begin(), x)` aur `of` ke liye `line.erase(line.begin())` kyun nahi? **Lekin ye galat jawab deta hai!** Galat number nahi: galat verdict. Output sahi hai, par har front insert har item ko ek jagah khiskata hai. Lagatar 2 · 10^5 `pf` matlab lagbhag 2 · 10^10 moves, aur program Time Limit Exceeded paata hai. Python ke `list.insert(0, x)` aur Java ke `ArrayList.add(0, x)` ke saath bhi yahi hota hai.

> **Note:** `vector`, `ArrayList` aur Python `list` sirf **back** par tez hain. Jaise hi problem front par jode ya hataye, `deque` / `ArrayDeque` / `collections.deque` par shift karo.

Doosra jaal sirf Java ka hai. `ArrayDeque` me `push` aur `pop` bhi hain, kyunki wo stack ki tarah bhi kaam kar sakta hai. Par `push(x)` `addFirst(x)` hai, `addLast(x)` nahi. Jo program `pb` ke liye `line.push(x)` likhta hai, wo har back coach ko front par rakh deta hai, aur jawab galat order me aate hain. Java ki purani `Stack` class me doosri taraf se yahi problem hai: uska sirf ek khula end hai, to wo ye kaam kar hi nahi sakti.

> **Note:** Java me end ko method ke naam me likho: `addFirst`, `addLast`, `pollFirst`, `pollLast`. Yahan `push`, `pop` aur `poll` se bacho; har ek chupchaap front chunta hai.

## Code likho

Pehle sanity checks:

- Kya 4 me se har operation O(1) hai?
- Kya har hatane wala operation pehle khaali train check karta hai?
- Java me kya method ke naam First ya Last bolte hain?
- Kya output ek string me banke ek baar print hota hai? 2 · 10^5 lines tak ho sakti hain.

[[code-tabs]]

C++ `deque<int>` use karta hai aur sync band karke `cin` se words padhta hai. Java `ArrayDeque<Integer>` aur `StreamTokenizer` use karta hai, jo operation `sval` me aur number `nval` me deta hai. Python `collections.deque` ko `appendleft`, `append`, `popleft` aur `pop` ke saath use karta hai.

## Jaancho aur seekho

Chalo code ko 9 operations par chalate hain: pb 5, pf 3, pb 9, of, ob, pf 7, ob, ob, ob. Dekho front aur back kaise badalte hain.

[[visual:two-ended-dry-run]]

**Time complexity (samay):** O(q): har operation O(1) hai. Brute force aur vector wala version worst case me O(q²) the.

**Space complexity:** train ke coaches ke liye O(q).

Dilchasp observations:

- **Ek end: vector. Dono end: deque.** Jo ends badalte hain wahi container chunte hain.
- **Deque ek saath stack aur queue hai.** Sirf back use karo to stack; back me jodo aur front se hatao to queue.
- **Galat container bhi sahi jawab de sakta hai.** Vector version sahi hai par bahut dheema, jo ek alag tarah ki haar hai.

Aam galtiyan:

- Front ke liye `vector::insert(begin())` ya `ArrayList.add(0, x)`.
- `pb` ke liye Java `push`, jo front par jodta hai.
- Khaali deque par `front()`, `back()` ya `removeFirst()` bulana.

Is chapter ke related sawaal: `last-item-tracker` (sirf ek end, to vector kaafi hai) aur `josephus-with-deque` (circle ki tarah use hota deque).

Interview follow-ups:

- **Agar "front se k-th coach print karo" bhi chahiye?** C++ `deque` `line[k - 1]` O(1) me deta hai. Java ke `ArrayDeque` me index access nahi hai, to apna ring buffer banana padega, jaise C reference karta hai.
- **Agar q pehle se pata na ho?** Deques khud badh jaate hain. Haath se bane ring buffer ko bhar jaane par apna array double karna padta hai.

**Revision card:** dono ends par badlaav ko deque chahiye: C++ `push_front`/`push_back`/`pop_front`/`pop_back`, Java `addFirst`/`addLast`/`pollFirst`/`pollLast` (khaali par null); vector ke front me kabhi insert mat karo, aur back ke liye Java `push` kabhi mat lo.

**Gino kitne ends badalte hain, aur wahi ginti tumhara container chune.**
