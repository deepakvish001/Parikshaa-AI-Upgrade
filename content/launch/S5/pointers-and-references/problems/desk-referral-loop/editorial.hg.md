## Samasya

**`n` desks me se har desk tumhe ek desk `next[i]` par bhejta hai, ya wo stamp lagata hai (`next[i] = 0`). Desk `s` se shuru karo aur links follow karo. Wo pehla desk print karo jis par tum doosri baar pahunchte ho, ya `-1` agar pehle stamp aa jaaye.**

```text
Input                 Output
2                     5
6 2                   -1
3 5 6 0 3 5
3 1
3 1 0
```

Visit 1 `2 → 5 → 3 → 6 → 5` chalta hai. Desk 5 pehla desk hai jis par do baar pahunche. Visit 2 `1 → 3` chalta hai, aur desk 3 stamp lagata hai, to jawab `-1` hai.

## Samasya samjho

Turant code par mat koodo. Agar pehle ek system se samasya samjhoge, to baad me galti kam hogi.

> **Note:** Interview me code likhne se pehle apne sawaal poochho. Yahan sabse zaroori sawaal hai "jawab kaunsa desk hai: jis par main do baar pahunchta hoon, ya jo mujhe wapas bhejta hai?" Ye alag desks hain, aur sirf ek sahi hai.

Chalo statement ko uske **key hisson** me todte hain:

- Har desk ka **ek** bahar jaane wala link hai, `next[i]`. `s` se links follow karne par ek raasta milta hai, chain par chalne jaisa.
- Raasta **do tarah** se khatam hota hai: ya `0` (stamp) tak pahunchta hai, ya aise desk tak jo **pehle dekha ja chuka** hai.
- Jawab **khud dohraya gaya desk** hai, pehla desk jis par do baar pahunche. Ye zaroori hai.
- Kai desks ek hi desk ki taraf point kar sakte hain, aur ek desk **khud** ki taraf bhi.
- Ek input me kai visits hain. Har visit **alag** hai.

Koi logic likhne se pehle, chalo function ka dhaancha likh lete hain jise hum bharenge:

```cpp
int firstRepeat(const vector<int>& nxt, int s) {
    // walk from s
    // remember every desk we reach
    // stop at 0 (return -1) or at a desk we remember (return it)
}
```

Har line abhi nahi pata. Par ye pata hai ki andar kya jaata hai (links aur shuruaat) aur bahar kya aata hai (ek desk number ya `-1`). Links me kuch nahi badalta: is baar hum arrows sirf padhte hain.

### Input ke baare me sawaal

- Kya visit me ek desk ho sakta hai? **Haan.** Ya to wo stamp lagata hai ya wo khud ki taraf point karta hai.
- Kya `s` khud stamp laga sakta hai? **Haan.** Tab jawab turant `-1` hai.
- Kya desk khud ki taraf point kar sakta hai? **Haan.** Tab wo desk pahunchte hi agle step par dohraata hai.
- Kya kai desks ek desk ki taraf point kar sakte hain? **Haan.** Par ek shuruaat se hum sirf ek raasta follow karte hain, to isse zyada fark nahi padta.
- Kya har desk raaste par hai? **Nahi.** Kai desks `s` se kabhi nahi pahunche jaate.
- Kitna bada? **`10^4` visits tak, kul `10^5` desks.**

### Output ke baare me sawaal

- Kya print karna hai? **Har visit ke liye ek number**: desk number, ya `-1`.
- Kya jawab `s` ho sakta hai? **Haan**, jab loop shuruaat se guzarta hai, jaise doosre sample me.
- Kya do jawab ho sakte hain? **Nahi.** "Do baar pahuncha pehla desk" ek exact desk hai.

> **Note:** Ye sawaal chhote lagte hain, par ek alag jawab hal badal deta hai. Agar jawab "wo desk jo tumhe wapas bhejta hai" hota, to tum ek step pehle ruk jaate. Output wala vaakya do baar padho.

### Kya store karein

