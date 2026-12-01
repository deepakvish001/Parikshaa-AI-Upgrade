## Samasya

**Har raat halwai har tray se 1 laddoo uthata hai, un sabko 1 nayi tray par rakhta hai, aur khaali trays phenk deta hai. `k` raaton ke baad tray sizes print karo, sabse badi se sabse chhoti tak, jahan `k` 10^18 tak ho sakta hai.**

```
Input:
3
2 0
1 3
1 10
4
3 1000000000000000000
1 2 3

Output:
3 1
3 1
3 2 1
```

Pehle test case me koi raat nahi guzarti, to hum sirf trays sort karte hain: `3 1`. Doosre me, 4 laddoos ki 1 tray `3 1` banti hai, phir `2 2`, phir `2 1 1`, phir dobara `3 1`, aur wahan se wahi 3 states repeat hote hain. 10 raaton ke baad trays `3 1` hain. Teesre me, trays `3 2 1` `2 1` aur 3 ki nayi tray banti hain, jo phir se `3 2 1` hai. Wo kabhi nahi badalti, to 10^18 raaton ke baad jawab `3 2 1` hai.

Ye classic "bahut lambe time tak simulate karo" wali problem hai. Har raat simulate karna aasaan hai. Dikkat raaton ki ginti hai. Bahar nikalne ka raasta ye notice karna hai ki trays repeat hongi hi, ye dhoondhna ki repetition kahan shuru hoti hai, aur jump karna. Trap ye hai ki repetition aam taur par raat 0 se shuru nahi hoti.

## Samasya samjho

Seedha code par mat kudo. Pehle statement ko ek checklist ki tarah likhte hain. Ek raat 4 steps hai, isi order me:

1. Trays gino. Is ginti ko `c` kaho.
2. Har tray se 1 laddoo uthao.
3. Har wo tray phenk do jo ab khaali hai.
4. Uthaye gaye `c` laddoos ko 1 nayi tray par saath rakho.

Aur output ka rule:

5. `k` raaton ke baad ke sizes print karo, sabse bade se sabse chhote tak. Raat 0 matlab "kisi bhi raat se pehle", to `k = 0` ke liye hum input trays sort karke print karte hain.

> **Note:** Steps 1 aur 3 ka order matter karta hai. Nayi tray ko **har** tray se 1 laddoo milta hai, un trays se bhi jo usi raat khaali ho jaati hain. Agar tum khaali trays phenkne ke baad trays ginte ho, to laddoos gaayab ho jaate hain. Coding se pehle likhi checklist ise pakad leti hai.

Laddoos ki kul ginti kabhi nahi badalti. Step 2 `c` laddoos uthata hai, step 4 `c` laddoos wapas rakhta hai. Khaali tray phenkne se koi laddoo nahi jaata.

### Input ke baare me sawaal

- Kitne test cases? **1 se 100 tak.** Har ek alag se solve hota hai.
- Kitne laddoos? **1 test case me zyada se zyada 3000, aur saare test cases me milakar zyada se zyada 30000.** To har test case chhota hai, aur hum laddoos ki ginti par depend karne wala kaam afford kar sakte hain.
- `k` kitna bada hai? **0 se 10^18 tak.** C++ me `long long` aur Java me `long` chahiye. 10^18 raatein simulate karna namumkin hai.
- Kya trays order me di gayi hain? **Nahi.** Input kisi bhi order me hai. Process ke liye sirf sizes ka multiset matter karta hai.

### Output ke baare me sawaal

- Theek kya print karna hai? **Har test case ki 1 line**, `k` raaton ke baad trays ke sizes, sabse bade se sabse chhote tak, spaces se alag.
- Kya ye unique hai? **Haan.** Process rules se poori tarah tay hai, aur sizes ko sorted order me print karna order ki koi azaadi nahi chhodta.

### State

1 raat simulate karne ke liye hume kya jaanna hai? Sirf trays ke sizes. Trays ka order kya hota hai use nahi badalta: har tray 1 laddoo khoti hai, uski position jo bhi ho. To state sizes ka **multiset** hai.

