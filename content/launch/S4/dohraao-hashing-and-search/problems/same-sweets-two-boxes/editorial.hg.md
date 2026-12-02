## Samasya

**2 dabbe diye hain, A me `n` mithai codes aur B me `m` mithai codes (codes `10^9` tak, repeats ke saath). Tay karo ki kya har code dono dabbon me same baar aata hai. Agar haan to `YES` print karo; warna `NO` aur wo sabse chhota code jiski gintiyan alag hain.**

```
Input:
4 4
5 3 5 8
3 8 5 3

Output:
NO 3
```

Dabba A me code 5 do baar, code 3 ek baar aur code 8 ek baar hai. Dabba B me code 3 do baar, code 5 ek baar aur code 8 ek baar. Code 8 match karta hai. Codes 3 aur 5 nahi: 3 1 baar aata hai 2 ke saamne, aur 5 2 baar aata hai 1 ke saamne. 2 gadbad codes me chhota 3 hai, to hum `NO 3` print karte hain.

## Samasya samjho

Turant code par mat koodo. Pehle bilkul saaf kehte hain ki 2 dabbe kab "judwa" hain.

Dabba **codes ka ek thaila** hai: maayne ye rakhta hai ki usme har code ki kitni mithaiyan hain, ye nahi ki wo kis order me pack hui. To `5 3 5 8` aur `8 5 3 5` same dabba hain. Ganit wale aise thaile ko **multiset** kehte hain.

2 dabbe tab judwa hain jab **har code ki ginti dono me same ho**. Jo code 1 dabbe se gayab hai, uski wahan ginti 0 hai. To jo code sirf 1 dabbe me hai, wo hamesha dabbon ko alag bana deta hai.

Agar wo judwa nahi hain, to hume ek kaaran dikhana hai: **sabse chhota code** jiski 2 gintiyan alag hain. "Sabse chhota" ka matlab sabse chhota code number, wo code nahi jo input me pehle aata hai.

2 dabbon ke **size alag** ho sakte hain, `n ≠ m`. Tab wo kabhi judwa nahi ho sakte, kyunki A ki gintiyan jodkar `n` banti hain aur B ki gintiyan jodkar `m`. Par hume phir bhi sabse chhota gadbad code dhoondhna hai, to sirf alag size se kaam khatam nahi hota.

Program ka dhaancha, tareeka jaanne se pehle:

```
read A and B -> count every code in A and in B -> find codes whose counts differ -> print YES, or NO and the smallest
```

> **Note:** Jab problem kehti hai "order maayne nahi rakhta", to input asal me ek multiset hai. Multiset sambhaalne ke 2 standard tareeke hain: **ginti ki table** (hash map ya array) aur **sorting**, jo barabar values ko paas paas rakh deti hai. Dono is problem me aate hain.

### Input ke baare me sawaal

- Ek dabbe me kitni mithaiyan? **1 se `5 · 10^4` tak,** aur 2 dabbe alag ho sakte hain.
- Code kitna bada? **1 se `10^9` tak.** Array index banne ke liye bahut bada.
- Kya dabbe ke andar codes repeat ho sakte hain? **Haan.** Isiliye gintiyan maayne rakhti hain, sirf ye nahi ki kaun se codes aate hain.
- Kya dabbe sorted hain? **Nahi.**

### Output ke baare me sawaal

- Kya hamesha jawab hai? **Haan:** `YES`, ya ek code ke saath `NO`.
- Agar kai codes alag hain, to kaun sa? **Sabse chhota code number.**
- Kya print hone wala code 1 dabbe se gayab ho sakta hai? **Haan.** Teesre sample me code 12 sirf dabba B me hai.
- Kya kisi ginti ko 64 bits chahiye? **Nahi.** Gintiyan zyada se zyada `5 · 10^4` hain.

## Hal tak pahuncho

Ye checkpoint problem hai, to statement koi tool ka naam nahi leta. Clues padhte hain.

