## Samasya

**Alag-alag values ek tay order me aati hain; har value ke liye print karo ki usse pehle aayi values me se kitni usse chhoti hain.**

```
Input:
6
40 10 70 20 60 30

Output:
0 0 2 1 3 2
```

40 pehle aata hai, to usse pehle koi nahi: 0. 10 40 se chhota hai: 0. 70 40 aur 10 dono se bada hai: 2. 20 sirf 10 se bada hai: 1. 60 40, 10 aur 20 se bada hai, par 70 se nahi: 3. 30 10 aur 20 se bada hai: 2.

## Samasya samjho

Turant code par mat koodo. Pehle statement dheere padhte hain aur har zaroori baat nikaalte hain.

Statement ko tod kar dekho:

- **Saari values alag hain.** Kinhi 2 players ka score same nahi. To kinhi 2 values me ek sakht roop se chhoti hai.
- **Sirf pehle ki values ginti hain.** Position `i` wali value ke liye hum positions 1 se `i - 1` tak dekhte hain. Jo chhoti value baad me aaye wo iske liye nahi ginti.
- **"Chhoti" sakht hai.** Values alag hain, to yahan "chhoti" aur "badi nahi" ka matlab same hai, isliye barabar wale case ki chinta nahi.
- **Hum ginti print karte hain, jagah nahi.** 1st jawab hamesha 0 hai. Agar value ab tak sabse chhoti hai, to uska jawab 0 hai, 1 nahi.
- **Position `i` ka jawab 0 se `i - 1` tak hai.**
- **Saare jawab 1 line par, spaces se alag.**

Hal pata nahi, par dhaancha pata hai:

```
read n and the values -> for each value: count the smaller earlier values, then remember this value -> print the counts
```

> **Note:** Jawab "online" lagte hain: har ek sirf apne se pehle ki values par tika hai. Par poora input hume ek saath milta hai, aur koi value 2 bhejne se pehle jawab 1 ka intezaar nahi karta. To hume pehle har value padhne aur phir jawab dene ki chhoot hai. Yahi chhoot Java hal ko mumkin banaati hai, jaise hum dekhenge.

### Input ke sawaal

- Kitni values? **1 se 8 · 10^4 tak.**
- Value kitni badi? **1 se 10^9 tak.** Ye 32-bit `int` me aati hai, jiski sabse badi value 2147483647 hai. Hum values ko sirf compare karte hain, kabhi jodte nahi.
- Kya values alag hain? **Haan, hamesha.**

### Output ke sawaal

- Kitne numbers? **Theek `n`**, 1 line par.
- Jawab kitna bada? **Zyada se zyada `n - 1`**, to `int` me aata hai.

Ab kaam pata hai. Chalo hal dhoondhte hain.

## Hal tak pahuncho

Chalo kuch chhote cases haath se hal karte hain, aur dekhte hain hamare haath kya karte hain.

**Example 1:** `40 10 70 20 60 30` → `0 0 2 1 3 2`.

**Kyun ye example?** Values upar-neeche koodti hain, to jawab na hamesha badhte hain na hamesha 0 hain. 70 aur 60 der se aate hain aur upar baithte hain, 10 jaldi aata hai aur neeche baithta hai. Har jawab ke liye pehle ki values ko sach me dekhna padta hai.

**Example 2:** `1 2 3 4 1000000000` → `0 1 2 3 4`.

**Kyun ye example?** Har nayi value pehle ki sabhi se badi hai, to position `i` ka jawab `i - 1` hai, sabse bada mumkin. Ye wahi input bhi hai jo dheemi ginti ko sabse zyada chot pahunchata hai, kyunki har count ko sabse zyada ginna padta hai. Isme sabse badi value 10^9 bhi hai.

**Example 3:** `1000000000 999999999 5 1` → `0 0 0 0`.

**Kyun ye example?** Har nayi value ab tak sabse chhoti hai, to har jawab 0 hai. Jo hal 1-based jagah print kare wo yahan 1 print karta hai, aur jo hal baad ki values bhi gine wo 1st value ke liye 3 print karta hai.

