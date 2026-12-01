## Samasya

**Ticket serials ke 2 sorted rolls, `A[1..n]` aur `B[1..m]`, diye hain. Har draw `a`, `b` aur `k` deta hai: A ke pehle `a` serials aur B ke pehle `b` serials 1 dabbe me daalo, dabba sort karo, aur place `k` wala serial print karo.**

```
Input:
5 4 3
3 8 8 15 21
5 8 12 30
5 4 6
3 2 4
2 4 6

Output:
12
8
30
```

Har ticket bik jaane par dabba `3 5 8 8 8 12 15 21 30` hai, aur place 6 12 hai. Gate A par 3 aur gate B par 2 ticket bikne par dabba `3 5 8 8 8` hai, aur place 4 8 hai. 2 aur 4 bikne par dabba `3 5 8 8 12 30` hai, aur place 6 30 hai: gate A ke serials 15 aur 21 kabhi bike hi nahi, to wo dabbe me nahi hain.

## Samasya samjho

Turant code par mat koodo. Statement ek baar aur padho aur zaroori hisse nikaalo.

- **2 lists hain, aur dono sorted hain.** Roll A non-decreasing hai, roll B non-decreasing hai. Dabba hamare liye sorted nahi hai; use hame man me sochna hai.
- **Har roll ka sirf aage ka hissa use hota hai.** Jis gate ne `a` ticket beche, usne theek `A[1..a]` beche, pehle `a`. Roll sorted hai, to ye roll ke `a` sabse chhote serials bhi hain. Ye zaroori hai: sorted roll ka bika hissa phir se ek sorted list hai, bas chhoti.
- **Repeats ginte hain.** Serial 8 wale 2 stubs 2 places lete hain. To "place `k`" saari copies wali list ke baare me hai, alag serials ke baare me nahi.
- **Jawab ek serial number hai, position nahi.** Hum place `k` ki value print karte hain.

Ye raha Sample 1 dabbe ki tasveer ki tarah, place by place, saath me har stub kis gate se aaya:

| place | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 |
|---|---|---|---|---|---|---|---|---|---|
| serial | 3 | 5 | 8 | 8 | 8 | 12 | 15 | 21 | 30 |
| gate | A | B | A | A | B | B | A | A | B |

Places 1 se 6 dekho. Unme A ke 3 stubs (`3, 8, 8`) aur B ke 3 (`5, 8, 12`) hain. Aur ye A ke koi bhi 3 stubs nahi hain: ye A ke **pehle 3** hain. B ke liye bhi wahi. Ye tasveer yaad rakho; poora hal isi se nikalta hai.

> **Note:** Interview me sabse pehle poochho "kya repeats alag items ginte hain?" aur "kya k 1 se gina jaata hai?". Repeats ginne par `8 8 8` ka 4th sabse chhota bhi 8 hi hai; alag values me wo hota hi nahi. Ek galat andaaza har jawab badal deta hai.

Hal ka dhaancha, hal jaane se pehle:

```
read n, m, q, roll A, roll B -> for each draw (a, b, k): find place k of A[0..a-1] + B[0..b-1] fast -> print q lines
```

Hamara code 0-based arrays use karta hai, to wahan A ka bika hissa `A[0..a-1]` hai, aur place `k` soche hue dabbe ka index `k - 1` hai.

### Input ke sawaal

- Roll kitna lamba? **1 se 10^5 tak.**
- Kitne draws? **1 se 10^5 tak.**
- Serial kitna bada? **1 se 10^9 tak.** Ye 32-bit `int` me aata hai (wo 2,147,483,647 tak rakhta hai), to yahan overflow mumkin nahi. Phir bhi hum serials 64-bit numbers me rakhte hain; isme kuch kharch nahi.
- Kya rolls sorted hain? **Haan, non-decreasing.** Roll ke andar aur 2 rolls ke beech repeats allowed hain.
- Kya kisi gate ne kuch nahi becha ho sakta hai? **Haan,** `a = 0` ya `b = 0` allowed hai. Dono nahi: `k ≥ 1` aur `k ≤ a + b`.
- Kya `k` aakhri place ho sakta hai? **Haan,** `k = a + b` allowed hai, aur tab jawab sabse bada bika serial hai.
- Kya draws kisi bhi order me hain? **Haan.** `a` aur `b` ek draw se agle tak upar neeche ja sakte hain.

### Output ke sawaal

