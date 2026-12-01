## Samasya

**Road ke saath `n` markers ki oonchaai di hai. Lagaataar markers ka ek run steep hai agar uski sabse oonchi aur sabse neechi oonchaai me kam se kam `d` ka farak ho. Sabse chhote steep run ki lambai print karo, ya `-1` agar koi nahi.**

```text
Input              Output
8 5                3
3 4 6 5 9 8 4 7
```

Markers 5 se 7 ki oonchaai 9, 8 aur 4 hai. Sabse ooncha 9, sabse neecha 4, aur `9 - 4 = 5`, to sirf 3 markers ka ye run steep hai. Koi do padosi markers 5 ya zyada alag nahi, to isse chhota kuch nahi chalta.

## Samasya samjho

Turant code par mat koodo. Agar pehle ek system se samasya samjhoge, to baad me galti kam hogi.

> **Note:** Interview me jab samasya kisi property wali sabse chhoti ya sabse lambi window maange, to pehle poochho: "agar ek window me property hai, to kya uske chaaron or ki badi window me bhi hai?" Agar haan, to plan aksar two pointers hota hai, aur bas ye sawaal bachta hai ki property tez kaise check karein.

Chalo statement ko uske **key hisson** me todte hain:

- **Run** lagaataar markers ka block hai: `l..r`.
- Run **steep** hai jab `max(h[l..r]) - min(h[l..r]) >= d`.
- Disha se **farak nahi padta**. Upar ho ya neeche, sirf sabse ooncha aur sabse neecha ginte hain.
- Hume steep run me **sabse kam markers** chahiye, `r - l + 1`.
- Agar koi run steep nahi, to **`-1`** print karo.
- `100000` tak markers, oonchaai `10^6` tak, aur `d` `10^9` tak.

Kisi bhi logic se pehle, us function ka shape likhte hain jo hum bharenge:

```cpp
int shortestSteep(const vector<long long>& h, long long d);  // shortest length, or -1
```

### Input ke baare me sawaal

- Kya `d` 0 ho sakta hai? **Haan.** Tab ek akela marker steep hai (`0 >= 0`), aur jawab 1 hai.
- Kya `d` kisi bhi mumkin farak se bada ho sakta hai? **Haan.** Oonchaai zyada se zyada `10^6` hai, `d` `10^9` ho sakta hai. Tab jawab `-1` hai.
- Kya oonchaai dohra sakti hai? **Haan.** Sapaat road par koi steep run nahi, jab tak `d = 0` na ho.
- Kya `n = 1` mumkin hai? **Haan.** Tab jawab 1 hai agar `d = 0`, warna `-1`.

### Output ke baare me sawaal

- Ek number? **Haan.**
- Kya ye `n` ho sakta hai? **Haan**, jab sirf poori road steep ho.

### Speed ke baare me sawaal

- Kitne runs hain? **Lagbhag `n^2 / 2`, `5 · 10^9` tak.**
- Kya har start dekh kar steep hone tak badha sakte hain? **Jab steep runs lambe hon ya na hon, tab nahi.** Tab har start road ke ant tak badhta hai.

Ab hum input aur output samajh gaye. Chalo hal dhoondhte hain.

## Hal tak pahuncho

Pehle kuch examples dekhte hain.

```text
d = 5, h = 3 4 6 5 9 8 4 7
shortest steep run: 9 8 4 (markers 5 to 7), length 3
```

**Kyun ye example?** Ye pehla sample hai. Lambai 3 ka steep run **neeche** jaata hai. Upar jaane wala ek steep run bhi hai, marker 2 se marker 5 tak `4 6 5 9`, par wo lamba hai, 4 markers. Jo hal sirf chadhaai dhoondhta hai wo 4 paata hai aur jawab chhod deta hai.

```text
d = 5, h = 0 1 2 3 4 9
shortest steep run: 4 9 (markers 5 and 6), length 2
```

**Kyun ye example?** Jab 9 aata hai, poori road `0..9` steep hai, aur `1..9`, `2..9`, `3..9` aur `4..9` bhi. Sabse chhota dhoondhne ke liye baayen kinaare ko ek naye marker par **paanch baar** badhna padta hai. Jo hal har marker par use sirf ek baar badhata hai wo 6 print karta hai.

```text
d = 10, h = 5 1 7 3
no steep run  ->  -1
```