Links array ki tarah diye hain, lesson wala **array pool**: desk `i` node `i` hai, `next[i]` uska arrow hai, `0` `null` hai. Asli nodes ke saath har desk ek node hota jiska ek `next` pointer hai.

Ye jaanne ke liye ki hum kisi desk par pehle aaye ya nahi, hume beete hue ki yaad chahiye. Sabse saral yaad ek **boolean array** `seen[1 … n]` hai, shuru me sab `false`. Desk numbers chhote hain (`1 … n`), to "kya maine desk `c` dekha?" ek array lookup hai.

Agar tum asli nodes banate ho, to har desk ek `Node` hai jiska ek `next` pointer hai, aur desk number node ke andar bas ek label ban jaata hai. Tab "kya maine ye node dekha?" number se array lookup nahi ho sakta, jab tak tum node me number bhi na rakho. Ye ek aur wajah hai ki contests me array pool itna pasand kiya jaata hai: index **hi** node ki pehchaan hai, to ek saada array uske baare me kuch bhi yaad rakh sakta hai.

Ab input aur output samajh aa gaye. Chalo hal dhoondhte hain.

## Hal tak pahuncho

Pehle kuch examples dekhte hain.

```text
next: 1->1               start 1   ->  1
```

**Kyun ye example?** Ye sabse chhota loop hai: ek desk jo khud ki taraf point karta hai. Hum desk 1 par pahunchte hain, phir dobara desk 1 par. Jawab shuruaat hai.

```text
next: 1->2 2->3 3->0     start 1   ->  -1
```

**Kyun ye example?** Ye ek saadi chain hai jo stamp par khatam hoti hai. Koi desk nahi dohraata, to jawab `-1` hai. Ye wo case hai jahan walk `null` par rukta hai.

```text
next: 4->2 2->3 3->1 1->2    start 4   ->  2
```

**Kyun ye example?** Ise dheere se follow karo: `4 → 2 → 3 → 1 → 2`. Shuruaat, desk 4, loop `2 → 3 → 1 → 2` ke **bahar** hai. Raasta ek desk ki "tail" chalta hai aur phir loop me gir jaata hai. Do baar pahuncha pehla desk 2 hai, jahan tail loop se milti hai. Desk 4 kabhi nahi dohraata.

Ye aakhri shakal yaad rakhne layak hai. Raasta banao to wo Greek letter rho, `ρ`, jaisa dikhta hai: ek dandi, phir ek gola. Is samasya ka har raasta teen shakalon me se ek hai:

- ek **chain** jo `0` par khatam hoti hai (jawab `-1`);
- shuruaat se guzarta ek **gola** (jawab `s`);
- ek **rho**: `s` se ek dandi, phir ek gola jisme `s` nahi (jawab: wo desk jahan dandi gole se milti hai).

Haath se chalane ke liye hum pehla sample lenge. Visit 1 ek desk ki dandi wala rho hai, aur visit 2 ek chain hai, to ye dono ant dikhata hai.

Kuch observations:

- Har desk ka ek bahar jaane wala link hai, to jab raasta kisi desk par doosri baar pahunchta hai, wo hamesha wahi desks dohraata rahega. Pehla dohraya desk wahi hai jahan gola shuru hota hai.
- Raaste me zyada se zyada `n` alag desks hain. To zyada se zyada `n + 1` steps ke baad, ya hum `0` tak pahunche ya koi desk dohraaya. Walk hamesha khatam hota hai.
- Dohrane se pehle ka har step ek **naye** desk par pahunchta hai. To walk zyada se zyada `n` steps leta hai, agar "kya maine ye desk dekha?" jaanchna `O(1)` ho.

### Brute force

Sabse seedha idea: raaste ko ek list me rakho, aur har step se pehle list me dhoondho.

```python
path = []
cur = s
while cur != 0:
    if cur in path:
        return cur
    path.append(cur)
    cur = nxt[cur]
return -1
```