- Kitni lines? **Har draw ki 1, `q` lines.**
- Kya hamesha jawab hai? **Haan,** kyunki `1 ≤ k ≤ a + b`.
- Agar 2 places par same serial ho to? Tab jawab wahi serial hai. Chunne ko kuch nahi.

Ab task pata hai. Chalo hal dhoondhte hain.

## Hal tak pahuncho

Chalo kuch draws ke jawab haath se nikaalte hain.

**Example 1:** Sample 1. 3 draws `12`, `8` aur `30` dete hain.

**Kyun ye example?** Isme repeats hain (teen 8), har draw me dono gates ne kuch becha, aur teesra draw roll A ka kuch hissa bina bika chhodta hai. Wahi teesra draw jaal hai: poore rolls par place 6 12 hai, par gate A par sirf `3 8` bikne par ye 30 hai.

**Example 2:** `A = 10 20 30`, `B = 1 2 3`, draws `(0, 3, 2)`, `(3, 0, 1)`, `(3, 3, 4)` → `2`, `10`, `10`.

**Kyun ye example?** Pehle 2 draws me 1 gate ne kuch nahi becha, to jawab akele 1 roll se aata hai. Teesre draw me B ka har serial A ke har serial se neeche hai, to k sabse chhote A se kuch lene se pehle poora B lete hain.

**Example 3:** `A = 7 7 7 7`, `B = 7 7 9`, draws `(4, 3, 5)`, `(4, 3, 7)`, `(1, 1, 2)` → `7`, `9`, `7`.

**Kyun ye example?** Lagbhag sab kuch same serial hai. Jo idea alag serials me sochta hai, ya "kitne stubs zyada se zyada 7 hain" laaparwaahi se ginta hai, wo yahan fail hota hai.

Chalo place 1 se shuru karte hain aur Example 1 ke pehle draw ka jawab haath se nikaalte hain, jaise ek insaan karega: dono bike hisson ka aage wala stub dekho aur har baar chhota lo.

- Aage A: `3`, B: `5` hain. A se 3 lo. Place 1 = 3.
- Aage A: `8`, B: `5` hain. B se 5 lo. Place 2 = 5.
- Aage A: `8`, B: `8` hain. Barabar; A wala lo. Place 3 = 8.
- Aage A: `8`, B: `8` hain. A wala lo. Place 4 = 8.
- Aage A: `15`, B: `8` hain. B se 8 lo. Place 5 = 8.
- Aage A: `15`, B: `12` hain. B se 12 lo. Place 6 = 12. Ruko: jawab 12 hai.

Ye merge sort ka **merge** step hai, `k` stubs ke baad roka hua. Ye sahi hai, aur yahi hamara brute force hai. Ab observations:

- **k sabse chhote A ka ek aage wala hissa plus B ka ek aage wala hissa hain.** Merge hamesha aage se leta hai, to `k` steps ke baad usne A ke kuch pehle `i` stubs aur B ke pehle `k - i` stubs liye hain. Yahan `i = 3`: `3 8 8` aur `5 8 12`.
- **To jawab 1 number par tika hai, `i`.** Ek baar pata chal jaaye ki k me se kitne A se aate hain, to k-th sabse chhota bas 2 aakhri liye stubs me bada hai: `max(A[i - 1], B[k - i - 1])`. Haath wale run me `max(8, 12) = 12`.
- **`i` kuch bhi nahi ho sakta.** Ye zyada se zyada `a` hai (A ke paas sirf `a` bike stubs hain) aur zyada se zyada `k`. Aur `k - i` zyada se zyada `b` hai, to `i ≥ k - b`. To `i` `[max(0, k - b), min(a, k)]` me hai.
- **Rolls sorted hain, to `i` ka andaaza check kiya ja sakta hai.** Yahi binary search ka darwaza hai.

