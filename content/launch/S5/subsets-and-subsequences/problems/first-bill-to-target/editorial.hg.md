## Samasya

**Harish `n` cash packets ki line me se poore packets dekar theek `k` rupaye ka bill chukata hai. Har packet ko wo pehle dene ki koshish karta hai, aur sirf tab, jab wo kaam na kar sake, use rakh leta hai. Uske mile pehle tareeke ke indices print karo, ya `-1`. Ise ek recursive function `findFirst(a, i, sum, k, cur)` se likho jo `true` ya `false` lautata hai.**

```text
Input        Output
2            1 2
3 5          -1
4 1 3
2 4
1 2
```

`4 1 3` aur `k = 5` ke liye packets 1 aur 2 milkar `4 + 1 = 5` dete hain. `1 2` aur `k = 4` ke liye kuch kaam nahi karta.

## Samasya samjho

Seedhe code par mat koodo. Agar hum pehle samasya ko ek system se samajh lein, to baad me galtiyan kam hoti hain.

> **Note:** Interview me code likhne se pehle apne sawaal poochho. Yahan do sawaal sabse zaroori hain: "jab kai jawab hon to kaunsa chahiye?" aur "jab ek bhi na ho to kya print karun?"

Statement ko uske **key parts** me todte hain:

- Har packet **diya ya rakha** jaata hai: har packet ke do choices, to kul `2^n` choices.
- Diye gaye packets ka jod **theek** `k` hona chahiye, "zyada se zyada" nahi.
- **Kai** sahi sets ho sakte hain. Hume Harish ke kram me sirf **pehla** chahiye.
- Harish ka kram: **packet `i` ko rakhne se pehle do**, pehle packet 1, phir packet 2, aur aise hi aage.
- Hum **1-based indices** print karte hain, badhte kram me, ya `-1`.
- Function **bool lautata hai**, aur jab wo `true` lautaye tab list `cur` me jawab hota hai.

Koi bhi logic se pehle, us function ka dhaancha likhte hain jise hum bharenge:

```cpp
bool findFirst(const vector<int>& a, int i, int sum, int k, vector<int>& cur) {
    // base case: i == n, every packet is decided
    // try "give packet i" first; if it works, stop at once
    // else undo, and try "keep packet i"
}
```

Abhi har line nahi pata. Par ye pata hai ki ye kya vaada karta hai: "**kya `i` se aage ke packets bill poora kar sakte hain, agar hum pehle hi `sum` rupaye de chuke hain?**" Aur jab jawab haan ho, `cur` me indices hote hain.

### Input ke baare me sawaal

- Kya `n` 1 ho sakta hai? **Haan.** Tab jawab `1` ya `-1` hai.
- Kya do packets me same rakam ho sakti hai? **Haan.** Wo phir bhi alag packets hain, alag indices ke saath.
- Kya `k` 0 ho sakta hai? **Nahi**, `k ≥ 1`. To khaali choice kabhi kaam nahi karti.
- Kya sums `int` me aate hain? **Haan**: zyada se zyada `20 · 10^6 = 2 · 10^7`.

### Output ke baare me sawaal

- Kai sahi sets? Harish ke kram me **sirf pehla print karo**.
- Koi sahi set nahi? **`-1` print karo.**
- Indices kis kram me print karein? **Badhte kram me.** Hamari search unhe apne aap isi kram me jodti hai.

Ab hum input aur output samajh gaye. Chalo hal dhoondhte hain.

## Hal tak pahuncho

Pehle kuch examples dekhte hain. Har ek ke liye socho: kaunse sets kaam karte hain, aur Harish pehle kis se milta hai?

```text
a = 4 1 3, k = 5   ->  sets that work: {1, 2}         ->  1 2
```

**Kyun ye example?** Ye sabse chhota case hai jahan pehli koshish fail hoti hai. 4, 1 aur 3 dene se 8 banta hai, zyada. Harish ko packet 3 wapas lekar rakhna padta hai. Tab `4 + 1 = 5` kaam karta hai.

```text
a = 2 3 5 1, k = 5  ->  sets that work: {1, 2}, {3}   ->  1 2
```

