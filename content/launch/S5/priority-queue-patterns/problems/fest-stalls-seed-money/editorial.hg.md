## Samasya

**Anaya `w` rupaye se shuru karti hai. Stall `i` sirf tab shuru ho sakta hai jab uske haath me kam se kam `c[i]` rupaye hon (wo paise dikhati hai, kharch nahi karti), aur wo use `p[i]` rupaye kamaata hai. Wo zyada se zyada `k` stalls chalati hai, ek ke baad ek, har ek zyada se zyada ek baar. Wo ant me zyada se zyada kitne paise rakh sakti hai, print karo.**

```text
Input                 Output
4 2 10                37
12 0 30 10
20 5 100 7
```

10 rupaye ke saath wo 0 wala stall (munaafa 5) ya theek 10 wala (munaafa 7) shuru kar sakti hai. Wo doosra chalati hai aur uske paas 17 hain. Isse 12 wala stall (munaafa 20) khulta hai. Wo use chalati hai aur 37 par khatam karti hai.

## Samasya samjho

Turant code par mat koodo. Agar pehle ek system se samasya samjhoge, to baad me galti kam hogi.

> **Note:** Interview me "paise aur projects" wale sawaal me sabse pehle ye tay karo ki **project ka kharch kya hai**. Yahan paise sirf dikhaye jaate hain, kabhi kharch nahi hote. Agar kharch hote, to poori problem badal jaati. Ek sawaal, "kya `c[i]` diya jaata hai ya sirf jaancha jaata hai?", tumhe galat problem hal karne se bachata hai.

Chalo statement ko uske **key hisson** me todte hain:

- Stall **affordable** hai jab `c[i] ≤ money`. Theek utna kaafi hai.
- Stall chalana paison me `p[i]` **jodta** hai aur kabhi kuch nahi ghataata.
- Zyada se zyada **`k`** stalls, har ek zyada se zyada ek baar, jis kram me chahe.
- Hume **sabse bade aakhri paise** chahiye. Wo jaldi ruk sakti hai; `p[i] ≥ 0` ke saath rukne ki kabhi wajah nahi.
- `n` `100000` tak, values `10^9` tak, aur paise lagbhag `10^14` tak pahunch sakte hain.

Kisi bhi logic se pehle, us function ka shape likhte hain jo hum bharenge:

```cpp
long long bestMoney(const vector<long long>& c, const vector<long long>& p, int k, long long w);
```

Abhi tareeka nahi pata, par ye pata hai ki kya andar jaata hai aur kya bahar aata hai.

### Input ke baare me sawaal

- Kya `c[i]` 0 ho sakta hai? **Haan.** Aisa stall hamesha affordable hai.
- Kya `p[i]` 0 ho sakta hai? **Haan.** Use chalane se kuch nahi badalta, par allowed hai.
- Kya kisi stall ko utne paise chahiye ho sakte hain jitne use kabhi nahi milenge? **Haan.** Wo bas kabhi nahi chalta.
- Kya stalls sorted hain? **Nahi.**

### Output ke baare me sawaal

- Kya jawab khud `w` ho sakta hai? **Haan**, agar kuch affordable nahi.
- Kya ye 32 bits me fit hota hai? **Nahi.** `w` plus `10^9` tak ke `100000` munaafe.

### Speed ke baare me sawaal

- Kitne rounds? **`k`**, `100000` tak.
- Kya har round saare stalls scan kar sakta hai? **Nahi.** `100000 · 100000 = 10^10` checks.

Ab hum input aur output samajh gaye. Chalo hal dhoondhte hain.

## Hal tak pahuncho

Pehle kuch examples dekhte hain.

```text
w = 10, k = 2, c = 12 0 30 10, p = 20 5 100 7   ->  37
```

**Kyun ye example?** Ye pehla sample hai. Isme ek stall hai jise theek haath ke paise (10) chahiye, ek stall jo ek run ke baad hi affordable hota hai (12), aur ek stall jo kabhi affordable nahi hota (30). Best pehla chunaav sabse sasta stall nahi.

```text
w = 1, k = 3, c = 1 2 4 100, p = 1 2 4 1000   ->  8
```

**Kyun ye example?** Har stall ko theek utne paise chahiye jitne pichhla use deta hai: 1, phir 2, phir 4. Jo program `c[i]` se **zyada** chahta hai (strict `<`), wo pehla stall bhi shuru nahi kar sakta aur 1 print karta hai.