**Kyun ye example?** Ye doosra sample hai. Sabse ooncha marker 7 aur sabse neecha 1 hai, to poori road bhi sirf 6 alag hai. Jawab `-1` hai, aur jo code best lambai 0 se shuru karke print kare wo galat hoga.

Kuch observations:

- **Badhna kabhi nuksaan nahi karta.** Agar `l..r` steep hai, to use shaamil karne wala har run steep hai: markers jodne se maximum sirf badh sakta hai ya minimum sirf ghat sakta hai. To steep hona run ke size me **monotone** hai.
- To ek fixed daayen kinaare `r` ke liye, `r` par khatam hone wale steep runs theek `l..r` hain har `l` ke liye ek seema tak. Unme sabse chhota wo hai jiska `l` **sabse bada** hai.
- Jab `r` daayen jaata hai, wo sabse bada `l` sirf ruk sakta hai ya daayen ja sakta hai. Agar `l..r` steep hai, to `l..r + 1` bhi steep hai. To baayaan kinaara **kabhi peeche nahi jaata**.
- "Steep" check karne ke liye hume **sliding window ka max aur min** chahiye. Ye lesson ke do deques hain, har ek ke liye ek.

### Brute force

Sabse seedha idea: har start `l` se run ko running max aur min ke saath daayen badhao, aur pehle steep run par ruko.

```python
best = -1
for l in range(n):
    top = low = h[l]
    for r in range(l, n):
        top = max(top, h[r])
        low = min(low, h[r])
        if top - low >= d:
            if best == -1 or r - l + 1 < best:
                best = r - l + 1
            break
print(best)
```

`break` ise tab tez banata hai jab steep runs chhote hon, kyunki har start jaldi ruk jaata hai. Par jab steep runs lambe hon, ya hon hi nahi, to har start road ke ant tak chalta hai. Ye lagbhag `n^2 / 2` hai, `n = 100000` ke liye `5 · 10^9` steps. Hamare anti tests bilkul aise hain: ek dheemi random walk jahan sabse chhota steep run das hazaaron markers lamba hai, bina steep run ki sapaat road, aur ek dheemi seedhi chadhaai. Un par C++ version kai seconds chalta hai.

### Optimal

Hum **two pointers** `l` aur `r` use karte hain, aur indices ke do deques:

- `hi` wo indices rakhta hai jinki oonchaai front se back tak **girti** hai. Iska front window ka **sabse ooncha** marker hai.
- `lo` wo indices rakhta hai jinki oonchaai front se back tak **badhti** hai. Iska front window ka **sabse neecha** marker hai.

Har naye daayen kinaare `r` ke liye:

1. `r` ko dono deques me jodo, lesson ki tarah back se pop karke: `hi` tab tak pop karta hai jab tak `h[back] <= h[r]`, `lo` tab tak jab tak `h[back] >= h[r]`.
2. **Jab tak** `l <= r` hai aur window `l..r` steep hai (`h[hi front] - h[lo front] >= d`):
   - `r - l + 1` record karo agar wo ab tak ke best se chhota hai;
   - agar `hi` ka front `l` hai, use pop karo; agar `lo` ka front `l` hai, use pop karo;
   - `l` ko ek step daayen badhao.

Jab andar ka loop rukta hai, ya to window `l..r` steep nahi, ya `l = r + 1` (sirf `d = 0` par mumkin). Dono cases me `r` par khatam hone wala sabse chhota steep run record ho chuka hai: wo `l` ke uske start se aage jaane se pehle ki aakhri window thi.

```python
def shortest_steep(h, d):
    hi = deque()
    lo = deque()
    best = -1
    l = 0
    for r in range(len(h)):
        while hi and h[hi[-1]] <= h[r]:
            hi.pop()
        hi.append(r)
        while lo and h[lo[-1]] >= h[r]:
            lo.pop()
        lo.append(r)
        while l <= r and h[hi[0]] - h[lo[0]] >= d:
            if best == -1 or r - l + 1 < best:
                best = r - l + 1
            if hi[0] == l:
                hi.popleft()
            if lo[0] == l:
                lo.popleft()
            l += 1
    return best
```

`l` badhne par sirf fronts hataana surakshit kyun hai? Deques ka har index `l` aur `r` ke beech hai. Har deque ka sabse chhota index uska front hai, kyunki indices badhte kram me push hote hain. To agar index `l` kisi deque me hai, to wo front hai. Agar front nahi, to wo pehle hi back se pop ho chuka, aur kuch karna nahi.