**Pehle ek galat raasta.** Is chapter ka lesson kehta hai "sorted list hai, to value par binary search karo". To try karte hain: serial `v` par binary search karo, aur har `v` ke liye library se gino ki kitne bike stubs zyada se zyada `v` hain. Java me haath `Arrays.binarySearch(A, 0, a, v)` par jaata hai, aur hum "index `idx` par mila" ka matlab lete hain "`idx + 1` stubs zyada se zyada `v` hain". Example 3, draw 1 (`a = 4`, `b = 3`, `k = 5`) par `v = 7` try karo. `A = 7 7 7 7` me `Arrays.binarySearch` pehle beech dekhta hai, index 1 par 7 paata hai aur 1 lautata hai (wo 7 ki *koi* copy lautata hai, aakhri nahi), to hum 4 ki jagah 2 stubs ginte hain. `B = 7 7 9` me bhi wo index 1 lautata hai, aur wahan 2 sahi hai. Ginti 4 aati hai, `k = 5` se kam, to search maan leta hai ki 7 chhota hai aur 9 par chala jaata hai. **Lekin ye galat jawab hai!** Place 5 7 hai. **Seekh: `Arrays.binarySearch` "kya ye hai?" ka jawab deta hai, "kitne zyada se zyada `v` hain?" ka nahi. Repeats ke saath ginti ke liye apna upper bound chahiye: pehla index jiski value `v` se badi ho.**

Sahi upper bound ke saath value search kaam karta hai: `count(v)` `v` me non-decreasing hai, aur jawab sabse chhota `v` hai jahan `count(v) ≥ k`. Iska kharch values par lagbhag 30 steps, har step me 2 bound searches, yaani har draw me lagbhag `30 · 2 · 17 ≈ 1000` steps. Ye theek hai. Par ek saaf search hai jo khud split par chalta hai aur sirf lagbhag 17 steps leta hai. Chalo use dhoondhte hain.

**Doosra galat raasta.** Koi "do sorted lists ka k-th sabse chhota" dekhta hai aur textbook wala version yaad karta hai jahan poori lists use hoti hain. To wo split ko poore rolls ke saath `[max(0, k - m), min(n, k)]` me dhoondhta hai. Example 1 ke draw 3 (`a = 2`, `b = 4`, `k = 6`) par wo search A se 3 stubs le sakta hai: `3 8 8`, plus B se `5 8 12`, aur 12 print karta hai. **Lekin ye galat jawab hai!** Gate A ne sirf 2 ticket beche; uska teesra stub, 8, kabhi dabbe me tha hi nahi, to 6 bike stubs `3 8 5 8 12 30` hain aur place 6 30 hai. **Seekh: jab sawaal list ka aage wala hissa use kare, to search ka har bound us hisse ki lambai (`a` aur `b`) use kare, kabhi poori list ki lambai nahi.**

### Brute force

Seedha tareeka haath wala run hai: dono bike hisson ko aage se merge karo aur place `k` par ruko.

```
for each draw (a, b, k):
    i = 0, j = 0
    repeat k times:
        if j == b, or (i < a and A[i] <= B[j]): last = A[i], i += 1
        else: last = B[j], j += 1
    print last
```

Ye saaf sahi hai: ye dabba sabse chhote stub se upar banata hai, bilkul jaise committee bichhaayegi, aur place `k` padhta hai. Test `j == b` ka matlab hai "B ka bika hissa khatam, A se lo"; test `i < a` hame A ka bina bika stub lene se rokta hai. Aur bhi aasan brute force dono bike hisson ko ek list me copy karta hai, sort karta hai aur index `k - 1` padhta hai. Wahi chhote tests ke liye hamara checker hai.

Ye kitna slow hai? Ek draw `k` steps tak leta hai, aur `k` `a + b = 2 · 10^5` ho sakta hai. `q = 10^5` draws ke saath ye `2 · 10^10` steps tak hai. Hamare sabse bade test me 24000 draws `k` ko `2 · 10^5` ke paas le jaate hain, lagbhag `4.8 · 10^9` steps, aur C++ version 1 second ki limit ke saamne lagbhag 6 seconds chalta hai.

Barbaadi kahan hai? Place `k` tak pahunchne ke liye merge uske pehle ke saare `k - 1` places se guzarta hai. Par hame sirf ye jaanna hai ki split kahan hai, aur split `max(0, k - b)` aur `min(a, k)` ke beech 1 number hai.

Draws se pehle 2 poore rolls ek baar merge kyun na karein? Kyunki har draw alag aage wale hisse use karta hai. Jab kuch ticket bina bike hon, to poore merge ka place `k` dabbe ka place `k` nahi hai; Example 1 ka draw 3 ye dikhata hai (12 ke saamne 30).

### Optimal

Maan lo `i` hai ki `k` sabse chhote stubs me se kitne A se aate hain, aur `j = k - i` kitne B se. Hame ek test chahiye jo andaaze `i` ke liye bataye ki asli split `i` par hai, uske left me ya right me.