```text
w = 10, k = 1, c = 0 5 10, p = 1 2 50   ->  60
```

**Kyun ye example?** Sirf ek round. Teeno stalls affordable hain, aur chalana sabse munaafe wala hai, sabse kam paise wala nahi. "Sabse sasta pehle" 11 print karta hai.

Kuch observations:

- Paise kabhi ghatte nahi. To jo stall abhi affordable hai wo poore fest affordable rehta hai.
- Zyada paise affordable set me sirf stalls **jod** sakte hain, kabhi hata nahi sakte.
- To har round best chaal hai **sabse munaafe wala affordable stall** chalana: wo abhi sabse zyada paise deta hai, aur sabse zyada paise baad me sabse zyada stalls kholte hain.
- Affordable set sirf badhta hai. Agar stalls ko `c` se sort karein, to wo hamesha sorted list ka ek **prefix** hai, aur paise badhne par prefix badhta hai.

### Brute force

Sabse seedha idea: har round har na use hue aur affordable stall ko dekho, aur sabse bade munaafe wala chalao.

```python
for r in range(k):
    best = -1
    for i in range(n):
        if not used[i] and c[i] <= w and (best < 0 or p[i] > p[best]):
            best = i
    if best < 0:
        break
    used[best] = True
    w += p[best]
```

Pehle sample par chalate hain. Round 1: 0 aur 10 wale stalls affordable hain, munaafe 5 aur 7; 7 chalao, `w = 17`. Round 2: 0 (munaafa 5) aur 12 (munaafa 20) affordable hain; 20 chalao, `w = 37`. Sahi.

Ye sahi greedy hai, par har round saare `n` stalls scan karta hai. `n = k = 100000` par ye `10^10` checks hain. Hamara pehla anti test theek yahi hai.

### Optimal

Scan do kaam karta hai: **naye affordable stalls dhoondhta hai**, aur **best affordable chunta hai**. Har kaam ka ek tez auzaar hai.

1. Stalls ko `c` se sort karo. Ek pointer `ptr` rakho. `ptr` se pehle ke saare stalls pehle se khul chuke hain. Jab paise badhein, to `c[order[ptr]] ≤ w` rehne tak `ptr` aage badhao.
2. Khule, na use hue stalls ke munaafe **max-heap** me rakho. Best top hai.

Har round:

1. Kholo: pointer badhao aur har naye affordable stall ka munaafa push karo.
2. Agar heap khaali hai, to kuch affordable nahi aur kabhi hoga bhi nahi: ruko.
3. Sabse bada munaafa pop karo aur `w` me jodo.

```python
def best_money(c, p, k, w):
    n = len(c)
    order = sorted(range(n), key=lambda x: c[x])
    heap = []
    ptr = 0
    for r in range(k):
        while ptr < n and c[order[ptr]] <= w:
            i = order[ptr]
            heapq.heappush(heap, -p[i])
            ptr += 1
        if not heap:
            break
        gain = -heapq.heappop(heap)
        w += gain
    return w
```

`heapq` min-heap hai, isliye hum `-p[i]` rakhte hain aur pop karte waqt minus se wapas palat dete hain.

Heap khaali hone par kyun ruk sakte hain? Heap tabhi khaali hai jab har khula stall use ho chuka ho **aur** sorted kram ka agla stall `w` se zyada maange. Naye run ke bina `w` badh nahi sakta, to kuch naya kabhi nahi khul sakta.

Chalo pehle sample par haath se chalate hain, index 0 se. `c` se sorted, stall indices `1, 3, 0, 2` hain, zaroorat `0, 10, 12, 30` ke saath:

```text
round  w before  unlocked now (need, profit)    heap (profits)   run   w after
1      10        (0, 5), (10, 7)                7, 5             7     17
2      17        (12, 20)                       20, 5            20    37
```

Round 2 ke baad pointer 30 wale stall par rukta hai, aur `k = 2` rounds khatam. Jawab 37 hai. Dhyaan do ki munaafa 5 wala stall round 1 me khula aur kabhi nahi chala. Ye theek hai: hamare paas sirf do rounds the, aur do behtar stalls.

