## Samasya

**`n` bulbs ki ek string chain ki tarah di hai: `h` plug ke paas wala bulb hai aur `next[i]` bulb `i` ke baad wala bulb (`0` = koi nahi). Wire ko dobara jod kar colour `v` ka har bulb hatao, aur bache bulbs plug se print karo, ya `EMPTY`.**

```text
Input                 Output
1                     1 2
7 3 2
5 8 2 2 2 2 2
7 5 6 2 0 1 4
```

String `3 6 1 7 4 2 5` hai, aur uske saath colours `2 2 5 2 2 8 2`. Colour 2 fuse hai. Plug ke paas bulbs 3 aur 6 jaate hain, beech me bulbs 7 aur 4 jaate hain, aur end ka bulb 5 jaata hai. Bulbs 1 aur 2 bachte hain.

## Samasya samjho

Turant code par mat koodo. Agar pehle ek system se samasya samjhoge, to baad me galti kam hogi.

> **Note:** Interview me code likhne se pehle apne sawaal poochho. Yahan do sawaal sabse zaroori hain: "Kya pehla bulb hat sakta hai?" aur "Kya har bulb hat sakta hai?" Dono ka jawab haan hai, aur har ek ek aam pehli koshish tod deta hai.

Chalo statement ko uske **key hisson** me todte hain:

- Har string **links ki ek chain** hai: `h` pehla bulb hai, `next[i]` bulb `i` ke baad wala bulb.
- Hum colour `v` ka **har** bulb hatate hain, sirf pehla nahi. Fuse bulbs **saath-saath** baith sakte hain.
- Bulb hatane ka matlab: uske **pehle** wala bulb ab uske **baad** wale bulb se jude. Baaki bulbs apna kram rakhte hain.
- **Pehla bulb badal sakta hai.** Agar plug wala bulb fuse hai, to agla accha bulb pehla ban jaata hai.
- Agar kuch nahi bacha to hum shabd **`EMPTY`** print karte hain. Ye zaroori hai.

Koi logic likhne se pehle, chalo function ka dhaancha likh lete hain jise hum bharenge:

```cpp
int removeAll(const vector<int>& col, vector<int>& nxt, int head, int v) {
    // walk the chain; unlink every bulb with col == v
    // return the first bulb that is left, or 0
}
```

Har line abhi nahi pata. Par ye pata hai ki andar kya jaata hai (colours, links, pehla bulb, fuse colour) aur bahar kya aata hai (naya pehla bulb, jo `0` bhi ho sakta hai). Links `nxt` ke andar badalte hain.

### Input ke baare me sawaal

- Kya string me sirf ek bulb ho sakta hai? **Haan.** `n ≥ 1`.
- Kya wire par bulbs `1, 2, 3, …` ke kram me hain? **Nahi.** Kram chain tay karti hai.
- Kya plug ke paas wala bulb fuse ho sakta hai? **Haan.**
- Kya do ya zyada fuse bulbs saath-saath ho sakte hain? **Haan.**
- Kya har bulb fuse ho sakta hai? **Haan.** Tab jawab `EMPTY` hai.
- Kya koi bhi bulb fuse na ho, aisa ho sakta hai? **Haan.** Tab string nahi badalti.
- Kitna bada? **`10^4` strings tak, kul milakar zyada se zyada `5 · 10^4` bulbs.**

### Output ke baare me sawaal

- Ek string ke liye kya print karna hai? **Bulb numbers**, colours nahi, wire ke kram me.
- Agar kuch nahi bacha to? **`EMPTY`.**
- Kya do outputs sahi ho sakte hain? **Nahi.** Bache bulbs apna kram rakhte hain, to jawab ek hi hai.

> **Note:** Ye sawaal chhote lagte hain, par upar ka har "haan" ek test case hai. Jo program ye sochte hue likha gaya ki "pehla bulb to theek hi hoga", wo usi pal fail hota hai jab plug wala bulb fuse ho.

### Kya store karein

Input links ko arrays ki tarah deta hai, jo lesson wala **array pool** hai: bulb `i` node `i` hai, `col[i]` uski value hai aur `nxt[i]` uska `next`. `0` `nullptr` ka kaam karta hai.