Humne haath se kya kiya? Har value ke liye humne pehle ki values par nazar daali aur chhoti wali gini. Ek samajhdaar haath pehle ki values ko kaagaz ki ek patti par **sorted** rakhta hai. Tab ginti bas itni hai ki "patti par kitni values us jagah ke left me hain jahan nayi value jaayegi". Jawab dene ke baad hum nayi value ko patti par uski jagah likh dete hain.

Observations:

- Patti sirf 1 tarah badalti hai: 1 nayi value insert hoti hai.
- Sawaal hamesha same hai: patti par kitni values `v` se neeche hain? Ise `v` ka **rank**, ya order, kehte hain.
- To hume aisa sorted container chahiye jo value insert bhi kare aur value ka rank bhi bataaye, dono O(log n) me.

### Brute force

Pehle kuch aisa likhte hain jiske sahi hone par hume poora bharosa ho. Har value ke liye pehle ki saari values par chalo.

```
for i from 1 to n:
    count = number of j < i with v[j] < v[i]
    print count
```

Ye saaf sahi hai. Par ye lagbhag `n^2 / 2` comparisons karta hai. `n = 8 · 10^4` ke saath ye lagbhag 3.2 · 10^9 hai. C++ ko bhi iske liye seconds chahiye, aur Python ko bahut zyada.

Ek lalchane wala shortcut hai. Saari values ek baar sort karo. Sorted list me `v` ki position `v` se chhoti values ki ginti hai. Har value ka ek binary search, total O(n log n). Chalo Example 1 par try karte hain. Sorted list hai 10 20 30 40 60 70. 40 ki position 3 hai, to 1st jawab 3 hai. **Lekin ye galat jawab deta hai!** 1st jawab 0 hona chahiye: jab 40 aata hai, usse pehle kuch nahi. Poori sorted list 10, 20 aur 30 ko bhi ginti hai, jo baad me aate hain. Sab kuch sort karna "poore input me kitni values chhoti hain" ka jawab deta hai, "kitni **pehle ki** values chhoti hain" ka nahi. Hume sirf ab tak aayi values ginni hain. Par is idea ko jeb me rakho; ye Java hal me wapas aata hai.

Ab chapter ke auzaar use karte hain. Pehle ki values C++ `set<int>` me rakho. `seen.lower_bound(v)` O(log n) me pehli aisi pehle ki value dhoondhta hai jo kam se kam `v` ho. Us position se pehle ki har value `v` se chhoti hai. To jawab `seen.begin()` se us position tak ke steps ki ginti hai: `distance(seen.begin(), seen.lower_bound(v))`. Java me yahi idea hai `seen.headSet(v).size()`, `v` se neeche ki saari values ke view ka size.

Dono O(log n) jaise lagte hain, aur dono chupchaap galat hain: wo O(k) hain, jahan `k` jawab hai. `set` ka iterator ek baar me sirf 1 node chal sakta hai, to `distance` `k` nodes par chalta hai. Java ka `headSet` ek view hai jisme size store nahi, to `size()` view par chal kar ginta hai. Badhti values par, Example 2 ki tarah, `k`-th line `k - 1` nodes par chalti hai, aur total phir lagbhag 3.2 · 10^9 steps hai. Humne dono programs 8 · 10^4 values par naape: 10 seconds ke baad bhi dono chal rahe the.

> **Note:** `std::set`, `TreeSet` ya `TreeMap` jaisa balanced search tree O(log n) me batata hai ki "`v` kahan jaayega?". Wo O(log n) me ye **nahi** batata ki "us jagah se pehle kitne elements hain?". Uske liye har node ko apne subtree ka size bhi rakhna hoga. Dono me se koi standard library aisa tree nahi deti.

### Optimal

**C++: `__gnu_pbds` ka order statistics tree.** GCC ke saath ek extra library aati hai jise "policy-based data structures" kehte hain. Iska `tree` `std::set` jaisa balanced search tree rakhta hai, aur policy `tree_order_statistics_node_update` ke saath har node apne subtree ka size bhi rakhta hai. Isse 2 nayi calls milti hain:

- `order_of_key(v)`: kitne elements `v` se **sakht roop se chhote** hain, O(log n) me.
- `find_by_order(k)`: us element ka iterator jisse theek `k` elements chhote hain, yaani 0 se ginti me `k`-th sabse chhota, O(log n) me.

