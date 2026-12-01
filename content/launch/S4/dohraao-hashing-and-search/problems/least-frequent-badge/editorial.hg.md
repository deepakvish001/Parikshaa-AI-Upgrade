## Samasya

**`n` badge numbers `b[1..n]` ka ek gate log diya hai, har ek `10^9` tak aur repeats ke saath. Wo badge dhoondho jo sabse kam baar aata hai aur use uski ginti ke saath print karo. Tie par chhota badge number print karo.**

```
Input:
7
500 20 500 9000 20 500 9000

Output:
20 2
```

Badge 500 3 baar aata hai, badge 20 2 baar, aur badge 9000 bhi 2 baar. Sabse kam 2 hai. Do badges ise share karte hain, 20 aur 9000, to chhota number, 20, jeet ta hai. Hum badge aur uski ginti print karte hain: `20 2`.

Ye ek timed checkpoint problem hai, aur file khaali shuru hoti hai. Koi `solve()` tumhara intezaar nahi kar raha, aur input padhne ka code bhi nahi hai. Poora program tum likhte ho: input padho, hal karo, print karo. Contest bhi theek yahi deta hai, to ise contest ki tarah hi lete hain.

## Samasya samjho

Code se pehle, pakka karte hain ki kya gina ja raha hai aur kya compare ho raha hai.

Log scans ki ek list hai. Har scan ek badge number hai. Same badge kai baar scan ho sakta hai, gate se har baar guzarne par ek baar. To list me repeats hain, aur **ek badge ki ginti list ki un jagahon ki sankhya hai jahan wo aata hai**.

Hume sirf un badges se matlab hai jo kam se kam ek baar aate hain. Jo volunteer gate se kabhi nahi guzra, uska koi scan nahi, to uska badge log me nahi hai, aur wo candidate nahi hai. Ye zaroori hai: jawab ki ginti kabhi 0 nahi ho sakti. Sabse chhoti mumkin ginti 1 hai.

Log ke saare badges me se hume wo chahiye jiski **ginti sabse chhoti** ho. Agar kai badges wahi sabse chhoti ginti share karte hain, to tie **sabse chhote badge number** ko jaata hai. Dhyan do ki tie ka niyam kya nahi kehta: wo "pehle dikha badge" nahi kehta, aur "aakhir me dikha badge" bhi nahi kehta. Wo badge par chhape number ki baat karta hai.

Program ka dhaancha, har hissa kaise karna hai ye jaanne se pehle:

```
read n and the n badges -> count every badge -> pick the smallest count (smaller badge on a tie) -> print badge and count
```

> **Note:** Jab problem kehti hai "tie par sabse chhota print karo", to tie ka niyam **value** ke baare me hai, input me position ke baare me nahi. Data structure chunne se pehle niyam do baar padho aur likh lo ki wo kaun sa hai, kyunki kuch structures input ka order rakhte hain aur kuch nahi.

### Input ke baare me sawaal

- Kitne scans? **1 se 10^5 tak.**
- Badge number kitna bada? **1 se 10^9 tak.** Is problem ki yahi sabse zaroori baat hai, aur hum neeche iss par waapas aayenge.
- Kya badges repeat ho sakte hain? **Haan, poori baat yahi hai.** Ek badge `n` baar tak aa sakta hai.
- Kya scans sorted hain? **Nahi.** Wo usi order me hain jisme volunteers guzre.

### Output ke baare me sawaal

- Kya hamesha jawab hai? **Haan.** `n ≥ 1`, to log me kam se kam 1 badge hai.
- Kya ginti 1 se badi ho sakti hai? **Haan.** Agar har badge kam se kam do baar aata hai, to jawab ki ginti 2 ya zyada hai. Teesre sample me akela badge 4 baar aata hai, to jawab `42 4` hai.
- Kya 2 alag outputs dono sahi ho sakte hain? **Nahi.** Tie ka niyam badge tay karta hai.
- Kya ginti `int` me aati hai? **Haan.** Wo zyada se zyada `10^5` hai. Badge numbers bhi 32-bit `int` me aate hain, kyunki `10^9 < 2^31 - 1`.

Ye chhote jawab pehle hi bahut kuch bata dete hain. Yahan kisi cheez ko 64-bit numbers nahi chahiye. Mushkil hissa arithmetic ka size nahi, balki **un values ka size hai jinhe hume dhoondhna hai**.