Hume pehle bulb ke aage ek extra node bhi chahiye, ek **dummy**. Array pool me iska koi kharcha nahi: hum arrays ko ek jagah lamba banate hain aur index `n + 1` ko dummy ki tarah use karte hain. Asli nodes ke saath dummy ek `Node` hai jo tum stack par ya `new` se banate ho, jiski value se koi fark nahi padta.

Ab input aur output samajh aa gaye. Chalo hal dhoondhte hain.

## Hal tak pahuncho

Pehle kuch examples dekhte hain. Har string wire ke kram me likhte hain, bracket me colour, aur `v = 7`.

```text
1(3) -> 2(7) -> 3(4)              ->  1 3
```

**Kyun ye example?** Ye sabse saral asli removal hai: beech me ek fuse bulb. Bulb 1 ko ab bulb 3 se judna hai.

```text
1(7) -> 2(7) -> 3(1) -> 4(2)      ->  3 4
```

**Kyun ye example?** Pehle do bulbs fuse hain. Pehla bulb do baar badalta hai: 1 se 2, aur 2 se 3. Jo bhi idea "head ko ek baar hatata hai" wo yahan fail hota hai.

```text
1(7) -> 2(7) -> 3(7)              ->  EMPTY
```

**Kyun ye example?** Sab kuch chala jaata hai. Aakhri removal ke baad koi pehla bulb hai hi nahi, aur code ko aise bulb ko nahi chhoona jo maujood hi nahi.

Haath se chalane ke liye hum pehla sample lenge. Isme plug par do fuse bulbs, beech me saath-saath do fuse bulbs, end par ek fuse bulb aur do acche bulbs hain, to ye har case ek saath dhak leta hai.

Kuch observations:

- Bulb ko kaatne ke liye hum uske **aage wale** bulb ka link badalte hain. Bulb khud ko nahi kaat sakta: use pata hi nahi ki kaun uski taraf point karta hai.
- To hume us bulb se **pehle** wale bulb par pointer rakh kar chalna chahiye jise hum jaanch rahe hain. Use `prev` kaho; jaancha ja raha bulb `nxt[prev]` hai.
- Bilkul pehle bulb ke aage koi bulb nahi. Plug wala end sirf isi wajah se khaas hai.
- Har bulb ek baar jaancha jaata hai, aur ek removal ek link badlaav hai, to har string ke liye `O(n)` target hai.

### Brute force

Sabse seedha idea kuch bhi relink nahi karta. Plug se string par chalo aur har acche bulb ko ek nayi list me copy karo.

```python
keep = []
cur = head
while cur != 0:
    if col[cur] != v:
        keep.append(cur)
    cur = nxt[cur]
print(" ".join(map(str, keep)) if keep else "EMPTY")
```

Ye sahi, saral aur `O(n)` hai. Chhote tests ke liye hum isi ko **checker** ki tarah use karte hain. Par electrician aisa nahi karta: ye pehli string theek karne ki jagah ek doosri string banata hai. Asli list program me aksar list ko khud badalne ko kaha jaata hai, `O(1)` extra memory ke saath, kyunki doosra code abhi bhi head pakde hue hai.

Ek aur dheema "swabhavik" idea bhi hai: pehla fuse bulb dhoondho, use hatao, phir **plug se dobara shuru karo**. Ye bhi sahi hai, par har restart saare acche bulbs par phir se chalta hai, to lambi string jisme fuse bulbs end ke paas hon `O(n^2)` leti hai. Dono samasyaon ka ilaaj ek hi hai: kabhi restart mat karo, aur kabhi copy mat karo. Ek baar chalo, aur chalte-chalte relink karo.

### Optimal

Chalo pehle boxes aur arrows se beech ka ek bulb hatate hain. `v = 7`, aur bulb 2 fuse hai.

```text
before:   head -> [1|3] -> [2|7] -> [3|4] -> 0
after:    head -> [1|3] ----------> [3|4] -> 0
```

Ek link badla: `nxt[1]` pehle 2 tha aur ab 3 hai, jo `nxt[2]` hai. To `prev = 1` aur `cur = nxt[prev] = 2` ke saath, removal ek line hai:

```python
nxt[prev] = nxt[cur]
```

Ab zaroori hissa: **removal ke baad `prev` kya karta hai?** Kuch nahi. Upar wali line ke baad `nxt[prev]` bulb 3 hai, jise humne abhi jaancha nahi. Agar hum `prev` ko bhi hila dete, to bulb 3 ke upar se koodh jaate. To:

- agar `cur` fuse hai: use alag karo, aur **ruko**;
- agar `cur` accha hai: `prev` ko `cur` par **le jao**.

Ye har us bulb ko sambhalta hai jiske aage koi bulb hai. Pehle bulb ke liye hum ek bana lete hain: **dummy**. Loop se pehle `nxt[dummy] = head` aur `prev = dummy`. Ab plug wala bulb bas "`prev` ke baad wala bulb" hai, baaki har bulb ki tarah. Jab plug wala bulb fuse ho, to line `nxt[prev] = nxt[cur]` `nxt[dummy]` badalti hai, matlab pehla bulb badal jaata hai. End me bacha hua pehla bulb seedha `nxt[dummy]` hai.

```python
def remove_all(col, nxt, head, v):
    dummy = len(nxt) - 1
    nxt[dummy] = head
    prev = dummy
    while nxt[prev] != 0:
        cur = nxt[prev]
        if col[cur] == v:
            nxt[prev] = nxt[cur]
        else:
            prev = cur
    return nxt[dummy]
```

Chalo pehla sample haath se chalate hain. Wire ka kram `3 6 1 7 4 2 5`, uske saath colours `2 2 5 2 2 8 2`, `v = 2`, aur dummy index 8 hai. Shuru me `nxt[8] = 3` aur `prev = 8`.

```text
prev  cur  col[cur]  action                   chain after (from dummy)
8     3    2         nxt[8] = nxt[3] = 6      6 1 7 4 2 5
8     6    2         nxt[8] = nxt[6] = 1      1 7 4 2 5
8     1    5         keep, prev = 1           1 7 4 2 5
1     7    2         nxt[1] = nxt[7] = 4      1 4 2 5
1     4    2         nxt[1] = nxt[4] = 2      1 2 5
1     2    8         keep, prev = 2           1 2 5
2     5    2         nxt[2] = nxt[5] = 0      1 2
2     -    -         nxt[2] = 0, stop         1 2
```

Saat bulbs, kaam ki saat rows. Function `nxt[8] = 1` lautata hai, aur 1 se walk `1 2` print karta hai. Match karta hai.

Rows 1 aur 2 dekho: `prev` lagaatar do removals tak dummy par rukta hai, aur bilkul isi tarah plug ke dono fuse bulbs gayab hote hain. Rows 4 aur 5 beech me yahi karti hain. Aur row 7 aakhri bulb ko uska `0` `nxt[2]` me copy karke hatati hai, to chain ke end ko koi special case nahi chahiye.

Ab doosre sample ki poori fuse string: bulbs `2 3 1`, sab colour 4, `v = 4`.

```text
prev   cur  action
dummy  2    nxt[dummy] = 3
dummy  3    nxt[dummy] = 1
dummy  1    nxt[dummy] = 0
dummy  -    stop
```

Function `0` lautata hai, aur `main` `EMPTY` print karta hai. Dummy kabhi nahi hila, aur humne kabhi aisa bulb nahi chhua jo maujood nahi.

> **Note:** Dummy node ek trick hai jo tum kai list problems me use karoge: hatana, front par jodna, merge karna, todna. Jab bhi "pehle node" ko apna alag `if` chahiye, poochho ki kya uske aage ek dummy wo `if` gayab kar dega.