**Kyun ye example?** Ek akela packet, packet 3, theek 5 hai. Wo "sabse simple" jawab lagta hai. Par Harish pehle packet 1 try karta hai, aur packet 1 ke saath ek tareeka hai (`2 + 3`). To jawab `1 2` hai, `3` nahi. Kram ka niyam faisla karta hai, set ka size nahi.

```text
a = 1 1 1 1 1 1, k = 3  ->  20 sets work  ->  1 2 3
```

**Kyun ye example?** Barabar packets. 3 packets ka har choice kaam karta hai. Harish packet 1, packet 2 aur packet 3 deta hai, aur baaki rakh leta hai. Jo search pehle jawab par nahi rukti, wo `4 5 6` print kar sakti hai.

Kuch observations:

- Harish ki aadat bilkul lesson ka **pick / not-pick tree** hai, pick branch left me. Wo leaves ko left se right chalta hai.
- "Pehla tareeka" wo **sabse left leaf** hai jiska sum `k` ho.
- Isi baat ko aise bhi keh sakte hain: packet 1 lo agar kisi sahi set me wo hai; un sets me se packet 2 lo agar kisi me ab bhi hai; aur aise hi aage. Isi liye pehla jawab ek hi hota hai.
- Jaise hi wo leaf mile, **baaki kuch maayne nahi rakhta**. Poori search rok deni chahiye.

### Brute force

Sabse seedha idea: saare `2^n` choices ki list banao aur Harish ke kram me check karo. Ek choice ko `n` bits me likho, packet 1 **sabse left** bit, "do" ke liye 1 aur "rakho" ke liye 0.

Har packet par Harish 0 se pehle 1 try karta hai. To wo choices se is number ke **ghatte** kram me milta hai: pehle `11…1`, aakhir me `00…0`. Brute force ek loop hai:

```python
for mask in range((1 << n) - 1, -1, -1):
    picked = [i for i in range(n) if mask >> (n - 1 - i) & 1]
    if sum(a[i] for i in picked) == k:
        print the indices of picked; stop
```

Ye sahi hai, aur chhote `n` ke liye achha check hai. Par ye har choice ki poori list banata hai, `O(2^n · n)` kaam, `n = 20` ke liye lagbhag `2 · 10^7` steps. Aur ye recursion ke andar rukna nahi sikhata. Isse behtar karte hain.

### Optimal

Hum pick / not-pick recursion lete hain, aur use **bool lautane** dete hain. Bool ka matlab hai "mere neeche ek tareeka mil gaya". Plan chaar hisson me:

- **Vaada.** `findFirst(a, i, sum, k, cur)` `true` lautata hai agar packets `i … n − 1`, pehle diye gaye `sum` me jud kar, theek `k` tak pahunch sakte hain. `true` par `cur` me pehle aise tareeke ke indices hote hain.
- **Base case.** `i == n`: har packet ka faisla ho chuka. `sum == k` lautao.
- **Pehle do.** `i + 1` ko `cur` me push karo. `findFirst(a, i + 1, sum + a[i], k, cur)` call karo. Agar wo `true` lautaye, **turant `true` lautao**, aur pop mat karo: `cur` hi jawab hai.
- **Undo, phir rakho.** Agar usne `false` lautaya, to `cur` se `i + 1` pop karo. Phir `findFirst(a, i + 1, sum, k, cur)` lautao.

```python
def find_first(a, i, s, k, cur):
    if i == len(a):
        return s == k
    cur.append(i + 1)
    if find_first(a, i + 1, s + a[i], k, cur):
        return True
    cur.pop()
    return find_first(a, i + 1, s, k, cur)
```

Jaldi waala `return True` **pehla** tareeka kyun deta hai? Left branch hamesha right se pehle poori try hoti hai. To leaves left se right dekhe jaate hain, aur pehla `true` sum `k` waale sabse left leaf se aata hai. Phir uske upar ka har frame apni call se `true` dekhta hai aur turant lautata hai. Koi frame kabhi apni right branch par nahi jaata.

Pehle sample ke bill 1, `a = 4 1 3`, `k = 5`, par index 0 se haath se chalaate hain. Tree ka wo hissa jo ye dekhta hai:

```text
f(0, sum 0)                       cur = []
├── give 4: f(1, sum 4)           cur = [1]
│   ├── give 1: f(2, sum 5)       cur = [1, 2]
│   │   ├── give 3: f(3, sum 8)   cur = [1, 2, 3]   leaf: 8 != 5, false
│   │   │   pop 3                 cur = [1, 2]
│   │   └── keep 3: f(3, sum 5)   cur = [1, 2]      leaf: 5 == 5, true
│   │   f(2) returns true
│   └── (keep 1 is never tried)
│   f(1) returns true, no pop
└── (keep 4 is never tried)
f(0) returns true: print 1 2
```

Ab stack frames, ek-ek step:

1. `f(0, 0)` 1 push karta hai aur `f(1, 4)` call karta hai.
2. `f(1, 4)` 2 push karta hai aur `f(2, 5)` call karta hai.
3. `f(2, 5)` 3 push karta hai aur `f(3, 8)` call karta hai.
4. `f(3, 8)` ek leaf hai. `8 != 5`, ye `false` lautata hai.
5. Wapas `f(2, 5)` me: do waali branch fail hui. 3 pop karo, to `cur = [1, 2]`. `f(3, 5)` call karo.
6. `f(3, 5)` ek leaf hai. `5 == 5`, ye `true` lautata hai.
7. `f(2, 5)` wahi `true` lautata hai.
8. `f(1, 4)` apni do waali call se `true` dekhta hai. Turant `true` lautata hai.
9. `f(0, 0)` bhi yahi karta hai. `cur = [1, 2]` jawab hai.

Sirf **5 calls**. `n = 3` ke poore tree me `2^4 − 1 = 15` calls hain. Doosre sample ke bill 1, `5 2 7 3 1` aur `k = 6`, par search 63 me se 31 calls karti hai.

> **Note:** Sirf base case `sum == k` dekhta hai. Beech ka frame khud kabhi faisla nahi karta. Wo bas neeche se mila `true` ya `false` aage badha deta hai. Yahi leap of faith hai: bharosa rakho ki neeche ki call apne sawaal ka jawab deti hai.

Bill 2, `a = 1 2`, `k = 4`, ka koi jawab nahi. Search saare 4 leaves dekhti hai (sums 3, 1, 2 aur 0), har do undo hota hai, aur `f(0, 0)` `false` lautata hai. Hum `-1` print karte hain, aur `cur` phir se khaali hai, jaisa hona chahiye.

Ek aur haath se run karte hain, `2 3 5 1` aur `k = 5` par, kyunki yahan kram sach me jawab tay karta hai. Do sets kaam karte hain: packets 1 aur 2 (`2 + 3`), aur akela packet 3.

```text
f(0, 0)  give 2
  f(1, 2)  give 3
    f(2, 5)  give 5
      f(3, 10)  give 1 -> leaf 11, false; pop; keep 1 -> leaf 10, false
      f(3, 10) returns false; pop 3
    f(2, 5)  keep 5
      f(3, 5)  give 1 -> leaf 6, false; pop; keep 1 -> leaf 5, true
  true goes up: cur = [1, 2]
```

Search packet 3 dene waale subtree me bhi kuch leaves kharch karti hai, aur wo sab fail hote hain. Phir leaf "1 do, 2 do, 3 rakho, 4 rakho" ka sum 5 hai, aur search ruk jaati hai. Akela packet 3 baad ka leaf hai, tree ke right half me, aur wahan kabhi pahuncha hi nahi jaata.

`true` ke pal stack par frames gino: `f(0)`, `f(1)`, `f(2)`, `f(3)` aur leaf `f(4)`. Ye `n + 1 = 5` frames hain. Chaaron non-leaf frames bas ek aur line chalayenge, `return true`, aur khatam. To "rukne" ki keemat bahut chhoti hai: har level par ek return.

Ye safe kyun hai ki `f(1, 2)` kabhi "packet 2 rakho" try nahi karta? Kyunki statement kehta hai ki Harish packet 2 **tab lega jab bhi uske saath koi tareeka ho**, aur humne abhi ek dhoondh liya. Packet 2 rakhne waala har tareeka uske kram me baad me aata hai, to wo kabhi jawab nahi ho sakta. Jaldi return sirf tez nahi hai; ye bilkul statement ka niyam hai.