`order_of_key(v)` aise kaam karta hai. Root se shuru karo aur aise neeche jao jaise `v` dhoondh rahe ho. Jab bhi search **right** mudta hai, left subtree ki har cheez, aur khud node, `v` se chhoti hai. To hum left subtree ka size plus 1 jodte hain. Jab search left mudta hai, hum kuch nahi jodte. Raaste me O(log n) nodes hain, to ginti O(log n) leti hai. Tree har insert ke dauraan stored sizes update karta hai, wo bhi O(log n) me.

Ek chhota example: maan lo tree me 10, 20, 40, 60 aur 70 hain, root par 40, uske left me 10 aur 20, aur uske right me 60, aur 70 60 ka right child hai. `order_of_key(65)` poochho. 40 par 65 bada hai, to hum right mudte hain aur left size 2 plus 1 jodte hain: ginti 3 hai. 60 par 65 phir bada hai, to hum right mudte hain aur 0 plus 1 jodte hain, kyunki 60 ka left child nahi: ginti 4 hai. 70 par 65 chhota hai, to hum left mudte hain aur kuch nahi jodte. Left child nahi hai, to hum 4 par rukte hain, aur sach me 10, 20, 40 aur 60 65 se neeche hain.

Declaration lambi hai, to hum use ek naam dete hain:

```cpp
#include <ext/pb_ds/assoc_container.hpp>
#include <ext/pb_ds/tree_policy.hpp>
using namespace __gnu_pbds;
typedef tree<int, null_type, less<int>, rb_tree_tag, tree_order_statistics_node_update> ordered_set;
```

`int` key hai, `null_type` ka matlab "koi mapped value nahi", to ye set ki tarah kaam karta hai. `less<int>` order hai, aur `rb_tree_tag` red-black tree maangta hai. Phir loop har value ki 2 calls hai: `seen.order_of_key(v)` print karo, phir `seen.insert(v)`.

> **Note:** `__gnu_pbds` ek **GCC extension** hai, standard C++ nahi. Ye g++ ke saath chalta hai, jo lagbhag har judge use karta hai, par MSVC ke saath nahi. Kuch log duplicates rakhne ke liye `less_equal<int>` likhte hain; isse `find` aur `erase` toot jaate hain. Agar values repeat ho sakti hain, to uski jagah pairs `(value, index)` rakho, jo hamesha alag hote hain.

**Java: pehle sab padho, phir Fenwick tree.** Java me order statistics tree nahi hai, aur `headSet(v).size()` O(k) hai, jaise humne dekha. To Java reference 1st note wali chhoot use karta hai: wo pehle saari values padhta hai. Phir wo upar fail hua idea, sab sort karna, wapas laata hai, par ek alag kaam ke liye. Sort jawab nahi deta. Wo har value ko 1 se `n` tak ek **jagah** deta hai: sabse chhoti value ko jagah 1, sabse badi ko jagah `n`. Values alag hain, to har jagah theek 1 value ki hai, aur `Arrays.binarySearch(sorted, v) + 1` use dhoondh leta hai.

Ab jagah ke number wale `n` dabbe socho, shuru me sab khaali. Jab value aati hai, hum poochhte hain "`p` se neeche number wale kitne dabbe pehle se nishaan lage hain?", aur phir dabba `p` par nishaan lagaate hain. Nishaan wale dabbe theek pehle ki values hain, aur `p` se neeche wale dabbe me chhoti value hai. To ginti hi jawab hai.

**Fenwick tree** (jise binary indexed tree bhi kehte hain) dono kaam O(log n) me karta hai. Ye 1 array `tree[1..n]` hai, jahan `tree[j]` rakhta hai ki `j` par khatam hone wale `j & -j` lambaai ke block me kitne nishaan wale dabbe hain. Yahan `j & -j` `j` ka sabse neeche ka set bit hai.

- `prefix(j)` `tree[j]` jodta hai, phir `j` se sabse neeche ka bit hataata hai, aur `j` 0 hone tak dohraata hai. Jin blocks par wo jaata hai wo 1 se `j` tak ko theek ek baar dhakte hain.
- `bump(j)` `tree[j]` me 1 jodta hai, phir `j` me sabse neeche ka bit jodta hai, aur jab tak `j ≤ n` hai dohraata hai. Ye theek wo blocks hain jinme dabba `j` hai.