- **"utni hi baar"**: hum **har code ki ginti** compare karte hain. Ye **frequency table** hai, har dabbe ki ek, ya dono ke liye ek akeli table.
- **"`10^9` tak bada"**: table code se index hone wala array nahi ho sakti. Use **hash map** hona chahiye, jo sirf aane wale codes rakhta hai.
- **"dabbe ke andar mithaiyon ka order maayne nahi rakhta"**: ek aur ishaara ki **sorting** allowed hai. Dono dabbe sort karna har dabbe ko ek standard order me rakh deta hai, aur tab 2 judwa dabbe 2 bilkul same lists ban jaate hain.
- **"sabse chhota code"**: gadbad codes dhoondhne ke baad hum **minimum** lete hain. Hash map ka koi kaam ka order nahi, to hume sabko dekhna padega.

To clues 2 raaston ki taraf ishaara karte hain: **hash map me ginna**, ya **dono sort karke compare karna**. Cases haath se karte hain aur phir chunte hain.

**Example 1:** A = `5 3 5 8`, B = `3 8 5 3` → `NO 3`.

**Kyun ye example?** Dono dabbon me mithaiyon ki same **kisme** hain: 3, 5 aur 8. Sirf gintiyan alag hain. Jo solution sirf ye check karta hai ki kaun se codes aate hain, 2 sets se, wo kehta hai ki dabbe judwa hain.

**Example 2:** A = `1000000000 7 7 2 1000000000`, B = `7 1000000000 2 1000000000 7` → `YES`.

**Kyun ye example?** Dabbe alag order me judwa hain. Isme code `10^9` bhi hai, sabse bada allowed, to chhote size ka counting array toot jaata hai.

**Example 3:** A = `4 9 4`, B = `9 4 4 12` → `NO 12`.

**Kyun ye example?** Dabbon ke size alag hain, aur akela gadbad code, 12, sirf dabba B me hai. Sort karne ke baad A `4 4 9` hai aur B `4 4 9 12`: A bilkul B ki shuruaat se match karta hai. Jo solution sorted dabbon ko sirf chhoti lambai tak compare karta hai, use koi farak nahi milta aur wo galti se `YES` print karta hai.

Example 1 ko dono dabbon ki 1 table se haath se chalate hain. Idea: **A ki har mithai ke liye 1 jodo, B ki har mithai ke liye 1 ghatao.** End me ek code ki value (A me ginti) minus (B me ginti) hai, aur wo theek tab 0 hai jab gintiyan match karein.

Dabba A ke index 0 se shuru karo:

- A[1] = 5: `5 -> 1`.
- A[2] = 3: `5 -> 1, 3 -> 1`.
- A[3] = 5: `5 -> 2, 3 -> 1`.
- A[4] = 8: `5 -> 2, 3 -> 1, 8 -> 1`.

Ab dabba B, ghatate hue:

- B[1] = 3: `3 -> 0`.
- B[2] = 8: `8 -> 0`.
- B[3] = 5: `5 -> 1`.
- B[4] = 3: `3 -> -1`.

Table `5 -> 1, 3 -> -1, 8 -> 0` par khatam hoti hai. Jo codes 0 nahi hain wo 5 aur 3 hain. Sabse chhota 3 hai. Jawab `NO 3`.

Observations:

- **1 table kaafi hai.** A ke liye `+1` aur B ke liye `-1` dono gintiyon ko har code ke 1 number me rakhta hai.
- **-1 value aur 1 value dono "gadbad" hain.** Sign sirf batata hai ki kis dabbe me zyada hai; sawaal ko isse matlab nahi.
- **Sabse chhota gadbad code table me kahin bhi ho sakta hai,** to hume har entry dekhni padegi.
- **Alag size muft me sambhal jaate hain:** extra mithaiyan kisi value ko 0 se alag chhod deti hain.

### Brute force

Seedha tareeka har code ko dono dabbon me phir se ginta hai.

```
for every code v that is in A or in B, from small to large:
    ca = number of times v appears in A
    cb = number of times v appears in B
    if ca != cb: print NO v, stop
print YES
```

Codes ko badhte order me dekhne ka matlab hai ki mila pehla gadbad code sabse chhota hai, to ye wahin ruk sakta hai.