Ab kuch galat raaste jo dekhne layak hain.

**Galat raasta 1: sab kuch dhoondho aur aakhri jawab rakho.** Function kuch nahi lautata. Har achhe leaf par ye `cur` ki copy save karta hai:

```python
def find_all(a, i, s, k, cur):
    global best
    if i == len(a):
        if s == k:
            best = list(cur)
        return
    cur.append(i + 1)
    find_all(a, i + 1, s + a[i], k, cur)
    cur.pop()
    find_all(a, i + 1, s, k, cur)
```

Har naya jawab purane ko overwrite karta hai. Aakhir me `best` me Harish ke kram ka **aakhri** tareeka hota hai. `1 1 1 1 1 1` aur `k = 3` ke liye ye `4 5 6` print karta hai. Ye dheema bhi hai: hamesha saare `2^n` leaves dekhta hai. **Seekh: pehla jawab rakhna hai to pehle jawab par ruko. Bool return wo tool hai jo har frame ko rokta hai.**

**Galat raasta 2: dene se pehle rakho.** Dono branches ki jagah badal do. Search ab bhi aisa set dhoondhti hai jo `k` banata hai, to kai tests par sahi lagti hai. Par ye ek **alag** tree ka sabse left leaf dhoondhti hai. `2 3 5 1` aur `k = 5` ke liye ye `1 2` ki jagah `3` print karti hai. **Seekh: jab statement ek kram tay kare, to tumhari recursive calls ka kram jawab ka hissa hai.**

**Galat raasta 3: pop bhool jaana.** Java me:

```java
cur.add(i + 1);
if (findFirst(a, i + 1, sum + a[i], k, cur)) return true;
return findFirst(a, i + 1, sum, k, cur);   // i + 1 is still in cur
```

`sum` ab bhi sahi hai, kyunki wo parameter hai: har frame ki apni copy. Par `cur` **ek shared list** hai. Upar ke haath se run me step 5 3 ko pop nahi karta, to jawab `1 2 3` print hota hai, jabki diye gaye packets ka jod sirf 5 hai. **Seekh: call se pehle jo push karo, call ke baad use pop karo, jab tak tum jawab nahi lauta rahe.**

## Code likho

Agar examples aur plan ho gaye, to ye hissa aasaan hai. Likhne se pehle kuch sanity checks:

- Kya base case `sum == k` **sirf `i == n` par** check karta hai? Haan. Pehle har packet ka faisla hona chahiye.
- Kya "do" ko "rakho" se **pehle** try kiya? Haan.
- `true` par kya hum **bina** pop kiye lautate hain? Haan: `cur` hi jawab hai.
- `false` par kya hum rakho waali call se **pehle** pop karte hain? Haan.
- Kya `cur` shared hai, copy nahi? C++ me ye `vector<int>&` ki tarah jaata hai; Java me ye ek `ArrayList` hai, aur `cur.remove(cur.size() - 1)` aakhri element ko index se hatata hai. C me `cur` ek array hai, apni lambai `len` ke saath.
- Kya depth safe hai? Zyada se zyada 21 frames.
- Kya `cur` sirf tab print hota hai jab pehli call `true` lautaye? Haan, warna hum `-1` print karte hain.

Kuch language notes. C++ me list `vector<int>& cur` hai, `push_back` aur `pop_back` ke saath. Java me ye `ArrayList<Integer>` hai, `add` aur `remove(cur.size() - 1)` ke saath; `int` ke saath seedha `remove(x)` **index** se hatata hai, to hamesha aakhri index do, value kabhi nahi. Python me `cur.append` aur `cur.pop()`. C me list nahi hoti, to hum ek array `cur` aur uski lambai `len` rakhte hain, aur "pop" bas `len--` hai. Hum `cur` sirf ek baar print karte hain, `main` me, jab pehli call `true` lautaye. Recursion ke andar hum use kabhi copy nahi karte, to search koi extra memory nahi leti.

[[code-tabs]]

Dekho ye hissa kitna chhota hai. Asli kaam sochne me tha.

## Jaancho aur seekho

Chalo pehle sample par code ko step by step dekhte hain: leaves `false` ya `true` lautate hain, fail hua do undo hota hai, aur pehla `true` har frame se upar jaata hai.