Multiset ko aise store karne ke liye ki barabar multisets barabar dikhein, hum sizes ko **sabse bade se sabse chhote tak sorted** rakhte hain. Tab `2 2 1` hamesha `2 2 1` hai, kabhi `1 2 2` ya `2 1 2` nahi. Ye bahut zaroori hai, kyunki jaldi hi hum states ko ek map me dhoondhenge. Do states jo same multiset hain, unki key same honi chahiye.

## Hal tak pahuncho

Kuch chhote cases haath se chalate hain.

**Example 1:** 5 laddoos ki 1 tray.

| raat | trays | kaise |
|---|---|---|
| 0 | `5` | shuruaat |
| 1 | `4 1` | `5` 1 khoti hai, 1 ki nayi tray |
| 2 | `3 2` | `4 1` `3` banti hai, 1 phenki jaati hai, 2 ki nayi tray |
| 3 | `2 2 1` | `3 2` `2 1` banti hai, 2 ki nayi tray |
| 4 | `3 1 1` | `2 2 1` `1 1` banti hai, 3 ki nayi tray |
| 5 | `3 2` | `3 1 1` `2` banti hai, 3 ki nayi tray |

Raat 5 raat 2 jaisi hai. Raat 2 se aage, trays `3 2`, `2 2 1`, `3 1 1`, `3 2`, ... hamesha chalti hain, length 3 ki cycle. Raatein 0 aur 1 kabhi wapas nahi aati.

**Kyun ye example?** Ye har aise process ka shape dikhata hai. Ek **tail** hai, raatein 0 aur 1, jo ek baar visit hoti hai. Phir ek **cycle** hai, raatein 2, 3 aur 4, jo hamesha repeat hoti hai. Cycle raat 0 se shuru nahi hoti.

**Example 2:** trays `3 2 1`.

Ginti 3 hai. Har ek se 1 uthane par `2 1 0` milta hai, khaali tray jaati hai, aur 3 ki nayi tray aati hai: `3 2 1`. Kuch nahi badla. Cycle ki length 1 hai aur wo raat 0 se shuru hoti hai.

**Kyun ye example?** Jo state khud par map hota hai wo length 1 ki cycle hai. Har `k` same jawab deta hai. Yahan koi tail hai hi nahi, to galti se "cycle raat 0 se shuru hoti hai" maanne wala solution bhi sahi aata hai. Tests sirf is tarah ke nahi hone chahiye.

**Example 3:** 7 laddoos ki 1 tray aur `k = 10^18`.

Raatein `7`, `6 1`, `5 2`, `4 2 1`, `3 3 1`, `3 2 2`, `3 2 1 1` chalti hain, aur phir raat 7 dobara `4 2 1` hai, jo raat 3 thi. To tail me 3 raatein hain, `μ = 3`, aur cycle me 4 raatein, `λ = 4`.

Raat 10^18 cycle me hai. Wo raat 3 ke `10^18 - 3` raat baad hai, aur `10^18 - 3 = 999999999999999997` ko 4 se divide karne par remainder 1 bachta hai. To raat 10^18 raat `3 + 1 = 4` jaisi hai, jo `3 3 1` hai.

**Kyun ye example?** Isme asli tail aur asli cycle hai, aur bahut bada `k`. Yahi case sahi jump ko galat jump se alag karta hai, jaise hum dekhenge.

**Example 4:** trays `2 1` aur `k = 1`.

Ginti 2 hai. Har ek se 1 uthane par `1 0` milta hai. Khaali tray jaati hai, aur nayi tray ko 2 laddoos milte hain: `2 1`. Phir se fixed point.

**Kyun ye example?** 1 ki tray usi raat khaali hoti hai. Agar hum khaali tray phenkne ke baad trays ginte, to nayi tray ko 1 laddoo milta, aur hum `1 1` print karte: 1 laddoo gaayab ho jaata.