Ab doosra sample: `w = 1`, `k = 4`, zaroorat `1 2 1000000000 1000000000`, munaafe `1 1000000000 1000000000 1000000000`. Round 1: 1 wala stall khulta hai, munaafa 1, `w = 2`. Round 2: 2 wala stall khulta hai, munaafa `10^9`, `w = 1000000002`. Round 3: `10^9` wale dono stalls khulte hain; ek chalao, `w = 2000000002`. Round 4: doosra chalao, `w = 3000000002`. Wo aakhri number 32-bit `int` me fit nahi hota.

> **Note:** "Threshold se sort karo, phir khule items ka heap" ek pattern hai jo tumhe phir milega: release time wale jobs, level ke hisaab se prerequisites wale courses, minimum height wale rides. Sorted list batati hai **kya uplabdh ho gaya**; heap batata hai **uplabdh me best kya hai**.

### Greedy sahi kyun hai

Exchange argument seedhe shabdon me. Maano koi best plan pehle round me stall `x` chalata hai, jabki sabse munaafe wala affordable stall `g` hai, `p[g] ≥ p[x]` ke saath.

- Agar plan `g` baad me chalata hai, to dono badlo: pehle `g` chalao aur `x` `g` ki purani jagah. Pehle round ke baad uske paas kam se kam utne paise hain, to har baad ka stall apne samay par phir bhi affordable hai (paise sirf "kam se kam `c`" ke roop me maayne rakhte hain), aur aakhri paise same hain.
- Agar plan `g` kabhi nahi chalata, to `x` ki jagah `g` rakho. Har baad ke pal uske paas plan se `p[g] - p[x] ≥ 0` zyada paise hain, to har baad ka stall phir bhi affordable hai, aur wo kam se kam utne par khatam karti hai.

Dono tarah, ek best plan hai jo `g` se shuru hota hai. Us round ke baad baaki rounds par wahi tark lagta hai. To greedy kabhi best plan se bura nahi.

### Ameer hona kabhi nuksaan kyun nahi karta

Exchange argument ek baat par tika hai, aur use alag se kehna faayde ka hai: **is problem me zyada paise kabhi bure nahi**. Paise do kaam karte hain. Ant me wo score hain, aur stalls kholne wali chaabi bhi. Score ke roop me zyada hamesha behtar hai. Chaabi ke roop me zyada paise har wo stall kholte hain jo kam paise kholte, aur shayad aur bhi. Niyamon me kuch bhi zyada hone ki saza nahi deta: koi stall "zyada se zyada itne paise" nahi kehta, aur koi run paise nahi leta.

To plan me koi bhi badlaav jo har pal kam se kam utne paise chhode, plan nahi tod sakta, aur aakhri score kam nahi kar sakta. Exchange argument ka swap theek aisa badlaav hai. Jab koi nayi greedy problem mile, pehle is tarah ki baat dhoondho: "X zyada hona kabhi darwaaza band nahi karta". Agar ye sach hai, to abhi sabse zyada X lene wala greedy aksar surakshit hai. Agar ye toot-ta hai, jaise agar koi stall sirf kisi rakam se **kam** wale logon ko leta, to greedy ko naya proof ya alag tareeka chahiye.

### Heap kyun, munaafon ki sorted list kyun nahi?

Hume "khule stalls me sabse bada munaafa" chahiye, jabki stalls khulte rehte hain. Agar saare stalls ek baar munaafe se sort karte, to sabse bada munaafa kisi abhi band stall ka ho sakta, aur hume use skip karna padta, shayad baar-baar: ye bhes badla brute force scan hai. Agar khule munaafe ek sorted array me rakhte, to har naye stall ko beech me insert karna padta, har baar `O(n)`. Heap dono kaam `O(log n)` me deta hai: stall khulne par push, chalane par sabse bada pop. Ye theek "jodte raho, best lete raho" pattern hai jiske liye heap bana hai.

### Galat raaste

Pehla galat raasta "sabse sasta pehle" hai: wo stall chalao jise sabse kam paise chahiye, kyunki wo surakshit lagta hai. Teesre example (`k = 1`) par ye 0 wala stall chalata hai, munaafa 1, aur 60 ki jagah 11 print karta hai. **Seekh: threshold tay karta hai ki stall allowed hai ya nahi; munaafa tay karta hai ki wo accha hai ya nahi. Dono ko mat milao.**

Doosra galat raasta `c[i] < w` se kholna hai. Statement kehta hai "kam se kam `c[i]`", jo `≤` hai. `w = 1` aur zaroorat `1 2 4 ...` par kabhi kuch nahi khulta aur ye 8 ki jagah 1 print karta hai. **Seekh: "kam se kam" ko kaagaz par `≤` me badlo, aur wo case jaancho jahan paise zaroorat ke theek barabar hon.**

