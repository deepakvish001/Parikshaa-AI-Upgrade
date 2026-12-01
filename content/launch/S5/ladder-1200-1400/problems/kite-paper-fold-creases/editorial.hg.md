## Samasya

**`k` folds ke baad silvaton ka pattern niyam `S(1) = V`, `S(k + 1) = S(k) + V + (S(k) backwards, with V and M swapped)` se chalta hai. Har sawaal `(n, p)` ke liye `S(n)` ki jagah `p` wali silvat aur uski pehli `p` silvaton me `V` silvaton ki ginti print karo. Ise recursive `crease(n, p)` ke roop me likho.**

```text
Input      Output
4          M 4
3 6        M 2
3 3        V 2
2 2        V 1
1 1
```

`S(3) = VVMVVMM`. Jagah 6 par `M` hai; prefix `VVMVVM` me 4 `V` hain. Jagah 3 par `M` hai; `VVM` me 2 `V` hain.

## Samasya samjho

Turant code par mat koodo. Agar pehle ek system se samasya samjhoge, to baad me galti kam hogi.

> **Note:** Interview me code likhne se pehle apne sawaal poochho. Yahan sab kuch badalne wala sawaal hai "`n` kitna bada hai?". Agar `n` zyada se zyada 20 hota, to string banana theek tha. `n = 60` par string me `10^18` se zyada characters hain, to poora hal **string ko kabhi banaye bina** chalna chahiye.

Chalo statement ko uske **key hisson** me todte hain:

- Pattern ek **niyam** se bana hai: `k + 1` folds ka pattern `k` folds ke pattern se banta hai.
- `S(k)` me `2^k − 1` silvatein hain (jaancho: `1, 3, 7, 15, ...`).
- Har sawaal ke liye hume **do** cheezein chahiye: ek letter, aur ek **prefix par ginti**.
- `n` **60** tak jaata hai, `p` `2^60 − 1` tak.
- **20000** tak sawaal hain.

Koi logic likhne se pehle, chalo function ka dhaancha likh lete hain jise hum bharenge:

```cpp
long long crease(int n, long long p, char& letter) {
    // returns the number of V among the first p creases of S(n)
    // and writes the crease at position p into letter
}
```

Andar ka hissa abhi nahi pata. Par statement pehle hi kehta hai ki function recursive hai, aur `S(k + 1)` ka niyam sirf `S(k)` ki baat karta hai. To `crease(n, ...)` `crease(n − 1, ...)` ko bulayega.

### Input ke baare me sawaal

- Kya `n` 1 ho sakta hai? **Haan.** `S(1)` akeli silvat `V` hai, aur `p` 1 hona chahiye.
- Kya `p` hamesha ek asli silvat hai? **Haan**, `1 ≤ p ≤ 2^n − 1`.
- `p` kitna bada hai? `2^60 − 1 ≈ 1.15 · 10^18` tak. Ye signed 64-bit integer me aa jaata hai (`2^63 − 1 ≈ 9.2 · 10^18`), par 32 bits me **nahi**, aur JavaScript `Number` me **theek-theek nahi** (sirf `2^53` tak surakshit hai).
- Kitne sawaal? 20000 tak, har ek alag.

### Pattern ke baare me sawaal

- Kya `S(n − 1)`, `S(n)` ki shuruaat hai? **Haan**, niyam se. To pehli `2^(n−1) − 1` silvatein ek aur fold karne par kabhi nahi badalti. Isiliye baayen aadhe ka sawaal aakhri fold ko bas bhool sakta hai.
- Kya beech ki silvat hamesha `V` hai? **Haan**, har level par.
- Kya dono aadhe barabar hain? **Nahi.** Daayan aadha baayen aadhe ka ulta aur badla hua roop hai, to usme `V` se zyada `M` hain.

### Output ke baare me sawaal

- Sabse chhoti ginti kya hai? **1**: pehli silvat hamesha `V` hai.
- Sabse badi ginti kya hai? `S(60)` me `V` ki kul ginti, jo `2^59 ≈ 5.8 · 10^17` hai. Phir se 64 bits.
- Letter character `V` ya `M` ke roop me print hota hai, phir ek space, phir ginti.