## Hal tak pahuncho

Ye revision checkpoint hai, to statement nahi batata ki kaun sa tool use karna hai. Ise detective ki tarah padhte hain aur pehle clues ki list banate hain.

- **"wo kitni baar aata hai"**: hume **har value ki ginti** chahiye. Jab bhi problem poochhe ki har value kitni baar aati hai, tool **frequency table** hai.
- **"`10^9` tak bade"**: values badi hain. Frequency **array** `cnt[value]` ko `10^9` boxes chahiye, lagbhag 4 GB memory. To table value se index hone wala array nahi ho sakta. Use value se ginti tak ka **hash map** hona chahiye, jo sirf wahi values rakhta hai jo sach me aati hain.
- **"sabse kam baar"** aur **"sabse chhota badge number"**: ginne ke baad hum **tie-break ke saath minimum** dhoondhte hain. Ye table par ek pass hai, saavdhaan comparison ke saath.
- **`n ≤ 10^5`**: O(n) ya O(n log n) hal aasaan hai; O(n^2) wala tab bahut dheema ho sakta hai jab zyaadatar badges alag hon.

To clues is taraf ishaara karte hain: **gintiyon ka hash map, phir tie-break ke saath minimum**. Ek doosra raasta bhi hai, **pehle sort karo**, jo hum alternative ki tarah dekhenge. Abhi wahan mat koodo. Pehle kuch cases haath se karte hain.

**Example 1:** `500 20 500 9000 20 500 9000` → `20 2`.

**Kyun ye example?** Isme sabse chhoti ginti par tie hai. Badge 20 aur badge 9000 dono do baar aate hain. Ye check karta hai ki tie par hum badge numbers compare karte hain, aur ye itna chhota hai ki dimaag me gina ja sake.

**Example 2:** `1000000000 7 7 1000000000 3` → `3 1`.

**Kyun ye example?** Isme `10^9` ke barabar badge hai, sabse bada allowed. Jo program size `10^6` ke array me ginta hai, wo yahan us array ke bahut bahar likhta hai. Ye ye bhi dikhata hai ki sabse kam dikha badge log ka aakhri badge ho sakta hai.

**Example 3:** `42 42 42 42` → `42 4`.

**Kyun ye example?** Sirf 1 alag badge hai. Jawab ki ginti `n` hai, 1 nahi. Jo program maan leta hai ki "koi badge ek baar aata hai", ya jo best count ko chhote number se shuru karta hai, wo yahan fail hota hai.

Example 1 ko haath se gino, index 0 se, jaise program karega. Hum ek chhoti table rakhte hain aur har scan ke baad use update karte hain:

- Scan 1 hai 500. Table: `500 -> 1`.
- Scan 2 hai 20. Table: `500 -> 1, 20 -> 1`.
- Scan 3 hai 500. Table: `500 -> 2, 20 -> 1`.
- Scan 4 hai 9000. Table: `500 -> 2, 20 -> 1, 9000 -> 1`.
- Scan 5 hai 20. Table: `500 -> 2, 20 -> 2, 9000 -> 1`.
- Scan 6 hai 500. Table: `500 -> 3, 20 -> 2, 9000 -> 1`.
- Scan 7 hai 9000. Table: `500 -> 3, 20 -> 2, 9000 -> 2`.

Ab hum 3 entries par chalte hain aur best rakhte hain. 3 ke saath 500 ab tak ka best hai. 2 ke saath 20 ki ginti chhoti hai, to wo best ban jaata hai. 2 ke saath 9000 ki ginti same hai, par `9000 > 20`, to wo 20 ko nahi badalta. Jawab `20 2` hai.

Observations:

- **Ginna aur chunna 2 alag kadam hain.** Jab gintiyan abhi badh rahi hon tab hum sabse kam dikha badge nahi chun sakte, kyunki jo badge 3 scans ke baad kam dikhta hai wo baad me phir aa sakta hai.
- **Table ko sirf wahi badges chahiye jo aate hain.** Zyada se zyada `n` alag badges hain, to table me zyada se zyada `10^5` entries hain, chahe badge numbers `10^9` tak jaayein.
- **Tie ke niyam ko comparison me dono numbers chahiye:** pehle ginti, phir badge.

### Brute force