Hum `l <= r` kyun check karte hain? Jab `d = 0`, ek akela marker steep hai. Use record karke `l` ko `r` se aage badhane ke baad dono deques khaali hain, aur unke fronts padhna fail hoga. Check loop ko pehle rok deta hai. `d >= 1` par akela marker kabhi steep nahi, to loop waise bhi `l` ke `r` se aage jaane se pehle ruk jaata hai.

Chalo pehle sample par haath se chalaate hain, index 0 se, `d = 5` ke saath. Oonchaai `3 4 6 5 9 8 4 7`, indices 0 se 7:

```text
r  h[r]  hi (indices)  lo (indices)   spread       inner loop
0  3     [0]           [0]            3-3 = 0      -
1  4     [1]           [0, 1]         4-3 = 1      -
2  6     [2]           [0, 1, 2]      6-3 = 3      -
3  5     [2, 3]        [0, 1, 3]      6-3 = 3      -
4  9     [4]           [0, 1, 3, 4]   9-3 = 6      record 5 (l=0), drop lo 0, l=1
                       [1, 3, 4]      9-4 = 5      record 4 (l=1), drop lo 1, l=2
                       [3, 4]         9-5 = 4      stop
5  8     [4, 5]        [3, 5]         9-5 = 4      -
6  4     [4, 5, 6]     [6]            9-4 = 5      l=2: length 5, not better; l=3
                                      9-4 = 5      l=3: length 4, not better; l=4
                                      9-4 = 5      record 3 (l=4), drop hi 4, l=5
                       hi [5, 6]      8-4 = 4      stop
7  7     [5, 7]        [6, 7]         8-4 = 4      -
```

Jawab 3 hai. Row `r = 6` dekho. Nayi oonchaai 4 `lo` se 8 aur 5 pop karti hai, to `lo` sirf `[6]` hai: 4 window ka sabse neecha hai. Window `2..6` steep hai, aur baayaan kinaara ek saath teen step chalta hai: 3 tak, 4 tak, aur 5 tak. Sirf window `4..6`, oonchaai `9 8 4`, naya best deti hai.

> **Note:** Baayaan kinaara **kul milakar** zyada se zyada `n` baar chalta hai, har `r` par nahi. Two pointers ka dil yahi hai. Kuch akele steps lambe hote hain, jaise `r = 6` par teen moves, par unki keemat un steps se chukti hai jahan `l` bilkul nahi chala.

### Wrong turns

Pehla wrong turn hai sirf chadhaai ke baare me sochna: "sabse neecha marker pehle aata hai, phir sabse ooncha". Ye pehle sample par `4 6 5 9` paata hai aur 4 print karta hai, neeche jaata `9 8 4` chhod kar. **Seekh: definition phir padho. "Sabse ooncha minus sabse neecha" me koi disha nahi. Agar tum disha jodte ho, to alag samasya hal karte ho.**

Doosra wrong turn baayen kinaare ke liye `while` ki jagah `if` hai. Ye "ek naya marker, baayen kinaare ka ek step" jaisa lagta hai. `0 1 2 3 4 9` par `d = 5` ke saath 9 ek saath paanch windows steep banata hai, par `if` sirf pehli record karta hai, lambai 6, `l` ek baar badhata hai, aur road khatam. Ye 2 ki jagah 6 print karta hai. Pehle sample par 3 ki jagah 5 print karta hai. **Seekh: two pointers me dheema pointer `while` ke saath chalta hai. Tez pointer ka ek step dheeme ke kai steps khol sakta hai.**

Teesra wrong turn andar ke loop ka kram hai. Agar tum pehle `l` badhao aur baad me `r - l + 1` record karo, to har lambai ek kam hai: tum steep wali ke **baad** shuru hone wali window record karte ho. Pehle sample par ye 2 print karta hai. `d = 0` par 0 bhi print kar sakta hai. **Seekh: window tab record karo jab wo abhi bhi wahi window hai jo tumne check ki.**

Chautha wrong turn speed hai: `break` wala brute force saare chhote tests aur kai random tests paas karta hai, kyunki random roads ke steep runs chhote hote hain. Ye sirf tab fail hota hai jab steep runs lambe hon, to wo case jaan-boojh kar test karo. **Seekh: jo `break` average tez banata hai wo worst case theek nahi karta.**

## Code likho

Agar examples aur plan ho gaye, to ye hissa aasaan hai. Likhne se pehle kuch sanity checks:

- Kya `hi` `<=` se aur `lo` `>=` se pop karta hai? Haan. Strict ho ya nahi, dono chalte hain, jab tak fronts sahi rahein.
- Kya andar ka loop `while` hai, `l <= r` se surakshit? Haan.
- Kya lambai `l` badhne se **pehle** record hoti hai? Haan.
- Jab `l` badhta hai, kya hum front sirf tab pop karte hain jab wo `l` ke **barabar** ho? Haan.
- Kya `best` `-1` se shuru hota hai, aur lambai sirf tab record hoti hai jab `best == -1` ho ya wo chhoti ho? Haan, to jab kuch steep na ho `-1` bana rehta hai.

Languages par kuch notes:

- **C++**: do `deque<int>`. Oonchaai `int` me fit hoti hai, par `d` `10^9` ho sakta hai; dono ke liye `long long` comparison saada rakhta hai.
- **Java**: do `int[]` deques, apne `head` aur `tail` ke saath.
- **Python**: do `collections.deque`.
- **C aur JavaScript**: wahi array deques. JavaScript me `10^9` tak ke numbers exact hain.

[[code-tabs]]

Code me lesson ke deque ki do copies hain, har taraf ke liye ek, aur ek `while` jo baayaan kinaara chalata hai. Poora idea yahi hai.

## Jaancho aur seekho

Chalo pehle sample par code ko step by step dekhte hain: jab 9 aata hai, baayaan kinaara tab tak chalta hai jab tak run steep rahe; jab 4 aata hai, wo phir chalta hai aur run `9 8 4` paata hai.

[[visual:ghat-steep-dry-run]]

### Time complexity kya hai?

Har index `hi` me ek baar aur `lo` me ek baar push hota hai, aur har ek se zyada se zyada ek baar pop. Baayaan kinaara `l` poore run me zyada se zyada `n` baar chalta hai, aur har move `O(1)` hai. Andar ke loop ka har pass ya to `l` chalata hai ya rukta hai, to andar ka loop kul zyada se zyada `n + n` baar chalta hai. Time complexity **O(n)** hai.

| version | work | worst test |
|---|---|---|
| grow from every start | `O(n^2)` | about `5 · 10^9` steps |
| two pointers, rescan max and min | `O(n · w)` | slow when windows are long |
| two pointers, two deques | `O(n)` | about `4 · 10^5` deque steps |

Beech wali row ek aam aadha kadam hai: two pointers sahi hain, par window ka max aur min har baar loop se nikalte hain. Jab steep runs lambe hon, window lambi hoti hai, aur rescan brute force jitna hi dheema hai.

Chalo anti tests ginte hain. Bina steep run wali sapaat road par brute force har start ko road ke ant tak badhata hai: `n + (n - 1) + ... + 1`, `n = 100000` ke liye lagbhag `5 · 10^9` steps. Dheemi random walk par markers ke beech ke steps zyada se zyada 3 metre hain, aur `d` road ke pehle aadhe hisse ke spread par set hai, to har steep run das hazaaron markers lamba hai. Tab har start rukne se pehle das hazaaron markers chalta hai, phir se kul arabon steps. Two-pointer version sab par wahi thoda kaam karta hai: har marker har deque me ek baar aata aur jaata hai, aur baayaan kinaara road ek baar paar karta hai.

### Space complexity kya hai?

Do deques, har ek me zyada se zyada `n` indices: **O(n)**.

### Baayen kinaare ko kabhi peeche kyun nahi jaana padta

Maan lo loop ne baayaan kinaara kisi start `s` se aage badha diya. Ye kisi daayen kinaare `r` par hua, aur us pal run `s..r` steep tha aur uski lambai record hui. `s` se shuru hone wala koi bhi baad ka run, maan lo `s..r'` jahan `r' > r`, `s..r` se lamba hai. To wo kabhi sabse chhota steep run nahi ho sakta: usse chhota pehle se record par hai. Jin starts ko baayaan kinaara paar kar chuka, unki phir kabhi zaroorat nahi.

Aur abhi ke daayen kinaare ke liye bhi kuch nahi chhootta. Ek fixed `r` ke liye, `r` par khatam hone wale steep runs starts `0, 1, ..., t` hain kisi `t` ke liye, kyunki steep hona monotone hai. Jab `r` ka loop shuru hota hai, baayaan kinaara `l` zyada se zyada `t + 1` hai: run `(l - 1)..(r - 1)` steep tha, to `(l - 1)..r` bhi steep hai. Agar `l <= t`, loop steep starts `l, ..., t` se guzarta hai aur har ek record karta hai, aakhri `t..r`, sabse chhota. Agar `l = t + 1`, to `r` par khatam hone wala sabse chhota steep run `t..r` hai, jo `t..(r - 1)` se ek lamba hai, jo pehle se record par hai. Dono tarah best sahi hai.