> **Note:** Input `p` 64 bits me aata hai, aur ginti bhi, par **beech ki values** bhi maayne rakhti hain. Hum `n = 60` ke liye `2^n` nikaalenge. 32-bit `1` ke saath `1 << 60` C++ me galat hai (undefined), aur Java me `1 << 60` chupchaap `1 << 28` ban jaata hai. Hamesha C++ me `1LL << n` aur Java me `1L << n` likho.

Ab input aur output samajh aa gaye. Chalo hal dhoondhte hain. Shuru karne se pehle ek aakhri check: jawab sirf niyam se aana chahiye, to hamare hal ka har step "baayan aadha `S(n − 1)` hai", "beech `V` hai", ya "daayan aadha badla hua mirror hai" se sahi saabit hona chahiye. Agar koi step in teen baaton tak na pahunche, to wo andaaza hai.

## Hal tak pahuncho

Pehle kuch examples dekhte hain. Ye rahe pehle pattern, niyam se bane:

```text
S(1) = V
S(2) = V V M
S(3) = VVM V VMM
S(4) = VVMVVMM V VVMMVMM
```

`S(3)` jaancho: `S(2) = VVM`, ulta `MVV`, badla hua `VMM`. To `S(3) = VVM + V + VMM`.

```text
n = 2, p = 3   ->   S(2) = VVM, position 3 is M, prefix VVM has 2 V   ->   M 2
```

**Kyun ye example?** Ye beech ke daayen taraf ka sabse chhota case hai. Jagah 3 jagah 1 (ek `V`) ka mirror hai, badal kar `M` bana.

```text
n = 3, p = 4   ->   the middle of S(3), V, prefix VVMV has 3 V   ->   V 3
```

**Kyun ye example?** Ye beech wali silvat hai. Jawab ka seedha formula hai: poora baayan aadha plus beech ki `V`.

```text
n = 60, p = 2^60 - 1   ->   the last crease, M; the whole pattern has 2^59 V
```

**Kyun ye example?** Ye sabse bada input hai. Silvaton par chalne wala har tareeka yahan mar jaata hai, aur har 32-bit variable overflow hota hai.

Haath se chalane ke liye hum pehla sample lenge: isme ek daayen taraf ka sawaal, ek baayen taraf ka sawaal, ek beech aur base case hai.

Kuch observations:

- `S(n)` ke teen hisse hain: jagah `1 .. 2^(n−1) − 1` par **baayan aadha** `S(n − 1)`, jagah `mid = 2^(n−1)` par **beech**, aur jagah `mid + 1 .. 2^n − 1` par **daayan aadha**.
- **Baayan aadha:** `S(n)` ki jagah `p < mid`, `S(n − 1)` ki jagah `p` hai. Same letter, same prefix ginti.
- **Beech:** hamesha `V`.
- **Daayan aadha:** ye `S(n − 1)` ulta aur badla hua hai. Jagah `mid + 1`, `S(n − 1)` ki **aakhri** silvat ka badla roop hai, jagah `mid + 2` aakhri se pehle wali ka, aur aage. Aam taur par, `S(n)` ki jagah `p`, `S(n − 1)` ki jagah `q = 2^n − p` se judi hai, letter badal kar.

Chalo mirror formula `S(3)` par jaanchte hain, jahan `2^n = 8`: jagah 5 ↔ `q = 3`, jagah 6 ↔ `q = 2`, jagah 7 ↔ `q = 1`. `S(2) = VVM`: jagah 3 par `M`, to `S(3)` ki jagah 5 par `V`; jagah 2 par `V`, to jagah 6 par `M`; jagah 1 par `V`, to jagah 7 par `M`. Isse daayen taraf `VMM` milta hai. Sahi.

Asli kaagaz aisa kyun karta hai? `k + 1` folds ke sabse **pehle** fold ke baare me socho: wo lambi patti ke theek beech me ek silvat banata hai. Uske baad dono aadhe ek doosre ke upar pade hain, aur agle `k` folds dono aadhon ko saath me modte hain, ek moti patti ki tarah. Neeche wale aadhe par pattern `S(k)` baayen se daayen padha jaata hai. Upar wala aadha pehle fold se palat gaya tha, to us par wahi silvatein ulte kram me **aur** ulti hokar dikhti hain: doosri taraf se dekhi valley ek mountain hai. Yahi theek "ulta aur badla hua" hai. Statement hume niyam seedha deta hai, to kaagaz ki zaroorat nahi, par ye tasveer batati hai ki niyam me ek nahi, do badlav kyun hain.