Teesra galat raasta paison ke liye `int` hai. Doosre sample me paise round 4 me `2147483647` paar karte hain. Java me wo ghoom kar negative ban jaate hain, aur uske baad koi stall affordable nahi. **Seekh: `10^9` tak ki `100000` values ka chalta jod 64 bits maangta hai.**

Chautha galat raasta brute force ka scan hai, `O(n · k)`, jiska time khatam ho jaata hai jab `n` aur `k` dono bade hon.

## Code likho

Agar examples aur plan ho gaye, to ye hissa aasan hai. Likhne se pehle kuch sanity checks:

- Kya stalls `c` se sorted hain? Haan, ek baar, shuru me.
- Kya heap munaafon ka **max**-heap hai? Haan.
- Kya kholne ki jaanch `c ≤ w` hai? Haan.
- Kya har round chunne se **pehle** kholta hai? Haan, `while` se.
- Kya heap khaali hone par rukte hain? Haan.
- Kya paise 64-bit hain? Haan.

Languages par kuch notes:

- **C++**: `priority_queue<long long>` pehle se max-heap hai. Indices ko `c` par lambda se sort karo.
- **Java**: `Long` ke max-heap ke liye `new PriorityQueue<>(Collections.reverseOrder())`. Indices ka `Integer[]` `c` par `Long.compare` se sort karo.
- **Python**: ulte munaafon ke saath `heapq`.
- **C**: indices ka `qsort` `c` par aise comparator se jo `(a > b) - (a < b)` lautaye, `a - b` nahi (`10^9` ke paas do values ka antar `int` me overflow hota hai), aur haath se likha max-heap.
- **JavaScript**: saadhe numbers exact hain; paise lagbhag `10^14` se neeche rehte hain, `2^53` se bahut neeche.

[[code-tabs]]

Har version ka dil wahi hai: jo bhi afford kar sako sab kholo, phir sabse bada munaafa lo.

## Jaancho aur seekho

Chalo code ko pehle sample par step by step dekhte hain: har round naye affordable stalls heap me judte hain, aur sabse munaafe wala chalta hai.

[[visual:fest-money-dry-run]]

### Time complexity kya hai?

Sort karna `O(n log n)` hai. Har stall zyada se zyada ek baar push aur ek baar pop hota hai, har ek `O(log n)`, aur pointer kul zyada se zyada `n` baar chalta hai. To Time complexity **O(n log n)** hai.

| method | time | anti test, `n = k = 100000` |
|---|---|---|
| scan all stalls each round | `O(n · k)` | `10^10` checks: TLE |
| sort + max-heap | `O(n log n)` | about `100000 · 17 · 3 = 5 · 10^6` steps |

### Space complexity kya hai?

Sorted kram aur heap har ek zyada se zyada `n` items rakhte hain: **O(n)**.

### Anti test par kaam gino

Chalo apna sabse bada test ginte hain: `n = k = 100000`. `100000` indices sort karna lagbhag `100000 · 17 = 1.7 · 10^6` comparisons hai. Phir har stall ek baar push aur zyada se zyada ek baar pop hota hai, lagbhag `2 · 100000 · 17 = 3.4 · 10^6` chhote steps, aur pointer `100000` baar chalta hai. Kul kuch million steps, Python me bhi second ka ek hissa. Scan hal usi test par `100000` rounds me se har ek me saare `100000` stalls dekhta hai: `10^10` checks, kuch hazaar guna zyada.

### Ek lamba haath ka run

Chalo `w = 3`, `k = 2` try karte hain, paanch stalls jinhe sabko 3 chahiye, munaafe `1 9 2 9 4`. Round 1: paanchon ek saath khulte hain; heap me `9, 9, 4, 2, 1` hai. Ek 9 chalao: `w = 12`. Round 2: kuch naya nahi khulta (kholne ko kuch bacha nahi); doosra 9 chalao: `w = 21`. Same munaafe wale do stalls tie hain, par yahan ties maayne nahi rakhtin: jawab paise hain, ye nahi ki kaunsa stall chala.

Aur ek atka hua case: `w = 0`, `k = 2`, zaroorat `0 1 1`, munaafe `0 10 10`. Round 1: sirf 0 wala stall khulta hai, aur uska munaafa 0 hai. Use chalao: `w = 0`. Round 2: kuch naya nahi khulta, heap khaali hai, ruko. Jawab 0 hai. Do acche stalls ko bas ek rupaya chahiye tha, par wo use kabhi nahi mila.