Ye sahi hai, aur ek accha **checker** hai. Par `cur in path` poori list par chalta hai. `10^5` desks ke raaste par searches `1 + 2 + … + 10^5` kharcha karti hain, lagbhag `5 · 10^9` steps: `O(n^2)`.

Ab complexity ki jaanch. Kya hum isse behtar kar sakte hain?

- `O(n)` ka matlab har step par `O(1)`. Sawaal "kya `cur` raaste me hai?" ek search ki jagah ek lookup banna chahiye.
- Desk numbers chhote integers hain, to desk number se indexed ek array ise `O(1)` me jawab deta hai. Yahi poori trick hai.

To har visit ke liye `O(n)` target hai.

### Optimal

List search ki jagah ek `seen` array rakho:

```python
def first_repeat(nxt, s):
    n = len(nxt) - 1
    seen = [False] * (n + 1)
    cur = s
    while cur != 0:
        if seen[cur]:
            return cur
        seen[cur] = True
        cur = nxt[cur]
    return -1
```

Loop ki body kram me padho: **jaancho, phir mark karo, phir aage badho**. Jaanch mark se pehle aani chahiye; agar pehle mark kiya, to jaanchte hi har desk "pehle se dekha" lagega.

Chalo pehle sample ka visit 1 haath se chalate hain. `next[1..6] = 3 5 6 0 3 5`, `s = 2`.

```text
step  cur  seen[cur]?  action                 next desk
1     2    no          mark 2                 nxt[2] = 5
2     5    no          mark 5                 nxt[5] = 3
3     3    no          mark 3                 nxt[3] = 6
4     6    no          mark 6                 nxt[6] = 5
5     5    yes         return 5               -
```

Raasta `2 → 5 → 3 → 6 → 5` hai. Dandi desk 2 hai, aur gola `5 → 3 → 6 → 5` hai. Hum 5 lautate hain, wo desk jahan dandi gole se milti hai. Desk 1 bhi 3 ki taraf point karta hai, par hum desk 1 tak kabhi nahi pahunchte, to isse fark nahi padta.

Ab visit 2. `next[1..3] = 3 1 0`, `s = 1`, aur ek **naya** `seen` array.

```text
step  cur  seen[cur]?  action                 next desk
1     1    no          mark 1                 nxt[1] = 3
2     3    no          mark 3                 nxt[3] = 0
3     0    -           loop ends, return -1   -
```

Desk 3 stamp lagata hai, to loop `0` par rukta hai aur hum `-1` lautate hain. Output `5` aur `-1` match karta hai.

Ek aur run, doosre sample ka doosra visit, jahan gola shuruaat se guzarta hai. `next[1..4] = 3 2 4 1`, `s = 3`.

```text
step  cur  seen[cur]?  action                 next desk
1     3    no          mark 3                 nxt[3] = 4
2     4    no          mark 4                 nxt[4] = 1
3     1    no          mark 1                 nxt[1] = 3
4     3    yes         return 3               -
```

Yahan dandi khaali hai: shuruaat pehle se gole `3 → 4 → 1 → 3` par hai, to do baar pahuncha pehla desk khud shuruaat hai. Desk 2 khud ki taraf point karta hai, par raasta wahan kabhi nahi jaata, to uske self-loop se fark nahi padta.

Doosre sample ke do case, jaldi se. Desk 1 khud ki taraf: 1 mark karo, 1 par jao, wo seen hai, 1 lautao. Aur `s = 2` jahan `next[2] = 0`: 2 mark karo, 0 par jao, `-1` lautao. Kisi ko special case nahi chahiye.

> **Note:** "Naya `seen` array" zaroori hai. Har visit ke liye size `n + 1` ka naya array banana `O(n)` leta hai, aur `n` ka jod zyada se zyada `10^5` hai, to saare visits milkar `O(10^5)` lete hain. Jo tumhe **nahi** karna: size `10^5` ka ek array banana aur use saaf karna bhool jaana, ya `10^4` visits me se har ek ke liye saari `10^5` jagah saaf karna, jo `10^9` steps hai.

