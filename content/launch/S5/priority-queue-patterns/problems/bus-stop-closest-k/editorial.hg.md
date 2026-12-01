## Samasya

**`n` students ek sadak par points `h[i]` par rehte hain. Van `T` par rukti hai aur usme `k` seats hain. Seats `T` ke sabse paas ke `k` students ko do; barabar doori par chhota roll number jeetta hai. Unke roll numbers print karo, sabse paas wala pehle.**

```text
Input                 Output
6 3 10                3 6 2
4 13 10 7 16 12
```

Dooriyaan `6 3 0 3 6 2` hain. Roll 3 stop par hai, roll 6 2 door hai, aur roll 2 aur 4 dono 3 door hain. Unke liye sirf ek seat bachi hai, aur roll 2 ka number chhota hai.

## Samasya samjho

Turant code par mat koodo. Agar pehle ek system se samasya samjhoge, to baad me galti kam hogi.

> **Note:** Interview me kuch bhi likhne se pehle ties ke baare me poochho. "Sabse paas ke k" aasan lagta hai, par barabar items ka kram dono tay karta hai: **kaun** chuna jaata hai aur **kis kram me** print hota hai. Ek line ka sawaal ek galat jawab bacha leta hai.

Chalo statement ko uske **key hisson** me todte hain:

- Har student ki ek **doori** `|h[i] - T|` hai aur ek **roll number** `i`.
- Hum **`k` sabse chhote** students chunte hain, jahan "chhota" matlab kam doori, aur tie par chhota roll.
- To asli key **pair `(distance, roll)`** hai, pehle doori se compare, phir roll se.
- Chune gaye rolls hum **usi kram me** print karte hain: sabse paas wala pehle, roll ke kram me nahi.
- Points `-1500000000` se `1500000000` tak hain. Doori `3000000000` tak pahunch sakti hai, jo **`2^31 - 1` se zyada** hai.

Kisi bhi logic se pehle, us function ka shape likhte hain jo hum bharenge:

```cpp
vector<int> closestK(const vector<long long>& h, long long T, int k);  // k rolls, closest first
```

Abhi tareeka nahi pata, par ye pata hai ki kya andar jaata hai aur kya bahar aata hai.

### Input ke baare me sawaal

- Kya koi student theek stop par reh sakta hai? **Haan.** Uski doori 0 hai.
- Kya kai students ek hi point par reh sakte hain? **Haan.** Sabki doori same hai.
- Kya do students stop ke ulti taraf barabar doori par ho sakte hain? **Haan.** `T - 3` aur `T + 3` dono 3 door hain.
- Kya `k = n` ho sakta hai? **Haan.** Tab sabko seat milti hai, par kram phir bhi maayne rakhta hai.
- Kya input position ke hisaab se sorted hai? **Nahi.** Ghar roll ke kram me aate hain, kahin bhi.

### Output ke baare me sawaal

- Kitne numbers print karne hain? **Theek `k`.**
- Kis kram me? **`(distance, roll)` se**, wahi kram jo unhe chunta hai.
- Kya hamesha jawab hai? **Haan.** `1 ≤ k ≤ n`.

### Numbers ke baare me sawaal

- Kya doori 32-bit `int` me fit hoti hai? **Nahi.** `1500000000 - (-1500000000) = 3000000000`.
- Kya ek point `int` me fit hota hai? **Haan.** `1500000000 < 2147483647`. Sirf antar overflow hota hai, aur isiliye ye bug itni acchi tarah chhupta hai.

Ab hum input aur output samajh gaye. Chalo hal dhoondhte hain.

## Hal tak pahuncho

Pehle kuch examples dekhte hain.

```text
n = 6, k = 3, T = 10, h = 4 13 10 7 16 12   ->  3 6 2
```