A ke pehle `i` bike stubs `A[0..i-1]` lo, aur B ke pehle `j` `B[0..j-1]`. Ye `k` stubs theek `k` sabse chhote hain jab bahar ka koi stub andar ke kisi stub se chhota na ho. Sirf 2 jode ise tod sakte hain:

1. **B ka aakhri liya stub `B[j - 1]` A ke agle stub `A[i]` se bada hai.** Tab `A[i]` andar hona chahiye aur `B[j - 1]` bahar: humne A se **bahut kam** liye. Asli `i` bada hai.
2. **A ka aakhri liya stub `A[i - 1]` B ke agle stub `B[j]` se bada hai.** Tab humne A se **bahut zyada** liye. Asli `i` chhota hai.

Ab mukhya baat. Maan lo `top = min(a, k)`, sabse bada mumkin `i`. `max(0, k - b)` se `top` tak `i` ke liye define karo:

```
ok(i) = (i == top) or (B[k - i - 1] <= A[i])
```

Jaise `i` badhta hai, `A[i]` sirf badh sakta hai (A sorted hai) aur `B[k - i - 1]` sirf ghat sakta hai (hum B me aur left dekhte hain). To ek baar `B[k - i - 1] <= A[i]` sach hua, to har bade `i` ke liye sach rehta hai. **`ok` false, false, ..., false, true, true, ..., true hai.** Ye monotone hai, to binary search pehla true `i` dhoondh leta hai. Wahi `i` split hai:

- `ok(i)` true hai, to `i` par case 1 nahi hota.
- Agar `i > max(0, k - b)`, to `ok(i - 1)` false hai, to `B[k - i] > A[i - 1]`. Yahi theek "case 2 nahi hota" hai: `A[i - 1] < B[j]`.

To pehle `i` aur pehle `k - i` hi `k` sabse chhote hain, aur place `k` par 2 aakhri liye stubs me bada hai. Jo side 0 stubs deti hai uska koi aakhri stub nahi, aur hum use chhod dete hain.

`ok(top)` ko bina dekhe true maanna safe kyun hai? `i = top` par ya to `i = a` (A ka koi agla bika stub nahi, to case 1 ho hi nahi sakta) ya `i = k` (B se kuch nahi lete, to koi `B[j - 1]` nahi). To search ko sirf `max(0, k - b)` se `top - 1` tak `i` test karne hain, aur wahan `A[mid]` aur `B[k - mid - 1]` dono exist karte hain: `mid < a`, aur `k - mid - 1 ≤ b - 1` kyunki `mid ≥ k - b`. To search kabhi bike hisson ke bahar nahi padhta. Isi liye bounds ko `a` aur `b` use karne chahiye, aur isi liye `top` default jawab hai.

Ye course ka template "pehla true" roop me hai: `lo = max(0, k - b)`, `hi = top - 1`, `ans = top`. Jab tak `lo <= hi`, `mid = lo + (hi - lo) / 2` test karo. True par use `ans = mid` se yaad rakho aur `hi = mid - 1` se left dekhte raho; false par `lo = mid + 1`. Invariant: `lo` se neeche ka har `i` false hai, aur `ans` ab tak dekha sabse chhota true `i` hai (ya `top`). Har round `mid` ko chhodta hai, to loop `lo = hi + 1` par khatam hota hai, aur `ans` pehla true `i` hai.

> **Note:** Kahin aur tumhe chhota roop mil sakta hai, `while (lo < hi)` true par `hi = mid` ke saath, jo jawab par `lo == hi` ke saath khatam hota hai. Wo bhi sahi hai, par ye course 1 template rakhta hai, `ans` wala band roop, taaki chapter ka har search ek hi shakal ka ho.

Chalo Example 1 ka draw 1 chalaate hain: `a = 5`, `b = 4`, `k = 6`. `lo = max(0, 6 - 4) = 2`, `top = min(5, 6) = 5`, to `hi = 4` aur `ans = 5`.

| step | lo | hi | ans | mid | j = k - mid | B[j - 1] | A[mid] | B[j - 1] <= A[mid]? |
|---|---|---|---|---|---|---|---|---|
| 1 | 2 | 4 | 5 | 3 | 3 | 12 | 15 | haan, ans = 3, hi = 2 |
| 2 | 2 | 2 | 3 | 2 | 4 | 30 | 8 | nahi, lo = 3 |

