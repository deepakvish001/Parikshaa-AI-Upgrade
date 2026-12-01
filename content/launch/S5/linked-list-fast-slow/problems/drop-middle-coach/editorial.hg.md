## Samasya

**`n` coaches ki ek rake ek chain hai: `h` engine ke paas hai aur `next[i]` `i` ke peeche wala coach (`0` = koi nahi). Beech ka coach hatao, `n` even ho to pehla beech, links badal kar, ek hi baar chal kar aur `O(1)` extra memory ke saath. Bache hue codes print karo, ya `empty`.**

```text
Input                       Output
2                           42 63 25 8
5 2                         10 50 30 70 90
17 42 8 63 25
5 4 0 1 3
6 5
30 90 50 70 10 60
4 0 6 2 3 1
```

Pehli rake `2 4 1 5 3` hai, codes `42 63 17 25 8` ke saath. Beech jagah 3 hai, coach `1` code `17` ke saath, aur wo hatta hai. Doosri rake `5 3 6 1 4 2` hai, codes `10 50 60 30 70 90` ke saath. Iske do beech jagah 3 aur 4 hain, aur pehla, coach `6` code `60` ke saath, hatta hai.

## Samasya samjho

Turant code par mat koodo. Agar pehle ek system se samasya samjhoge, to baad me galti kam hogi.

> **Note:** Ye problem chapter ke do idea jodti hai: do speeds jo beech dhoondhti hain, aur pichhle chapter ka niyam ki node delete karne ke liye uske **pehle** wale node par khada hona padta hai. Trick ye hai ki dheema marker ek jagah pehle ruke, aur loop condition aur shuru ki jagahein milkar tay karti hain ki wo theek kahan rukta hai.

Chalo statement ko uske **key hisson** me todte hain:

- Har rake **links ki ek chain** hai: `h` engine ke paas hai, `next[i]` `i` ke peeche wala coach.
- **Jagah** engine se gini jaati hai, 1 se shuru. Coach number sirf ek label hai.
- Hatane wala coach jagah `(n + 1) / 2` par hai, integer division ke saath: odd `n` ke liye akela beech, even `n` ke liye **pehla** beech.
- Hum **relink** karte hain: beech ke aage wala coach ab uske peeche wale coach ki taraf point karta hai.
- Pehla coach hi hatne wala ho sakta hai (jab `n` 1 ya 2 ho), to jawab kahin naye se shuru ho sakta hai, ya khaali ho sakta hai.

Koi logic likhne se pehle, chalo function ka dhaancha likh lete hain jise hum bharenge:

```cpp
int deleteMiddle(vector<int>& nxt, int head) {
    // find the coach just before the middle
    // link it past the middle
    // return the (maybe new) first coach, or 0
}
```

Har line abhi nahi pata. Par ye pata hai ki andar kya jaata hai (links aur pehla coach) aur bahar kya aata hai (hatane ke baad pehla coach). Naya kram `nxt` ke andar rehta hai.

### Input ke baare me sawaal

- Kya rake me ek coach ho sakta hai? **Haan.** Wo khud apna beech hai, aur kuch nahi bachta.
- Kya rake me do coaches ho sakte hain? **Haan.** Beech jagah 1 aur 2 hain; jagah 1 hatti hai, to pehla coach badal jaata hai.
- Kya rake `1, 2, 3, …` ki tarah store hai? **Hamesha nahi.** Kram chain tay karti hai.
- Kya codes dohra sakte hain? **Haan.** Hum coach hatate hain, code nahi.
- Kitna bada? **`10^4` rakes tak, kul milakar zyada se zyada `5 · 10^4` coaches.**

### Output ke baare me sawaal

- Kya print karna hai? Bache hue **codes**, kram me, har rake ke liye ek line, ya shabd `empty`.
- Kya do output sahi ho sakte hain? **Nahi.** Hatane ki jagah tay hai.

### Kya store karein

Input ek **array pool** deta hai: coach `i` node `i` hai, `code[i]` uski value aur `nxt[i]` uska `next`, `0` null ki tarah. Hum ek khaali slot `n + 1` jodte hain, pehle coach ke aage ek **dummy** coach ki tarah. Asli nodes ke saath dummy ek local `Node` hai jiski value se fark nahi padta.