Ye sahi hai, par dheema. `d` alag codes ke saath ye dono dabbon par `d` baar chalta hai, lagbhag `(n + m) · d` steps. Jab har code alag ho, `d` `10^5` tak hai aur `n + m` `10^5` hai, to ye lagbhag **10^10 steps** hai, 1 second se bahut aage. Chhote tests par ye achha checker hai, aur yahi hamara `brute.py` hai.

> **Note:** "Har value ke liye use poori list me gino" `count()` ke andar ek doosra loop chhupata hai. Jab bhi tum usi data par loop ke andar ginti wali call dekho, poochho ki kya table ke saath 1 pass use badal sakta hai.

### Optimal

**Raasta 1: 1 hash map.**

1. Dabba A ki har mithai `x` ke liye `diff[x] += 1` karo.
2. Dabba B ki har mithai `y` ke liye `diff[y] -= 1` karo.
3. Map par chalo. `diff[v] ≠ 0` wale codes me sabse chhota `worst` me rakho.
4. Agar koi code gadbad nahi, to `YES` print karo; warna `NO worst` print karo.

**Ye sahi kyun hai?** Step 1 aur 2 ke baad, kisi bhi dabbe ke har code ke liye `diff[v]` (A me `v` ki ginti) minus (B me `v` ki ginti) ke barabar hai, aur jo codes kisi dabbe me nahi wo map me nahi hain aur unki gintiyan barabar hain, 0 aur 0. To gadbad codes theek wahi keys hain jinki value 0 nahi hai. Step 3 har key dekhta hai aur sabse chhoti gadbad key rakhta hai.

**Raasta 2: dono sort karo.** A aur B sort karo. 1 index `k` ke saath dono par saath chalo jab tak `a[k] == b[k]`. Pehli jagah par ruko jahan wo alag hain, ya jab 1 dabba khatam ho jaaye.

- Agar dono saath khatam hote hain, to dabbe sorted lists ki tarah barabar hain, to wo judwa hain: `YES`.
- Agar wo `k` par alag hain, to jawab `min(a[k], b[k])` hai. Kyun? `k` se pehle sab barabar hai, to us minimum se chhote har code ki saari copies dono dabbon me `k` se pehle hain, barabar gintiyon ke saath. Minimum ki khud us dabbe me 1 copy zyada hai jahan wo `k` par baitha hai.
- Agar sirf A khatam hota hai, to A ka har code match hua, aur `b[k]` wo code hai jo B me zyada hai. Kyunki B sorted hai, wo sabse chhota aisa code hai. Ulti taraf bhi yahi sach hai.

Raasta 2 ko Example 1 aur Example 3 par chalate hain. Example 1 sort hokar A = `3 5 5 8` aur B = `3 3 5 8` banta hai. `k = 0` par dono me 3 hai. `k = 1` par A me 5 hai aur B me 3, to hum rukte hain: jawab `min(5, 3) = 3` hai, wahi jo map ne diya. Example 3 sort hokar A = `4 4 9` aur B = `4 4 9 12` banta hai. Pehli 3 jagahein match karti hain, aur phir `k = 3` par A khatam ho jaata hai. Dabba B me abhi bhi `b[3] = 12` hai, to jawab 12 hai. Agar hum chhoti lambai par rukkar `YES` kehte, to ise chook jaate.

Hamara C solution raasta 2 use karta hai, kyunki C me built-in hash map nahi hai. Dono raaste tez hain.

Ab galat mod.

Pehla: "main har dabbe ke codes ek set me daalunga aur sets compare karunga." Example 3 par ye 12 bhi dhoondh leta hai. **Par ye galat jawab deta hai!** Example 1 par dono sets `{3, 5, 8}` hain, to program `YES` print karta hai. Set bhool jaata hai ki **kitni** copies hain, aur yahan copies hi poora sawaal hain. Seekh: **set jawab deta hai "kya wo hai?"; count map jawab deta hai "kitne?". Wo chuno jo sawaal se match kare.**