Jo pehla marked desk milta hai wahi bilkul jawab kyun hai? Har marked desk wo hai jis par hum ek baar pahunche. Jis pal `seen[cur]` true hai, hum `cur` par doosri baar pahunch rahe hain, aur koi pehle wala desk do baar nahi pahuncha, warna hum wahin ruk jaate. To `cur` do baar pahuncha pehla desk hai. Aur agar koi desk nahi dohraata, to raasta ek chain hai, to use `0` tak pahunchna hi hai.

Ab teen galat raaste jo dekhne layak hain.

**Galat raasta 1: ek desk pehle ruk jaana.** Kuch log desk ki jagah link jaanchte hain: "agar `seen[nxt[cur]]`, to `cur` lautao". Visit 1 par ye 6 lautata hai, wo desk jiski parchi tumhe wapas bhejti hai, 5 nahi, jis desk par tum do baar pahunchte ho. **Seekh: code se pehle tay karo ki sawaal theek kis node ka naam leta hai. "Wapas point karne wala node" aur "jis node par wapas point hua" padosi hain, aur jab tak loop me ek hi desk na ho, ye kabhi ek node nahi hote.**

**Galat raasta 2: saare visits ke liye ek `seen` array, kabhi saaf nahi.** C++ me global scope par `bool seen[100005];` likhna lubhaata hai. Pehla visit chalta hai. Sample 1 ke doosre visit me desk 3 visit 1 se abhi bhi marked hai: visit 2 `1 → 3` chalta hai, desk 3 ko "seen" paata hai, aur `-1` ki jagah 3 lautata hai. **Seekh: jo state test cases ke paar rehti hai use unke beech reset karna hoga. Global arrays wo aam jagah hain jahan ye bug chhupta hai.**

**Galat raasta 3: "loop hamesha shuruaat par wapas aata hai".** Jo program zyada se zyada `n` steps chalta hai aur sirf `s` ka intezaar karta hai, wo chain aur gola sambhal leta hai, par rho par `s` dobara kabhi nahi dekhta aur `-1` print karta hai. Visit 1 par ye 5 ki jagah `-1` print karta hai. **Seekh: rho banao. Raasta loop kar sakta hai bina kabhi wahan laute jahan se shuru hua.**

## Code likho

Agar examples aur plan ho gaye, to ye hissa aasan hai. Likhne se pehle kuch sanity checks:

- Kya loop ki shart `cur != 0` hai, taaki stamp walk khatam kare? Haan.
- Loop ke andar: `seen[cur]` jaancho, phir mark, phir aage? Haan.
- Kya hum khud `cur` lautate hain, wo desk nahi jahan se aaye? Haan.
- Kya `seen` har visit ke liye naya hai, size `n + 1`? Haan.
- Kya hum visit ke saare `n` links padhte hain, chahe walk jaldi ruk jaaye? Haan. Warna agla visit galat jagah se padhna shuru karta.

C version lautane se pehle apna `seen` array free karta hai. JavaScript ek `Uint8Array` use karta hai, jo zeros se bhara shuru hota hai.

[[code-tabs]]

Dekho ye hissa kitna chhota hai. Asli kaam sochne me tha.

## Jaancho aur seekho

Chalo pehle sample par code ko dekhte hain: har frame ek desk hai jis par pahunche, ya to naya (mark hua), ya pehle se dekha (jawab), ya stamp.

[[visual:desk-loop-dry-run]]

### Time complexity kya hai?

Har step ya to ek naya desk mark karta hai ya walk khatam karta hai. Mark karne ko zyada se zyada `n` desks hain, to ek visit zyada se zyada `n + 1` steps leta hai, plus uske links padhne aur `seen` array banane ke liye `O(n)`. Time complexity har visit ke liye `O(n)` hai aur poore input ke liye `O(sum of n)`, zyada se zyada `10^5`.

### Space complexity kya hai?