Sabse seedhe idea ko table ki zaroorat hi nahi. Har alag badge ke liye poora log phir se chalo aur gino ki wo kitni baar aata hai.

```
best = none
for every different badge v, in increasing order:
    c = 0
    for every scan x in the log:
        if x == v: c = c + 1
    if best is none or c < bestCount:
        best = v, bestCount = c
print best, bestCount
```

Badges ko badhte order me dekhna aur sirf strictly chhoti ginti par badalna har tie par muft me chhota badge deta hai.

Ye sahi hai, par kitna dheema? `d` alag badges ke saath ye `n` steps ke `d` walks karta hai, yaani `n · d` comparisons. Sabse bure case me har badge alag hai, `d = n = 10^5`, aur ye **10^10 comparisons** hai. 1 second me jitna hota hai usse bahut zyada. Chhote tests par ye achha checker hai, aur yahi hamara `brute.py` hai.

> **Note:** "Har value ke liye use phir se gino" bahut se timeouts ke peeche ka dheema pattern hai. Fix hamesha same hai: input par **ek baar** chalo aur chalte-chalte ginti update karo. Isse `n · d` ban jaata hai `n`.

### Optimal

Fix ek frequency table hai. Kyunki badge numbers array index ke liye bahut bade hain, hum **hash map** use karte hain: ek structure jo `badge -> count` pairs rakhta hai aur key ka size kuch bhi ho, pair ko average O(1) me dhoondhta, jodta ya update karta hai.

1. Log par ek baar chalo. Har scan hue badge `b` ke liye `seen[b]` me 1 jodo. Agar `b` naya hai, to uski ginti 0 se shuru hoti hai, to wo 1 ban jaati hai.
2. Map par ek baar chalo. `best` aur `bestCount` rakho. Pair `(b, c)` best ko tab badalta hai jab `c < bestCount` ho, ya jab `c == bestCount` aur `b < best` ho.
3. `best` aur `bestCount` print karo.

`bestCount` kis value se shuru ho? Wo har asli ginti se bada hona chahiye, taaki pehla pair use hamesha badal de. Ginti zyada se zyada `n` hai, to `n + 1` chalta hai. (`INT_MAX` bhi chalta hai.) 0 se shuru karna bug hoga: koi ginti 0 se chhoti nahi, to best kabhi nahi badlega.

Ab wo galat mod jo bahut logon ko pakadta hai. Step 2 me sirf `if (c < bestCount)` likhne ka mann karta hai. Example 1 me ye sahi jawab bhi de deta hai, kyunki walk me 20 sanyog se 9000 se pehle aata hai. **Par ye galat jawab deta hai!** Log `3000 2000 1000 1000 2000 3000` lo. Saare 3 badges do baar aate hain. Python me `dict` yaad rakhta hai ki keys kis order me pehli baar judi, to walk pehle 3000 se milta hai aur use rakh leta hai, aur program `3000 2` print karta hai. Sahi jawab `1000 2` hai. C++ aur Java me `unordered_map` ya `HashMap` ka order predict bhi nahi kiya ja sakta, to us par bharosa karne wala program ek machine par pass aur doosri par fail ho sakta hai. Seekh: **hash map ka koi kaam ka order nahi hota. Agar tie ke niyam ko order chahiye, to use comparison me likho.**

**Ye sahi kyun hai?** Step 1 ke baad, log ke har badge `b` ke liye `seen[b]` theek `b` ke barabar scans ki sankhya hai, aur map me koi aur key nahi. Step 2 har pair ko ek baar dekhta hai. Comparison pairs ko pehle ginti se, phir badge se order karta hai, aur ab tak dekha sabse chhota pair rakhta hai. To walk ke baad `best` sabse chhoti ginti wale badges me sabse chhota badge hai. Jawab ki paribhasha yahi hai.

Ek doosra achha raasta bhi hai: **pehle sort karo**. Badges sort karo. Tab barabar badges runs me ek doosre ke paas baithte hain, aur har run ki lambai us badge ki ginti hai. Runs par left se right chalo; kyunki wo badhte badge order me aate hain, sirf strictly chhoti ginti par badalna tie par chhota badge rakhta hai. Ye O(n log n) leta hai aur hash map nahi chahiye, isiliye hamara C solution ise use karta hai. Iska classic bug **aakhri run** hai: agar tum run ko sirf tab band karte ho jab uske baad alag badge aaye, to array ke end wala run kabhi compare nahi hota. `10 20 10 20 30 30 20 10` me, jo sort hokar `10 10 10 20 20 20 30 30` banta hai, sabse kam dikha badge 30 hai, bilkul aakhri run, aur buggy loop `10 3` print karta hai.