Doosra galat mod raasta 1 ke step 3 me hai: "map me 0 se alag value wali pehli key jawab hai." Python me `dict` keys ko usi order me chalata hai jisme wo pehli baar judi, to ye dabba A ka pehla gadbad code print karta hai, sabse chhota nahi. Example 1 me wo 5 hai, 3 nahi. C++ aur Java me hash map ka order predict bhi nahi kiya ja sakta. **Hamesha saari gadbad keys ka minimum lo.**

Teesra galat mod raasta 2 me hai: sorted dabbon ko `for k in 0 .. min(n, m) - 1` se compare karna aur agar koi jagah alag na ho to `YES` print karna. Ye us case ko nazarandaaz karta hai jahan 1 dabba lamba hai. Example 3 me loop `4 4 9` ko `4 4 9` se check karta hai aur `YES` print karta hai, jabki dabba B me abhi bhi ek 12 hai. Loop ke baad, agar `n ≠ m`, to jawab lambe dabbe ka agla code hai.

**C++: 1 `unordered_map`, phir sabse chhoti gadbad key.**

```cpp
unordered_map<int, int> diff;
diff.reserve(2 * (n + m));
for (int i = 0; i < n; i++) diff[a[i]]++;
for (int j = 0; j < m; j++) diff[b[j]]--;
int worst = -1;
for (auto& [v, d] : diff) {
    if (d != 0 && (worst == -1 || v < worst)) worst = v;
}
if (worst == -1) cout << "YES\n";
else cout << "NO " << worst << "\n";
```

`worst = -1` ka matlab "abhi tak koi gadbad code nahi". Codes kam se kam 1 hain, to -1 kabhi asli code nahi ho sakta.

**Java: wahi `HashMap.merge` ke saath.**

```java
HashMap<Integer, Integer> diff = new HashMap<>(2 * (n + m));
for (int i = 0; i < n; i++) diff.merge(a[i], 1, Integer::sum);
for (int j = 0; j < m; j++) diff.merge(b[j], -1, Integer::sum);
int worst = -1;
for (Map.Entry<Integer, Integer> e : diff.entrySet()) {
    int v = e.getKey(), d = e.getValue();
    if (d != 0 && (worst == -1 || v < worst)) worst = v;
}
if (worst == -1) System.out.println("YES");
else System.out.println("NO " + worst);
```

`merge(key, -1, Integer::sum)` nayi key ke liye bhi chalta hai: wo bas -1 rakh deta hai. `int v` aur `int d` me kholna `Integer` objects compare karne se bachata hai.

## Code likho

Submit karne se pehle sanity checks:

- Kya tum `n` aur `m` padhte ho, phir theek `n` codes aur phir theek `m` codes?
- Kya tum hash map se ginte ho (ya sort karte ho), `10^9` tak ke codes se index hone wale array se nahi?
- Kya tum **gintiyan** compare karte ho, sirf ye nahi ki kaun se codes aate hain?
- Kya tum saare dekhkar **sabse chhota** gadbad code lete ho?
- Sorted raaste me, kya tum wo case sambhaalte ho jahan 1 dabba pehle khatam ho jaata hai?
- Kya output bilkul `YES` hai, ya `NO`, ek space, aur code?

[[code-tabs]]

Python, C++, Java aur JavaScript programs `+1` aur `-1` ke saath 1 map use karte hain, phir sabse chhote gadbad code ke liye poora walk. C program dono dabbe `qsort` se sort karta hai aur upar bataye 3 endings ke saath dono par saath chalta hai. Java `In` reader se padhta hai, kyunki `Scanner` se `10^5` numbers dheeme honge.

## Jaancho aur seekho

Program ko Example 1 par chalate hain aur dekhte hain ki map dabba A ke liye upar aur dabba B ke liye neeche kaise jaata hai.

[[visual:twin-boxes-dry-run]]

Dabba A code 5 ko 2 tak aur codes 3 aur 8 ko 1 tak le jaata hai. Dabba B 3 ko -1 tak, 8 ko 0 tak aur 5 ko 1 tak le aata hai. Gadbad codes 3 aur 5 hain, sabse chhota 3 hai, aur program `NO 3` print karta hai.