### Kaunsa tool aur kyun

Statement cheez ko ek aise niyam se banata hai jo **apni hi chhoti copy** ki baat karta hai: ye **recursion** ka clue hai, aur theek kahein to "jagah se baanto" wali recursion ka, usi parivaar ki jisme recursively bane string ka `k`-va character dhoondha jaata hai. Size ka clue, `n ≤ 60`, kehta hai ki jawab har sawaal par lagbhag `n` steps lena chahiye, `2^n` nahi. Har level par ek hi call rakhne ki trick hai **ek saath do values lautana** (letter aur prefix ginti), taaki daayen aadhe wale case ko doosri recursive call na chahiye.

### Brute force

Sabse seedha idea: niyam se `S(n)` ko string ki tarah banao, phir gino.

```python
s = "V"
for k in range(2, n + 1):
    s = s + "V" + s[::-1].translate(swap_V_and_M)
letter = s[p - 1]
count = s[:p].count("V")
```

Ye sahi hai, aur `n ≤ 20` (lagbhag das lakh silvatein) ke liye tez bhi hai agar har pattern ek baar banaayein aur prefix counts rakhein. Yahi hamara `brute.py` hai. Par `S(30)` me pehle hi ek arab silvatein hain, aur `S(60)` me `10^18`: koi computer use nahi bana sakta. Brute force niyam sikhata hai; asli sawaalon ka jawab nahi de sakta.

Doosra dheema idea thoda samajhdaar hai: ek jagah ka **letter** recursion se dhoondho (wo sasta hai), aur phir har jagah `1, 2, ..., p` ke liye poochh kar `V` gino. Ye string kabhi nahi banata, to memory theek hai, par ye `p` calls karta hai, aur `p` `10^18` ho sakta hai. `p = 10^7` par bhi seconds lagenge. Ye "aadhi samasya tez hal ki, aadhi loop se" wala jaal hai.

Sach me kitna dheema? `p` lagbhag `10^18` aur har jagah par lagbhag 60 steps ke saath, loop ko lagbhag `6 · 10^19` steps chahiye. Ek arab steps prati second par ye lagbhag do hazaar saal hai. `p = 10^7` wala ek sawaal bhi lagbhag `6 · 10^8` Python steps leta hai, kai seconds. Limit **saare** 20000 sawaalon ke liye milakar lagbhag 3 seconds hai.

### Optimal

Hum `crease(n, p)` likhte hain jo jodi `(letter, cnt)` lautata hai, jahan `cnt`, `S(n)` ki pehli `p` silvaton me `V` ki ginti hai.

Pehle ek baat chahiye: **poore `S(k)` me kitne `V` hain?** Ise `T(k)` kaho. `S(1)` me 1. `S(k + 1)` me baayen `T(k)`, beech me 1, aur daayen badli hui copy, jiske `V`, `S(k)` ke `M` hain: unme se `(2^k − 1) − T(k)`. To `T(k + 1) = T(k) + 1 + 2^k − 1 − T(k) = 2^k`. To `T(k) = 2^(k−1)`: poore pattern me hamesha `M` se theek ek `V` zyada hai.

Ab teen cases, `mid = 2^(n−1)` ke saath:

1. **Base case**, `n = 1`: `(V, 1)` lautao.
2. **Baayen**, `p < mid`: `crease(n − 1, p)` bina badle lautao.
3. **Beech**, `p = mid`: prefix poora baayan aadha plus beech hai, to `(V, T(n − 1) + 1) = (V, 2^(n−2) + 1)` lautao.
4. **Daayen**, `p > mid`: `q = 2^n − p` lo aur `(c, sub) = crease(n − 1, q)`.
   - Letter `c` ka ulta hai.
   - Lambai `p` ka prefix hai: poora baayan aadha (`2^(n−2)` `V`), beech ki `V`, aur daayen aadhe ki pehli `r = p − mid` silvatein.
   - Wo `r` silvatein `S(n − 1)` ki jagah `q, q + 1, ..., 2^(n−1) − 1` ke badle roop hain (baayen aadhe ki aakhri `r` silvatein). Unki `V` ginti us suffix ki `M` ginti hai.
   - `pre = sub − [c is V]` lo: `S(n − 1)` me jagah `q` se **pehle** `V` ki ginti. Tab `q` se shuru suffix me `2^(n−2) − pre` `V` hain, aur `r − (2^(n−2) − pre)` `M`.
   - Kul: `2^(n−2) + 1 + r − 2^(n−2) + pre = 1 + r + pre`.