Teesra jaal wahi hai jiski chetaavni `10^9` wale clue ne di thi. Pichle chapter me values ko array se gina gaya tha, `cnt[value]++`, aur wo isliye chala kyunki values chhoti thin, 1000 ya `10^5` tak. Yahan `10^9 + 1` ints ka array 4 GB hai. Chhota array, maan lo `10^6 + 1` boxes ka, compile ho jaata hai aur chhote tests pass karta hai, par badge 1000000000 par wo array ke bahut bahar likhta hai. C++ me ye undefined behaviour hai aur aksar crash. **Values ko index banane se pehle unki range check karo.**

**C++: `unordered_map` se gino, phir 2 hisson wale comparison se chuno.**

```cpp
unordered_map<int, int> seen;
seen.reserve(2 * n);
for (int i = 0; i < n; i++) seen[badges[i]]++;
int best = 0, bestCount = n + 1;
for (auto& [b, c] : seen) {
    if (c < bestCount || (c == bestCount && b < best)) {
        best = b;
        bestCount = c;
    }
}
cout << best << " " << bestCount << "\n";
```

`seen[b]++` pehli baar `b` use hone par value 0 ke saath entry banata hai, phir 1 jodta hai. `reserve(2 * n)` shuru me hi har badge ke liye jagah bana deta hai, taaki bharte waqt map ko baar baar badhna na pade.

**Java: wahi `HashMap` aur `merge` ke saath.**

```java
HashMap<Integer, Integer> seen = new HashMap<>(2 * n);
for (int i = 0; i < n; i++) seen.merge(badges[i], 1, Integer::sum);
int best = 0, bestCount = n + 1;
for (Map.Entry<Integer, Integer> e : seen.entrySet()) {
    int b = e.getKey(), c = e.getValue();
    if (c < bestCount || (c == bestCount && b < best)) {
        best = b;
        bestCount = c;
    }
}
System.out.println(best + " " + bestCount);
```

`merge(b, 1, Integer::sum)` naye badge ke liye 1 rakhta hai, warna purani ginti me 1 jodta hai. Compare karne se pehle hum key aur value ko saade `int` variables me copy karte hain. Do `Integer` objects ko `==` se compare karna references compare karta hai, numbers nahi, aur 127 se upar ki values par galat ho jaata hai.

## Code likho

File khaali hai, to program poora tumhara hai. Submit karne se pehle sanity checks:

- Kya tum pehle `n` padhte ho, phir theek `n` badges?
- Kya table hash map (ya sorting) use karti hai, `10^9` tak ke badge se index hone wala array nahi?
- Kya har badge ko log par 1 pass se uski ginti milti hai?
- Kya `bestCount` har asli ginti se upar shuru hota hai, jaise `n + 1`?
- Kya comparison pehle ginti aur phir badge number use karta hai?
- Sorted version me, kya aakhri run bhi compare hota hai?
- Kya tum 1 line par 2 numbers print karte ho: badge, phir ginti?

[[code-tabs]]

Python, C++, Java aur JavaScript programs hash map (`dict`, `unordered_map`, `HashMap`, `Map`) se ginte hain aur phir 2 hisson wale comparison ke saath us par ek baar chalte hain. C program `qsort` se sort karta hai aur runs par chalta hai, kyunki C me built-in hash map nahi hai. Sab input tez padhte hain: Java `BufferedReader` ke saath `In` reader use karta hai, kyunki `Scanner` se `10^5` numbers dheeme honge.

## Jaancho aur seekho

Program ko Example 1 par chalate hain aur dekhte hain ki table kaise bharti hai aur best kaise badalta hai.

[[visual:badge-count-dry-run]]

7 scans table `500 -> 3, 20 -> 2, 9000 -> 2` banate hain. Phir walk 500 ko best banata hai, use 20 se badalta hai, aur jab 9000 sirf tie karta hai to 20 ko wahin rehne deta hai. Program `20 2` print karta hai.