### Code ko ek baar aur padho

Padhne se pehle dekho ki loop kitni kam state rakhta hai: paise, sorted zarooraton me ek pointer, aur munaafon ka heap. Use hue stalls ki koi list nahi, kyunki stall chalne par heap se nikal jaata hai aur phir kabhi push nahi hota, aur band stalls ki koi list nahi, kyunki wo bas pointer ke baad wale hain.

Loop ko teen vaakyon me padho. "Jo bhi ab afford kar sakti hoon sab table par." "Agar table khaali hai, to hamesha ke liye khatam." "Table par sabse acchi cheez chalao." Pehla pointer wali sorted list hai, doosra rukne ka niyam, aur teesra heap. Ye is chapter ki lab-server problem jaisa hi shape hai, jahan jobs samay ke saath uplabdh hote the; yahan wo paison ke saath uplabdh hote hain.

### Asli duniya me ye kahan dikhta hai

Ek chhote vyapari loan ke liye minimum bank balance maangne wale projects chunta hai, aur har poora project balance badhata hai. Ek student minimum score maangne wali scholarships chunta hai, aur har ek badi wali kholti hai. Ek game player minimum level maangne wali quests chunta hai, aur har quest experience deti hai. In sab me "abhi jo karne ki ijaazat hai usme best karo" ka niyam surakshit hai, kyunki ijaazat kabhi khatam nahi hoti aur inaam kabhi nuksaan nahi karta. Jab in me se koi baat sach na rahe, jaise agar project paise kharch kare, to greedy ko naya proof chahiye.

### Agar paise kharch hote to?

Ye dekhna faayde ka hai ki greedy kitna naazuk hai. Maano stall `i` shuru karna `c[i]` **kharch** karta hai aur ant me `c[i] + p[i]` wapas deta hai. Tab kuch nahi badalta: kul asar ab bhi `+p[i]` hai, aur stall ke dauraan uske paas `c[i]` hona chahiye. Ab maano wo `c[i]` kharch karta hai aur sirf `p[i]` wapas deta hai, to kul asar `p[i] - c[i]` hai, jo negative ho sakta hai. Tab greedy tootta hai: bade `p` wale stall ka `c` bhi bada ho sakta hai, aur ek round ka sabse munaafe wala chunaav baad ke behtar ke liye bahut kam paise chhod sakta hai. Wo alag problem hai, aksar DP. Interview me ye batana ki tum kaunsa version hal kar rahe ho, aur greedy uske liye kyun chalta hai, aadha jawab hai.

### Chalaane layak stalls se zyada rounds wala trace

Kya hota hai jab `k` un stalls se zyada ho jo wo kabhi afford kar sakti hai? `w = 2`, `k = 4` lo, zaroorat `0 2 9 50`, munaafe `3 4 1 100`. Round 1: 0 aur 2 wale stalls khulte hain, munaafe 3 aur 4; 4 chalao, `w = 6`. Round 2: kuch naya nahi (9 abhi bhi zyada hai); 3 chalao, `w = 9`. Round 3: 9 wala stall khulta hai, munaafa 1; use chalao, `w = 10`. Round 4: 50 wala stall abhi bhi bahut door hai, aur heap khaali hai: ruko. Jawab 10 hai, ek round bina use. 100 wala stall kabhi nahi pahuncha jaata, aur koi kram use nahi pahunch sakta: uske shuruaati paise aur teen affordable stalls milkar sirf `2 + 3 + 4 + 1 = 10` dete hain. Jab jawab umeed se chhota dikhe, pehle ye jaancho: kya koi aisa stall hai jiski zaroorat `w` plus uske kabhi bhi afford ho sakne wale sab ke jod se upar hai?

### Dilchasp observations

- Jawab `w` plus zyada se zyada `k` stalls ke munaafon ka jod hai. Kaunse stalls, ye us kram par nirbhar hai jo paise allow karte hain.
- Agar har `c[i]` 0 hai, to jawab `w` plus `k` sabse bade munaafe hai: seedha top-k.
- Agar `k ≥` un stalls ki ginti jo kabhi affordable hote hain, to jawab `w` plus unke saare munaafe hai, kisi bhi sahi kram me.
- `p = 0` wala stall sirf bharti ki tarah maayne rakh sakta hai; wo kabhi kuch naya nahi kholta.
- Khule par na use hue stalls ant me heap me rehte hain. Ye bug nahi: bas rounds khatam ho gaye.
- Sirf `c` se sort karna kaafi hai; `c` me ties maayne nahi rakhtin, kyunki wo stalls saath khulte hain.

