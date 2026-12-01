## Samasya

**Har order me size 1 ke `x` chhote snack packets hain, size 2 ke `y` bade snack packets hain, aur cartons hain jo zyaada se zyaada `c` ka kul size rakhte hain. Saare packets rakhne ke liye sabse kam cartons print karo.**

```
Input:
4
3 2 4
0 5 2
10 0 3
1 1 5

Output:
2
5
4
1
```

`3 2 4`: kul size 3 + 2 · 2 = 7 hai, to size 4 ka 1 carton kaafi nahi, aur 2 cartons chal jaate hain: ek me `2 + 2`, doosre me `1 + 1 + 1`. `0 5 2`: har carton theek 1 bada packet rakhta hai, to 5 cartons. `10 0 3`: 10 chhote packets, har carton me 3, to 4 cartons. `1 1 5`: sab kuch 1 carton me aa jaata hai.

## Samasya samjho

Apne shabdon me: Indore ki ek mithai ki dukaan shaadi ke liye namkeen pack karti hai. Chhote packets 1 unit jagah lete hain, bade packets 2 units, aur ek carton me `c` units hain. Packet ko aadha kaata nahi ja sakta ya 2 cartons me nahi rakha ja sakta. Hume cartons ki sabse chhoti ginti chahiye. Carton ke andar khaali jagah allowed hai, par jo bhi carton use hota hai wo ginta hai, lagbhag khaali wala bhi.

Jo phrases maayne rakhte hain:

- **"size 1" aur "size 2".** Sirf 2 sizes. Chhota packet kisi bhi khaali unit me fit hota hai. Bade packet ko ek hi carton me 2 khaali units chahiye.
- **"zyaada se zyaada `c`".** Carton ka bhara hona zaroori nahi. Par odd `c` wala carton sirf bade packets se kabhi poora nahi bhar sakta: `c = 5` 2 bade packets leta hai aur 1 unit khaali chhodta hai.
- **"`2 ≤ c`".** Har carton kam se kam 1 bada packet le sakta hai, to jawab hamesha hota hai.
- **"`x`, `y` 10^9 tak".** Kul size `x + 2y` 3 · 10^9 tak pahunch sakta hai. Ye `int` ki kshamata se zyaada hai, to C++ aur Java me hum 64-bit numbers use karte hain. 10^4 tak orders hain, aur har ek ke liye hum sirf kuch steps afford kar sakte hain.

**Statement me chhupa ishaara.** Sirf 2 packet sizes aur bahut badi ginti ke saath "sabse kam cartons" kehta hai: packets ek-ek karke rakhne ka time nahi, to jawab ek formula hona chahiye. Aisa formula dhoondhne ka tareeka hai har wo wajah dhoondhna jisse kam cartons kaam nahi kar sakte, yaani lower bounds, aur phir dikhana ki unme se sabse bada hamesha paaya ja sakta hai. Ye proof ke saath greedy hai. Khatra pehle lower bound ke baad ruk jaane me hai, kyunki wo har sample par fit hota hai.

> **Note:** "Sabse kam boxes" wali problem me wo saari wajahein jama karo jinse jawab aur chhota nahi ho sakta. Har wajah ek lower bound hai. Agar tum aisi packing bhi bana sako jo theek sabse bada bound use kare, to jawab mil gaya.

## Hal tak pahuncho

**Pehla sawaal:** kam cartons use karne se hume kya rokta hai? Pehla jawab jagah hai. `B` cartons me kul `B · c` units hain, aur packets ko `x + 2y` units chahiye. To `B · c ≥ x + 2y`, aur `B ≥ ceil((x + 2y) / c)`. Chalo dekhte hain ki kya akela ye bound jawab hai.

**Example 1:** `x = 3`, `y = 2`, `c = 4` → 2.

**Kyun ye example?** Ye pehla sample hai. Kul 7 hai, aur `ceil(7 / 4) = 2`. Kya 2 cartons kar sakte hain? Dono bade packets carton 1 me rakho: `2 + 2 = 4`, bhara. 3 chhote packets carton 2 me rakho: 4 me se 3 units. Haan. Yahan jagah wala bound hi jawab hai.

