## Samasya

**`n` lumps hain jinke wazan `w[i]` hain. Press 2 se `k` tak lumps leta hai aur unhe ek bana deta hai, mehnat unke kul wazan ke barabar. Sab kuch sabse kam kul mehnat me ek block me dabao.**

```text
Input                 Output
4 3                   13
4 1 3 2
```

Pehle `1` aur `2` dabao (mehnat 3). Phir `3`, `3` aur `4` dabao (mehnat 10). Total 13 hai. "Seedha" plan, pehle teen sabse halke, `1 + 2 + 3 = 6` aur phir `6 + 4 = 10`, 16 ka padta hai.

## Samasya samjho

Turant code par mat koodo. Agar pehle ek system se samasya samjhoge, to baad me galti kam hogi.

> **Note:** Interview me jab koi jaani-pehchaani problem ek number badal kar wapas aaye ("do-do karke jodo" ban jaaye "ek baar me `k` tak jodo"), to khud se poochho ki jaane hue proof ka kaunsa step purane number par tika tha. Wahi step hai jahan nayi problem apna jaal chhupati hai.

Chalo statement ko uske **key hisson** me todte hain:

- Ek press **kam se kam 2** aur **zyada se zyada `k`** lumps leta hai.
- Uski mehnat andar jaane wale **wazanon ka jod** hai.
- Nateeja **ek lump** hai, jo phir dabaya ja sakta hai.
- Hum tab rukte hain jab **ek block** bache. `n = 1` par mehnat 0 hai.
- Hume **sabse kam kul mehnat** chahiye.
- `n` `100000` tak, wazan `10^6` tak, `k` 2 se `100000` tak, aur `k` `n` se bada ho sakta hai.

Kisi bhi logic se pehle, us function ka shape likhte hain jo hum bharenge:

```cpp
long long minPressCost(const vector<long long>& w, int k);  // smallest total effort
```

Abhi tareeka nahi pata, par ye pata hai ki kya andar jaata hai aur kya bahar aata hai.

### Input ke baare me sawaal

- Kya `n = 1` ho sakta hai? **Haan.** Tab kuch nahi dabta aur jawab 0 hai.
- Kya `k ≥ n` ho sakta hai? **Haan.** Tab ek press sab kuch le sakta hai, aur jawab saare wazanon ka jod hai.
- Kya wazan dohra sakte hain? **Haan.**
- Kya har press bhara hona chahiye? **Nahi.** 2 se `k` tak koi bhi size chalega.

### Output ke baare me sawaal

- Ek number? **Haan**, kul mehnat.
- Kya ye 32 bits me fit hota hai? **Nahi.** `10^6` gram ke `100000` lumps milkar `10^11` ke hain, aur unme se kai ek se zyada baar dabte hain.

### Speed ke baare me sawaal

- Kitne press? **Zyada se zyada `n - 1`**, jab har press 2 leta hai.
- Kya har press se pehle lumps dobara sort kar sakte hain? **Nahi.** Wo `n` lumps tak ke `n` sorts hain.

Ab hum input aur output samajh gaye. Chalo hal dhoondhte hain.

## Hal tak pahuncho

Pehle kuch examples dekhte hain.

```text
n = 4, k = 3, w = 4 1 3 2   ->  13
```

**Kyun ye example?** Ye pehla sample hai, aur sabse chhota aisa case jahan natural greedy, "hamesha `k` sabse halke dabao", fail hota hai. 3 ke presses se chaar lumps sirf bhare presses se nahi ho sakte, aur chhota press **kahan** jaata hai wahi jawab tay karta hai.

```text
n = 5, k = 3, w = 7 1 4 2 5   ->  26
```

**Kyun ye example?** Ye doosra sample hai. Paanch lumps poore fit hote hain: 3 ka ek press 3 lumps chhodta hai, aur 3 ka ek aur press 1. Yahan natural greedy sahi hai, aur jo sudhaar "hamesha kuch jodta hai" wo ise tod dega.

```text
n = 6, k = 3, w = 5 5 5 5 5 5   ->  55
```

**Kyun ye example?** Saare lumps barabar hain, to lumps ka kram madad nahi kar sakta. Sirf presses ke **size** maayne rakhte hain. Pehle bhare presses, `15, 15`, phir `30`, 60 ke padte hain. Pehle chhota press, `10`, phir `15`, phir `30`, 55 ka padta hai.

### Har lump ka safar socho