**Time complexity:** average me O(n). Pehla pass `n` map updates karta hai, har ek average O(1), aur doosra pass zyada se zyada `n` entries me se har ek ko ek baar dekhta hai. `n = 10^5` ke liye ye lagbhag `2 · 10^5` operations hai, brute force ke `10^10` ke mukable. Sorted version O(n log n) hai, lagbhag `1.7 · 10^6` comparisons, ye bhi tez.

**Space complexity:** O(d), jahan `d ≤ n` alag badges ki sankhya hai. Map har alag badge ki 1 entry rakhta hai, kabhi `10^9` boxes nahi.

Dilchasp observations:

- **Values ki range container chunti hai.** `10^5` tak ki values: array chalta hai. `10^9` tak ki values: hash map use karo, ya sort karo.
- **Pehle gino, baad me chuno.** Ginti wale pass ke dauraan liya gaya faisla baad ka scan palat sakta hai.
- **Tie ka niyam comparison me rehta hai**, container ke iteration order me nahi.
- **Minimum har asli value se upar shuru hota hai:** yahan `n + 1`, kyunki koi badge `n` se zyada baar nahi aata.
- **Sorting chhupi hui frequency table hai:** barabar values ke runs ki lambaai unki gintiyan hain.

Humne ise kaise test kiya:

- Brute force ne, jo har badge ko phir se ginta hai, har chhota test check kiya.
- `10^6` se upar, `10^9` tak ke badges wale logs bahut chhote counting array ko pakadte hain.
- Jin logs me kai kam dikhe badges tie karte hain aur unme sabse bada pehle dikhta hai, wo input order se tay hone wale tie ko pakadte hain.
- Jin logs me sabse bada badge akela sabse kam dikha hai, wo aakhri run bhoolne wale sorted loop ko pakadte hain.
- Jin logs me har badge same hai wo ginti `n` dete hain; jin me har badge alag hai wo ginti 1 dete hain.
- `10^5` scans ke logs speed check karte hain.

Aam galtiyan:

- `10^9` tak ke badge number se array index karna.
- Tie ko badge number ki jagah map ya input ke order se todna.
- `bestCount` ko 0 se shuru karna, to wo kabhi nahi badalta.
- Sorted version me aakhri run compare na karna.
- Ginti wale pass ke dauraan hi sabse kam dikha badge chun lena.
- Java me `Integer` objects ko `==` se compare karna.

Is chapter ki related problems: `same-sweets-two-boxes` (2 frequency tables value dar value compare hoti hain), `one-swap-to-sorted-shelf` (sorted copy mukhya tool ki tarah) aur `matching-letter-tiles-pairs` (map me signatures ginna).

Interview follow-ups:

- **Agar sabse chhoti ginti wala har badge badhte order me print karna ho?** Sabse chhoti ginti dhoondhne ke liye wahi 2 passes karo, phir teesra pass us ginti wale badges ikattha karta hai, aur us chhoti list ka sort unhe order me laata hai.
- **Agar log ek stream ho jo memory me rakhne ke liye bahut bada hai?** Sirf map rakho, list nahi. Uska size alag badges ki sankhya par nirbhar hai, scans ki sankhya par nahi.
- **Agar badges 1 se 1000 ki range me hote?** Tab saada array `cnt[1001]` hash map se aasaan aur tez hai, aur use 1 se upar chalna tie par apne aap chhota badge deta hai.
- **Agar har scan ke baad sabse kam dikha badge chahiye?** Gintiyan har waqt badalti hain, to tum `(count, badge)` se ordered structure rakhoge, jaise pairs ka `set`, aur har scan par use update karoge.
- **Agar koi aise inputs bheje jo tumhare hash map ko dheema karne ke liye bane hon?** C++ me random seed wala custom hash use kar sakte ho, ya sorting wale raaste par ja sakte ho, jiske koi bure inputs nahi hote.

**Revision card:** `10^9` tak ki values → hash map `value -> count`, 1 pass; phir `c < bestCount || (c == bestCount && b < best)` ke saath 1 walk, `bestCount` `n + 1` se shuru; O(n). Ya sort karke runs gino, aakhri run samet.

**Jab values index banne ke liye bahut badi hon, to ginti hash map ko karne do, aur tie comparison ko tay karne do, container ko nahi.**