### Do deques me ties

`hi` tab tak pop karta hai jab tak `h[back] <= h[r]`, to do barabar oonchaai me se sirf naya bachta hai. Kya ye surakshit hai? Haan. Dono ki oonchaai same hai, aur naya window me kam se kam utni der rehta hai, to front ab bhi asli maximum dikhata hai. `<` ke saath dono barabar oonchaai rehti hain; front ab bhi sahi, deque bas lamba. Yahi `lo` ke liye `>=` aur `>` ke saath sach hai. Jo surakshit **nahi** hai wo hai aisa front pop karna jo `l` ke barabar nahi "kyunki wo purana hai": front window me maximum ki akeli bachi copy ho sakta hai.

### Code ko ek baar phir padho

Loop ko teen sentences me padho. "Naya marker dono deques me judta hai, un markers ko phenk kar jinhe wo bekaar bana deta hai." "Jab tak window steep hai, uski lambai likho aur sabse purane marker ko jaane do." "Jab wo phir shaant ho, agle marker ka intezaar karo." Pehla sentence lesson ka deque hai, do baar. Doosra lesson ka calm-stretch loop hai, ulta karke: wahan hum window ke **bahut jungli** hone par chhota karte the aur shaant hone par record karte the; yahan hum **kaafi jungli** hone par record karte hain aur jab tak aisi rahe chhota karte hain. Kai window samasyaayein in do shapes me se ek hoti hain, to loop likhne se pehle dekh lo ki tumhare paas kaun si hai.

### Dilchasp observations

- Sabse chhote steep run ka sabse ooncha aur sabse neecha marker hamesha uske **do kinaaron** par hota hai. Agar sabse ooncha andar hota, to hum uske aage ka sira kaat sakte the aur steep rehte, kam markers ke saath. To jawab ye bhi hai: "sabse paas ki jodi `i < j` jisme `|h[i] - h[j]| >= d`, `j - i + 1` gin kar". Isse jawab haath se jaanchne ka ek aur tareeka milta hai.
- `d = 0` par har marker akela steep hai, aur jawab 1 hai. Jab `d` kul spread se upar ho, to `-1`.
- Jawab jitna lamba, brute force utna dheema. Hamare anti tests aise bane hain ki jawab lagbhag aadhi road ho, ya `-1`.
- Do deques ko ek doosre ki zaroorat nahi. Wo sirf baayaan kinaara `l` share karte hain. Isiliye lesson ne ise "saath-saath do deques" kaha.

### Doosri jaanch: sabse paas ki jodi

Upar wala observation, ki sabse chhote steep run ka sabse ooncha aur sabse neecha marker uske do kinaaron par hai, haath se ek jaldi jaanch deta hai. Pehle sample par un markers ki jodiyan likho jinki oonchaai kam se kam 5 alag hai: markers 1 aur 5 par `(3, 9)`, markers 2 aur 5 par `(4, 9)`, markers 5 aur 7 par `(9, 4)`, markers 1 aur 6 par `(3, 8)`, aur kuch aur jo zyada door hain. Sabse paas ki jodi markers 5 aur 7 hai, do door, jo 3 markers ka run hai. Ye jawab se milta hai. Ye jaanch bhi `O(n^2)` hai, to sirf chhote cases ke liye, par ye upar ke brute force se alag idea hai, aur do alag idea jo milte hain wo accha saboot hain.

### Apna code kaise test karo

Submit karne se pehle ye chhote cases haath se try karo:

- `5 4` ke saath `10 8 6 4 2`: `3` print hona chahiye. Neeche jaata run.
- `6 5` ke saath `0 1 2 3 4 9`: `2` print hona chahiye. Baayen kinaare ko koodna hai.
- `5 0` ke saath `3 3 3 3 3`: `1` print hona chahiye.
- `5 1` ke saath `3 3 3 3 3`: `-1` print hona chahiye.
- `3 5` ke saath `0 2 5`: `3` print hona chahiye, poori road.

Phir `n` 15 tak, oonchaai 0 se 20 aur `d` 0 se 20 wali kuch sau random roads par brute force se compare karo. Chhoti oonchaai kai barabar values banati hai, jo pops ko test karti hain.