**Kyun ye example?** Ye pehla sample hai. Isme ek student stop par hai, aakhri seat ke liye roll 2 aur 4 me tie hai, aur door roll 1 aur 5 me tie hai. Ye itna chhota hai ki haath se chala sakein.

```text
n = 2, k = 1, T = 7, h = 4 10   ->  1
```

**Kyun ye example?** Dono students 3 door hain, aur seat sirf ek hai. Roll 1 ko seat rakhni chahiye, bhale hi roll 2 baad me usi doori ke saath aaye. Yahi wo case hai jahan laaparwah `<=` galat ho jaata hai.

```text
n = 3, k = 2, T = 1500000000, h = -1500000000 1499999999 -1400000000   ->  2 3
```

**Kyun ye example?** Dooriyaan `3000000000`, `1` aur `2900000000` hain. 32-bit `int` me dono badi dooriyaan ghoom kar lagbhag `1.3 · 10^9` ban jaati hain, aur unke beech ka kram ulta ho jaata hai. Sirf 64-bit hisaab `2 3` print karta hai.

Kuch observations:

- Jawab pair `(distance, roll)` ke kram me pehle `k` students hain.
- Saare roll numbers alag hain, to koi do pairs barabar nahi. Kram strict hai aur jawab ek hi hai.
- Hum students ek-ek karke padhte hain. Kisi bhi pal, ab tak dekhe gaye sirf best `k` hi jawab me aa sakte hain: jo student pehle se `k` doosron se haar chuka, wo kabhi wapas nahi aa sakta.

### Brute force

Sabse seedha idea: har pair nikalo, sab sort karo, pehle `k` lo.

```python
order = sorted(range(1, n + 1), key=lambda r: (abs(h[r - 1] - T), r))
print(" ".join(map(str, order[:k])))
```

Pehle sample par chalate hain. Pairs `(6,1) (3,2) (0,3) (3,4) (6,5) (2,6)` hain. Sorted: `(0,3) (2,6) (3,2) (3,4) (6,1) (6,5)`. Pehle teen rolls `3 6 2` hain. Sahi.

Iska kharch `O(n log n)` hai. `n = 50000` par ye tez hai, to yahan brute force pass bhi ho jaata. Par ye zaroorat se zyada kaam karta hai: saare `50000` students ko kram me lagata hai jabki hume sirf best `k` chahiye. Jab `k` chhota ho aur `n` bahut bada, ya jab students ek kabhi na khatam hone wali stream me aayen, tab sab kuch sort karna mumkin nahi. Lesson ka top-k idea theek yahi sudhaarta hai.

### Optimal

**Zyada se zyada `k` pairs ka max-heap** rakho. Max-heap ka top wo **sabse bura** student hai jise hum rakh rahe hain: sabse door wala, aur tie par bada roll. Yahi wo student hai jise koi behtar aane par sabse pehle jaana chahiye.

Har student ke liye, roll ke kram me:

1. Pair `(distance, roll)` push karo.
2. Agar heap me ab `k + 1` pairs hain, top pop karo. `k + 1` me sabse bura apni seat khota hai.

Ant me heap me theek `k` best pairs hote hain. Heap sorted nahi hota, to hum unhe ek-ek pop karte hain: wo sabse bure pehle nikalte hain, aur hum jawab peeche se bharte hain.

```python
def closest_k(h, T, k):
    heap = []
    for i in range(len(h)):
        roll = i + 1
        d = abs(h[i] - T)
        heapq.heappush(heap, (-d, -roll))
        if len(heap) > k:
            heapq.heappop(heap)
    kept = sorted((-nd, -nr) for nd, nr in heap)
    return [roll for d, roll in kept]
```

Python ka `heapq` ek **min-heap** hai, isliye hum `(-d, -roll)` rakhte hain. Tab sabse chhota rakha pair wo hota hai jiski doori sabse badi hai, aur tie par roll sabse bada: sabse bura student, jaisa hume chahiye. C++ me `priority_queue<pair<long long, int>>` pehle se pair ke hisaab se max-heap hai, to hum `(d, roll)` jaisa hai waisa rakhte hain.