Loop `lo = 3 > hi = 2` par khatam hota hai, to `i = ans = 3` aur `j = 3`. Aakhri liye stubs `A[2] = 8` aur `B[2] = 12` hain, to place 6 `max(8, 12) = 12` hai. Ye merge se milta hai.

Draw 2: `a = 3`, `b = 2`, `k = 4`. `lo = 2`, `hi = 2`, `ans = 3`. Ek test: `mid = 2`, `j = 2`, `B[1] = 8 <= A[2] = 8`, haan, `ans = 2`, `hi = 1`. To `i = 2`, `j = 2`, aur jawab `max(A[1], B[1]) = max(8, 8) = 8` hai. Barabari me search ne pehle A ke 8 liye; isse fark nahi padta ki 8 ki kaunsi copy "andar" hai, kyunki wo barabar hain.

Draw 3: `a = 2`, `b = 4`, `k = 6`. `lo = max(0, 6 - 4) = 2`, `top = min(2, 6) = 2`, to `hi = 1` aur `ans = 2`. Loop chalta hi nahi: sirf 1 split mumkin hai, poora A aur poora B. Jawab `max(A[1], B[3]) = max(8, 30) = 30` hai.

Aur Example 2, draw 3: `A = 10 20 30`, `B = 1 2 3`, `a = b = 3`, `k = 4`. `lo = 1`, `hi = 2`, `ans = 3`. `mid = 1`, `j = 3`: `B[2] = 3 <= A[1] = 20`, haan, `ans = 1`, `hi = 0`. Loop khatam, to `i = 1`, `j = 3`: A se 1 stub aur B se saare 3. Jawab `max(A[0], B[2]) = max(10, 3) = 10` hai.

Example 2, draw 1: `a = 0`, `b = 3`, `k = 2`. `lo = max(0, -1) = 0`, `top = min(0, 2) = 0`, to `hi = -1`, loop nahi chalta, aur `i = ans = 0`, `j = 2`. A side 0 stubs deti hai aur chhoot jaati hai; jawab `B[1] = 2` hai.

> **Note:** `win` ko B side ya A side se tabhi shuru karo jab wo side kam se kam 1 stub de. Hamara code `i > 0` par `win = A[i - 1]` set karta hai, phir `j > 0` par `B[j - 1]` leta hai agar wo bada ho. Har serial kam se kam 1 hai, to `win` ko 0 se shuru karna safe hai; negative values ke saath tum ek asli stub se shuru karte.

**C++.**

```cpp
int lo = max(0, k - b), hi = min(a, k) - 1, ans = min(a, k);
while (lo <= hi) {
    int mid = lo + (hi - lo) / 2;
    int j = k - mid;
    if (B[j - 1] <= A[mid]) { ans = mid; hi = mid - 1; }
    else lo = mid + 1;
}
int i = ans, j = k - i;
long long win = 0;
if (i > 0) win = A[i - 1];
if (j > 0 && B[j - 1] > win) win = B[j - 1];
```

`max(0, k - b)` 2 `int` values compare karta hai, to `std::max` khush hai. Serials `long long` me rakhe hain; wo `int` me aa jaate, par chauda type limits badhne par comparison aur printing ko aasan rakhta hai.

**Java.**

```java
int lo = Math.max(0, k - b), hi = Math.min(a, k) - 1, ans = Math.min(a, k);
while (lo <= hi) {
    int mid = lo + (hi - lo) / 2;
    int j = k - mid;
    if (B[j - 1] <= A[mid]) { ans = mid; hi = mid - 1; }
    else lo = mid + 1;
}
int i = ans, j = k - i;
long win = 0;
if (i > 0) win = A[i - 1];
if (j > 0 && B[j - 1] > win) win = B[j - 1];
```

Kisi library search ki zaroorat nahi, aur repeats par `Arrays.binarySearch` ki koi dikkat hum tak nahi pahunchti: hum 2 array cells seedhe compare karte hain.

**Ye sahi kyun hai, 1 paragraph me?** Dabbe ke `k` sabse chhote stubs hamesha A ke bike hisse ka aage wala hissa plus B ke bike hisse ka aage wala hissa hain, to wo `i` se bataye jaate hain. Andaaze `i` ke liye "B ka aakhri liya stub zyada se zyada A ka agla stub hai" asli split se neeche har `i` ke liye false hai aur asli split se aage true, kyunki `i` right jaane par A sirf badhta hai aur B sirf ghatta hai. Binary search pehla true `i` dhoondhta hai; pichhle `i` ka false hona condition ka doosra aadha deta hai. Dono aadhon ke saath `k` ke bahar ka kuch bhi andar ke kisi se chhota nahi, to andar ka sabse bada stub place `k` hai.