Hum kya notice karte hain?

- **Kul ginti same rehti hai, to states gine-chune hain.** `N` laddoos ke saath, state `N` ko tray sizes me baantne ka ek tareeka hai.
- **Agla state sirf current state par depend karta hai.** To jaise hi koi state repeat hota hai, uske baad sab kuch bhi repeat hota hai.
- **To raasta ek tail aur phir ek cycle hai.** Ye letter ρ jaisa dikhta hai: ek dandi, phir ek loop.

### Cycle kyun honi hi chahiye

Teesre observation ko exact banate hain, kyunki poora method isi par tika hai.

`N` laddoos ke saath, har state positive sizes ki ek list hai jinka jod `N` hai, sabse bade se sabse chhote tak sorted. Aisi lists gini-chuni hain. Unki ginti ko `P` kaho. Ab raatein 0, 1, 2, ..., `P` dekho. Ye `P + 1` raatein hain, par sirf `P` possible states, to inme se 2 raaton ka state same hai. Ye pigeonhole principle hai.

Maan lo raat `μ` pehli raat hai jiska state baad me dobara dikhta hai, aur raat `μ + λ` pehli raat hai jahan wo dobara dikhta hai. Agli raat ka rule sirf current trays use karta hai. To raat `μ + 1` aur raat `μ + λ + 1` same trays se shuru hoti hain aur same trays par khatam hoti hain. Yahi `μ + 2` aur `μ + λ + 2` ke liye hota hai, aur aise hi hamesha. To raat `μ` se aage, states period `λ` ke saath repeat hote hain.

Aur raatein `0` se `μ - 1`? Inme se koi wapas nahi aa sakti. Agar raat `i < μ` wapas aati, to uska state repeat hota, aur raat `i` `μ` se pehle wali repeat raat hoti. To tail theek ek baar visit hoti hai.

### Statement se corner cases

Koi bhi code likhne se pehle, un cases ki list banate hain jahan laaparwah loop toot sakta hai:

- **`k = 0`.** Koi raat nahi guzarti. Jawab input trays hain, sorted. Input sorted nahi hai, to use waise hi print karna galat hai.
- **`k` tail ke andar.** Tab raat `k` koi bhi repeat milne se pehle store ho jaati hai, aur hume wahin rukkar seedha jawab dena hai.
- **`k = μ` ya `k = L`.** Dono cycle ke pehle state par aate hain. Ye jump ki classic off-by-one jagah hain.
- **Ek fixed point,** jaise `3 2 1` ya `4 3 2 1`, jahan `λ = 1`. Tab `μ` ke baad har raat same trays hain.
- **Sirf 1 laddoo wali trays.** Pehli raat me sab khaali ho jaati hain, aur nayi tray me saare `N` laddoos hote hain.
- **Kul 1 laddoo.** State `1` hamesha `1` par map hota hai.

### Brute force

Theek wahi karo jo statement kehta hai, `k` baar:

```
trays = input
repeat k times:
    c = number of trays
    trays = [t - 1 for t in trays if t > 1] + [c]
print trays sorted from biggest to smallest
```

Ye sahi kyun hai? Har loop 1 raat hai, steps 1 se 4 sahi order me. `t - 1 = 0` wali trays hatana step 3 hai.

Kitna fast hai? 1 raat lagbhag trays ki ginti jitni costly hai. Wo chhoti hai, par raaton ki ginti `k` hai, 10^18 tak. 10^9 raatein per second par bhi, ye lagbhag 30 saal hain.

Apne checker ke liye hum simulation rakhte hain par sabse simple repeat search jodte hain: har raat ke baad, nayi trays ko har pichhli raat se ek-ek karke compare karo. Jab raat `L` kisi pichhli raat `e` ke barabar ho, period `L - e` hai, aur hum `k` ko poore periods se peeche le jaate hain jab tak wo kisi stored raat par na aa jaaye. Isme lagbhag `L^2` comparisons lagte hain, slow par saaf taur par sahi, aur chhote test cases ke liye theek.