Har lump block me pahunchne se pehle kuch baar dabta hai. Jo lump 2 presses me jaata hai wo apna wazan mehnat me do baar jodta hai. To:

```text
total effort = sum over lumps of  w[i] · (number of presses lump i goes through)
```

Presses ko ek tree ki tarah banao: block root hai, har press ek node, aur lumps leaves. Lump jitne presses se guzarta hai wo uski leaf ki **depth** hai. Pehle sample ke best plan ke liye:

```text
             [13 = 3 + 3 + 4]
            /       |        \
     [3 = 1 + 2]    3         4
       /     \
      1       2
```

Lump 1 aur 2 ki depth 2 hai, lump 3 aur 4 ki depth 1: `1·2 + 2·2 + 3·1 + 4·1 = 13`. Problem ab ye hai: **aisa tree banao jisme har node ke 2 se `k` bachche hon, aur bhaari lumps upar ke paas rakho**.

Kuch observations:

- Bhaari lumps kam gehre hone chahiye, halke gehre. `k = 2` ke classic "do sabse halke jodo" tareeke ka poora idea yahi hai.
- `k` se kam lumps wala press ek mauka gawaata hai: bhara press zyada lumps ko usi depth par rakhta hai. To hume jitne ho sake utne bhare presses chahiye.
- Bhara press `k` lumps ko 1 banata hai, to `k - 1` lumps kam karta hai. `n` lumps se 1 tak jaane ke liye `n - 1` kam karne hain. Agar `n - 1` `k - 1` ka multiple hai, to har press bhara ho sakta hai. Agar nahi, to theek **ek** press chhota hona chahiye.
- Wo ek chhota press sabse **gehra** hona chahiye: sabse halke lumps wala. Samay me iska matlab **pehla** press.

### Brute force

Sabse seedha idea: har step par har mumkin press try karo, aur bache lumps ke har set ki best mehnat yaad rakho.

```python
def best(lumps):
    if len(lumps) == 1:
        return 0
    res = None
    for size in range(2, min(k, len(lumps)) + 1):
        for pick in combinations(range(len(lumps)), size):
            ...  # press the picked lumps, recurse on the rest plus the new lump
    return res
```

Ye pakka sahi hai, kyunki sab kuch try karta hai. Par chunaav ki ginti phat padti hai: 9 lumps par hi Python me lagbhag ek second lagta hai. Hum ise sirf chhote tests jaanchne ke liye use karte hain.

### Ek lalchaata greedy jo fail hota hai

`k = 2` ka tareeka kehta hai: hamesha do sabse halke jodo. Natural vistaar: **hamesha `k` sabse halke dabao** (ya jitne bache hain, agar kam hain).

Pehle sample par ye `1, 2, 3` dabata hai (mehnat 6), `4, 6` chhodta hai, phir unhe dabata hai (mehnat 10): 16. Par best 13 hai. Kya galat hua? Greedy ne **aakhri** press chhota banaya, sirf 2 lumps ka, aur wo press tree ke top par hai, jahan mehnat sab chukaate hain. Pehle press ne 3 halke lumps liye, jisne lump 3 ko bina wajah depth 2 par dhakel diya.

**Seekh: jo greedy `k = 2` par chala, wo is baat par tika tha ki har press bhara hai, jo `k = 2` par hamesha sach hai, kyunki `n - 1` hamesha `1` ka multiple hai. `k` badlo, aur wo chhupi baat toot jaati hai.**

### Optimal

Hal ek chhoti trick hai: **wazan 0 ke khaali lumps** jodo jab tak har press bhara na ho sake. Khaali lump dabane me kuch kharch nahi, to use jodne se koi asli mehnat nahi badalti. Wo sirf press me ek jagah leta hai, aur greedy un jagahon ko **pehle** press me rakhega, kyunki 0 se halka koi wazan nahi.

Kitne khaali lumps? Maano `r = (n - 1) % (k - 1)`.

- Agar `r = 0`, to har press pehle se bhara ho sakta hai. **Koi nahi** jodo.
- Agar `r ≠ 0`, to `k - 1 - r` khaali lumps jodo. Tab ginti minus 1 `k - 1` ka multiple hai.

Phir greedy chalao: saare lumps **min-heap** me rakho; jab tak ek se zyada lump bacha hai, `k` sabse halke pop karo, unka jod total me jodo, aur jod ko naye lump ki tarah wapas push karo.