Achha surprise ye hai ki daayen case ka jawab kitna chhota hai: `1 + r + pre`.

```python
def crease(n, p):
    if n == 1:
        return "V", 1
    mid = 1 << (n - 1)
    if p < mid:
        return crease(n - 1, p)
    if p == mid:
        return "V", (1 << (n - 2)) + 1
    q = (1 << n) - p
    c, sub = crease(n - 1, q)
    pre = sub - (1 if c == "V" else 0)
    r = p - mid
    return ("M" if c == "V" else "V"), 1 + r + pre
```

Har call **zyada se zyada ek** recursive call karti hai, `n − 1` par. To har sawaal par zyada se zyada `n` calls hain, aur stack zyada se zyada 60 frames gehra hai.

Chalo sample 1 ke pehle sawaal `(3, 6)` par haath se chalate hain aur frames banate hain:

```text
crease(3, 6): mid = 4, p > mid, q = 8 - 6 = 2, r = 2
  crease(2, 2): mid = 2, p == mid
                returns (V, 2^0 + 1) = (V, 2)
crease(3, 6): c = V, sub = 2, pre = 2 - 1 = 1
              letter = M, cnt = 1 + 2 + 1 = 4
              returns (M, 4)
```

`S(3) = VVMVVMM` se jaancho: jagah 6 par `M` hai, aur `VVMVVM` me `V` jagah 1, 2, 4, 5 par hain: chaar. Sahi.

Doosra sawaal, `(3, 3)`:

```text
crease(3, 3): mid = 4, p < mid
  crease(2, 3): mid = 2, p > mid, q = 4 - 3 = 1, r = 1
    crease(1, 1): base, returns (V, 1)
  crease(2, 3): c = V, sub = 1, pre = 0
                letter = M, cnt = 1 + 1 + 0 = 2, returns (M, 2)
crease(3, 3): returns (M, 2) unchanged
```

`VVM` me 2 `V` hain, aur jagah 3 par `M` hai. Sahi. Teesra aur chautha sawaal ek beech (`crease(2, 2) = (V, 2)`) aur base case (`(V, 1)`) hain.

Ab ek bada sawaal, ye dekhne ke liye ki depth chhoti rehti hai: `(60, 2^60 − 1)`, aakhri silvat.

```text
crease(60, 2^60 - 1): right, q = 2^60 - (2^60 - 1) = 1, r = 2^59 - 1
  crease(59, 1): left
    crease(58, 1): left
      ...
        crease(1, 1): base (V, 1)
  ... every left frame returns (V, 1)
crease(60, ...): c = V, pre = 0, letter = M, cnt = 1 + (2^59 - 1) + 0 = 2^59
```

60 frames, aur ginti `2^59 = 576460752303423488` hai, jo `T(60)` hai, poore pattern ke `V`. Ye formula `T(k) = 2^(k−1)` se milta hai.

Yahan `S(3)` ki har jagah ka jawab calls ki table ke roop me hai. Ye teeno cases dikhati hai aur ye ki har ek kitni baar aata hai:

```text
p   path of calls                      letter  count
1   (3,1) left  -> (2,1) left -> (1,1)    V      1
2   (3,2) left  -> (2,2) middle           V      2
3   (3,3) left  -> (2,3) right -> (1,1)   M      2
4   (3,4) middle                          V      3
5   (3,5) right -> (2,3) right -> (1,1)   V      4
6   (3,6) right -> (2,2) middle           M      4
7   (3,7) right -> (2,1) left -> (1,1)    M      4
```

Aakhri column padho: `1 2 2 3 4 4 4`. Ye theek wahin 1 se badhta hai jahan letter `V` hai, jaisa prefix ginti ko karna chahiye. Raaste kabhi 3 calls se lambe nahi, jo `n` hai.

### Recursion sahi kyun hai