**Example 2:** `x = 10`, `y = 0`, `c = 3` → 4.

**Kyun ye example?** Sirf chhote packets. `ceil(10 / 3) = 4`, aur 4 cartons `3 + 3 + 3 + 1` rakhte hain. Sirf size 1 ke saath koi bhi khaali unit use ho sakti hai, to jagah wala bound hamesha paaya jaata hai.

**Example 3:** `x = 0`, `y = 3`, `c = 3` → 3.

**Kyun ye example?** Jagah wala bound kehta hai `ceil(6 / 3) = 2`. Par size 3 ka carton sirf 1 bada packet rakhta hai: 2 bade packets ko 4 units chahiye. To 3 bade packets ko 3 cartons chahiye, aur har ek 1 unit barbaad karta hai. Jagah wala bound yahan jawab **nahi** hai. Ye wahi case hai jo samples nahi dikhate.

**Example 4:** `x = 2`, `y = 3`, `c = 3` → 3.

**Kyun ye example?** Example 3 wale hi 3 bade packets, aur 2 chhote packets. Bade packets ke liye abhi bhi 3 cartons chahiye. Par barbaad hui 3 units chhote packets ke liye khaali hain: 2 chhote packets 2 khaali jagahon me chale jaate hain. To 3 cartons kaafi hain, aur chhote packets ke liye 4th carton nahi chahiye. Chhote packets ko wo chhed bharne chahiye jo bade packets chhodte hain.

**Example 5:** `x = 0`, `y = 5`, `c = 5` → 3.

**Kyun ye example?** Size 5 ka carton zyaada se zyaada 2 bade packets rakhta hai. 5 bade packets ko `ceil(5 / 2) = 3` cartons chahiye. Jagah wala bound sirf `ceil(10 / 5) = 2` kehta hai.

To ek doosri wajah bhi hai jisse kam cartons kaam nahi kar sakte. Ek carton zyaada se zyaada `floor(c / 2)` bade packets leta hai, kyunki har ek ko 2 units chahiye. To `B` cartons zyaada se zyaada `B · floor(c / 2)` bade packets lete hain, aur hume `B ≥ ceil(y / floor(c / 2))` chahiye.

Sirf bade packets wale kuch orders ke liye dono bounds ye rahe, taaki dikhe ki wo kab alag hote hain:

| `y` | `c` | space bound | big-packet bound | true answer |
|---|---|---|---|---|
| 4 | 4 | 2 | 2 | 2 |
| 3 | 3 | 2 | 3 | 3 |
| 5 | 5 | 2 | 3 | 3 |
| 7 | 7 | 2 | 3 | 3 |
| 6 | 2 | 6 | 6 | 6 |

Even `c` ke saath 2 bounds barabar hain. Odd `c` ke saath bade packets wala bound bada ho sakta hai.

**Lalchaane wala galat mod.** Jagah wala bound poori kahani lagta hai: "har carton ko upar tak bharo, sirf aakhri thoda khaali". Code `(x + 2y + c - 1) / c` 1 line ka hai, aur ye saare samples ka sahi jawab print karta hai. **Lekin ye galat jawab deta hai!** `x = 0`, `y = 3`, `c = 3` par ye 2 print karta hai, aur sahi jawab 3 hai. Greedy "har carton bhara hai" hamesha mumkin nahi: odd `c` aur kam chhote packets ke saath, bade packets se bhare cartons me ek chhed rehta hai jise kuch nahi bharta. Guess kabhi prove nahi hua tha; wo bas un examples par fit hua jo humne sanyog se try kiye.

### Brute force

Kisi bhi formula ko check karne ke liye hume ek saaf taur par sahi solution chahiye. Hum ek baar me 1 carton bharte hain. 1 carton koi bhi `i` chhote aur `j` bade packets rakh sakta hai jab `i + 2j ≤ c`. Ab tak ke cartons se jo saare pairs `(small packed, big packed)` mil sakte hain unka set rakhte hain, `x` ya `y` se zyaada kabhi nahi ginte. Cartons ki pehli ginti jo `(x, y)` tak pahunche wahi jawab hai.