### Optimal

Idea brute force ke repeat search jaisa hi hai, par list scan ki jagah map ke saath.

Hum 2 cheezein rakhte hain:

- `states`: states ki list, raat ke order me. `states[i]` `i` raaton ke baad ki trays hai.
- `first`: state se us raat tak ka map jab wo pehli baar dikha.

Hum raat dar raat simulate karte hain. State jodne se pehle, hum use `first` me dhoondhte hain.

- Agar state naya hai, hum use store karte hain: `first[state] = len(states)`, phir use `states` me append karte hain, aur 1 aur raat simulate karte hain.
- Agar state pehle dekha gaya tha, raaste ne apna loop band kar liya. Maan lo `L = len(states)`, jis raat par hum hain, aur `μ = first[state]`, wo raat jahan same state pehli baar dikha. Tab cycle raat `μ` se shuru hoti hai aur uski length `λ = L - μ` hai.

Agar hum raat `k` pehle hi store kar chuke hain to bhi jaldi ruk jaate hain. Tab jawab seedha `states[k]` hai.

**Jump.** Maan lo `k ≥ L`. Raatein `μ`, `μ + 1`, ..., `L - 1` cycle banati hain, aur raat `μ + λ` raat `μ` ke barabar hai. To kisi bhi raat `n ≥ μ` ke liye, raat `n` raat `μ + (n - μ) mod λ` ke barabar hai. `n = k` ke liye:

```
idx = μ + (k - μ) mod λ
answer = states[idx]
```

Ye sahi kyun hai? Raat `L` raat `μ` ke barabar hai. Kyunki agli raat sirf current par depend karti hai, raat `L + 1` raat `μ + 1` ke barabar hai, aur aise hi: har `n ≥ μ` ke liye raat `n + λ` raat `n` ke barabar hai. `k - μ` se baar-baar `λ` ghatana jab tak wo `λ` se chhota na ho jaaye, theek `(k - μ) mod λ` hai. To raat `k` raat `μ + (k - μ) mod λ` ke barabar hai, jo `μ` aur `L - 1` ke beech hai, to wo `states` me stored hai.

Ye raha Example 1 ka jump, 5 ki tray, jahan `μ = 2`, `λ = 3` aur raasta raatein 0 se 4 tak store karta hai:

| `k` | `k < 5`? | `idx` | trays |
|---|---|---|---|
| 1 | haan | 1 | `4 1` |
| 4 | haan | 4 | `3 1 1` |
| 5 | nahi | `2 + 3 mod 3 = 2` | `3 2` |
| 6 | nahi | `2 + 4 mod 3 = 3` | `2 2 1` |
| 100 | nahi | `2 + 98 mod 3 = 4` | `3 1 1` |

Raat 5 raat 2 par aati hai, theek jaisa haath wale simulation me mila tha.

Example 3 chalate hain, 7 ki 1 tray, `k = 10^18` ke saath:

| raat | state | naya? |
|---|---|---|
| 0 | `7` | haan, `first = 0` |
| 1 | `6 1` | haan, `first = 1` |
| 2 | `5 2` | haan, `first = 2` |
| 3 | `4 2 1` | haan, `first = 3` |
| 4 | `3 3 1` | haan, `first = 4` |
| 5 | `3 2 2` | haan, `first = 5` |
| 6 | `3 2 1 1` | haan, `first = 6` |
| 7 | `4 2 1` | nahi: raat 3 par dikha tha |

To `L = 7`, `μ = 3`, `λ = 4`, aur `idx = 3 + (10^18 - 3) mod 4 = 3 + 1 = 4`. Jawab `states[4] = 3 3 1` hai.