### Asli duniya me ye kahan dikhta hai

Road aur rail engineers "ruling gradients" mark karte hain: chhote hisse jahan chadhaai ya utaar bhare vehicle ke liye bahut zyada hai. Weather stations wo sabse chhota samay dhoondhte hain jisme temperature kisi seema se zyada jhula, jo storm front ka ishaara hai. Stock dashboards wo sabse chhoti window flag karte hain jisme keemat 5 percent se zyada hili. Heart monitors wo sabse chhota samay dhoondhte hain jisme pulse surakshit seema se zyada uchhli. Har case me "sabse ooncha minus sabse neecha kam se kam `d`, jitna chhota ho sake" yahi samasya hai.

### Agar `d = 0` ho to?

Ek haath ka run karne layak hai, kyunki ye akela case hai jahan baayaan kinaara daayen se aage ja sakta hai. `3 0` lo, oonchaai `5 5 5` ke saath. `r = 0` par window `0..0` ka spread 0 hai, jo `>= 0` hai, to hum 1 record karte hain, dono deques se index 0 pop karte hain, aur `l` ko 1 par le jaate hain. Ab `l > r`, dono deques khaali, aur guard `l <= r` loop ko khaali front padhne se pehle rok deta hai. `r = 1` par yahi hota hai. Jawab 1 hai, jaisa hona chahiye. Guard ke bina C++ khaali deque ka front padhta hai, jo undefined behaviour hai, aur Python error deta hai.

### Aam galtiyan

- Sirf chadhaai, ya sirf utaar dhoondhna.
- Baayaan kinaara `while` ki jagah `if` se chalana.
- `l` badhane ke baad lambai record karna.
- `d = 0` par `l <= r` guard bhoolna, aur khaali deque padhna.
- `best` 0 se shuru karna aur kuch steep na hone par 0 print karna.
- Aisa front pop karna jo `l` ke barabar nahi: wo window me abhi bhi maujood marker hata deta hai.
- `break` wala brute force use karna aur random tests par bharosa karna.

### Hamare tests ke edge cases

`d = 0` aur `d = 1` ke saath ek marker, theek `d` door do markers, sabse bada `d` (koi jawab nahi), sapaat road, seedhi chadhaai aur seedha utaar, ek pahaadi jahan upar aur neeche same lambai dete hain, kai steep padosi, ek baayaan kinaara jise ek saath paanch steps koodna hai, poori road wala run, aur bade anti tests (dheemi random walk, sapaat road, dheemi chadhaai) jahan har start se badhana bahut dheema hai.

### Interview follow-ups

- "Wo **sabse lamba** run print karo jo steep **nahi** hai." Ye lesson ka calm stretch hai: spread `<= d - 1` wala sabse lamba run. Wahi do deques, par window shaant ho tab record karo, aur jab tak nahi hai chhota karo.
- "Ye bhi print karo ki sabse chhota steep run kahan shuru hota hai, tie par sabse pehla." Lambai ke saath `l` rakho, aur use sirf strictly chhoti lambai par badlo. Same lambai ke do runs jo alag markers par khatam hote hain, alag markers par shuru bhi hote hain, usi kram me, aur loop pehle wale se pehle milta hai. To rakha hua start sabse pehla hai.
- "Steep runs gino." Har `r` ke liye `r` par khatam hone wale steep runs `0..r`, `1..r`, ..., `(l - 1)..r` hain, jahan `l` wahan hai jahan loop ruka. To har `r` ke liye `l` jodo. Wahi loop, ek extra line, aur ginti lagbhag `5 · 10^9` tak ja sakti hai: 64 bits lo.
- "Department ko sabse chhoti lambai ke saare steep runs chahiye, sirf ek nahi." Ek list rakho: strictly chhoti lambai mile to use khaali karo; barabar lambai mile to uska start jodo. Har run ek baar milta hai, to list ka kul kaam chhota rehta hai.
- "Oonchaai ek-ek karke live aati hai." Algorithm pehle se baayen se daayen padhta hai aur kabhi peeche nahi dekhta, to ye stream par chalta hai. Har marker ke baad best print karo.

**Reflection: run badhne par steep hona sirf aasaan hota hai, to baayaan kinaara kabhi peeche nahi jaata, aur two pointers fit hote hain. Two pointers ko humse sirf window ka max aur min chahiye, aur do monotonic deques dono amortized O(1) me dete hain.**