### Apna code kaise jaancho

Submit karne se pehle ye chhote cases haath se try karo:

- Pehla sample: `37` print hona chahiye.
- `4 3 1`, zaroorat `1 2 4 100`, munaafe `1 2 4 1000`: `8` print hona chahiye. Strict `<` 1 print karta hai.
- `3 1 10`, zaroorat `0 5 10`, munaafe `1 2 50`: `60` print hona chahiye. Sabse sasta pehle 11 print karta hai.
- `3 2 0`, zaroorat `0 1 1`, munaafe `0 10 10`: `0` print hona chahiye.
- `3 3 5`, zaroorat `100 200 300`: `5` print hona chahiye.

Phir brute force se, jo zyada se zyada `k` stalls ke har set ka har kram try karta hai, 7 stalls tak ke kuch sau random tests par milao. Brute force greedy bilkul use nahi karta, to ye tumhare code ke saath exchange argument bhi jaanchta hai.

### Hamare anti tests kaise bane hain

Ek anti test me chhoti values wale `100000` stalls hain, sab jaldi affordable: scan hal ko `10^10` checks chahiye. Doosre me `10^9` ke paas ke munaafe hain, to paise kuch rounds me `2^31` paar karte hain. Ek "ladder" test saste stalls ko kam aur mehenge ko zyada kamaane deta hai, to "sabse sasta pehle" bahut peeche reh jaata hai. Ek "tight" test kai stalls ko theek ab tak pahunche paise maangne deta hai, jo strict `<` pakadta hai.

### Aam galtiyaan

Yahan lagbhag har bug kholne wale step me hai: galat comparison, har round ki jagah ek baar kholna, ya kuch na bachne par rukna bhoolna.

- Sabse munaafe wale affordable stall ki jagah sabse sasta stall chalana.
- `c < w` se kholna.
- Har run ke baad ki jagah sirf shuru me ek baar kholna.
- Heap khaali hone par na rukna (C++ aur Java me khaali heap pop karna crash karta hai).
- Paison ke liye `int`.
- C me aisa `qsort` comparator jo badi values par `a - b` lautaye.
- Stalls ko zaroorat ki jagah munaafe se sort karna, aur phir har round band stalls ko baar-baar skip karna.

### Hamare tests kaun se edge cases jaanchte hain

Bina munaafe ka ek muft stall; ek rupaya kam; theek kaafi paise; sab kuch muft; ek muft stall jo kuch nahi kamaata, to wo atak jaati hai; ek ladder jahan har stall ko theek wo paise chahiye jo pichhle ne diye; `k = 1`; kuch bhi affordable nahi; sab zero; barabar zaroorat ke saath barabar best munaafe; `10^14` ke paas paise; aur sabse bade tests.

### Interview follow-ups

- "Batao wo kaun se stalls chalati hai." Sirf munaafon ki jagah `(profit, index)` pairs push karo, aur har pop par index record karo.
- "Har stall `c[i]` kharch karta hai aur `p[i]` wapas deta hai (kul `p - c`)." Jaisa dekha, greedy ab nahi tikta; kyun ye batao, aur DP chunne se pehle limits poochho.
- "Koi `k` ki seema nahi." Tab har wo stall chalao jo kabhi affordable ho: jawab `k = n` ke saath wahi loop hai.
- "Target paise `T` tak pahunchne wala sabse chhota `k` kya hai?" Greedy chalao aur `w ≥ T` hote hi ruko; greedy har rakam tak sabse kam rounds me pahunchta hai, usi exchange argument se.
- "Stalls fest ke dauraan aate hain, har ek apne samay par." Samay ke kram ko paison ke kram se milao: stall tab khulta hai jab uska samay aa gaya ho aur paise kaafi hon. Do sorted lists, ya "paison ka intezaar" ka ek heap.

**Seekh: jab koi option ek baar allowed hone par allowed hi rahe, aur zyada lena kabhi nuksaan na kare, to best plan hai "jo bhi khol sako sab kholo, phir sabse bada lo". Sorted list batati hai kya allowed hai; max-heap batata hai kya best hai.**