Hum ise `n` par induction se saabit kar sakte hain. `n = 1` ke liye ek hi jagah 1 hai, pattern `V` hai, aur hum `(V, 1)` lautate hain. Ab maan lo ki har sahi `x` ke liye `crease(n − 1, x)` sahi hai, aur `crease(n, p)` dekho:

- Agar `p < mid`, to niyam se `S(n)` ki pehli `p` silvatein **wahi** `S(n − 1)` ki pehli `p` silvatein hain. To letter aur ginti same hain, aur maanyata unhe deti hai.
- Agar `p = mid`, to prefix poora `S(n − 1)` (jisme `T(n − 1) = 2^(n−2)` `V`) plus beech ki `V` hai. Letter `V`, ginti `2^(n−2) + 1`.
- Agar `p > mid`, to humne upar dikhaya ki jagah `p`, `S(n − 1)` ki jagah `q = 2^n − p` ki badli hui silvat hai, aur ginti `1 + r + pre` hai. Dono sirf `crease(n − 1, q)` use karte hain, jo maanyata se sahi hai, aur `1 ≤ q ≤ 2^(n−1) − 1` kyunki `mid < p ≤ 2^n − 1`.

To har case sahi hai, aur recursion hamesha khatam hoti hai, kyunki har call par `n` 1 ghatta hai aur 1 par rukta hai.

> **Note:** Recursion tab tez hoti hai jab har call **ek** chhoti call kare. Agar daayen case ne `crease(n − 1, ...)` ko do baar bulaya hota (ek baar `q` par letter ke liye, ek baar `q − 1` tak prefix ginti ke liye), to har level calls ko double kar sakta tha, aur `2^60` calls string banane jaisi hi tabaahi hai. Letter aur ginti saath lautana hi ise ek call par rakhta hai.

Ek galat mod jo dekhne layak hai: "daayan aadha baayen aadhe ka ulta hai", aur badalna bhool jaana. Tab `S(3)` ki jagah 6, `S(2)` ki jagah 2 ka letter hoti, ek `V`, aur ginti galat letters par nikalti. **Seekh: jab niyam me do badlav hon (ulta **aur** badla), to dono ko sabse chhote example, `S(2) = VVM`, par jaancho, jahan badlav dikhta hai.**

Doosra galat mod: `p = mid` par `2^(n−2)` lautana kyunki "baayen aadhe me `2^(n−2)` `V` hain". Beech ki silvat khud ek `V` hai aur prefix ka hissa hai. **Seekh: lambai `p` ke prefix me jagah `p` shaamil hai. Seema wala case `n = 2, p = 2` jaancho: jawab `V 2` hai, `V 1` nahi.**

Teesra galat mod `mid` ka type hai. Java me `int` `1` ke saath `1 << (n - 1)` `n = 31` tak theek hai, par Java shift ki doori ke sirf neeche ke 5 bits use karta hai, to `1 << 32` `1` hai aur `1 << 59` `1 << 27` hai. Kuch crash nahi hota; bade `n` ke liye jawab bas galat aate hain. C++ me wahi line undefined behaviour hai. **Seekh: jab shift ka nateeja `2^31` paar kar sakta ho, to `1` pehle se 64-bit hona chahiye: `1L`, `1LL`, ya JavaScript me `1n`.**

## Code likho

Agar examples aur plan ho gaye, to ye hissa aasan hai. Likhne se pehle kuch sanity checks:

- Kya do ki har power **64-bit** wale se bani hai (`1LL`, `1L`, `1n`)? Haan.
- Kya har call **zyada se zyada ek** recursive call karti hai? Haan.
- Kya beech ki ginti `2^(n−2) + 1` hai (`+ 1` ke saath)? Haan. `n = 2` ke liye ye `1 + 1 = 2` hai.
- Kya `q = 2^n − p` hai, `2^n − p + 1` nahi? Jaancho: `n = 2, p = 3` ko jagah 1 ka mirror hona chahiye: `4 − 3 = 1`. Haan.
- Kya `pre = sub − [c is V]`, `q` se **pehle** ki ginti hai? Haan.
- Kya depth zyada se zyada 60 hai? Haan, to kisi language me stack ki chinta nahi.

[[code-tabs]]

Languages ke notes:

- **C++ aur C** ginti lautate hain aur letter ko reference ya pointer se wapas bhejte hain. Struct banaye bina do values lautane ka ye sabse aasan tareeka hai.
- **Java** letter ko ek static field `letter` me rakhta hai. Daayen case ko recursive call ke **turant baad** `letter` ko ek local `c` me padhna chahiye, isse pehle ki wo `letter` ko badli value se overwrite kare.
- **JavaScript** `p`, `mid`, `q` aur ginti ke liye `BigInt` use karta hai (`1n << BigInt(n - 1)`), kyunki `Number` `2^53` ke upar sateekta kho deta hai. `Number` wala version chhote tests paas karta hai aur sirf bade `p` par fail hota hai: dhoondhne me mushkil bug.
- **Python** integers ki koi size seema nahi, to code waisa hi hai jaisa plan. Depth 60 ke liye `sys.setrecursionlimit` ki zaroorat bhi nahi, par nuksaan bhi nahi.

Agar interviewer poochhe, to yahi steps ek loop me bhi chalte hain. `n` ko neeche chalao; ek flag `swapped` rakho (kya jagah odd baar mirror hui?) aur har level ke liye yaad rakho ki ginti kaise judti hai. Ginti hi mushkil hissa hai, kyunki daayen case ko khatam hone se pehle neeche ke level se `pre` chahiye. Isiliye recursive version sahi likhna aasan hai: stack hamare liye adhoore levels yaad rakhta hai, aur neeche ki call lautne par har level apna jod khud poora karta hai.

## Jaancho aur seekho

Chalo pehle sample par code ko step by step dekhte hain: har frame ya to base case hai, baayen aadhe ka jawab bina badle aage bhejta hai, beech ka jawab seedha deta hai, ya mirror silvat ke jawab ko daayen aadhe ke jawab me badalta hai.

[[visual:kite-folds-dry-run]]

### Time complexity kya hai?

Har sawaal zyada se zyada `n` calls karta hai, har ek 64-bit numbers ke saath `O(1)` kaam. To Time complexity har sawaal par `O(n)` aur kul `O(q · n)` hai: zyada se zyada `20000 · 60 = 1.2` million calls. Python me bhi ye tez hai. (JavaScript me `BigInt` arithmetic `Number` se dheema hai, par 1.2 million operations phir bhi limit ke kaafi andar hain.)

### Space complexity kya hai?

Stack me zyada se zyada `n ≤ 60` frames: `O(n)`. Aur kuch store nahi hota.

### Dilchasp observations

- Poore pattern me `M` se theek ek `V` zyada hai: `T(k) = 2^(k−1)`, jabki `M` ki ginti `2^(k−1) − 1` hai.
- Har odd jagah ka ek seedha niyam hai. Jagah `1, 3, 5, 7, ...` baari-baari `V, M, V, M, ...` hain (`S(4) = VVMVVMMVVVMMVMM` dekho: jagah 1, 3, 5, 7, ... par `V M V M V M V M` padha jaata hai). Ye pattern dekhne ka ek aur tareeka hai, aur tumhare code ke liye achha check.
- `p` par recursion `p` ke binary digits ko upar se padhne jaisi lagti hai: baayen jaana ek bit 0 rakhta hai, daayen jaana jagah ko beech ke aas-paas palat deta hai. Bahut se "self-similar sequence me jagah" wale problems ka yahi dhaancha hai, jaise ruler sequence ya doubling grammar ka `k`-va symbol.
- `n ≥ 2` ke liye aakhri silvat hamesha `M` hai, aur pehli hamesha `V`.
- Letter ka ek mashhoor seedha formula hai: `p = 2^t · m` likho jahan `m` odd hai; silvat `V` hai jab `m mod 4 = 1` aur `M` jab `m mod 4 = 3`. Ise `S(3)` par jaancho: `p = 6 = 2 · 3`, `3 mod 4 = 3`, to `M`; `p = 5`, `5 mod 4 = 1`, to `V`. Recursion ye formula jaane bina wahi letters dhoondhti hai, aur ginti bhi deti hai, jo akela formula nahi deta.

### Aam galtiyan

