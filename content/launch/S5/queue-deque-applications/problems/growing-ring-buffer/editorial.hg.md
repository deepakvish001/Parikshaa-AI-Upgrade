## Samasya

**Ek ring buffer jo kabhi mana nahi karta: jab push use bhara paata hai, to wo apna size doguna karta hai aur items ko queue ke kram me naye array ki shuruaat me copy karta hai. Har pop print karo, aur ant me size, front, copies ki ginti aur raw slots.**

```text
Input    Output
2 8      5
P 5      6
P 6      4 1 2
O        10 7 8 9
P 7
P 8
O
P 9
P 10
```

Aakhri line raw array hai, queue nahi. Queue ka kram `7 8 9 10` hai, `front = 1` se shuru.

## Samasya samjho

Turant code par mat koodo. Agar pehle ek system se samasya samjhoge, to baad me galti kam hogi.

> **Note:** Interview me code likhne se pehle apne sawaal poochho. Badhne wale buffer ke do sawaal hain: "wo theek kab badhta hai?" aur "purane items kahan jaate hain?" Yahan wo sirf tab badhta hai jab push ko `count == cap` milta hai, aur purane items queue ke kram me slots `0` se `count - 1` tak jaate hain.

Chalo statement ko uske **key hisson** me todte hain:

- Buffer ek **ring** hai: `front`, `count`, rear `(front + count) % cap` par.
- Pop apna slot **khaali** karta hai: ant me wo `.` ki tarah print hota hai.
- **Bhari** ring par push pehle **badhta** hai: naya size `2 · cap`, items **sabse purana pehle** slots `0, 1, …` me copy, `front = 0`.
- `copies` saari growths me **kitne items** copy hue, wo jodta hai.
- Ant me hum **raw** slots print karte hain, queue ka kram nahi.

Koi logic likhne se pehle, chalo un functions ka dhaancha likh lete hain jinhe hum bharenge:

```cpp
vector<int> slots;              // the raw ring, 0 = free slot
int cap_, front_ = 0, cnt = 0;
long long copies = 0;

void grow();          // double the ring, items in queue order from slot 0
void pushItem(int x); // grow if full, then store x at the rear
int popItem();        // remove the oldest, free its slot; -1 if empty
```

Har line abhi nahi pata. Par `pushItem` aur `popItem` lesson wali ring hain. Sirf `grow` naya function hai.

### Input ke baare me sawaal

- Kya `c0` 1 ho sakta hai? **Haan.** Tab doosra push hi ring ko badha deta hai.
- Kya ring khaali ho tab pop aa sakta hai? **Haan.** `EMPTY` print karo, aur kuch mat badlo.
- Kitni commands? **`50000` tak.**

### Output ke baare me sawaal

- Kya ring kabhi chhoti hoti hai? **Nahi.** Ant me khaali ho tab bhi `cap` utna hi bada rehta hai jitna wo bana.
- Khaali ring ka `front` kya hai? **Jahan aakhri pop ne chhoda.** Pops `front` khiskate hain tab bhi jab wo ring khaali kar dete hain.
- Kya aakhri line queue ke kram me hai? **Nahi**: pehle slot 0. Isiliye copy ka kram itna maayne rakhta hai.

Ab input aur output samajh aa gaye. Chalo hal dhoondhte hain.

## Hal tak pahuncho

Pehle kuch examples dekhte hain.

```text
c0 = 1:  P 1, P 2, P 3   ->  cap 4, front 0, copies 3, slots 1 2 3 .
```

**Kyun ye example?** Lagataar do growths: 1 slot se 2 (1 item copy), 2 se 4 (2 items copy). Copies jud kar 3 hoti hain.

```text
c0 = 2:  P 1, P 2, O, P 3, P 4   ->  after P 3: slots [3, 2], front 1
```

**Kyun ye example?** Growth se pehle ring ghoom chuki hai: sabse purana item, 2, slot 1 me hai, aur sabse naya, 3, slot 0 me. Jab `P 4` ring badhata hai, to copy **slot 1** se shuru honi chahiye, to nayi ring `2 3 4 .` hai, `3 2 4 .` nahi.