**Complexity ke dabbe.** Merge har draw me O(k) hai. Behtar kya ho sakta hai? Har draw O(1) ke liye har `(a, b, k)` ki table chahiye, bahut zyada. Har draw O(log) wahi hai jo binary search deta hai, aur split zyada se zyada `min(a, k) + 1` size ki range me 1 number hai, to zyada se zyada lagbhag 17 tests. Sahi upper bound wala value search bhi O(log) hai, par 2 nested searches ke saath; split search sabse saaf hai.

## Code likho

Agar split ki tasveer aur monotone test saaf hain, to code chhota hai. Pehle sanity checks:

- Kya `lo` aur `hi` `a` aur `b` se bane hain, `n` aur `m` se nahi?
- Kya test `j = k - mid` ke saath `B[j - 1] <= A[mid]` hai, aur kya `hi` `min(a, k) - 1` se shuru hota hai, `ans = min(a, k)` ke saath?
- Kya true par `ans = mid; hi = mid - 1` aur false par `lo = mid + 1` hai, `while (lo <= hi)` aur `mid = lo + (hi - lo) / 2` ke saath?
- Kya jawab 0 stubs wali side (`i == 0` ya `j == 0`) chhodta hai?
- Kya input tez padha jaata hai, aur kya `q` jawab 1 output string me jama hote hain?

**Input size ke baare me.** Sabse bade tests me 2 · 10^5 serials aur 10^5 tak draws hain, lagbhag 900 KB input. To C++ `ios::sync_with_stdio(false)` aur `cin.tie(nullptr)` use karta hai, Java chhoti `In` class (ek `BufferedReader` ek `StringTokenizer` ke saath), aur dono print se pehle output 1 string me banate hain.

**Brute force ke saath test karo.** Yahan ek chhota stress loop bahut madad karta hai: 10 tak lambai ke random rolls banao, serials 1 se 5 tak (taaki bahut repeats hon), range me `a`, `b` aur `k` ke saath random draws, aur binary search ko "copy, sort, place `k` padho" se compare karo. Ye galat jagah `<=` ki jagah likha `<`, bhoola hua `ans = mid`, aur `a` ki jagah `n`, sab kuch sau tries me pakad leta hai. Serials 1 se 5 zaroori hain: saare alag serials ke saath kuch repeat bugs kabhi dikhte hi nahi.

[[code-tabs]]

C++ aur Java code step by step milte hain: 2 rolls padho, phir har draw ke liye `lo` aur `hi` set karo, search chalao, aur 2 aakhri liye stubs se jawab padho. C version `scanf` aur 1 output buffer ke saath wahi hai. JavaScript serials ko plain numbers me rakhta hai, jo lagbhag 9 · 10^15 tak har poora number exact rakhte hain, aur serials 10^9 par ruk jaate hain. JavaScript me `(hi - lo) >> 1` chhote non-negative integer ko aadha karne ka tez tareeka hai; yahan safe hai kyunki `hi - lo` 2^31 se bahut neeche hai.

## Jaancho aur seekho

Chalo code ko Sample 1 par chalaate hain. Hum har test kiya split dekhte hain: A se kitne stubs, B se kitne, aur compare kiye 2 stubs. Phir har draw ka jawab.

[[visual:two-gates-dry-run]]

Draw 1 `i = 3` aur `i = 2` test karta hai aur har gate se 3 stubs par tikta hai: 12. Draw 2 `i = 2` ek baar test karta hai: 8. Draw 3 me sirf 1 split mumkin hai, to wo kuch test nahi karta aur 30 padhta hai.

**Time complexity:** rolls padhne me O(n + m), aur har draw O(log(min(a, k))), zyada se zyada lagbhag 17 tests. To kul O(n + m + q · log n), limits par lagbhag `2 · 10^5 + 10^5 · 17 ≈ 2 · 10^6` simple steps, merge ke `2 · 10^10` tak ke saamne.

**Space complexity:** 2 rolls ke liye O(n + m). Har draw kuch variables use karta hai.

Dilchasp observations:

- **2 sorted lists ke k sabse chhote 2 aage wale hisse hain.** Ye values ke sawaal ko 1 index ke sawaal me badal deta hai.
- **Binary search ko dhoondhne ke liye sorted array nahi chahiye.** Use ek haan/nahi test chahiye jo pehle false, phir true ho. Yahan test 2 cells compare karta hai, har roll se 1, aur `i` right jaane par uska jawab ek baar palat-ta hai.
- **Bounds aadha kaam karte hain.** `lo = max(0, k - b)` aur `hi = min(a, k) - 1` har test kiye index ko valid banate hain, to loop ke andar koi special case nahi.
- **Yahan repeats nuksaan nahi karte.** Barabar serials ke saath search A se ya B se copy le sakta hai; dono place `k` par same value dete hain.
- **Sorted list ka aage wala hissa sorted list hai.** Isi se bina bike ticket wale draws poore rolls jitne aasan hain, bas bounds `a` aur `b` use karein.

Humne kaise test kiya:

- Brute force, dabba copy aur sort karke, har chhota test check karta tha.
- Aise rolls jahan A ka har serial B ke har serial se neeche hai, aur ulta bhi, split ko uski range ke ek end par rakhte hain.
- 1 dohraaye serial ke rolls, aur dono rolls par same serial ke lambe runs, `Arrays.binarySearch` se ginti pakadte hain.
- `n` aur `m` se bahut neeche `a` aur `b` wale draws, jahan bina bika hissa doosre roll ke chhote serials se shuru hota hai, poore rolls use karna pakadte hain.
- `a = 0` ya `b = 0`, aur `k = 1` ya `k = a + b` wale draws khaali side aur dono ends check karte hain.
- 10^5 serials ke rolls aur `k = 2 · 10^5` ke paas 24000 draws har draw par merge pakadte hain.

Aam galtiyan:

- `lo` aur `hi` me `n` aur `m` use karna, to bina bike stubs dabbe me aa jaate hain.
- True par `ans = mid` bhoolna, ya `ans` ko `min(a, k)` ke alawa kisi aur cheez se shuru karna, to jis draw me har test kiya `i` false ho use galat split milta hai.
- `i == 0` par `A[i - 1]` padhna, ya `j == 0` par `B[j - 1]`.
- Dohraaye serials par `Arrays.binarySearch` se ginna.
- Poore rolls ek baar merge karke har draw ke liye place `k` padhna.

Is chapter ke related problems: `best-bid-under-budget` (usi template ke saath 1 sorted list par floor search), `rotated-shelf-search` (ek binary search jahan test "kya value badi hai?" nahi balki "main kaunse sorted aadhe me hoon?" hai) aur `flattened-grid-search` (rows me rakhi 1 sorted list).

Interview follow-ups:

- **2 poore rolls ka median kya hai?** Wo place `(n + m + 1) / 2` hai (aur even total par agli place bhi), to wahi search use O(log(min(n, m))) me deta hai.
- **Kya sirf chhote roll par search kar sakte ho?** Haan. Rolls swap karo taaki A chhota bika hissa ho; tab range `[max(0, k - b), min(a, k)]` me zyada se zyada `a + 1` values hain.
- **Agar 3 ya zyada rolls hon to?** Split wali trick saaf tarah nahi badhti. Value par binary search, har roll me sahi upper bound ke saath, kitne bhi rolls par kaam karta hai: `r` rolls ke liye O(log V · r · log n).
- **Agar dabbe me stubs aate rahein aur draws live hon to?** Tab "insert" aur "k-th" dono wala structure chahiye, jaise compressed serials par Fenwick tree ya order-statistics tree.
- **Agar rolls sorted na hon to?** Tab aage wale hisse sabse chhote stubs nahi hain, aur trick fail hoti hai. Agar draws poore rolls use karein to pehle ek copy sort karo; unsorted rolls ke aage wale hisson ke liye persistent ya offline structure chahiye.

**Revision card:** split `i` `[max(0, k - b), min(a, k)]` me; pehla `i` jahan `B[k - i - 1] <= A[i]`; jawab stubs wali sides par `max(A[i - 1], B[k - i - 1])`; har draw O(log); bounds `a` aur `b` se, kabhi `n` aur `m` se nahi.

**Jab sawaal 2 sorted lists ka k-th sabse chhota maange, to values ke baare me sochna band karo aur binary search karo ki k me se kitne pehli list se aate hain.**