Ye hamesha sahi kyun hai? Loop ke har round se pehle ye vaakya sach rakho: **"dummy se `prev` tak ki chain me theek wahi acche bulbs hain jo ab tak jaanche gaye, kram me, aur `nxt[prev]` pehla bulb hai jo abhi jaancha nahi gaya."** Shuru me ye sach hai: kuch jaancha nahi gaya, `prev` dummy hai, aur `nxt[prev]` plug wala bulb hai. Fuse `cur` alag hota hai, to wo chain me nahi, aur `nxt[prev]` agla bina jaancha bulb ban jaata hai: abhi bhi sach. Accha `cur` jaanche hue hisse me judta hai, aur `prev` us par aata hai: abhi bhi sach. Loop tab rukta hai jab kuch bina jaancha nahi bachta, to dummy se chain me theek acche bulbs hain, kram me.

Ab teen galat raaste jo dekhne layak hain.

**Galat raasta 1: head se shuru karna.** Dummy ke bina kai log `prev = head` likhte hain aur wahan se `nxt[prev]` jaanchte hain. Head khud kabhi nahi jaancha jaata. Pehle sample par bulb 3 bach jaata hai, aur uske peeche bulb 6 bhi: output `3 6 …` se shuru hota hai. **Seekh: jab kisi step ko "pehle wala node" chahiye, to pehle node ko bhi ek pehle wala node chahiye. Use dummy do.**

**Galat raasta 2: removal ke baad aage badhna.**

```cpp
if (col[cur] == v) nxt[prev] = nxt[cur];
prev = nxt[prev];   // always moves
```

Bulb 3 hatane ke baad `prev` bina jaanche bulb 6 par koodh jaata hai, to bulb 6 bach jaata hai. Beech me, bulb 7 hatane ke baad `prev` bulb 4 par koodhta hai, jo bhi fuse hai. **Seekh: removal ke baad `prev` ke peeche wala node naya aur bina jaancha hai. Sirf tab hilo jab rakho.**

**Galat raasta 3: bhool jaana ki sab kuch ja sakta hai.** Ek Java version pehle front ke fuse bulbs `while (head != null && head.col == v) head = head.next;` se hatata hai (accha) aur phir `cur = head` ke saath `while (cur.next != null)` chalata hai (bura). Poori fuse string par `head` `null` hai aur `cur.next` `NullPointerException` phenkta hai. C++ me `nullptr` ke saath yahi code undefined behaviour hai. **Seekh: har baar jab tum `x.next` ya `x->next` likho, poochho "kya `x` yahan null ho sakta hai?"**

## Code likho

Agar examples aur plan ho gaye, to ye hissa aasan hai. Likhne se pehle kuch sanity checks:

- Kya arrays ek jagah lambe hain, taaki dummy ki apni jagah ho? Haan, size `n + 2`.
- Kya loop se pehle `nxt[dummy] = head` set hai? Haan.
- Removal ke baad kya `prev` rukta hai? Haan. Rakhne ke baad kya wo `cur` par jaata hai? Haan.
- Kya hum `nxt[dummy]` lautate hain, purana `head` nahi? Haan.
- Kya jawab `0` hone par hum `EMPTY` print karte hain? Haan.
- Kya har string ke liye arrays naye bante hain, taaki ek string doosri ke links na dekhe? Haan.

[[code-tabs]]

Dekho ye hissa kitna chhota hai. Asli kaam sochne me tha.

## Jaancho aur seekho

Chalo pehle sample par code ko dekhte hain: har frame ek bulb hai, ya to kaata gaya (`prev` rukta hai) ya rakha gaya (`prev` hilta hai).

[[visual:bulbs-dry-run]]

### Time complexity kya hai?

Loop ka har round ya to ek bulb alag karta hai ya `prev` ko ek bulb par le jaata hai. Har bulb zyada se zyada ek baar alag hota hai ya ek baar paar hota hai, to `n` bulbs wali string zyada se zyada `n` rounds leti hai, plus print ke liye ek walk. Time complexity har string ke liye `O(n)` hai, aur poore input ke liye `O(sum of n)`, zyada se zyada `5 · 10^4`.

### Space complexity kya hai?

Input arrays ke alawa hum dummy ke liye ek extra jagah aur do variables, `prev` aur `cur`, use karte hain. Ye `O(1)` extra space hai. Brute force ko `n` bulbs tak ki ek doosri list chahiye thi.

### Dilchasp observations