**Repeat se pehle raasta kitna lamba hai?** States ki ginti `N` ko parts me baantne ke tareekon ki ginti hai, jo `N = 3000` ke liye bahut badi hai. Par ye process un sab me nahi bhatakta. Cycle states me lagbhag `√(2N)` trays hoti hain, 3000 laddoos ke liye lagbhag 77, aur raasta apni cycle tak jaldi pahunchta hai. 3000 laddoos ke saath humne jo bhi start try kiya, pehla repeat lagbhag 5700 raaton ke andar aaya. Har raat 3000 se kam numbers ka sort hai, aur aam taur par 100 se kam. To 1 test case 10^6 simple steps se kaafi kam leta hai, aur sab milakar, zyada se zyada 30000 laddoos ke saath, time limit me aaram se aate hain.

> **Note:** Map ki key sorted state honi chahiye. Agar tumne `1 2 2` store kiya aur baad me `2 1 2` mila, to unsorted key unhe alag kahegi, repeat der se ya kabhi nahi milega, aur cycle ki length galat hogi.

### Lalchane wala galat raasta: cycle raat 0 se shuru hoti hai

Ye ek bahut natural galti hai. Hume milta hai ki raat `L` ek pichhla state repeat karti hai, aur hum sochte hain: "to trays har `L` raaton me repeat hoti hain". Phir hum `states[k mod L]` print karte hain.

Example 3 ke liye iska matlab `L = 7` hai, aur 10^18 ko 7 se divide karne par remainder 1 bachta hai, to ye raat 1 print karta hai, `6 1`.

**Lekin ye galat jawab deta hai!** Sahi jawab `3 3 1` hai. Raat 7 ka state raat 3 ka state hai, raat 0 ka nahi. Period `λ = 4` hai, 7 nahi, aur wo sirf raat 3 se aage lagta hai. Raatein 0, 1 aur 2 tail hain. Wo ek baar hoti hain aur phir kabhi nahi.

`k mod L` kab sahi hai? Sirf jab `μ = 0`, yaani jab start khud cycle par ho, jaise Example 2 me. To is bug wala solution har us test ko pass karta hai jiska start state pehle se apni cycle par hai. Jaise hi tail hoti hai, wo fail ho jaata hai. Isiliye hamare tests me lambi tails hain, jaise `N` laddoos ki 1 tray, jahan tail sainkdon raaton lambi ho sakti hai.

> **Note:** "Pehla repeat hua state" aur "start state" alag cheezein hain. Har state ke liye wo raat store karo jab wo pehli baar dikha. Cycle `first[repeat hua state]` se shuru hoti hai, 0 se nahi.

### Baaki galat raaste

**Galat raasta 2: khaali trays phenkne ke baad trays gino.** Ye checklist ke steps 1 aur 3 galat order me hain. Example 4 me, `2 1` `2 1` ki jagah `1 1` ban jaata hai, aur laddoos gaayab hote hain. Kul ginti ab constant nahi rehti, states bhatakte hain, aur lagbhag har test ke jawab galat hote hain.

**Galat raasta 3: saari `k` raatein simulate karo.** Sahi hai, par 10^18 raatein bahut zyada hain. Har raat ek sort ke saath `k = 10^9` bhi bahut slow hai.

**Galat raasta 4: start state ke wapas aane ka intezaar karo.** Kuch solutions "jab tak trays dobara input ke barabar na ho jaayein" loop karte hain. Tail ke saath, start kabhi dobara nahi dikhta, aur loop kabhi khatam nahi hota. Example 1 ye dikhata hai: raat 0, 5 ki akeli tray, kabhi wapas nahi aati.

**Galat raasta 5: `k` ke liye `int`.** C++ me, `int` me `cin >> k` 10^18 par fail hota hai. Java me, `Integer.parseInt` us par exception phenkta hai. `k`, `μ`, `λ` aur `idx` sab 64-bit hone chahiye, kam se kam `mod` ke baad tak.

**Galat raasta 6: case `k < L` bhool jaana.** Agar hum hamesha formula `μ + (k - μ) mod λ` use karein, to `k < μ` ke liye value `k - μ` negative hai. C++ aur Java me negative number ka remainder negative ya zero hota hai, aur index `μ` se pehle, ya 0 se bhi neeche aa sakta hai. Pehle `k < len(states)` check karo aur seedha `states[k]` jawab do.