```python
def min_press_cost(w, k):
    n = len(w)
    heap = list(w)
    r = (n - 1) % (k - 1)
    if r != 0:
        for _ in range(k - 1 - r):
            heap.append(0)
    heapq.heapify(heap)
    total = 0
    while len(heap) > 1:
        press = 0
        for _ in range(k):
            got = heapq.heappop(heap)
            press += got
        total += press
        heapq.heappush(heap, press)
    return total
```

Chalo pehle sample par haath se chalate hain, index 0 se. Yahan `n = 4`, `k = 3`, to `r = 3 % 2 = 1` aur hum `3 - 1 - 1 = 1` khaali lump jodte hain:

```text
heap: 0 1 2 3 4
press 1: take 0, 1, 2  -> effort 3,  total 3,  heap: 3 3 4
press 2: take 3, 3, 4  -> effort 10, total 13, heap: 10
```

Khaali lump pehle press ko sirf do asli lumps, 1 aur 2, lene deta hai. Jawab 13 hai.

Ab doosra sample, `n = 5`, `k = 3`: `r = 4 % 2 = 0`, to koi khaali lump nahi.

```text
heap: 1 2 4 5 7
press 1: take 1, 2, 4  -> effort 7,  total 7,  heap: 5 7 7
press 2: take 5, 7, 7  -> effort 19, total 26, heap: 19
```

Jawab 26 hai. Aur teesra example, `k = 3` ke saath 5 ke chhah lumps: `r = 5 % 2 = 1`, ek khaali lump.

```text
heap: 0 5 5 5 5 5 5
press 1: take 0, 5, 5  -> effort 10, total 10, heap: 5 5 5 5 10
press 2: take 5, 5, 5  -> effort 15, total 25, heap: 5 10 15
press 3: take 5, 10, 15 -> effort 30, total 55, heap: 30
```

Jawab 55 hai, bina padding wale greedy ke 60 ke muqable.

> **Note:** "Zeros se pad karo taaki dhaancha bhara ho" yaad rakhne layak trick hai. Ye ek ajeeb step wali problem ko bina ajeeb step wali problem me badal deti hai, aur kuch kharch nahi karti, kyunki zero kisi jod me kuch nahi jodta.

### Do trees, aamne-saamne

Pehle sample ke haarne wale plan ko jeetne wale ke paas banana madad karta hai. Bina padding ka greedy ye tree banata hai:

```text
                  [10 = 6 + 4]
                    /          \
          [6 = 1 + 2 + 3]       4
           /    |    \
          1     2     3
```

Lump 1, 2 aur 3 sabki depth 2 hai, aur lump 4 ki depth 1: `1·2 + 2·2 + 3·2 + 4·1 = 16`. Upar wale jeetne wale tree se milao, jahan lump 3 ki depth 1 hai. Haarne wale tree ke top press me sirf **do** bachche hain, to root ke paas ek jagah bekaar jaati hai, aur lump 3 ko jagah banane ke liye neeche jaana pada. Jeetne wale tree ka top press bhara hai aur wo "gayab" bachcha neeche rakhta hai, do sabse halke lumps ke press me. Ek khaali lump theek yahi karta hai: gayab jagah neeche bharta hai, jahan jagah sabse sasti hai.

### Bade case par presses aur padding gino

Chalo `k = 4` ke saath kuch sizes par formula jaanchte hain, to har bhara press 3 lumps kam karta hai:

```text
n    n - 1   r = (n - 1) % 3   empty lumps   presses
1    0       0                 0             0
2    1       1                 2             1
4    3       0                 0             1
5    4       1                 2             2
6    5       2                 1             2
7    6       0                 0             2
10   9       0                 0             3
11   10      1                 2             4
```

Row `n = 5` padho. 4 tak ke presses ke saath paanch lumps: ek bhara press 2 lumps chhodta hai, aur 2 ka press khatam karta hai. Do khaali lumps ginti 7 banate hain, aur 4 ke do bhare presses khatam karte hain: pehla do khaali lumps aur do sabse halke asli lumps leta hai, jo sirf 2 asli lumps ka press hai, neeche rakha hua. Row `n = 2` yahi baat sabse chhote tareeke se kehti hai: do asli lumps aur do khaali milkar 4 ka ek press banate hain, mehnat do asli wazanon ke barabar.

### Padding wala greedy best kyun hai

Proof ka idea, tree ki tasveer me.