- Hataye gaye bulb ke paas abhi bhi uski purani `nxt` value hai. Ab koi uski taraf point nahi karta, to wo koi nuksaan nahi karta. Asli C++ nodes ke saath tum use yahan `delete` karte (uska `next` padhne ke baad), warna wo ek chhota leak ban jaata hai, bilkul jaise lesson ne chetaya tha.
- Dummy kabhi print nahi hota aur kabhi hatta nahi. Uski value se fark nahi padta, isiliye koi bhi khaali index chalta hai.
- Acche bulbs ka kram kabhi nahi badalta. Hatana sirf links ko chhota karta hai; wo kabhi peeche point nahi karta.
- Loop ki shart `nxt[prev] != 0` `prev` ke baad wala bulb jaanchti hai, khud `prev` ko nahi. `prev` kabhi `0` nahi hota: wo dummy par shuru hota hai aur sirf asli, acche bulbs par jaata hai. Isiliye andar koi null check nahi chahiye.
- Asli nodes ke saath loop lagbhag waisa hi padhta hai. Dummy ek saada `Node dummy;` hai jiska `next` head hai, `prev` `&dummy` se shuru hota hai, aur removal ki line ban jaati hai `prev->next = cur->next`. Java me `dummy` ek `new Node(0, 0)` hai aur line hai `prev.next = cur.next`. Array version aur pointer version wahi boxes aur arrows hain, do tarah se banaye hue.
- Ek string ka jawab kabhi doosri string par nirbhar nahi. Par arrays har string ke liye dobara bante hain, aur ye sirf safai nahi: pichli badi string se bacha dummy slot purane links me point karta.

### Aam galtiyan

- `prev = head` se shuru karna, to pehla bulb kabhi nahi jaancha jaata.
- Removal ke baad `prev` hilana, to do fuse padosiyon me se doosra bach jaata hai.
- `nxt[dummy]` ki jagah purana `head` lautana.
- Sab kuch hatne ke baad `head.next` padhna: `NullPointerException` ya crash.
- `EMPTY` ki jagah khaali line print karna.
- Dummy reset kiye bina strings ke beech arrays dobara use karna.

### Brute force ke saath testing

List me copy karne wala brute force stress test ka perfect saathi hai. Sirf do ya teen colours wali chhoti strings banao, taaki fuse bulbs aksar lagaatar aayein aur aksar plug par baithein. Aisi strings bhi rakho jinme har bulb fuse ho aur jinme koi nahi. Dono programs chalao aur compare karo. "Removal ke baad aage badhna" wale bug ko do fuse bulbs **lagaatar** chahiye, aur "head se shuru" wale bug ko ek fuse **plug** bulb; kam colours wala generator dono ko lagbhag har run me la deta hai.

### Hamare tests kaunse edge cases jaanchte hain

Ek bulb (fuse aur bina fuse), plug par do fuse bulbs, lagaatar teen fuse bulbs, end par fuse bulbs, fuse aur acche bulbs baari-baari, aisi strings jahan sab fuse hai (`EMPTY`), aisi strings jahan kuch fuse nahi, ek input me `10^4` chhoti strings, aur `5 · 10^4` bulbs ki akeli strings.

### Interview follow-ups

- "Dummy ke bina karo." Pehle head par fuse bulbs ko ek `while` se hatao, phir agar head null nahi, to wahi loop usse chalao. Ye chalta hai, par ye do loops aur ek extra null check hai; dummy chhota aur surakshit hai.
- "Recursion se karo." `removeAll(head)` = agar head null hai to null lautao; `head.next = removeAll(head.next)` set karo; agar head fuse hai to `head.next` lautao, warna `head`. Ye saaf hai, par iski depth `n` hai, jo kuch languages me `5 · 10^4` bulbs ke liye bahut gehri hai.
- "C++ me hataye nodes free karo." `cur` save karo, relink karo, phir `delete cur`. `cur->next` ko `delete` se pehle padho, kabhi baad me nahi.

**Reflection: chain se hatane ke liye tum pehle wale node ka link badalte ho, to `prev` ke saath ek kadam peeche chalo, removal ke baad ruko, aur aage ek dummy rakho taaki head bas ek aur node ho.**
