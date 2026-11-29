## Samasya

**`n` colour codes ki ek row di gayi hai. Barabar padosiyon ke har block ko 1 colour me sametkar, block colours 1 line me aur block lambaiyan agli line me print karo.**

```
Input:
10
4 4 4 7 7 1 4 4 9 9

Output:
4 7 1 4 9
3 2 1 2 2
```

Row colour 4 ke 3 stitches se shuru hoti hai, to pehla block colour 4 hai, lambai 3. Phir colour 7 ke 2, phir colour 1 ka 1. Phir colour 4 wapas aata hai: wo pehle block ke bagal me nahi hai, to wo lambai 2 ka naya block hai. Aakhir me colour 9 ke 2 stitches aate hain.

## Samasya samjho

Row likhne ke is tareeke ko **run-length encoding** kehte hain. Ye data chhota karne ke sabse purane tareekon me se ek hai: "4 4 4" ki jagah likho "4, 3 baar". Fax machines aur kuch image formats ise use karte hain. Idea aasaan hai, par 2 chhoti baatein tay karti hain ki jawab sahi hai ya nahi.

> **Note:** Interview me poochho: "Sirf padosi repeats judte hain, ya har repeat?" Yahan sirf padosi judte hain. Jo colour baad me wapas aata hai wo naya block shuru karta hai. Bahut se galat jawab in 2 ko mila dene se aate hain.

Statement ko tod kar dekho:

- **Block barabar padosiyon ka sabse lamba hissa hai.** Wo wahan shuru hota hai jahan colour badalta hai aur agle badlaav se theek pehle khatam hota hai.
- **Har stitch theek 1 block me hai.** To block lambaiyon ka jod `n` hai.
- **Colour wapas aa sakta hai.** Har baar jab wo kisi alag colour ke baad wapas aata hai, wo naya block hai.
- **Hum 2 lines print karte hain.** Pehle saare block colours, phir saari block lambaiyan, usi order me.

Hal pata nahi, par dhaancha pata hai:

```
blocks = empty list of (colour, length)
for each stitch, left to right:
    grow the last block, or start a new one
print the colours, then the lengths
```

### Input ke sawaal

- Kitne stitches? **1 se 2 · 10^5 tak.**
- Kaunse colours? **1 se 99 tak.** Chhote numbers, par tareeke ke liye isse farak nahi padta.
- Kya poori row 1 colour ki ho sakti hai? **Haan.** Tab lambai `n` ka 1 block hai.

### Output ke sawaal

- Har line me kitne numbers? **Blocks ki ginti, dono lines par same.** Ye kam se kam 1 aur zyada se zyada `n` hai.
- Kya jawab unique hai? **Haan.** Blocks wahan se tay hote hain jahan colour badalta hai.
- Output kitna lamba ho sakta hai? **Har line me 2 · 10^5 tak numbers,** jab koi 2 padosi colour share na karein. Hum har line 1 string me banate hain.

Blocks rakhne hi kyun hain? Output format ki wajah se. Saare colours pehle aate hain, line 1 par, aur saari lambaiyan baad me, line 2 par. Jab tak har colour print na ho jaaye, hum pehli lambai print nahi kar sakte. To walk khatam hone tak humein har block sambhalna padta hai, aur tabhi 2 lines print karni hain.

To kaam ek akeli walk hai jiske saath ek chhoti list chalti hai. Sawaal ye hai ki us list ko kaise rakhein taaki har kadam O(1) ho aur koi block na khoye.

## Hal tak pahuncho

Chalo kuch rows haath se encode karte hain.

**Example 1:** `4 4 4 7 7 1 4 4 9 9` → colours `4 7 1 4 9`, lambaiyan `3 2 1 2 2`.

**Kyun ye example?** Colour 4 2 blocks me aata hai, beech me doosre colours ke saath. Jo hal saare 4 ko 1 block me mila deta hai wo yahan fail hota hai. Ye lambai 2 ke block par khatam bhi hota hai, to jo hal aakhri block kho deta hai wo bhi fail hota hai.