- String banana: lagbhag `n = 25` ke baad memory aur time phat jaate hain.
- Jagahon par loop se `V` ginna: letter tez hai, ginti nahi.
- Daayen aadhe me badalna bhool jaana.
- Beech ki ginti me beech ki `V` bhool jaana.
- 32 bits me `1 << n` (C++ undefined, Java chupchaap galat), ya JavaScript me `Number`.
- Daayen case me do recursive calls: phir se exponential.
- Ek off-by-one mirror, `q = 2^n − p + 1`: daayan aadha ek silvat khisak kar padha jaata hai, aur `q` `2^(n−1)` bhi ban sakta hai, jo `S(n − 1)` ki koi jagah nahi hai.

### Ek jaldi stress test

Brute force se ek baar `S(1)` se `S(12)` tak banao, aur har pattern ki har jagah apne function se poochho: ye 8178 sawaal hain, aur outputs bilkul milne chahiye. Phir bade `n` ke liye kuch pehchaan milao: `crease(n, 2^n − 1)` ko `(M, 2^(n−1))` hona chahiye, `crease(n, 2^(n−1))` ko `(V, 2^(n−2) + 1)`, aur `crease(n, 1)` ko `(V, 1)`. Hamare edge tests me `S(4)` aur `S(5)` ki har jagah hai.

### Tests har galat hal ko kaise pakadte hain

- **Badlav nahi:** beech ke daayen ka har sawaal galat letter paata hai. Pehle sample me hi do aise sawaal hain (`(3, 6)` aur, ek level neeche, `(2, 3)`).
- **Beech nahi gina:** har sawaal jiska raasta beech wale case par khatam hota hai 1 se chookta hai. Quarter marks aur theek beech wale sawaal ise turant pakadte hain, aur pehle sample ka `(2, 2)` bhi.
- **32-bit shift:** `n ≤ 31` ke liye jawab sahi hain aur upar galat. Boundary tests aur doosra anti test 33 se 60 tak ka `n` use karte hain.
- **Chal kar ginna:** sahi par dheema. Doosra sample pehle hi `p = 1048575` poochhta hai, aur anti tests `n ≥ 50` wale patterns ke bilkul daayen hisse me 20000 sawaal rakhte hain.

### Hamare tests ke edge cases

`S(1)` ki akeli silvat; `S(2)` ki pehli aur aakhri silvat; `S(4)` aur `S(5)` ki har jagah; `S(20)` aur `S(10)` ke kinaaron aur beech ke paas ki jagahein; quarter marks (jahan recursion lagaataar do baar disha badalti hai); `n = 60` ke saath pehli, aakhri aur beech ki silvat; `n` 60 tak ke 20000 random sawaal; bade patterns ke bilkul daayen hisse me bhare sawaal (dheeme counting loop ko wahan sabse zyada chalna padta hai); aur 33 se 60 ke beech bada `n`, jahan 32-bit shift galat hota hai.

### Interview ke follow-up sawaal

- "Jagah `l` aur `r` ke beech `V` gino." `cnt(r) − cnt(l − 1)` use karo; har sawaal par do calls.
- "Beech ki silvat baari-baari badalti hai: niyam ke odd steps par `V`, even steps par `M`." Recursion wahi hai; sirf beech ka letter `n` par nirbhar hai.
- "Bina recursion ke karo." Wahi teen cases ek loop me jo `n` ko neeche chalata hai aur ginti ke liye ek "swapped" flag aur ek offset rakhta hai. Recursion saboot aasan banati hai; loop wahi steps khole hue hain.
- "Pehli jagah dhoondho jahan prefix me `M` se theek `k` zyada `V` hon." Ab ek sawaal ko `p` par khoj chahiye, aur prefix ginti wala function binary search ya recursive descent ki eent ban jaata hai.
- "Teen hisson wale niyam, `S(k + 1) = S(k) + X + S(k) + Y + swap(S(k))`, ke liye yahi sawaal." Wahi tareeka chalta hai: dhoondho kaunsa hissa `p` rakhta hai, `p` ko `S(k)` me map karo, aur usse pehle ke poore hisson ki ginti jodo. Hisson ki ginti badalti hai, idea nahi.

**Seekh: jab koi cheez apni hi chhoti copies se bani ho, to uske baare me sawaalon ka jawab copies me neeche chal kar do, har call par ek level, aur cheez kabhi mat banao. Ek call se wo sab lautao jo parent ko chahiye, taaki har level sirf ek call kare.**