Har loop `j` ka 1 bit badalta hai, to `n = 8 · 10^4` ke liye har ek zyada se zyada lagbhag 17 baar chalta hai. Jagah `p` wali value ka jawab `prefix(p - 1)` hai.

Chalo saude ke baare me imaandaar rahein. Fenwick hal ko saari values pehle se chahiye. Agar values sach me ek-ek karke aatin, aur agli value bhejne se pehle har jawab chahiye hota, to Java ko subtree sizes wala haath se likha balanced tree chahiye hota. Is problem me input poora maujood hai, to offline tareeka sahi aur chhota hai.

**Python, JavaScript aur C: Java jaisa hi.** Inme se kisi ki standard library me order statistics tree nahi hai, to teeno, yaani 3 languages, ek copy sort karti hain, binary search se har value ki jagah dhoondhti hain aur Fenwick tree use karti hain. JavaScript me `Int32Array` numbers ko value se sort karta hai; plain `Array` unhe strings ki tarah sort karega jab tak tum compare function na do.

Ye sahi kyun hai? C++ version me line `i` se pehle tree me theek positions 1 se `i - 1` tak ki values hain, aur `order_of_key(v)` unme se `v` se neeche wali ginta hai. Fenwick version me line `i` se pehle nishaan wale dabbe theek positions 1 se `i - 1` tak ki jagahein hain. `p` se neeche ke dabbe me `v` se chhoti value hai, aur har chhoti pehle ki value ka dabba `p` se neeche hai. To `prefix(p - 1)` theek chhoti pehle ki values ginta hai.

## Code likho

Agar plan saaf hai, to code chhota hai. Pehle sanity checks:

- Kya hum nayi value insert karne se **pehle** jawab dete hain, taaki wo khud ko na gine?
- C++ me, kya ye `order_of_key(v)` hai, jo sakht roop se chhoti values ginta hai, aur kya dono `pb_ds` headers include hain?
- Java me, kya har value ki jagah `binarySearch + 1` hai, aur kya jawab `prefix(p - 1)` hai, `prefix(p)` nahi?
- Kya 1st jawab 0 aata hai?
- Kya jawab 1 line par, spaces se alag, aakhir me 1 print ke saath print hote hain?

[[code-tabs]]

C++ loop 1 value padhta hai, `order_of_key(v)` output string me jodta hai, phir `v` insert karta hai. Java program `DataInputStream` par ek chhote haath se likhe reader se saare numbers padhta hai, jo numbers ki 1 lambi line jaldi sambhalta hai, ek copy sort karta hai, aur phir `prefix` aur `bump` ke saath wahi loop chalata hai. Python version `sorted` aur `bisect_left` se yahi karta hai, jawab list `out` me rakhta hai, aur aakhir me unhe join karta hai.

## Jaancho aur seekho

Chalo Python reference ko Example 1 par chalaate hain aur har step ke baad Fenwick tree dekhte hain.

[[visual:rank-dry-run]]

Sorted values 10, 20, 30, 40, 60, 70 hain, to jagahein hain: 40 → 4, 10 → 1, 70 → 6, 20 → 2, 60 → 5, 30 → 3. Value 40 dabbe 1 se 3 poochhti hai: koi nishaan wala nahi, to wo 0 print karti hai, phir dabba 4 par nishaan lagaati hai. Value 10 0 tak ke dabbe poochhti hai, yaani kuch nahi: 0, phir dabba 1 par nishaan. Value 70 dabbe 1 se 5 poochhti hai: dabbe 1 aur 4 par nishaan hai, to wo 2 print karti hai, phir dabba 6 par nishaan. Value 20 dabba 1 poochhti hai: 1, phir dabba 2 par nishaan. Value 60 dabbe 1 se 4 poochhti hai: dabbe 1, 2 aur 4 par nishaan hai, to 3, phir dabba 5 par nishaan. Value 30 dabbe 1 se 2 poochhti hai: 2. Output hai 0 0 2 1 3 2.