**Example 2:** `6 6 6 6 6` → colours `6`, lambaiyan `5`.

**Kyun ye example?** Poori row 1 block hai. Colour kabhi nahi badalta, ek baar bhi nahi. Jo hal block sirf colour badalne par save karta hai wo yahan kuch bhi save nahi karta.

**Example 3:** `1 2 1 2 1 2` → colours `1 2 1 2 1 2`, lambaiyan `1 1 1 1 1 1`.

**Kyun ye example?** Har stitch apna block hai. Output jitna lamba ho sakta hai utna hai, aur pehli line khud row hai. Ye wo case bhi hai jahan "saare repeats hatao" 6 blocks ki jagah `1 2` deta hai.

Har baar haath se humne kya kiya? Hum left se right chale aur 1 cheez par nazar rakhi: wo block jo hum bana rahe the. Har naye stitch ke liye humne 1 sawaal poocha: **kya ye us block ke colour ka hai?** Agar haan, block 1 lamba ho gaya. Agar nahi, humne block band kiya aur lambai 1 ke saath naya shuru kiya.

Observations:

- Sirf **aakhri** block abhi badh sakta hai. Usse pehle ka har block hamesha ke liye poora ho chuka hai.
- Har stitch 2 me se theek 1 kaam karta hai: aakhri block badhata hai, ya naya shuru karta hai.
- To blocks ki list sirf apne end par badalti hai: aakhri item bada hota hai, ya uske baad naya item judta hai.

Yahi aakhri point container chun deta hai: kuch aisa jo apne end par tez ho.

### Brute force

Sabse seedha code har block ki shuruat par khada hota hai aur colour badalne tak right chalta hai:

```
i = 0
while i < n:
    j = i
    while j < n and row[j] == row[i]:
        j += 1
    write colour row[i] with length j - i
    i = j          # jump to the first stitch of the next block
```

Ye sahi hai. Andar ka loop dhoondhta hai ki block kahan khatam hota hai, `j − i` uski lambai hai, aur `i = j` agle block par koodta hai. Ye dheema bhi nahi: `i` har block ke upar se koodta hai, aur `j` sirf aage badhta hai, to kul kaam O(n) hai.

To isme galat kya hai? Kuch nahi, par isme 2 loops hain aur 2 jagah jahan chhoti si chook ise tod deti hai. `i = j` ki jagah `i++` likho aur wahi block uske doosre stitch se phir report hota hai. `j < n` check bhool jao aur andar ka loop aakhri block par row ke end ke aage padhta hai. Neeche wale 1-loop version me sirf 1 index aur 2 chhote cases hain. Isiliye hum use pasand karte hain, aur wahi version is chapter ke container me fit hota hai.

> **Note:** Yahan "brute force" ka matlab dheema nahi. Iska matlab hai samasya jo kehti hai use kehne ka sabse seedha tareeka. Hum ise chhote tests par doosra hal jaanchne ke liye use karte hain, to koi bhi farak bug ki taraf ishaara karta hai.

### Optimal

Hum blocks ko pairs `(colour, lambai)` ki list me rakhte hain. Har stitch ke liye hum sirf aakhri pair dekhte hain.

**C++: `pair`s ka `vector`.**

```cpp
vector<pair<int, int>> runs;               // (colour, length)
for (int i = 0; i < n; i++) {
    int v = row[i];
    if (!runs.empty() && runs.back().first == v)
        runs.back().second++;              // same colour: the last block grows
    else
        runs.push_back({v, 1});            // new colour: a new block of length 1
}
```

`runs.back()` aakhri pair ka reference hai, to `runs.back().second++` vector ke andar wala pair badalta hai, copy nahi. `push_back` end par naya pair amortised O(1) me jodta hai. Dono operations sirf vector ke end ko chhoote hain, jo theek wahi jagah hai jahan vector tez hai.