[[visual:first-bill-dry-run]]

### Time complexity kya hai?

Worst case me koi jawab nahi hota, ya jawab aakhri leaves me se ek hota hai. Tab search poora tree dekhti hai: `2^(n+1) − 1` calls, har ek `O(1)` kaam. Time complexity har bill ke liye `O(2^n)` hai, `n = 20` ke liye lagbhag 2.1 million calls. `t ≤ 3` ke saath ye har language me tez hai, Python bhi. Jab jawab jaldi aata hai, search jaldi rukti hai aur bahut tez hoti hai.

### Space complexity kya hai?

Stack me zyada se zyada `n + 1` frames hote hain, aur `cur` me zyada se zyada `n` indices. To `O(n)`. Hum saare choices ki list kabhi nahi banate.

### Dilchasp observations

- Ek hi tree teen sawaalon ke kaam aata hai. **Sab print karo** har leaf dekhta hai. **Gino** leaves jodta hai. **Ek dhoondho** bool lautata hai aur rukta hai. Sirf base case aur combine step badalte hain.
- Jawab sabse left achha leaf hai. Ye wahi hai jo **sabse bada** mask hai jab packet 1 sabse left bit ho, isi liye brute force `2^n − 1` se neeche loop karta hai.
- Har value positive hai, to jis branch ka `sum` `k` paar kar gaya wo kabhi wapas nahi aa sakti. Aisi branches rokna **pruning** kehlaata hai. Ye jawab nahi badalta, aur tum ise aage ki problems me use karoge. Yahan saadi search hi kaafi tez hai.
- `sum` ko undo nahi chahiye kyunki wo **parameter** hai: har frame ka apna. `cur` ko undo chahiye kyunki wo **shared** hai.

### Aam galtiyan

- Pehle jawab ke baad bhi dhoondhte rehna, aur aakhri mila hua print karna.
- "Do" se pehle "rakho" try karna.
- Fail hue do ke baad pop bhool jaana.
- Safal do ke baad bhi pop karna: upar jaate waqt indices gaayab ho jaate hain, aur tum chhoti, galat list print karte ho.
- C++ me `cur` ko value se lena (`vector<int> cur`): har frame ko apni copy milti hai, aur frames lautne par jawab kho jaata hai. Ise `vector<int>& cur` ki tarah bhejo.
- 0-based indices print karna.

### Hamare tests kaunse edge cases check karte hain

Ek packet jo bill hai ya bahut bada hai; `k` total se upar; `k` total ke barabar (saare indices); barabar packets (pehle waale, aakhri waale nahi); ek akela packet jo kaam karta hai par uske pehle ek jodi pehle aati hai; aakhri packet akela hi ek jawab, lambi search ke ant me mila; teen bills bina jawab ke aur `n = 20`, har ek ke poore `2^20` leaves.

### Interview follow-ups

- "Iske bajaye **aakhri** tareeka print karo." Kram badlo: dene se pehle rakho, aur pehle `true` par ruko.
- "**Sabse kam** packets waala tareeka print karo." Pehla tareeka hamesha sabse chhota nahi hota. Saare leaves dekh kar sabse achha rakhna padega, ya size ke hisaab se dhoondhna padega.
- "Agar `n = 40` ho to?" `2^40` leaves bahut zyada hain. Packets ko do halves me baanto aur half sums ko jodo: ye meet in the middle hai, is chapter ki aage ki ek problem.
- "Sirf haan ya na batao, aur tareeke bhi gino." Haan ya na ke liye wahi bool function chalta hai aur `cur` nahi chahiye. Ginti ke liye ek number lautao: leaf 1 ya 0 lautata hai, aur node do waali ginti plus rakho waali ginti lautata hai. Ginti kabhi jaldi nahi ruk sakti, kyunki har leaf maayne rakhta hai.
- "Agar packets negative ho sakte hon to?" Search phir bhi chalti hai, par `sum > k` par pruning galat ho jaati hai.

**Reflection ek naye idea ko purane se jodta hai: `break` ek loop ko rokta hai, aur bool return recursion ka `break` hai; ye jawab se lekar pehli call tak raaste ke har frame ko rokta hai.**