1. Padding ke baad ek aisa best tree hai jisme **har press bhara hai**. Padded lumps ka best tree hamesha aise badla ja sakta hai ki kisi node ke `k` se kam bachche na hon, kyunki press me khaali jagah gehre level se ek lump upar laakar bhari ja sakti hai, jo mehnat kabhi nahi badhata.
2. Best tree me **`k` sabse halke lumps sabse gehri `k` leaves ho sakte hain, ek press me bhai-behen**. Agar koi bhaari lump kisi halke se gehra hota, to unhe badalne se mehnat nahi badhti: bhaari upar jaata hai, halka neeche.
3. To pehla press `k` sabse halke dabata hai. Uske baad naya lump un `k` lumps ki jagah khada hai, aur baaki wahi problem hai `k - 1` lumps kam ke saath. Usi tark se greedy har step par sahi hai.

Padding hi step 1 ko sach banati hai. Uske bina koi press chhota hona chahiye, aur greedy ko nahi pata use kahan rakhe.

### Galat raaste

Pehla galat raasta bina padding ka greedy hai, jo upar dikha. Ye pehle sample par 16 print karta hai. **Seekh: jab proof ko "har step bhara hai" chahiye, to jaancho ki wo ho sakta hai.**

Doosra galat raasta **hamesha** `k - 1 - (n - 1) % (k - 1)` lumps se pad karna hai, remainder 0 hone par bhi. Tab ye `k - 1` aise khaali lumps jodta hai jo nahi chahiye. Doosre sample par ye 2 khaali lumps jodta hai: pehla press `0, 0, 1` leta hai (mehnat 1), aur phir `2, 4, 1` 7 banate hain aur `5, 7, 7` 19: 26 ki jagah 27. `n = 1` par bhi ye ek khaali lump jodta hai, use akele lump ke saath dabata hai, aur 0 ki jagah us lump ka wazan print karta hai. **Seekh: formula ko us kinaare par jaancho jahan remainder 0 hai.**

Teesra galat raasta `int` total hai. Bhaari lumps baar-baar dabte hain; `10^6` ke paas ke `100000` lumps aur `k = 2` ke saath total lagbhag `1.7 · 10^12` hai. **Seekh: kul mehnat har wazan ko kai baar ginti hai; type usi hisaab se chuno.**

Chautha galat raasta speed hai: list sort karo, pehle `k` lo, jod wapas daalo, aur phir sort karo. Ye sahi greedy hai, par `k = 2` par ye `99999` sorts hain, lagbhag `10^10 · log n` steps.

## Code likho

Agar examples aur plan ho gaye, to ye hissa aasan hai. Likhne se pehle kuch sanity checks:

- Kya khaali lumps ki ginti `k - 1 - r` sirf tab hai jab `r ≠ 0`? Haan.
- Padding ke baad kya har round theek `k` lumps pop karta hai? Haan, aur ginti har round `k - 1` ghatti hai, us value se jahan `count - 1` `k - 1` ka multiple hai, 1 tak.
- Kya heap **min**-heap hai? Haan.
- Kya `n = 1` 0 deta hai? Haan: `r = 0`, koi padding nahi, aur loop nahi chalta.
- Kya `k > n` chalta hai? Haan: `r = n - 1`, to hum `k - n` khaali lumps jodte hain, aur ek press sab kuch leta hai.
- Kya total 64-bit hai? Haan.

Languages par kuch notes:

- **C++**: `priority_queue<long long, vector<long long>, greater<long long>>` min-heap hai, aur wazanon ke vector se seedha ban sakta hai.
- **Java**: `PriorityQueue<Long>` boxed `Long`s ka min-heap hai; `poll()` sabse halka lautata hai. Boxing array heap se dheemi hai, par `n = 100000` ke liye theek.
- **Python**: `heapq.heapify` phir `heappop` aur `heappush`.
- **C**: ek `long long` array `sift_up` aur `sift_down` ke saath, khaali lumps ke liye `n + k` size ka.
- **JavaScript**: wahi array heap. Total `2^53` se neeche rehta hai, to numbers exact hain.

[[code-tabs]]

Sirf padding wali line textbook Huffman nahi hai. Baaki sab "`k` pop karo, unka jod push karo" hai.

## Jaancho aur seekho

Chalo code ko pehle sample par step by step dekhte hain: ek khaali lump judta hai, phir har press sabse halke lumps ek-ek karke leta hai, aur daba hua lump wapas jaata hai.

[[visual:khoa-press-dry-run]]

### Time complexity kya hai?