`!runs.empty()` check pehle aata hai, aur ye zaroori hai. Pehle stitch par vector khaali hai, aur khaali vector par `back()` undefined behaviour hai: wo aisi memory padhta hai jo pair hai hi nahi. Kyunki `&&` pehle false hisse par ruk jaata hai, `back()` khaali vector par kabhi call nahi hota.

**Java: `int[2]` ki `ArrayList`.**

```java
ArrayList<int[]> runs = new ArrayList<>();
for (int i = 0; i < n; i++) {
    int v = row[i];
    if (!runs.isEmpty() && runs.get(runs.size() - 1)[0] == v)
        runs.get(runs.size() - 1)[1]++;
    else
        runs.add(new int[] {v, 1});
}
```

Java me pair nahi hai, aur yahan `record` sabse achha fit nahi hai. Record ke fields final hote hain: ek baar `new Run(4, 1)` banaya, to uski lambai hamesha 1 rahegi. Use badhane ke liye tumhe naya record banakar `runs.set(last, new Run(v, old.length() + 1))` se jagah par rakhna padega, har stitch ke liye ek naya object. 2-slot `int[]` apni jagah par badla ja sakta hai, to bas `[1]++` chahiye. `get(size() − 1)` aakhri item O(1) me hai, aur `add` amortised O(1) me jodta hai, bilkul C++ version ki tarah.

Chalo Example 1 kadam dar kadam jaanchte hain. 4: list khaali hai, to (4, 1) jodo. 4: same, (4, 2). 4: same, (4, 3). 7: alag, (7, 1) jodo. 7: (7, 2). 1: (1, 1) jodo. 4: aakhri pair (1, 1) hai, alag, to (4, 1) jodo. 4: (4, 2). 9: (9, 1) jodo. 9: (9, 2). List hai (4, 3), (7, 2), (1, 1), (4, 2), (9, 2). Colours `4 7 1 4 9` hain, aur lambaiyan `3 2 1 2 2`.

Saatven stitch wala kadam dekho. Colour 4 pehle dekha ja chuka tha, par humne use sirf **aakhri** block se compare kiya, jiska colour 1 tha. "Sirf padosi" ka matlab bilkul yahi hai.

Ab lalchane wala galat mod. Kuch log "repeats samet do" padhkar duplicates hatane ke baare me sochte hain, jaise `set` ya "seen" array se:

```
for each stitch v:
    if v not seen: remember v in order, seen[v] = true
    total[v] += 1
print the remembered colours and their totals
```

**Lekin ye galat jawab deta hai!** Example 1 me ye `4 7 1 9` ke saath `5 2 1 2` print karta hai. Colour 4 ke 2 blocks lambai 5 ke 1 block me mil gaye, bhale hi unke beech ek 7 aur ek 1 khade hain. Samasya ne padosiyon ke baare me poocha tha. "Seen" array har mila hua colour yaad rakhta hai, jo alag sawaal hai. Example 3 me galti aur badi hai: 6 blocks 2 ban jaate hain.

Doosra jaal zyada chupchaap hai. Bahut log ban rahe block ko 2 variables, `cur` aur `count`, me rakhte hain aur use list me tabhi save karte hain jab alag colour aaye:

```cpp
if (v == cur) count++;
else {
    if (count > 0) runs.push_back({cur, count});   // save the finished block
    cur = v; count = 1;
}
```

Har block tab save hota hai jab agla block shuru hota hai. Par aakhri block ka koi agla block nahi hai. Loop khatam hone par wo abhi bhi `cur` aur `count` me baitha hai, aur kabhi likha nahi jaata. Example 1 me ye `4 7 1 4` aur `3 2 1 2` print karta hai: 9 gayab hain. Example 2 me ye 2 khaali lines print karta hai. Aam fix loop ke baad 1 extra `push_back` hai. Hamara version is samasya se poori tarah bachta hai: ban raha block shuru hote hi list me, uske aakhri pair ke roop me, rehta hai.