Ab hum input aur output samajh gaye. Chalo hal dhoondhte hain.

## Hal tak pahuncho

Pehle kuch examples dekhte hain. Har rake ko code se, kram me likhte hain, aur hatne wale coach par brackets lagate hain.

```text
42 63 [17] 25 8          ->  42 63 25 8
```

**Kyun ye example?** Ye saada odd case hai: ek beech, dono taraf do coaches. `17` hatane ke liye hume `63` ka link badalna hai, jo uske **pehle** wala coach hai. To jo marker chahiye wo `63` par rukta hai, `17` par nahi.

```text
10 50 [60] 30 70 90      ->  10 50 30 70 90
```

**Kyun ye example?** Lambai even hai. Beech `60` aur `30` hain, aur yard pehla chahta hai, `60`. To yahan marker ko `50` par rukna hai, jo jagah 2 hai. Doosre beech ke liye bana tareeka `60` par rukta aur uski jagah `30` hata deta.

```text
[5] 6                    ->  6
```

**Kyun ye example?** Do coaches ke saath pehla beech **pehla coach** hai. Uske aage relink karne ke liye koi coach nahi. Yahi case dummy ke bina wala code todta hai, aur yahi case hai jahan function ko naya pehla coach lautana padta hai.

Haath se chalane ke liye hum pehla sample lenge. Isme ek odd aur ek even rake hai, aur coach numbers mile-jule hain.

Kuch observations:

- Beech se pehle wala coach jagah `(n + 1) / 2 - 1` par hai, jo `(n - 1) / 2` ke barabar hai. `n = 1` aur `n = 2` ke liye ye jagah 0 hai, jo hai hi nahi; dummy use ghar deta hai.
- To hume ek dheema marker chahiye jo jagah `(n - 1) / 2` par khatam ho, dummy ko jagah 0 gin kar.
- Pichhli problem me slow aur fast dono jagah 1 par shuru hue aur slow `n / 2 + 1` par khatam hua. Hume neeche khatam hona hai. Do knob jawab hilate hain: slow kahan shuru hota hai, aur kaunsi loop condition use karte hain.

### Brute force

Sabse seedha idea rake ko ek list me copy karta hai. `h` se chalo, har code jodo, index `(n - 1) / 2` (0-based) delete karo, aur jo bache wo print karo.

```python
order = []
cur = head
while cur != 0:
    order.append(val[cur])
    cur = nxt[cur]
del order[(len(order) - 1) // 2]
print(" ".join(map(str, order)) if order else "empty")
```

Index check karo: `n = 5` ke liye index `2` jagah 3 hai; `n = 6` ke liye index `2` jagah 3 hai; `n = 2` ke liye index `0` jagah 1 hai. Sab sahi.

Ye `O(n)` hai aur chhote tests ka **checker** hai. Par ye rake copy karta hai, aur kaam rake ko khud badalna hai. Do-pass relink bhi chalta hai: `n` gino, phir dummy se jagah `(n - 1) / 2` tak chalo aur relink karo. Ye sahi hai aur `O(1)` extra hai, par rake par do baar chalta hai. Ek-pass tareeka do speeds use karta hai.

### Optimal

Slot `n + 1` par dummy rakho aur `nxt[dummy] = head` set karo. `slow` ko dummy par, jagah 0 par, shuru karo, aur `fast` ko pehle coach par, jagah 1 par. Har round `slow` ek coach chalta hai aur `fast` do. Hum **pehle-beech** wala loop use karte hain:

```python
while nxt[fast] != 0 and nxt[nxt[fast]] != 0:
    slow = nxt[slow]
    fast = nxt[nxt[fast]]
```

Yahan `fast` kabhi `0` nahi hota: wo ek asli coach par shuru hota hai, aur tabhi koodta hai jab do jagah aage wala coach ho. To dono checks `fast.next` aur phir `fast.next.next` hain, isi kram me.

**slow kahan rukta hai?** `r` rounds ke baad `slow` jagah `r` par hai aur `fast` jagah `1 + 2r` par. Loop tab tak chalta hai jab tak jagah `2 + 2r` aur `3 + 2r` hain, yaani jab tak `3 + 2r ≤ n`. Ye pehle aise `r` par rukta hai jahan `3 + 2r > n`, jo `r = (n - 1) / 2` hai. Ye theek beech se pehle wali jagah hai. Chalo list banate hain:

```text
n   slow stops at place   coach removed (place)
1   0 (dummy)             1
2   0 (dummy)             1
3   1                     2
4   1                     2
5   2                     3
6   2                     3
```

Table ko brute-force index `(n - 1) / 2` se milao: slow wala column theek wahi index hai, kyunki dummy har jagah ko ek neeche khiska deta hai. `n` 1 se 6 tak aisi table kisi bhi fast-slow loop ko check karne ka sabse tez tareeka hai. Kagaz par do minute lagte hain aur kuch bhi chalane se pehle lagbhag har off-by-one pakad leti hai.

Loop ke baad do lines kaam poora karti hain:

```python
mid = nxt[slow]
nxt[slow] = nxt[mid]
return nxt[dummy]
```

`mid` wo coach hai jo hatta hai. `slow` ab uske paar point karta hai. Aur `nxt[dummy]` nayi rake ka pehla coach hai: purana pehla coach, ya doosra agar pehla hata, ya `0` agar kuch na bacha.

```python
def delete_middle(nxt, head):
    dummy = len(nxt) - 1
    nxt[dummy] = head
    slow = dummy
    fast = head
    while nxt[fast] != 0 and nxt[nxt[fast]] != 0:
        slow = nxt[slow]
        fast = nxt[nxt[fast]]
    mid = nxt[slow]
    nxt[slow] = nxt[mid]
    return nxt[dummy]
```

Chalo pehla sample haath se chalate hain. Rake 1 `2 4 1 5 3` hai: `nxt[2] = 4`, `nxt[4] = 1`, `nxt[1] = 5`, `nxt[5] = 3`, `nxt[3] = 0`. Dummy slot 6 hai.

```text
rake 1: 2 4 1 5 3     (dummy = 6)
round  slow  fast  nxt[fast]  nxt[nxt[fast]]  go on?
start  6     2     4          1               yes
1      2     1     5          3               yes
2      4     3     0          -               no
mid = nxt[4] = 1 (code 17);  nxt[4] = nxt[1] = 5
rake: 2 4 5 3  -> 42 63 25 8
```

Rake 2 `5 3 6 1 4 2` hai, aur dummy slot 7 hai.

```text
rake 2: 5 3 6 1 4 2   (dummy = 7)
round  slow  fast  nxt[fast]  nxt[nxt[fast]]  go on?
start  7     5     3          6               yes
1      5     6     1          4               yes
2      3     4     2          0               no
mid = nxt[3] = 6 (code 60);  nxt[3] = nxt[6] = 1
rake: 5 3 1 4 2  -> 10 50 30 70 90
```

Dono mel khaate hain. Dhyaan do ki rake 2 me loop isliye ruka kyunki `fast` se **do** jagah aage wala coach nahi tha, jabki theek peeche wala tha. Wahi ek extra test `slow` ko pehle beech ke aage rakhta hai.

Ab doosra sample. Ek coach: dummy slot 2 hai, `slow = 2`, `fast = 1`, aur `nxt[1] = 0`, to loop nahi chalta. `mid = nxt[2] = 1`, phir `nxt[2] = nxt[1] = 0`, aur hum `0` lautate hain: `empty` print karo. Do coaches `1 → 2`: `nxt[1] = 2` par `nxt[2] = 0`, to phir koi round nahi. `mid = 1`, `nxt[dummy] = 2`, aur rake sirf coach 2 hai code `6` ke saath. Dummy ne dono cases ko aam bana diya.

> **Note:** "`slow` ko ek jagah peeche shuru karo" do pointers se mile target ke **pehle** wala node paane ka aam tareeka hai. Tum ise ek problem chhod kar agli problem me phir use karoge, end se k-va coach hatane ke liye: dummy se gap kholo, aur peeche wala marker target ke aage rukta hai.