Padding `k` se kam lumps jodti hai, zyada se zyada `k - 2`, aur heap zyada se zyada `n + k - 2` lumps rakhta hai. Har round `k` pop karta hai aur 1 push, to rounds ki ginti `(count - 1) / (k - 1)` hai, aur kul pops lagbhag `count · k / (k - 1)`, zyada se zyada `2 · count`. Har heap step `O(log n)` hai. To Time complexity **O(n log n)** hai.

| method | time | `n = 100000`, `k = 2` |
|---|---|---|
| try every press (brute) | exponential | impossible |
| re-sort every round | `O(n² log n / k)` | about `10^10 · 17` steps |
| min-heap with padding | `O(n log n)` | about `3 · 10^5` heap steps |

Ek chhoti baat: agar `k` bahut bada hai, jaise `n = 5` ke saath `100000`, to hum lagbhag `100000` khaali lumps jodte hain. Yahan ye phir bhi theek hai. Ek samajhdaar version saari padding seedhe pehle press me daalta, pehle round me sirf `k - (padding)` asli lumps pop karke.

### Space complexity kya hai?

Heap lumps aur khaali lumps rakhta hai: **O(n + k)**.

### Wahi idea bina khaali lumps ke

Kuch log nakli lumps nahi jodna chahte. Wahi baat kehne ka ek barabar tareeka hai: **pehla press chhota karo**. Agar `r = (n - 1) % (k - 1)` 0 nahi hai, to pehla press sirf `r + 1` lumps leta hai, sabse halke. Wo press `r` lumps kam karta hai, aur bachi ginti minus 1, `n - 1 - r`, `k - 1` ka multiple hai, to har baad ka press theek `k` le sakta hai.

Pehle sample par `r = 1`, to pehla press `r + 1 = 2` lumps leta hai: `1` aur `2`, mehnat 3. Phir `3, 3, 4` 10 banate hain. Total 13 hai, ek khaali lump wale jaisa hi. Ye sanyog nahi: `k - 1 - r` khaali lumps plus `r + 1` asli lumps pehle press me theek `k` lumps banate hain. Dono versions wahi presses karte hain; ek khaali jagahen ginta hai, doosra unhe bas chhod deta hai. Khaali lumps wale version ka code me ek faayda hai: main loop me koi khaas pehla round nahi, to off-by-one ki ek jagah kam.

### Code ko ek baar aur padho

Code ko teen vaakyon me padho. "Muft khaali lumps jodo jab tak har press bhara na ho sake." "`k` sabse halke lumps dabao." "Daba hua lump kisi aur ki tarah wapas table par jaata hai." Doosra aur teesra vaakya lesson ka classic merge greedy hai, aur agar `k` 2 hota to wo kaafi hote. Pehla vaakya poora fark hai, aur wo ek `if` aur ek loop hai. Jab koi greedy lagbhag chale, to greedy badalne se pehle **input** me koi chhota badlaav dhoondho, in khaali lumps jaisa, jo greedy ki chhupi maanyata ko sach bana de.

### Asli duniya me ye kahan dikhta hai

Sorted files merge karne wala program aam taur par ek saath `k` files khol sakta hai. Files merge karne ka samay padhe aur likhe gaye kul size ke hisaab se hota hai. Alag-alag size ki kai files ko sabse kam kul kaam me ek banane ke liye, tum baar-baar pehle sabse chhoti `k` files merge karte ho, aur khaali files se pad karte ho taaki merges bhare hon. Ek aur jagah messages ke codes banana hai: agar code sirf 0 aur 1 ki jagah `k` alag symbols use kare, to best code aam letters ko chhote codes deta hai, aur uska tree theek isi greedy se banta hai, kabhi na aane wale letters se padded.

### Dilchasp observations

- `k = 2` par `n - 1` hamesha `1` ka multiple hai, to padding kabhi nahi chahiye. Isiliye classic do-do wala tareeka iska zikr hi nahi karta.
- `k ≥ n` par ek press sab kar deta hai, aur jawab wazanon ka jod hai. Padding formula ye bina khaas case ke deta hai.
- Jawab input me lumps ke kram par nirbhar nahi, sirf wazanon ke multiset par.
- Har asli lump kam se kam ek baar dabta hai (jab tak `n = 1` na ho), to jawab hamesha kam se kam saare wazanon ka jod hai.
- Khaali lumps hamesha bilkul pehle press me jaate hain, kyunki 0 se halka kuch nahi aur pehla press sabse halke leta hai.
- Padding ke baad presses ki ginti `n` aur `k` se tay hai: `(n + padding - 1) / (k - 1)`.