`seen` array me `n + 1` jagah hain, to har visit ke liye `O(n)` extra space. Agle chapter me Floyd ke **fast aur slow pointers** wahi desk `O(1)` extra space me dhoondhte hain: do pointers raaste par alag raftaar se chalte hain, gole ke andar milte hain, aur ek doosra walk entry dhoondhta hai. Is samasya ke liye `seen` array zyada saral hai, aur utna hi tez.

### Dilchasp observations

- Jawab sirf raaste ke desks par nirbhar hai. Jin desks tak kabhi nahi pahunche wo kahin bhi point kar sakte hain, `0` par bhi, aur kuch nahi badalta.
- **Dandi ki lambai** plus **gole ki lambai** raaste ke alag desks ki ginti hai. Visit 1 me dandi me 1 desk hai aur gole me 3, aur humne 4 desks mark kiye.
- Self-loop lambai 1 ka gola hai. Doosre sample ka pehla visit ek rho hai jiski dandi khaali hai aur gola ek desk ka.
- Yahi idea asli nodes ke saath bhi chalta hai, par tab node ka "number" uska address hai. Tum dekhe gaye pointers ka ek hash set rakhte (C++ me `unordered_set<Node*>`, Java me `HashSet<Node>`, jo bina `equals` wali class ke liye identity use karta hai). Array pool ke saath index hi address hai, aur saada array kaafi hai.
- Walk kabhi `n + 1` steps se lamba nahi ho sakta. Ye pigeonhole idea hai: sirf `n` alag desks hain, to `n + 1` pahunche desks me do ek jaise hone hi chahiye. Isi seema ki wajah se hume kabhi step counter nahi chahiye.

### Aam galtiyan

- Jaanchne se pehle mark karna, to shuruaati desk turant "pehle se dekha" lagta hai.
- Dohraye desk ki jagah wapas point karne wala desk lautana.
- Visits ke beech `seen` saaf na karna.
- Har visit ke liye ek bahut bada array saaf karna: sahi par `10^4` visits ke saath bahut dheema.
- Fixed ginti ke steps chalna aur andaaza lagana.
- Input padhna jaldi rok dena aur agla visit kahan shuru hota hai ye kho dena.

### Brute force ke saath testing

List-search wala brute force chhote visits par stress test ka accha saathi hai. Comparison se zyada generator maayne rakhta hai: use teeno shakalein jaan-boojh kar banani chahiye (`0` tak chain, `s` se guzarta gola, dandi wala rho), aur ek input me kai chhote visits daalne chahiye. Rho "sirf shuruaat par wapas" pakadta hai, kai visits global `seen` array pakadte hain, aur har gola "ek desk pehle rukna" pakadta hai.

### Hamare tests kaunse edge cases jaanchte hain

Stamp lagane wala ek desk, khud ki taraf point karta ek desk, ek doosre ki taraf point karte do desks, self-loop me jaati lambi dandi, doosre desk se shuru hota gola, teen ke gole ke bahar shuruaat, ek step ke baad stamp, ek gole ke har desk se ghuse wahi desks, ek input me `10^4` chhote visits, aur `10^5` desks ke akele visits.

### Interview follow-ups

- "Ab `O(1)` extra memory use karo." Floyd ka kachhua aur khargosh: agla chapter.
- "Loop ki lambai bhi print karo." Entry desk `e` milne ke baad `nxt[e]` se tab tak chalo jab tak wapas `e` par na aao, aur steps gino.
- "Unhi desks par `q` alag shuruaati desks ka jawab jaldi do." Tab har query ka `seen` bahut dheema hai; tum har desk ko ek baar us loop ka label doge jisme wo girta hai. Ye functional-graph samasya hai jo tum bahut baad me miloge.
- "Poora raasta, dandi aur gola, do lists ki tarah lautao." `s` se ek baar aur chalo: jawab wale desk se pehle ka har desk dandi hai, aur jawab wale desk se uske wapas aane tak gola hai.

**Reflection: `next` links follow karna ya to `null` tak pahunchta hai ya ek loop me girta hai, aur ek `seen` array, mark se pehle jaancha hua aur har test ke liye naya, "kya main yahan aa chuka hoon?" ko ek lookup bana deta hai.**