Ye hamesha sahi kyun hai? Har round ki shuruaat me ye sach rakho: **"`slow` jagah `r` par hai aur `fast` jagah `1 + 2r` par, dummy ko jagah 0 gin kar."** Ye `r = 0` ke saath sach shuru hota hai, aur har round 1 aur 2 jodta hai. Humne dikhaya ki loop `r = (n - 1) / 2` par khatam hota hai, to `nxt[slow]` jagah `(n + 1) / 2` wala coach hai, jise hatana hai. Ek link badalna theek wahi coach hatata hai aur baaki har coach ko kram me rakhta hai.

Ab teen galat mod jo dekhne laayak hain.

**Galat mod 1: doosre beech wala loop.**

```python
while fast != 0 and nxt[fast] != 0:
    prev = slow
    slow = nxt[slow]
    fast = nxt[nxt[fast]]
nxt[prev] = nxt[slow]
```

Ye pichhli problem ka loop hai, ek `prev` ke saath jo `slow` ke peeche chalta hai. Ye **doosra** beech hatata hai. Rake 2 par ye code `30` hatata hai, aur do coaches par aakhri coach hata kar `5` print karta hai. Odd rakes par ye sahi hai, to odd lambai ka test ise nahi pakdega. **Seekh: beech dhoondhne wala loop tabhi copy karo jab check kar lo ki `n = 2` aur `n = 4` par wo kaunsa beech deta hai.**

**Galat mod 2: dummy nahi.**

```java
Node prev = null, slow = head, fast = head;
...
prev.next = slow.next;
```

`n ≥ 3` ke liye ye chalta hai: `prev` `slow` ke peeche chalta hai. `n = 1` ya `n = 2` ke liye loop kabhi nahi chalta, `prev` ab bhi `null` hai, aur `prev.next` `NullPointerException` phenkta hai. **Seekh: jab head khud delete ho sakta hai, uske aage ek dummy rakho; tab "pehle wala node" hamesha hota hai.**

**Galat mod 3: pehla check chhod dena.**

```cpp
while (fast->nextNode->nextNode != nullptr) { ... }
```

Ye ek jagah aage wala coach check kiye bina do jagah aage wala coach test karta hai. Jab `fast` aakhri coach par khada hai (`n = 1` ke liye shuru me hi, ya kisi bhi odd rake ke end par), `fast->nextNode` `nullptr` hai, aur uske through padhna undefined behaviour hai. Asal me program crash hota hai. **Seekh: har `.next` jo tum padhte ho wo kisi aisi cheez par ho jiska hona tumhe pehle se pata hai. Paas se door ki taraf check karo.**

## Code likho

Agar examples aur plan ho gaye, to ye hissa aasaan hai. Likhne se pehle kuch sanity checks:

- Kya arrays `n + 2` lambe hain (null ke liye slot 0, dummy ke liye slot `n + 1`)? Haan.
- Kya walk se pehle `nxt[dummy]` ko `head` set kiya? Haan.
- Kya `slow` dummy par aur `fast` `head` par shuru hota hai? Haan.
- Kya loop pehle-beech wala hai, paas wala check pehle? Haan.
- Kya hum `nxt[dummy]` lautate hain, `head` nahi? Haan.
- Kya jawab `0` hone par hum `empty` print karte hain? Haan.

[[code-tabs]]

C version dummy slot dhoondhne ke liye `n` ko parameter ki tarah leta hai. JavaScript version `Int32Array` use karta hai, jo zeros se bhara shuru hota hai, to dummy slot set karne se pehle saaf hai.

## Jaancho aur seekho

Chalo pehle sample par code ko chalte dekhte hain: har frame ek round hai, aur har rake ka aakhri frame wo link dikhata hai jo beech ko chhod kar aage judta hai.

[[visual:middle-coach-dry-run]]

### Time complexity kya hai?

Har round `fast` ko do coaches aage le jaata hai, to lagbhag `n / 2` rounds tak hote hain, har ek me constant kaam, aur hatane ke do steps. To Time complexity har rake ke liye `O(n)` hai aur poore input ke liye `O(sum of n)`, zyada se zyada `5 · 10^4`. Print karna rake par ek aur walk hai.

### Space complexity kya hai?

Input arrays ke alawa hum ek dummy slot aur teen variables use karte hain: `slow`, `fast` aur `mid`. Ye `O(1)` extra space hai.