```
reach = {(0, 0)}; boxes = 0
while (x, y) not in reach:
    boxes += 1
    reach = {(min(x, a + i), min(y, b + j))
             for (a, b) in reach for every (i, j) with i + 2j <= c}
answer boxes
```

Ye har carton ka har mumkin content try karta hai, to behtar packing chhoot nahi sakti. Par set me `(x + 1) · (y + 1)` pairs ho sakte hain, aur 10^9 tak ke `x`, `y` ke liye ye bekaar hai. Ise hum sirf 12 tak ki values ke liye chalate hain.

### Optimal

Jawab 2 lower bounds me se bada wala hai:

```
half = c / 2                      (integer division)
by_space = ceil((x + 2y) / c)
by_big = ceil(y / half)
answer = max(by_space, by_big)
```

**Proof, part 1: kam cartons kaam nahi kar sakte.** `B` cartons me koi bhi packing kul size ke liye jagah rakhti hai, to `B ≥ by_space`. Aur har carton zyaada se zyaada `half` bade packets rakhta hai, to `B ≥ by_big`. To `B ≥ max(by_space, by_big)`.

**Proof, part 2: `B = max(by_space, by_big)` cartons hamesha kaam karte hain.** Hum packing 2 steps me banate hain.

1. **Pehle bade packets.** Unhe `B` cartons me baari-baari rakho, har carton me zyaada se zyaada `half`. Ye chalta hai kyunki `B · half ≥ y`, kyunki `B ≥ by_big`.
2. **Phir chhote packets, kisi bhi khaali unit me.** Bachi khaali jagah `B · c - 2y` hai. Kyunki `B ≥ by_space`, hamare paas `B · c ≥ x + 2y` hai, to khaali jagah kam se kam `x` hai. Chhota packet kisi bhi akeli khaali unit me fit hota hai, to saare `x` chhote packets ko jagah milti hai.

Dono parts milkar dikhate hain ki `max(by_space, by_big)` theek sabse kam cartons ki ginti hai. Proof me order "pehle bade, baad me chhote" maayne rakhta hai: bade packets nakhre wale hain, kyunki unhe 1 carton me 2 units chahiye, jabki chhote packets kahin bhi ja sakte hain.

**Example 4 par construction.** `x = 2`, `y = 3`, `c = 3`, to `half = 1` aur `B = 3`. Step 1 har 3 carton me 1 bada packet rakhta hai: har carton ke ab 3 me se 2 units bhare hain. Step 2 ke paas 3 khaali units hain, har carton me 1, aur rakhne ko 2 chhote packets: wo cartons 1 aur 2 me jaate hain. Carton 3 me 1 khaali unit rehti hai. Kuch nahi bachta, aur humne theek `B` cartons use kiye.

**Examples check karo.** Example 3: `by_space = 2`, `by_big = ceil(3 / 1) = 3`, jawab 3. Example 4: `by_space = ceil(8 / 3) = 3`, `by_big = 3`, jawab 3. Example 5: `by_space = 2`, `by_big = ceil(5 / 2) = 3`, jawab 3. Example 1: `by_space = 2`, `by_big = ceil(2 / 2) = 1`, jawab 2.

**`by_big` kab jeetta hai?** Even `c` ke liye `half · 2 = c`, to `by_big = ceil(2y / c) ≤ by_space`: jagah wala bound hamesha jawab hai. Sirf odd `c` `by_big` ko bada bana sakta hai, aur sirf tab jab 1-unit chhed bharne ke liye kaafi chhote packets na hon. Isiliye even cartons wale random samples bug kabhi nahi dikhate.

**Simulate kyun nahi?** Ek natural program ek baar me 1 carton bharta hai: jitne bade packets fit hon, phir baaki me chhote packets, phir agla carton. Ye simulation asal me sahi hai, kyunki ye carton-dar-carton hamare construction ko follow karta hai. Par ye har carton par ek baar chalta hai, aur 1 order ka jawab 1500000000 cartons ho sakta hai. 10^4 orders ke saath ye bahut slow hai. Formula wahi number kuch operations me deta hai. Simulation chhote inputs par formula check karne ka achha tareeka hai, aur hamara brute force yahi zyaada dhyaan se karta hai.