### Apna code kaise jaancho

Submit karne se pehle ye chhote cases haath se try karo:

- `4 3` ke saath `4 1 3 2`: `13` print hona chahiye. Bina padding 16 print karta hai.
- `5 3` ke saath `7 1 4 2 5`: `26` print hona chahiye. Hamesha padding 27 print karta hai.
- `6 3` ke saath chhah 5: `55` print hona chahiye.
- `4 3` ke saath `1 1 1 1`: `6` print hona chahiye. Bina padding 7 print karta hai.
- `1 2` ke saath `5`: `0` print hona chahiye.
- `3 5` ke saath `6 2 9`: `17` print hona chahiye, ek press.

Phir `n ≤ 8`, 2 se `n + 2` tak ke saare `k`, aur 1 se 10 tak ke wazan wale kuch sau random tests par brute force se milao. Brute force dheema hai par har press try karta hai, to ye sirf hamara code nahi, padding ka niyam bhi jaanchta hai.

### Hamare anti tests kaise bane hain

Anti tests `k = 2` ke saath `n = 100000` lete hain, jahan dobara sort karne wale hal ko `99999` baar sort karna padta hai. Unme se ek `10^6` ke paas ke wazan leta hai, jo total ko `2^31` ke bahut paar dhakelta hai. Baaki `k = 3` aur `k = 4` lete hain, `n` aise chuna ki ek test me `(n - 1) % (k - 1)` 0 ho aur doosre me 0 na ho: pehla "hamesha pad karo" pakadta hai, doosra "kabhi pad mat karo".

### Aam galtiyaan

Yahan zyadatar galtiyaan heap code me nahi hain, jo chhota hai, balki us ek line me hain jo khaali lumps ginti hai. Us line par bharosa karne se pehle use akele `n = 1, 2, k, k + 1` par `k` ki kuch values ke liye jaancho, aur upar ki table se milao.

- Padding nahi, to ek chhota press aakhir me, tree ke top par pahunch jaata hai.
- Remainder pehle se 0 hone par padding.
- `k - 1 - (n - 1) % (k - 1)` ki jagah `(n - 1) % (k - 1)` lumps se padding.
- Khaali lumps push karna par phir `min(k, size)` lumps pop karna, jo do ideas ko mila kar dono tod deta hai.
- Galti se max-heap: sabse bhaari pehle dabana sabse bura plan hai.
- `int` total.
- Galat formula ke saath `n = 1` ka khaas case, general code ko 0 lautane dene ki jagah.

### Hamare tests kaun se edge cases jaanchte hain

Ek lump; `k = 2` aur `k > n` ke saath do lumps; `k = n`; `k > n` ke saath teen lumps; barabar lumps jahan sirf press sizes maayne rakhte hain; sabse chhota case jahan padding maayne rakhti hai, `k = 3` ke saath `4` lumps; cases jahan `(n - 1)` `k - 1` ka multiple hai; bahut se halke lumps ke beech kuch bhaari; aur `100000` bhaari lumps jinka total `2^31` ke bahut paar hai.

### Interview follow-ups

- "Presses ka kram print karo." Har round ke pop hue lumps record karo. Print karte waqt khaali lumps chhod do.
- "Har press ko **theek** `k` lumps lene hain, aur khaali lumps allowed nahi." Tab plan sirf tab hai jab `(n - 1) % (k - 1) = 0`; warna print karo ki mumkin nahi.
- "Press ki mehnat uske sabse bhaari lump ka wazan hai, jod nahi." Tree ki tasveer tootti hai, kyunki kharch ab depths par nahi judta. Ye alag problem ban jaati hai, to code se pehle ye batao.
- "Lumps ek line me hain aur sirf padosi saath dab sakte hain." Ab kram maayne rakhta hai aur heap kaafi nahi: ye interval DP ban jaati hai, chhote `n` ke liye `O(n³)`.
- "Ye aur kahan dikhta hai?" `k`-way merge routine se sorted files ko `k` ek saath merge karna, jahan merge ka kharch files ka kul size hai. Aur `k` symbols (sirf 0 aur 1 nahi) wala code banana jahan aam letters ko chhote codes milte hain.

**Seekh: classic greedy chupke se is baat par tika tha ki har merge bhara hai. Jab merges `k` items tak le sakte hain, to muft zero-wazan items jodo taaki wo bhare hon, aur greedy phir chalta hai, ek chhote merge ko sabse saste jagah dhakel kar: bilkul pehli.**