```text
c0 = 3:  P 1, P 2, P 3, O, O, O   ->  cap 3, front 0, copies 0, slots . . .
```

**Kyun ye example?** Koi growth nahi. Teen pops `front` ko 0 se 1, 2 aur wapas 0 par le jaate hain. Khaali ring ka koi bhi `front` ho sakta hai.

Haath se chalane ke liye hum pehla sample lenge: usme ek ghoomna, ghoomne ke baad ek growth, aur badi ring me ek aur ghoomna hai.

Kuch observations:

- Rakhe items ka queue kram hamesha slots `front, front + 1, …, front + count - 1` hai, har ek `% cap`.
- To "queue ke kram me copy" ka matlab: naya slot `i` purana slot `(front + i) % cap` paata hai, `i = 0` se `count - 1` tak.
- Copy ke baad items slots `0` se `count - 1` me hain, to naya `front` 0 hona chahiye.
- Growth sirf `count == cap` par hoti hai, to wo theek `cap` items copy karti hai.

### State ke baare me sawaal

- Kisi bhi pal ring ko batane ke liye kya chahiye? **Chaar cheezein**: array, `cap`, `front` aur `count`. Rear hamesha nikaala jaata hai, kabhi rakha nahi jaata.
- Kya khaali slots saaf karne hain? **Haan**, is samasya me, kyunki aakhri line unhe `.` ki tarah print karti hai. Asli program me tum parwaah nahi karte, kyunki khaali slot koi nahi padhta.
- Growth ke baad khaali jagah kahan hai? **Saari items ke baad**, slots `count` se `2 · cap - 1` tak. Nayi ring bina ghoome shuru hoti hai.

### Brute force

Sabse seedha idea: items ko queue ke kram me Python list me rakho, aur saath me `front`, `cap` aur `copies` rakho. Bhari ring par push `copies` me `len(items)` jodta hai, `cap` doguna karta hai aur `front = 0` set karta hai. Pop `items.pop(0)` karta hai aur `front` khiskata hai. Ant me `items[i]` ko slot `(front + i) % cap` me rakh kar raw array banao.

```python
if len(items) == cap:       # P x on a full ring
    copies += len(items)
    cap *= 2
    front = 0
items.append(x)
```

Ye bina kisi asli ring ke niyam follow karta hai, isliye ye ek achcha alag check hai. Par `pop(0)` list khiskata hai, to har pop `O(n)` hai. Hum ise sirf chhote tests par use karte hain.

### Optimal

Asli ring banao aur `grow` jodo:

```python
def grow():
    global slots, cap, front, copies
    bigger = [None] * (2 * cap)
    for i in range(count):
        bigger[i] = slots[(front + i) % cap]
    copies += count
    slots = bigger
    cap = 2 * cap
    front = 0
```

- **`pushItem(x)`**: agar `count == cap`, to `grow()` bulao. Phir `x` ko `(front + count) % cap` par likho aur `count` me 1 jodo.
- **`popItem()`**: agar `count == 0`, to `-1` lautao. Warna `slots[front]` padho, us slot ko khaali mark karo, `front = (front + 1) % cap` karo, `count` me se 1 ghatao.

Chalo pehle sample par haath se chalate hain, index 0 se:

```text
command  action                                 cap front count  slots       copies
start                                            2    0     0    [. .]         0
P 5      rear 0                                  2    0     1    [5 .]         0
P 6      rear 1                                  2    0     2    [5 6]         0
O        prints 5, frees slot 0                  2    1     1    [. 6]         0
P 7      rear (1+1)%2 = 0: wraps                 2    1     2    [7 6]         0
P 8      full: grow, copy 6 then 7               4    0     2    [6 7 . .]     2
         then rear 2                             4    0     3    [6 7 8 .]     2
O        prints 6, frees slot 0                  4    1     2    [. 7 8 .]     2
P 9      rear 3                                  4    1     3    [. 7 8 9]     2
P 10     rear (1+3)%4 = 0: wraps                 4    1     4    [10 7 8 9]    2
end      prints "4 1 2" and "10 7 8 9"
```