"Push karo, phir bahut bada ho to pop" kyun sahi hai? Step 2 ke baad heap me ab tak dekhe gaye sab students ke best `k` hote hain. Jab agla student aata hai, bade group ke best `k` purane `k` aur us ek ke beech hi hain, to use unse compare karna kaafi hai. Pop in `k + 1` ka sabse bura phenk deta hai, jo kabhi best `k` me nahi hota.

Chalo pehle sample par haath se chalate hain, index 0 se. Yahan `k = 3` aur `T = 10`:

```text
i  roll  h   d   heap after push (worst first)   pop?
0  1     4   6   (6,1)                           no
1  2     13  3   (6,1) (3,2)                     no
2  3     10  0   (6,1) (3,2) (0,3)               no
3  4     7   3   (6,1) (3,4) (3,2) (0,3)         yes: (6,1) leaves
4  5     16  6   (6,5) (3,4) (3,2) (0,3)         yes: (6,5) leaves
5  6     12  2   (3,4) (3,2) (2,6) (0,3)         yes: (3,4) leaves
```

Heap `(3,2) (2,6) (0,3)` par khatam hota hai. Pop karne par roll 2, phir 6, phir 3 nikalte hain, sabse bura pehle; peeche se bharne par jawab `3 6 2` hai.

Aakhri row dekho. Roll 2 aur 4 dono 3 door hain. Pair `(3,4)` `(3,2)` se bada hai, to roll 4 top par hai aur nikal jaata hai. Humne tie ke liye koi khaas code nahi likha: pair ke kram ne kar diya.

> **Note:** "Bada matlab bura" top-k heap ki poori trick hai. `k` **sabse chhote** rakhne ke liye **max**-heap lo, kyunki tumhe rakha hua sabse bura item jaldi dekhna hai. `k` **sabse bade** rakhne ke liye **min**-heap lo. Lesson ise ulta heap kehta hai.

### Galat raaste

Pehla galat raasta ek replace niyam hai jo sirf dooriyaan compare karta hai. Top-k likhne ka ek aam tareeka hai "agar heap bhara hai aur nayi doori top ki doori se `<=` hai, top pop karo aur naya push karo". `2 1 7` par ghar `4 10` ke saath, roll 1 rakha jaata hai, roll 2 same doori 3 ke saath aata hai, aur `3 <= 3` use andar aane deta hai. Code `1` ki jagah `2` print karta hai. **Seekh: jab ties ka niyam ho, poori key compare karo, yahan pair `(distance, roll)`. Kabhi uska aadha hissa `<=` se compare karke umeed mat karo.**

Doosra galat raasta Java ya C++ me `int` doori hai. Points `int` me fit hote hain, to code surakshit lagta hai. Par doosre sample par `1500000000 - (-1500000000)` ghoom kar `-1294967296` ban jaata hai, aur uski absolute value `1294967296` roll 3 ki asli doori `1500000000` se chhoti hai. Code roll 1 ko seat deta hai, jo sadak ke door wale sire par rehta hai. **Seekh: sirf inputs ki nahi, har antar ki range jaancho.**

Teesra galat raasta roll ke kram me print karna hai. Heap sahi set deta hai, aur print se pehle rolls sort karne ka mann karta hai. Pehle sample par ye `3 6 2` ki jagah `2 3 6` print karta hai. **Seekh: statement me output ka kram utne hi dhyaan se padho jitna chunne ka niyam.**

## Code likho

Agar examples aur plan ho gaye, to ye hissa aasan hai. Likhne se pehle kuch sanity checks:

- Kya heap `(distance, roll)` se **max**-heap hai? Haan: top wo student hai jise hatana hai.
- Kya hum sirf size `k + 1` hone par pop karte hain? Haan, to heap me kabhi `k + 1` se zyada nahi hote.
- Kya doori 64-bit number hai? Haan, `long long` ya `long`.
- Kya pop karte waqt jawab peeche se bharta hai? Haan, kyunki pops sabse bure pehle nikalte hain.
- Kya Java comparator `Long.compare` use karta hai, `a[0] - b[0]` nahi? Haan. `3 · 10^9` ke paas do dooriyon ka ghatana comparator me bhi overflow hota hai.

Languages par kuch notes:

- **C++**: `priority_queue<pair<long long, int>>` pairs ko pehle item se, phir doosre se compare karta hai. Ye hamari key jaisi ki taisi hai. `long long` par `abs` nahi, `llabs` lo.
- **Java**: `PriorityQueue` min-heap hai, to comparator dono comparisons ulte karta hai: `Long.compare(b[0], a[0])`, phir rolls bhi waise hi.
- **Python**: `heapq` tuples ka min-heap hai; ise max-heap banane ke liye `(-d, -roll)` rakho.
- **C**: library me heap nahi hai, to hum do arrays par `heap_push` aur `heap_pop` likhte hain, ek `bigger` function ke saath jisme poora comparison hai.
- **JavaScript**: `[distance, roll]` arrays par wahi haath se likha heap. Dooriyaan `2^53` se neeche rehti hain, to numbers exact hain.

[[code-tabs]]

Har version ka dil wahi teen lines hain: doori nikalo, push karo, heap me `k + 1` ho to pop karo.

## Jaancho aur seekho

Chalo code ko pehle sample par step by step dekhte hain: har student heap me aata hai, aur jab bhi chaar hote hain, rakha hua sabse bura apni seat khota hai.

[[visual:van-seat-dry-run]]

### Time complexity kya hai?

`n` students me se har ek ek baar push hota hai aur zyada se zyada ek baar pop, aur har push ya pop `O(log k)` ka hai, kyunki heap me kabhi `k + 1` se zyada pairs nahi hote. Aakhri pops `O(k log k)` ke hain. To Time complexity **O(n log k)** hai.

| method | time | extra space | works on a stream? |
|---|---|---|---|
| sort all pairs | `O(n log n)` | `O(n)` | no |
| size-k max-heap | `O(n log k)` | `O(k)` | yes |
| quickselect, then sort `k` | `O(n + k log k)` on average | `O(n)` | no |

`n = 50000` aur `k = 3` par heap lagbhag `50000 · 2 = 100000` sasta steps karta hai, jabki sort lagbhag `50000 · 16 = 800000` comparisons karta hai. Yahan dono theek hain. Fark `n` ke saath badhta hai, aur stream par sort mumkin hi nahi.

### Space complexity kya hai?

Heap me zyada se zyada `k + 1` pairs hain, aur jawab me `k` rolls: input ke alawa **O(k)** extra space.

### Pair ka kram kyun kaafi hai

Har roll number ek baar aata hai, to koi do pairs barabar nahi. Matlab "`k` sabse chhote pairs" ek pakka set hai, aur "pair se sorted" ek pakka kram. Har sahi tareeka wahi line print karega, isiliye checker output ko exactly compare kar sakta hai. Agar statement kehta "tie par koi bhi", to output ek nahi hota, aur problem ko khaas checker chahiye hota. Ek jawab hona design ka faisla hai, aur tie ka niyam statement ka tareeka hai use banane ka.

### Dilchasp observations

- Roll numbers badhte kram me aate hain. To naya student heap me pehle se maujood sabse tie **haarta** hai. Isiliye sirf doori par strict `<` bhi replace niyam ke roop me sahi hota, jabki `<=` galat hai. Poora pair use karna tumhe ye sochne se bachata hai.
- Heap ko farak nahi padta stop kahan hai. Sirf dooriyaan maayne rakhti hain, to negative `T` ke liye koi khaas code nahi chahiye.
- Agar `k = n`, to loop me kuch bhi pop nahi hota. Tab heap bas sort karne ka dheema tareeka hai, aur aakhri pops poora kram dete hain.
- Wahi code `k` sabse door students bhi dhoondhta hai agar ulta karo: `k` sabse badi dooriyaan **min**-heap me rakho.
- Stop par rehne wale student ki doori 0 hai. Use stop par rehne wale chhote roll ke doosre student ke alawa koi nahi hara sakta.