> **Note:** Jab bhi tum ek group "agla group shuru hone par" save karo, poochho: aakhri group kaun save karega? Ya to loop ke baad save jodo, ya khule group ko shuru se container ke andar rakho, jaise hum yahan karte hain.

`deque` ya linked list kyun nahi? Deque dono ends par tez hai, par hum hamesha sirf 1 end use karte hain, to wo kuch extra nahi deta aur vector se thoda dheema hai. Linked list har block ke liye 1 node object banayegi aur unhe memory me idhar udhar bikhra degi. Vector saare pairs 1 block me rakhta hai, aur aakhir me unhe print karna left se right 1 tez walk hai.

**Memory.** `vector<pair<int, int>>` har pair ko 8 bytes me rakhta hai, 1 block me ek ke bagal ek. `ArrayList<int[]>` har block ke liye 1 reference rakhti hai, aur har `int[2]` heap par lagbhag 24 bytes ka chhota object hai. Zyada se zyada 2 · 10^5 blocks ke saath dono bas kuch megabytes lete hain. Agar memory tang hoti, to 2 seedhe `int` arrays, 1 colours ke liye aur 1 lambaiyon ke liye, sabse chhoti choice hoti, aur C reference yahi karta hai.

**Print karna.** Aakhir me hum har line ke liye list par ek baar chalte hain. C++ me structured binding wala for-each loop dono fields ko naam deta hai: `for (const auto& [value, count] : runs)`. `&` ka matlab hai koi pair copy nahi hota. Java me `for (int[] run : runs)` har `int[2]` baari baari deta hai, aur `run[0]` aur `run[1]` uska colour aur lambai hain. Har loop ek string me jodta hai, aur 2 strings ek baar print hoti hain.

## Code likho

Code likhne se pehle ye points jaancho:

- Kya aakhri item padhne se pehle list **khaali** hone ka check hai?
- Kya tum naye colour ko **sirf aakhri block** se compare karte ho, purane blocks se kabhi nahi?
- Kya naya colour lambai **1** ka block shuru karta hai, 0 ka nahi?
- Loop ke baad kya aakhri block list me hai? Pairs ki list wale tareeke me wo hamesha hota hai.
- Kya tum 2 lines print karte ho, pehle colours, phir lambaiyan, barabar numbers ke saath?

[[code-tabs]]

C++ aur Java ka code line by line milta hai: 1 loop, aakhri block ka 1 check, badhao ya jodo. Dono input haath se padhte hain, kyunki 2 · 10^5 tak numbers aate hain, aur dono har output line 1 string me banate hain. C 2 parallel arrays, `val` aur `cnt`, aur ek block counter `r` rakhta hai; aakhri block `val[r − 1]` hai. JavaScript aur Python 2-item lists ki list rakhte hain, to aakhri block ki lambai `runs[runs.length − 1][1]++` ya `runs[-1][1] += 1` se apni jagah par badli ja sakti hai.

## Jaancho aur seekho

Chalo Python reference ko row `2 2 5 5 5 2` par chalate hain. Blocks ki list dekho: ya to uska aakhri pair badhta hai, ya naya pair aata hai.

[[visual:knitting-dry-run]]

Pehla 2 block 1 shuru karta hai. Doosra 2 use lambai 2 tak badhata hai. 5 block 2 shuru karta hai, aur agle 2 paanch use lambai 3 tak badhate hain. Aakhri 2 sirf aakhri block, colour 5, se compare hota hai, to wo lambai 1 ke saath block 3 shuru karta hai, bhale hi colour 2 block 1 me pehle hi use ho chuka tha. Output `2 5 2` aur `2 3 1` hai.