**Time complexity:** raasta 1 ke liye average me O(n + m): har mithai par 1 map update, aur zyada se zyada `n + m` keys par 1 walk. Raasta 2 2 sorts ki wajah se O((n + m) log(n + m)) hai. `n + m = 10^5` ke liye dono brute force ke `10^10` steps ka chhota sa hissa hain.

**Space complexity:** map ke liye, ya 2 sorted arrays ke liye O(n + m).

Dilchasp observations:

- **"Order maayne nahi rakhta" ka matlab multiset.** Gintiyan compare karo, ya sorted copies compare karo.
- **1 signed table 2 tables ki jagah le leti hai.** `+1` aur `-1` theek wahan 0 chhodte hain jahan gintiyan match karti hain.
- **Jab copies maayne rakhti hain to set galat tool hai.**
- **Hash map ka koi order nahi;** sabse chhoti gadbad key ke liye poora walk chahiye.
- **Alag lambai "judwa nahi" prove karti hai par jawab nahi deti.** Hume phir bhi sabse chhota gadbad code chahiye.

Humne ise kaise test kiya:

- Brute force ne, jo har code ko phir se ginta hai, har chhota test check kiya.
- Mithaiyon ki same kismon par alag gintiyon wale dabbe set comparison ko pakadte hain.
- Jin dabbon me ek bada gadbad code dabba A me pehle aata hai, aur sabse chhota gadbad code baad me, wo "pehla mila farak" ko pakadte hain.
- Jin dabbon me chhota wala, sort ke baad, bade wale ki shuruaat se match karta hai, wo bhooli hui lambai check ko pakadte hain.
- `10^9` tak ke codes chhote counting array ko pakadte hain.
- Har ek `5 · 10^4` mithaiyon wale dabbe speed check karte hain.

Aam galtiyan:

- Gintiyon ki jagah codes ke sets compare karna.
- Sabse chhote ki jagah map ka dikhaya pehla gadbad code print karna.
- Sorted comparison ko chhoti lambai par rok dena.
- Code ke bina sirf `NO` print karna.
- `10^9` tak ke code se array index karna.

Is chapter ki related problems: `least-frequent-badge` (1 frequency table aur tie niyam ke saath minimum), `matching-letter-tiles-pairs` (words ko unke letters ki gintiyon se compare karna) aur `one-swap-to-sorted-shelf` (list ko uski sorted copy se compare karna).

Interview follow-ups:

- **Agar har gadbad code badhte order me print karna ho?** 0 se alag value wali saari keys ikattha karo, phir us list ko sort karo. Sorted raaste me rukne ki jagah 2 pointers se chalte raho.
- **Agar codes sirf 1 se 1000 tak hon?** 1001 gintiyon ka saada array aasaan aur tez hai, aur use upar ki taraf chalna sabse chhota gadbad code pehle dhoondh leta hai.
- **Agar dabba B ek stream ki tarah aaye aur tum use rakh na sako?** Dabba A se map banao, phir B ki har mithai aate hi ghatao. Memory sirf dabba A par nirbhar hai.
- **Agar sirf YES ya NO chahiye?** `n ≠ m` hone par jaldi ruk sakte ho. Warna wahi map chalta hai; ya 2 sorted lists ko `==` se compare karo.
- **Agar 2 dabbe tab judwa hon jab har code ki gintiyon me zyada se zyada 1 ka farak ho?** `diff[v] == 0` ki jagah `|diff[v]| ≤ 1` check karo, ab bhi 1 pass me.

**Revision card:** multiset ki barabari → 1 hash map, A ke liye `+1`, B ke liye `-1`; judwa tabhi jab har value 0 ho; warna poore walk se 0 se alag value wali sabse chhoti key; O(n + m). Ya dono sort karo aur pehle farak par ruko, `min(a[k], b[k])`, ya lambe dabbe ka agla code.

**Jab order maayne na rakhe, to gintiyan compare karo, jagahein nahi aur sets nahi: signed ginti 0 matlab "same", aur kuch bhi aur ek gawaah hai.**