### Apna code kaise jaancho

Submit karne se pehle ye chhote cases haath se try karo:

- `6 3 10` ke saath `4 13 10 7 16 12`: `3 6 2` print hona chahiye.
- `2 1 7` ke saath `4 10`: `1` print hona chahiye. `<=` replace `2` print karta hai.
- `5 3 0` ke saath `-2 2 -1 1 0`: `5 3 4` print hona chahiye. Dono taraf pairs tie karte hain.
- `4 2 7` ke saath `7 7 7 7`: `1 2` print hona chahiye. Sab tie karte hain.
- `3 2 1500000000` ke saath `-1500000000 1499999999 -1400000000`: `2 3` print hona chahiye. `int` doori `2 1` print karti hai.

Phir `-20` se `20` tak ke points wale kuch sau random tests par brute force se milao. Chhote points se bahut si barabar dooriyaan banti hain, aur ties hi wo jagah hain jahan top-k code tootta hai.

### Aam galtiyaan

- Saare students ko **min**-heap me push karke `k` baar pop karna. Kaam karta hai, par `n` pushes `O(n log n)` ke hain aur heap sabko rakhta hai; top-k ka matlab hi chhoot jaata hai.
- Sirf dooriyon se `<=` par top replace karna.
- Doori 32-bit `int` me rakhna.
- Java me comparator `(a, b) -> (int)(b[0] - a[0])` likhna. `3 · 10^9` ke paas ke antar ko `int` me cast karne se uska sign ulat jaata hai.
- Heap ka array seedha print karna. Heap array sorted nahi hota; sirf uska top khaas hai.
- Aakhri rolls ko roll number se sort karna.

### Hamare tests kaun se edge cases jaanchte hain

Ek student; stop par ek student; `k = 1` aur `k = n`; sab ek hi point par; stop ke dono taraf barabar doori par pairs; baad me aane wala student jo rakhe hue se tie karta hai; negative stop; `3 · 10^9` ki dooriyaan jo `int` me overflow hoti hain; aur `50000` students aur bahut si ties wale bade tests.

### Interview follow-ups

- "Students din bhar aate rehte hain. Har ek ke baad, abhi ke `k` sabse paas print karo." Wahi heap hamesha rakho. Set hamesha heap hai; use kram me print karna har baar `O(k log k)` ka hai, to poochho kitni baar print karna hai.
- "Sirf `k`-va sabse paas student print karo." Ant me heap ka top theek wahi student hai. Ye lesson ka k-th element idea hai.
- "Ab van kahin bhi ruk sakti hai. `T` aisa chuno ki `k` sabse paas ki kul doori sabse kam ho." Ghar sort karo: best `k` hamesha sorted kram me `k` padosi hote hain, aur unke liye best stop unka beech wala ghar hai. Ye sorted gharon par sliding window hai.
- "Do stops hain, aur har student paas wale par jaata hai." Doori `min(|h - T1|, |h - T2|)` ban jaati hai; heap code bilkul nahi badalta, sirf key.
- "Kya ise average `O(n)` me kar sakte ho?" Haan, pairs par quickselect, phir sirf pehle `k` sort karo. Batao ki isme saara data memory me chahiye, heap ki tarah nahi.

**Seekh: bahut me se `k` best rakhne ke liye unhe aise heap me rakho jiska top rakha hua sabse bura ho. Poori keys compare karo, pair dar pair, aur har antar ko 64 bits do.**