Growth dekho. Purana raw array `[7 6]` tha `front = 1` ke saath. Copy pehle slot 1 (`6`) padhti hai, phir slot 0 (`7`), to nayi ring `6 7` se shuru hoti hai. Yahi queue ka kram hai. Phir `P 10` nayi ring me ghoomta hai, aur aakhri raw line phir queue jaisi nahi dikhti.

> **Note:** "Array copy kar do" pehla sahaj vichaar hai, aur yahan wo galat hai. Ghoomne ke baad ring ka array queue ke kram me nahi hota. Hamesha ring ke apne formula, `(front + i) % cap`, se copy karo, aur `front` reset karo.

Ab doosra sample, `c0 = 1` ke saath:

```text
command  action                          cap front count  slots       copies
start                                     1    0     0    [.]           0
O        empty: EMPTY                     1    0     0    [.]           0
P 1      rear 0                           1    0     1    [1]           0
P 2      full: grow (copy 1), rear 1      2    0     2    [1 2]         1
P 3      full: grow (copy 2), rear 2      4    0     3    [1 2 3 .]     3
O        prints 1, frees slot 0           4    1     2    [. 2 3 .]     3
end      prints "4 1 3" and ". 2 3 ."
```

Yahan ring growth se pehle kabhi nahi ghoomti, to har copy sanyog se saadi array copy jaisi dikhti hai. Isiliye pehla sample zyada maayne rakhta hai: sirf ghoomi hui ring dikhati hai ki copy queue ka kram follow karti hai ya nahi.

**Copy loop sahi kyun hai?** Growth se pehle ring ka niyam kehta hai ki queue slots `front, front + 1, …, front + count - 1` hai, har ek `% cap`. Loop queue ke `i`-th item ko naye slot `i` me rakhta hai. To loop ke baad queue naye array ke slots `0, 1, …, count - 1` hai. `front = 0` aur naye `cap` ke saath wahi niyam nayi ring ko batata hai: agla rear `(0 + count) % (2 · cap) = count` hai, jo pehla khaali slot hai. Aur kuch badalne ki zaroorat nahi.

Ek galat mod jo dekhne layak hai: raw slots copy karo aur `front` rehne do.

```cpp
for (int i = 0; i < cap_; i++) bigger[i] = slots[i];   // raw copy
cap_ = 2 * cap_;                                         // front_ unchanged
```

Pehle sample par purana array `[7 6]` `front = 1` ke saath `[7 6 . .]` ban jaata hai. Queue ab `6`, phir slot 2, jo khaali hai, ki tarah padhi jaati hai, aur sabse naya item `8` slot `(1 + 2) % 4 = 3` me jaata hai. Slot 0 ka `7` ab sabke **peeche** hai, aur agle pops galat kram me nikalte hain. **Seekh: ring ka kram `front` aur `% cap` me rehta hai, array me nahi. Array dobara banane wala har operation us kram ko follow kare.**

Doosra galat mod: `count == cap - 1` par badhna, "ek slot khaali rakhne ke liye". Ye ek alag ring design (bina count ke front aur rear) ka niyam hai. Yahan ye ring ko ek push pehle doguna kar deta hai, aur `cap`, `copies` aur raw layout sab badal jaate hain.

## Code likho

Agar examples aur plan ho gaye, to ye hissa aasaan hai. Likhne se pehle kuch sanity checks:

- Kya `pushItem` **sirf** `count == cap` par badhta hai, aur likhne se **pehle**? Haan.
- Kya `grow` `i` 0 se `count - 1` tak `slots[(front + i) % cap]` copy karta hai? Haan, **purane** `cap` se, use doguna karne se pehle.
- Kya `grow` `front = 0` set karta hai? Haan.
- Kya `popItem` slot ko khaali mark karta hai? Haan: Python me `None`, baaki languages me `0`, kyunki har asli item kam se kam 1 hai.
- Kya `copies` 64-bit hai? Yahan wo `10^5` se neeche rehta hai, par `long long` / `long` ka kuch kharch nahi aur aadat bani rehti hai.