### Dilchasp observations

- Pichhli problem ke muqable do cheezein badli: `slow` ek jagah pehle (dummy par) shuru hota hai, aur loop pehle-beech wala hai. Har badlav rukne ki jagah ko neeche le jaata hai. Dono milkar use `n / 2 + 1` se `(n - 1) / 2` par le aate hain.
- Ek aur jodi bhi chalti hai: dono ko dummy par shuru karo aur pehle-beech wala loop use karo. Tab `slow` jagah `n / 2` par khatam hota hai, jo **doosre** beech se pehle wala node hai. Ise `n = 4` par aazmao: ye jagah 3 hatata hai. Shuru ya condition me chhote badlav jawab ko ek se hila dete hain.
- Array pool me hataye gaye coach ke paas ab bhi uska purana `nxt` hai. Use koi dobara nahi padhta, to wo nuksaan nahi karta. C++ me asli nodes ke saath, agar wo `new` se bana tha to tum use `delete` karte; hamare C++ reference me pool ek `vector` hai, to free karne ko kuch nahi.
- Loop ko kabhi `n` nahi chahiye. Agar rake kisi aise stream se aati jise tum sirf ek baar padh sakte, to pehle-gino wala tareeka mumkin hi nahi hota, par ye phir bhi chalta.
- Kyunki dummy ka `next` usi line se update hota hai jo kisi bhi coach ko relink karti hai, "pehla coach hatao" wala case code me kahin bhi special nahi hai.

### Aam galtiyan

- Doosre beech wala loop use karna, to even rakes galat coach khoti hain.
- `slow` ko beech par hi rokna aur phir uske pehle wale coach tak pahunchne ka koi raasta na hona.
- Dummy nahi, to `n = 1` aur `n = 2` crash karte hain ya special code maangte hain.
- `nxt[dummy]` ki jagah `head` lautana; jab pehla coach hatta hai, purana `head` phir bhi print hota hai.
- `fast.next` se pehle `fast.next.next` check karna.
- Walk se pehle `nxt[dummy] = head` bhool jaana, to dummy `0` ki taraf point karta hai aur pehla round `slow` ko null par le jaata hai.
- Khaali ho chuki rake ke liye `empty` ki jagah kuch na print karna.

### Brute force ke against testing

`del order[(n - 1) // 2]` wala list brute force stress test ka saathi hai. Lambai 1 se 8 aur mile-jule numbers ki bahut saari chhoti rakes banao. Doosre-beech wale bug ko even lambai chahiye, bina-dummy wale bug ko `n ≤ 2` chahiye, aur chhoote check ko odd lambai. Hamare `anti` tests me 1 ya 2 coaches ki `10^4` rakes hain, aur bahut saari chhoti even rakes.

### Hamare tests kaunse edge cases check karte hain

Ek coach (output `empty` hai), lagataar kai ek-coach rakes, do coaches (pehla coach jaata hai), ulte store hue teen coaches, ek input me lambai 1 se 6 ki rakes, kram me aur ulti store hui rakes, dohraaye codes, sabse chhote aur sabse bade codes, aur `49999` aur `5 · 10^4` coaches ki akeli rakes.

### Interview follow-ups

- "Iski jagah doosra beech delete karo." `slow` ko dummy par aur `fast` ko bhi dummy par shuru karo, aur `fast.next != null && fast.next.next != null` use karo; ya aam doosre-beech wale loop ke peeche ek `prev` rakho.
- "List nahi, hataya gaya node lautao." `mid` rakho aur lautane se pehle `mid.next = null` karo, taaki wo baaki list ko saath na ghaseete.
- "Kya ho agar rake khaali ho sakti hai?" Tab `head` `0` hai aur `fast` null par shuru hota hai. Pehle khaali list check karo aur use waise hi lauta do.
- "Doubly linked list ka beech delete karo." Tum beech **par** ruk sakte ho, kyunki beech apna `prev` jaanta hai; par dono taraf do links theek karne padte hain.

**Seekh: do pointers se mila node delete karne ke liye dheeme pointer ko dummy se, ek jagah pehle rokna hai, aur loop par bharosa karne se pehle sabse chhote even case par check karo ki wo kaunsa beech deta hai.**