**Floating point ke bina ceiling.** Positive poore numbers ke liye `ceil(p / q)` integer division ke saath `(p + q - 1) / q` hai. Kabhi `ceil((double)p / q)` use mat karo: 3 · 10^9 tak ke `p` ke saath `double` exact hai, par ye aadat 2^53 se upar ki 64-bit values par toot jaati hai.

> **Note:** Greedy tab tak sirf guess hai jab tak tum 2 baatein prove na karo: koi jawab chhota nahi ho sakta (lower bounds), aur tumhara construction us number tak pahunchta hai. Agar doosra hissa na likh sako, to uski jagah counterexample dhoondho.

**C++ details.** `x`, `y` aur `c` ko `long long` me padho. Tab `x + 2 * y + c - 1` 64 bits me nikalta hai; ye lagbhag 4 · 10^9 tak pahunchta hai, `int` ki limit 2147483647 se aage. Loop me bani 1 string se print karo.

**Java details.** 3 values aur dono bounds ke liye `long` use karo. `x = y = 10^9` ke saath `int x + 2 * y` ghoom kar negative number ban jaata hai. `BufferedReader` aur `StringTokenizer` se padho.

## Code likho

Type karne se pehle statement se ek checklist:

- Kya hum dono bounds ka maximum lete hain, sirf jagah wala bound nahi?
- Kya `half` integer division `c / 2` se nikla hai?
- Kya C++ aur Java me saare sums 64 bits me hain?
- Kya hum har line me 1 number, har order ki 1 line print karte hain?

[[code-tabs]]

Saare 5 versions 2 bounds ko integer ceiling division se nikaalte hain aur bada wala print karte hain. Unme se koi packets ek-ek karke nahi rakhta; proof batata hai ki formula exact hai.

## Jaancho aur seekho

Chalo code ko sample 1 par dekhte hain: orders `3 2 4`, `0 5 2`, `10 0 3` aur `1 1 5`.

[[visual:carton-bounds-dry-run]]

`3 2 4` ke liye jagah wala bound 2 hai aur bade packets wala bound 1: jawab 2. `0 5 2` ke liye dono bounds 5 hain. `10 0 3` ke liye jagah wala bound 4 hai aur bade packets wala bound 0: jawab 4. `1 1 5` ke liye dono bounds 1 hain. Saare 4 orders me jagah wala bound doosre jitna ya usse bada hai, aur theek isiliye sirf-jagah wala guess ye sample pass karta hai.

Pehle samples chalao. Phir haath se kuch orders check karo jo har galat idea ko todne ke liye chune gaye hain:

- `0 3 3`: odd `c` aur sirf bade packets. Jawab 3, sirf-jagah wala guess 2 kehta hai.
- `2 3 3`: chhote packets chhedon me fit hote hain. Jawab 3. Chhote aur bade packets ko alag cartons me pack karna 4 kehta hai.
- `1000000000 1000000000 2`: kul size 3 · 10^9 hai. Jawab 1500000000. `int` sum ghoom jaata hai.
- `1 0 1000000000`: giant carton me 1 chhota packet. Jawab 1.

Hidden tests me odd `c` aur bahut bade packets wale orders ki poori files bhi hain, aise banaye gaye ki bade packets wala bound jeete; aur 10^9 ke paas `x` aur `y` wale orders, taaki kul size 2^31 se aage jaaye. Har galat idea apne liye bane kam se kam 1 test se milta hai.

Phir stress test: bahut saare random orders par brute force vs hamara solution, `x` aur `y` 0 se 8 tak aur `c` 2 se 8 tak.

```
for i in $(seq 1 300); do
  echo "$i 20 small" | python3 gen.py > t.in
  python3 brute.py < t.in > a.out
  ./ref < t.in > b.out
  cmp -s a.out b.out || { echo "differ on seed $i"; cat t.in; break; }
done
```