Isi row par 2-variable version se milao. Wo pehla 5 aane par (2, 2) save karega aur aakhri 2 aane par (5, 3). Phir loop (2, 1) ke `cur` aur `count` me rehte hue khatam hota hai, aur output `2 5` aur `2 3` hoga. Lambaiyon ka jod 5 hai, 6 nahi, aur wo gayab 1 hi khoya hua block hai.

**Time complexity:** O(n). Har stitch 1 comparison aur list ke end par 1 badlaav karta hai, dono O(1).

**Space complexity:** `r` blocks ke liye O(r), zyada se zyada O(n), plus output.

Dilchasp observations:

- **Khula block list me rehta hai.** Wo 1 choice "khoya aakhri block" bug ko hamesha ke liye hata deti hai.
- **Sirf end par use hone wala vector sahi tool hai.** Hum kabhi beech me insert nahi karte, na purane blocks dekhte hain.
- **Lambaiyon ka jod n hai.** Ye free ki jaanch hai: agar jod na mile, to koi block kho gaya ya do baar gina gaya.

Humne kaise test kiya:

- Brute force, jo har block ko doosre loop se chalta hai, ne har chhota test jaancha. Sirf 3 colours ke saath colours aksar wapas aate hain.
- Edge tests jahan pehle ya aakhri block ki lambai 1 hai, jahan colour end par wapas aata hai, aur jahan poori row 1 block hai.
- Baari baari colours wale 2 · 10^5 stitches ka bada test, sabse lamba sambhav output. Ek aur me 1 lamba block doosra aadha bharta hai, to aakhri block khona aadhi row khona hai.

Aam galtiyan:

- Sirf padosiyon ki jagah saare barabar colours milana.
- Aakhri block kho dena.
- Khaali list par `back()` ya `get(size() − 1)` call karna.
- Naya block lambai 0 se shuru karna.

Is chapter ki related samasyayein: `drop-the-negatives` (ek aur akeli walk jo apne end par nayi list banati hai) aur `erase-while-walking` (jahan walk ke dauraan container badalne me iterators ka dhyaan chahiye).

Interview follow-ups:

- **Agar sirf pehli line chahiye?** C++ me iske liye library call hai: `std::unique(row.begin(), row.end())` barabar padosiyon ke har block ka pehla item aage le aata hai aur naye end ka iterator lautata hai. Phir `row.erase(newEnd, row.end())` baaki hata deta hai. Ye lambaiyan nahi deta, isiliye humne apna loop likha.
- **Agar 2 lines ko wapas row me badalna ho?** Har block ke liye uska colour `length` baar jodo. Kul kaam row ka size hai, O(n).
- **Agar format 1 block per line, `colour length`, hota?** Tab humein list ki zaroorat hi nahi hoti. Sirf khula block 2 variables me rakho, colour badalne par use print karo, aur aakhri wala loop ke baad print karo. Ye O(1) extra memory hai, par ab "aakhri block kaun save karega?" sawaal wapas aa gaya, aur jawab haath se likhna padega.
- **Agar humein sabse lamba block chahiye?** List banane ke baad lambaiyon par 1 pass sabse bada dhoondh leta hai. Ya banate waqt hi sabse achhi lambai rakho, aur extra pass chhod do.
- **Agar row ek shabd ho, jaise "aaabcc"?** Wahi loop characters par chalta hai aur `a3b1c2` deta hai. Ye chhota roop tabhi chhota hai jab blocks lambe hon, isiliye run-length encoding 1 colour ke bade hisson wali tasveeron ke liye theek hai.

**Revision card:** pairs (colour, lambai) ka vector; har item: `back().first` jaisa → `back().second++`, warna `push_back({v, 1})`; pehle khaali check karo; O(n). Sirf padosi, aur khule block ko list me rakho taaki aakhri kabhi na khoye.

**Container ko wo block sambhalne do jo tum abhi bana rahe ho. Tab har block, aakhri samet, walk khatam hone par pehle se list me hota hai.**