`grow` me steps ke kram par ek note: copy purane `cap` se karo, aur sirf uske baad `cap` doguna karo. Agar pehle doguna karoge, to `(front + i) % cap` naya size use karta hai, aur ghoomi hui ring ke liye purane array ke ant ke paar khaali slots padhta hai, ya C me array ke ant ke bhi paar. Copy poori hone tak purana aur naya array do alag variables me rakhna poori samasya se bachata hai.

C me `grow` naya array `calloc` se banata hai, to uske slots 0 se shuru hote hain, jo hamara "khaali" mark hai, aur copy ke baad purana free karta hai. Java me `new int[2 * cap]` bhi zero se bhara hota hai. Python me `[None] * (2 * cap)` seedha khaali slots deta hai.

[[code-tabs]]

Dekho ye hissa kitna chhota hai. Asli kaam sochne me tha.

## Jaancho aur seekho

Chalo pehle sample par code ko step by step dekhte hain: ring ghoomti hai, ek push use bhara paata hai, items queue ke kram me doguni ring me copy hote hain, aur badi ring phir ghoomti hai.

[[visual:growing-ring-dry-run]]

### Time complexity kya hai?

Pop `O(1)` hai. Push `O(1)` hai jab ring bhari nahi. Badhne wala push `cap` items copy karta hai, to ek push `O(cap)` le sakta hai. Par growths kam hoti hain. Maano ring sizes `c0, 2c0, 4c0, …, C` par badhti hai. Tab saari growths milkar `c0 + 2c0 + … + C < 2C` items copy karti hain. Aur ring ko size `C` par badhane ke liye kam se kam `C` items push hone chahiye the. To poore run me kul copying **har push par 2 copies** se kam hai. Time complexity har command par `O(1)` **amortized** hai aur kul `O(q + cap)`, printing ke saath.

Ye lesson ki two-stack queue wala hi tark hai: ek push dheema ho sakta hai, par har item apni zindagi me sirf kuch baar copy hota hai.

Chalo sabse bure test, `c0 = 1` aur `50000` pushes, par numbers lagayein:

| kis size par growth | copy hue items | ab tak copies |
|---|---|---|
| 1 | 1 | 1 |
| 2 | 2 | 3 |
| 4 | 4 | 7 |
| … | … | … |
| 32768 | 32768 | 65535 |

Solah growths `50000` pushes ke liye kul `65535` items copy karti hain: har push par lagbhag 1.3 copies. Ek-ek slot se badhne wali ring iski jagah lagbhag `50000 · 50000 / 2 = 1.25 · 10^9` items copy karti.

### Space complexity kya hai?

Ring me `cap` slots hain, aur `cap` `2 · (c0 + q)` se kam hai. Growth ke dauraan purana aur naya array saath rehte hain, to sabse zyada lagbhag `3 · cap` slots: `O(c0 + q)`.

### Dilchasp observations

- Asli badhne wale containers aise hi kaam karte hain: C++ `vector`, Java `ArrayList` aur Java `ArrayDeque` sab doguna hote hain (ya kisi factor se badhte hain) aur copy karte hain. `ArrayDeque` ek ring hai, aur badhte waqt use queue ke kram me copy karna padta hai, bilkul yahan ki tarah.
- **Factor** se badhna hi kharch ko amortized `O(1)` banata hai. Agar ring har baar fixed slots se badhti, maano 10, to copies lagbhag `n^2 / 20` tak judti, jo average me har push par `O(n)` hai.
- `k` growths ke baad `copies` hamesha `c0 · (2^k - 1)` hai. Tum isse apna output jaanch sakte ho: pehle sample me `2 · (2^1 - 1) = 2`, aur doosre sample me `1 · (2^2 - 1) = 3`.
- Raw line niyamon ki har baareeki ke saath badalti hai. Isse wo mazboot test banti hai: jo hal queue sahi par layout galat karta hai, wo bhi fail hota hai.

### `copies` ka formula