Saare 300 rounds match hue. `./ref` ki jagah sirf-jagah wale program ke saath loop pehle round me ruk gaya: 20 random chhote orders me pehle se ek aisa tha jisme odd `c` aur itne bade packets the jitne chhote packets balance nahi kar sakte. Brute force ki asli keemat yahi hai: wo hamare greedy par bharosa nahi karta, bas har packing try karta hai.

> **Note:** Agar tumhara formula samples pass kare, phir bhi poocho: "kaunsa input mere formula ko bahut chhota bana dega?" Phir wo input haath se banao, ya chhote inputs par brute force ko use dhoondhne do.

**Time complexity:** har order par O(1), kul O(t).

**Space complexity:** O(1).

Dilchasp baatein:

- **2 lower bounds, 1 jawab.** Sabse kam cartons "kaafi jagah" aur "bade packets ke liye kaafi slots" ka maximum hai.
- **Nakhre wale items pehle.** Bade packets ko saath me 2 units chahiye; chhote kahin bhi fit hote hain. Nakhre walon ko pehle rakhna hi construction ko kaam karwata hai.
- **Even `c` problem ko chhupa deta hai.** Even carton size ke saath jagah wala bound hamesha jawab hai, to bug bahut tests me bach sakta hai.

Aam galtiyan:

- Sirf `ceil((x + 2y) / c)` print karna.
- Chhote aur bade packets ko alag cartons me pack karna, jo chhed barbaad karta hai.
- `x + 2y` ko 32-bit `int` me nikaalna.
- Integer ceiling division ki jagah `c / 2.0` ya doubles ke saath `ceil` use karna.

**Ye problem jo jaal sikhata hai: bina proof ka greedy jo samples par fit ho.** "Har carton poora bharo" natural greedy hai, aur 3 samples usse sahmat hain. Par ye hamesha mumkin nahi, aur `0 3 3` ye dikhata hai: 2 cartons me 6 units hain, phir bhi har carton me sirf 1 bada packet fit hota hai. Har submit se pehle likho ki tumhara greedy kyun haraaya nahi ja sakta (lower bounds) aur wo kaise paaya jaata hai (construction); agar 2 me se 1 gaayab hai, to chhote inputs ko brute force ke against tab tak try karo jab tak wo case na mile jo wo chhodta hai.

Related problems: is chapter ka `any-valid-split` bhi ek greedy par tika hai jo bharosa karne se pehle prove kiya jaata hai, aur S3 ka pehle wala `greedy-coin-gifts` ek greedy hai jo sirf ek chhote exchange proof ki wajah se sahi hai.

Interview follow-ups:

- **Agar size 3 ke packets bhi hon?** Tab size 3 aur 2 ke bade packets carton me jagah ke liye ladte hain, aur bounds akele kaafi nahi rehte; pehle size-3 packets rakho, phir size 2, phir size 1, aur formula par bharosa karne se pehle chhote cases brute force se check karo.
- **Agar `c = 1` allowed hota?** Tab bada packet kisi carton me fit nahi hota. Jawab `y > 0` par `-1` (impossible) hota, aur `y = 0` par seedha `x`. Hamara formula `half = 0` se divide karta, isiliye statement `c = 2` se shuru hota hai; apni problems me hamesha check karo ki formula sabse chhoti allowed value par kya karta hai.
- **Agar har carton poora bhara hona chahiye?** Tab kul `x + 2y` `c` ka multiple hona chahiye, aur odd `c` ke saath har carton ko kam se kam 1 chhota packet chahiye. Jawab feasibility check plus formula ban jaata hai.
- **Agar har carton ka content print karna ho?** Construction follow karo: bade packets baari-baari baanto, har carton me zyaada se zyaada `half`, phir chhote packets khaali units me daalo. Ye `B` cartons ke liye O(B) me chalta hai, jo sirf tab practical hai jab jawab chhota ho.

**Har lower bound dhoondho, sabse bada lo, aur prove karo ki ek packing us tak pahunchti hai: jo greedy sirf samples par fit ho wo abhi bhi guess hai.**