**Time complexity:** O(n log n). C++ me har value 1 `order_of_key` aur 1 `insert` leti hai, dono O(log n). Baaki languages me sort O(n log n) leta hai, aur har value 1 binary search, 1 `prefix` aur 1 `bump` leti hai, har ek O(log n).

**Space complexity:** tree ke liye O(n), ya sorted copy aur Fenwick array ke liye.

Dilchasp observations:

- **Jagah dhoondhna aur usse pehle ginna alag problems hain.** `std::set` aur `TreeSet` 1st ko O(log n) me hal karte hain, par 2nd ko O(k) me.
- **Stored subtree size search tree ko rank tree bana deta hai.** `tree_order_statistics_node_update` bas itna hi jodta hai.
- **Sab sort karna galat jawab hai par sahi auzaar.** Ye akele sawaal ka jawab nahi de sakta, par ye badi values ko 1 se `n` tak ki jagahon me badal deta hai, aur Fenwick tree jagahein ginta hai.
- **Offline ek chunaav hai jo tum kar sakte ho** jab bhi pehle jawab se pehle poora input maujood ho.

Humne kaise test kiya:

- Brute force, jo har value ko pehle ki saari values se compare karta hai, ne har chhota test jaancha.
- Badhti values har jawab ko jitna ho sake utna bada banaati hain, jo `set` par `distance` aur `headSet(v).size()` ko pakadta hai.
- Ghatti values har jawab ko 0 banaati hain, jo 1-based jagah aur poore input par ginti ko pakadta hai.
- Zigzag values aur lagbhag sorted values Fenwick tree ko seedhe cases se door jaanchti hain.
- 10^9 ke paas ki values jaanchti hain ki koi cheez chhoti values maan kar na chale.

Aam galtiyan:

- `distance(seen.begin(), seen.lower_bound(v))` ya `headSet(v).size()` se ginna, jo O(k) hain.
- Saari values sort karke har value ki position print karna, jo baad ki values bhi ginta hai.
- 1-based jagah print karna: `order_of_key(v) + 1`, ya `p` par nishaan ke baad `prefix(p)`.
- Ginne se pehle nayi value insert karna.
- `pb_ds` tree me `less_equal` use karna aur phir `erase` bulaana.

Is chapter ki related problems: `count-in-range-map` (kuch keys par chal kar range ki values ginna) aur `running-median-sets` (2 sorted halves jo beech ki value dete hain).

Interview follow-ups:

- **Agar pehle ki kitni values badi hain ye chahiye to?** Line `i` se pehle `i - 1` pehle ki values hain, to jawab `i - 1` minus chhoti wali ginti hai.
- **Saare "badi pehle ki" counts ka sum kya hai?** Wo sequence ke inversions ki ginti hai: aise pairs `j < i` jinme `v[j] > v[i]`. Wahi tree ise O(n log n) me nikaalta hai.
- **Agar values repeat ho sakein to?** `pb_ds` me `(value, index)` pairs rakho aur `order_of_key({v, -1})` bulaao. Fenwick tree me kuch nahi badalta: barabar values `bisect_left` se 1 jagah share karti hain, aur `prefix(p - 1)` abhi bhi sirf sakht roop se chhoti ginta hai.
- **Agar har value ke baad ab tak ka 3rd sabse chhota print karna ho to?** C++ me wo `*seen.find_by_order(2)` hai. Fenwick tree me bits par neeche chal kar wo sabse chhoti jagah dhoondho jiski prefix ginti 3 tak pahunche.

**Revision card:** har nayi value ke liye usse neeche ki pehle ki values ki ginti: C++ me `tree_order_statistics_node_update` wala `__gnu_pbds` tree use karo aur `insert(v)` se pehle `order_of_key(v)` print karo (GCC extension). Java me saari values padho, 1 se `n` tak jagahon ke liye ek copy sort karo, aur Fenwick tree use karo: `prefix(p - 1)` print karo, phir `bump(p)`. Kabhi `set` par `distance` ya `headSet(v).size()` nahi: dono O(k) hain.

**Search tree jaanta hai ki value kahan jaayegi; sirf size rakhne wala tree jaanta hai ki usse pehle kitni aayin.**