### C++ aur Java me types

`k` 10^18 tak hai, to use `long long` (C++) ya `long` (Java) me padho. `μ` aur `λ` chhote hain, zyada se zyada kuch hazaar, par `k - μ` bada hai, to `(k - μ) % λ` 64 bits me compute karo. Result `λ` se chhota hai, to `idx` chhota hai, aur sirf tab hum use list ka index banane ke liye `int` me cast karte hain.

C++ me, `map<vector<int>, long long>` state se raat ke map ki tarah seedha kaam karta hai: `vector<int>` ke paas `operator<` hai. `unordered_map` ko `vector<int>` ke liye hash chahiye hoga, jo tumhe khud likhna padega.

Java me, `int[]` `HashMap` ki key nahi ban sakta: uska `equals` references compare karta hai, contents nahi, to 2 barabar arrays 2 alag keys hain. `Arrays.toString(state)`, ek `List<Integer>`, ya, jaise hamara reference karta hai, har tray ke liye 1 `char` wali `String` use karo. Tray sizes zyada se zyada 3000 hain, to har ek 1 `char` me aata hai.

## Code likho

Plan saaf hai. Pehle sanity checks:

- Kya 1 raat khaali trays phenkne se **pehle** trays ginti hai?
- Kya state store ya lookup hone se pehle sabse bade se sabse chhote tak sorted hai?
- Kya raat `first` me state append hone se pehle store hoti hai, taaki `first[state]` `states` me uska index ho?
- Kya loop tab rukta hai jab raat `k` store ho jaaye, ya jab koi state repeat ho?
- Kya case `k < len(states)` ka jawab seedha diya gaya hai?
- Kya jump `μ + (k - μ) mod λ` hai, `μ = first[repeat hua state]` ke saath, aur `k mod L` nahi?
- Kya `k` aur jump ka hisaab 64-bit hai?

[[code-tabs]]

C++ aur Java code line by line match karte hain. Dono me ek helper `nextNight` hai jo checklist ke 4 steps karta hai aur sorted naya state return karta hai, aur ek function `after` jo map ke saath raatein chalta hai aur phir jump karta hai. C++ map ki key khud `vector<int>` ko banata hai, aur Java sizes se bani `String` ko. Dono output ko 1 buffer me jamaa karke ek baar print karte hain.

JavaScript `Map` ki key commas se jude sizes banata hai, aur `k` ko `BigInt(...)` se padhta hai, kyunki 10^18 2^53 se aage hai. Jump `BigInt` me compute hota hai aur wapas `Number` index me badla jaata hai, jo chhota hai. Python dictionary key ki tarah tuple use karta hai. C me built-in map nahi hai, to wo states ko 1 badhte array me store karta hai aur ek chhoti hash table se dhoondhta hai.

## Jaancho aur seekho

Python reference ko 4 laddoos ki 1 tray par `k = 8` ke saath chalate hain.

[[visual:tray-cycle-dry-run]]

Raatein `4`, `3 1`, `2 2`, `2 1 1` chalti hain, aur phir agla state dobara `3 1` hai, jo pehli baar raat 1 par dikha tha. To `μ = 1` aur `λ = 3`. Raat 8 cycle me hai: `idx = 1 + (8 - 1) mod 3 = 1 + 1 = 2`, jo `2 2` hai. Simulation ne sirf 4 raatein store ki, aur baaki 4 jump ne ki.

**Time complexity:** saare test cases par O(T + `L · c · log c` ka total), jahan `L` pehle repeat se pehle ki raaton ki ginti hai (hamare tests me zyada se zyada kuch hazaar) aur `c` ek state me trays ki ginti (aam taur par 100 se kam). Jawab `k` par bilkul depend nahi karta, 1 `mod` ke alawa. Seedha simulation O(k · c) hai.

**Space complexity:** stored states aur map ke liye O(`L · c`).

Dilchasp observations:

- **Gine-chune states par deterministic process hamesha ek cycle me khatam hota hai.** Ye pigeonhole principle hai: raatein states se zyada hain, to koi state repeat hota hai, aur wahan se sab kuch repeat hota hai.
- **Tail matter karti hai.** Cycle wahan shuru hoti hai jahan repeat hua state **pehli** baar dikha, aur wo aam taur par raat 0 nahi hai.
- **State ko ek canonical form me store karna chahiye.** Sort karna "same multiset" ko "same list" bana deta hai.
- **Simulation problem ka aadha hissa ek dhyaan se likhi checklist hai.** Khaali trays phenkne se pehle trays ginna 1 line hai, aur use galat karna har jawab badal deta hai.

Humne ise kaise test kiya:

- Brute force ne, repeats ke liye apne simple list search ke saath, har chhota test check kiya.
- `N` laddoos ki 1 tray lambi tails deti hai, jo "cycle raat 0 se shuru hoti hai" wali galti pakadti hain.
- Pehle se apni cycle par khade starts, aur `4 3 2 1` jaise fixed points, check karte hain ki jump bina tail ke bhi kaam karta hai.
- `k = 0`, tail ke andar `k`, theek `k = μ`, aur theek `k = L` index ki har branch check karte hain.
- 1 laddoo wali `N` trays, aur badi trays ke saath 1 wali trays, steps 1 aur 3 ka order check karti hain.
- Har test case me 3000 laddoos ke saath `k = 10^18` aur uske paas ke `k` speed aur 64-bit types check karte hain.
- Unsorted input check karta hai ki start store ya print hone se pehle sort hota hai.

Aam galtiyan:

- Saari `k` raatein simulate karna.
- `states[μ + (k - μ) mod λ]` ki jagah `states[k mod L]`.
- Start state ke wapas aane ka intezaar.
- Khaali trays hatane ke baad trays ginna.
- Map key ki tarah unsorted state, ya Java me `HashMap` key ki tarah `int[]`.
- `k` ke liye `int`, ya `k < μ` ke liye formula use karna.

Is chapter ki related problems: `robot-loop-far-steps` (ek walk jo step 0 se fixed period ke saath repeat hota hai, to jump ek seedha division hai) aur `date-after-days` (calendar har 146097 din me bina tail ke repeat hota hai, to poore 400-saal ke cycles chhod diye jaate hain).

Interview follow-ups:

- **Kya hum har state store kiye bina cycle dhoondh sakte hain?** Haan, 2 pointers ke saath, ek 1 raat at a time chalta hai aur ek 2 raatein at a time. Wo cycle ke andar milte hain, aur ek doosra pass `μ` aur `λ` dhoondhta hai. Ise Floyd ka cycle finding kehte hain. Ye O(1) states ki memory use karta hai, par lagbhag 3 guna raatein simulate karta hai.
- **Agar same start ke liye bahut saare sawaal `k` hon to?** Ek baar chalo, `states`, `μ` aur `λ` store karo, aur har sawaal ka jawab 1 `mod` se do.
- **Agar rule deterministic na ho, maslan koi random tray khaali ki jaaye?** Tab koi ek agla state nahi hai, aur cycle jumping lagta hi nahi. Tumhe simulation nahi, probabilities chahiye hongi.

**Revision card:** gine-chune states wala deterministic process ek tail aur phir ek cycle hai; har state ko, canonical sorted form me, us raat ke saath store karo jab wo pehli baar dikha; jab raat `L` par koi state repeat ho, `μ = first[state]` aur `λ = L - μ`; agar `k < L` to `states[k]` jawab do, warna `states[μ + (k - μ) mod λ]`; kabhi `k mod L` nahi, jo sirf bina tail ke sahi hai; khaali trays hatane se pehle trays gino; `k` 64-bit hai.

**Yaad rakho cycle kahan shuru hoti hai, sirf ye nahi ki wo hai: tail ek baar visit hoti hai, aur sirf uske baad ka loop repeat hota hai.**