`k`-th growth ke baad ring me `c0 · 2^k` slots hain, aur growths ne `c0 + 2c0 + … + 2^(k-1) c0 = c0 · (2^k - 1)` items copy kiye. To `copies` aur `cap` bandhe hue hain: `copies = cap - c0`, hamesha, kyunki growth sirf `count == cap` par hoti hai aur theek `cap` items copy karti hai, pops ne pehle kuch bhi kiya ho. Pops growth ko der kara sakte hain, par wo kitna copy karegi ye nahi badal sakte. Ye aakhri do lines me se pehli ke liye muft check hai: pehle sample me `4 - 2 = 2`, aur doosre me `4 - 1 = 3`. Agar tumhara output ye niyam todta hai, to raw slots dekhne se pehle hi tumhari growth condition ya copy ginti galat hai.

### Apna code kaise jaancho

Submit karne se pehle ye chhote cases haath se try karo:

- `c0 = 1`, phir `P 1`, `P 2`, `P 3`: aakhri do lines `4 0 3` aur `1 2 3 .` honi chahiye.
- `c0 = 2`, phir `P 1`, `P 2`, `O`, `P 3`, `P 4`: growth `front 0` ke saath `2 3 4 .` de.
- `c0 = 3`, phir teen pushes aur teen pops: `3 0 0` aur `. . .`.
- Khaali ring par `O`: `EMPTY`, aur kuch nahi badalta.

### Ye asli duniya me kahan dikhta hai

Java ka `ArrayDeque` array me ek ring rakhta hai aur bhar jaane par use bada karta hai (chhota ho tab doguna); uske source code me ek step hai jo ghoomi hui ring ke do hisson ko sahi kram me copy karta hai, jo hamara hi loop hai, do block copies se likha hua. Network cards aur logging libraries badhne wali rings tab use karti hain jab data ki maatra ka andaaza mushkil ho. Python ka `deque` alag raasta leta hai: wo fixed-size blocks ki linked list rakhta hai, to use kabhi sab kuch ek saath copy nahi karna padta. Dono designs siron par `O(1)` pushes aur pops dete hain; hamara haath se likhne me sabse saada hai.

### Aam galtiyan

- Queue ke kram ki jagah raw slots copy karna.
- Copy ke baad `front = 0` bhoolna.
- `count == cap - 1` par badhna.
- Copy index **naye** `cap` se nikaalna (pehle doguna, baad me copy).
- Pop par slot khaali na karna, jisse aakhri line purane items dikhati hai.
- Copy hue items ki ginti ki jagah naya capacity `copies` me jodna.

### Hamare tests kaunse edge cases jaanchte hain

Kai growths ke saath `c0 = 1`, khaali ring par pops, bina badhe bhari aur khaali hui ring, bhari hone se pehle ghoomti ring, ghoomne ke theek baad growth, lagataar do growths, khaali khatam hone wali ring (sirf dots), aur lagbhag `65000` slots tak ke saath `50000` commands.

### Interview follow-ups

- "Ring jab sirf ek chauthai bhari ho to use aadha bhi karo." Queue ke kram me `cap / 2` ki ring me copy karo. Aadhe ki jagah chauthai par chhota karna seema ke paas push aur pop ko har baar copy karne se bachata hai.
- "Doguna kyun, 1.5 guna kyun nahi?" 1 se bada koi bhi factor amortized `O(1)` deta hai. Chhota factor kam memory barbaad karta hai par thoda zyada baar copy karta hai.
- "Ant me raw slots ki jagah queue kram se print karo." `i` ko 0 se `count - 1` tak chalao aur `slots[(front + i) % cap]` print karo, `grow` ki copy wala hi formula.
- "Kai programs ek hi ring padhte hain." Tab growth tab nahi honi chahiye jab unme se koi padh raha ho; asli systems ring ko lock karte hain ya har reader ko apni copy dete hain.
- "Har push ke liye worst case `O(1)` do." Ek saath sab copy karne ki jagah har push par kuch purane items background me naye array me copy karo. Real-time systems aisa karte hain.

**Seekh: badhne wali ring do idea jodti hai: ring apna kram `front` aur `% cap` me rakhti hai, aur growth ko usi kram me copy karna hai. Doguna karna kabhi-kabhi ke mehnge push ko average me sasta banata hai, two-stack queue wala hi amortized idea.**
