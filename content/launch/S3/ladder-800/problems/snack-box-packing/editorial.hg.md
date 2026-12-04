## Samasya

**Har order me size 1 ke `x` chhote snack packets hain, size 2 ke `y` bade snack packets hain, aur cartons hain jo kul size zyaada se zyaada `c` tak rakh sakte hain. Saare packets rakhne ke liye sabse kam cartons print karo.**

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

`3 2 4`: kul size 3 + 2 · 2 = 7 hai, to size 4 ka 1 carton kaafi nahi hai, aur 2 cartons chal jaate hain: ek me `2 + 2`, doosre me `1 + 1 + 1`. `0 5 2`: har carton me theek 1 bada packet aata hai, to 5 cartons. `10 0 3`: 10 chhote packets, har carton me 3, to 4 cartons. `1 1 5`: sab kuch 1 carton me aa jaata hai.

## Samasya samjho

Chalo jaldi se hal par mat koodo. Pehle ek chhote system se samasya ko samjhte hain, kyunki abhi shaanti se padhna baad ke galat jawab se bacha leta hai.

> **Note:** Interview me code likhne se pehle apne sawaal poochho. Contest me statement hi tumhara interviewer hai, to use do baar padho aur apne sawaalon ke jawab kaagaz par likh lo. 10 second ka ek sawaal 30 minute bacha sakta hai.

Apne shabdon me: Indore ki ek mithai ki dukaan shaadi ke liye namkeen pack karti hai. Chhote packets 1 unit jagah lete hain aur bade packets 2 units. Ek carton me `c` units ki jagah hai. Packet ko aadha kaata nahi ja sakta, aur wo 2 cartons me nahi baith sakta. Carton ke andar khaali jagah chalti hai, par jo bhi carton hum use karte hain wo paise leta hai, lagbhag khaali carton bhi. Hume cartons ki sabse chhoti ginti chahiye.

Chalo statement ko hisson me todte hain aur har hissa dekhte hain.

- **"Small packets of size 1" aur "big packets of size 2".** Sirf 2 sizes hain. Chhota packet kisi bhi khaali unit me fit ho jaata hai. Bade packet ko ek hi carton me 2 khaali units chahiye. Ye fark aage bahut maayne rakhega.
- **"At most `c`".** Carton ka bhara hona zaroori nahi. Par odd `c` dekho: size 5 ka carton 2 bade packets leta hai aur 1 unit khaali rehti hai, jab tak koi chhota packet use na bhare.
- **"Fewest cartons".** Ye minimum hai. Minimum ke liye aam taur par 2 cheezein chahiye: ek wajah ki jawab isse chhota kyun nahi ho sakta, aur wahan tak pahunchne ka ek tareeka.
- **"`t` orders".** Har order ek alag chhoti samasya hai. 1 order ka jawab doosre order ka jawab nahi badalta.
- **"Print `t` lines".** Output me har order ka 1 number hota hai, input ke hi kram me.

Jo function hum likhenge wo aisa dikhta hai:

```
function fewestCartons(x, y, c) { return boxes }
```

Hal abhi nahi pata. Par input (har order me 3 numbers), output (1 number) pata hai, aur ye bhi ki sizes bade hain, to hal ek chhota formula ya bahut tez loop hona chahiye.

### Input ke baare me sawaal

**Kya orders ki ginti `t` 0 ho sakti hai?** Nahi. `1 ≤ t ≤ 10^4`. Kam se kam 1 order hamesha hai, aur zyaada se zyaada 10,000.

**Kya `x` 0 ho sakta hai?** Haan. Order me sirf bade packets ho sakte hain, jaise `0 5 2`.

**Kya `y` 0 ho sakta hai?** Haan. Order me sirf chhote packets ho sakte hain, jaise `10 0 3`.

**Kya `x` aur `y` dono 0 ho sakte hain?** Nahi. Constraints kehte hain `x + y ≥ 1`, to har order me kam se kam 1 packet hai. Isiliye koi jawab 0 nahi hota.

**`x` aur `y` kitne bade ho sakte hain?** Har ek 10^9 tak.

**`c` kitna bada ho sakta hai?** 2 se 10^9 tak.

**Kya `c` 1 ho sakta hai?** Nahi. Sabse chhota carton 2 ka hai, to har carton kam se kam 1 bada packet rakhta hai. Ye zaroori hai: iska matlab bada packet hamesha pack ho sakta hai, to jawab hamesha maujood hai.

**`c` even hai ya odd?** Dono ho sakte hain. Ye sawaal yaad rakho. Achha problem setter minimum 2 bina wajah nahi rakhta, aur odd carton even carton se alag chalta hai.

**Kya kul size overflow kar sakta hai?** Haan. Kul size `x + 2y` hai, aur wo 10^9 + 2 · 10^9 = 3 · 10^9 ho sakta hai. 32-bit `int` zyaada se zyaada 2147483647 rakhta hai, yaani lagbhag 2.1 · 10^9. To 3 · 10^9 usme nahi aata.

> **Note:** Ye sawaal chhote lagte hain, par zaroori hain. Ek jawab badla to hal badal jaata hai. Jaise, agar `c` 1 ho sakta, to bada packet kahin fit nahi hota aur "koi jawab nahi" mumkin hota. Har number ka minimum bhi padho, sirf maximum nahi.

### Output ke baare me sawaal

**Output kaisa dikhta hai?** 1 poora number per order, 1 per line.

**Sabse chhota jawab kya hai?** 1, kyunki har order me kam se kam 1 packet hai.

**Sabse bada jawab kya hai?** Agar `c = 2` aur `x = y = 10^9`, to har carton 2 units rakhta hai. Kul size 3 · 10^9 hai, to 1.5 · 10^9 cartons chahiye. Ye number akela `int` me aa jaata hai, par raste ke sums nahi aate, isliye hum har jagah 64-bit numbers use karte hain.

**Kya jawab unique hai?** Cartons ki ginti unique hai. Unhe bharne ka tareeka alag ho sakta hai, par hum sirf ginti print karte hain.

**Kya jawab hamesha hota hai?** Haan, kyunki `c ≥ 2`. 1 packet per carton bhi ek valid packing hai, to jawab zyaada se zyaada `x + y` hai.

Ab hume basic samajh mil gayi. Chalo hal par chalte hain.

> **Note:** Agar aage tumhara solution fail ho, to pehle is hisse par wapas aao. Zyaadatar wrong answers input ki range galat padhne se aate hain, algorithm galat hone se nahi. Apna system theek karo, sirf code nahi.

## Hal tak pahuncho

Hum formula ka andaaza nahi lagayenge. Chhote orders try karenge, pattern dhoondhenge, aur har idea ko unpar test karenge.

**Pehla sawaal:** kam cartons use karne se hume kya rokta hai? Pehla jawab jagah hai. `B` cartons me kul `B · c` units hain, aur packets ko `x + 2y` units chahiye. To `B · c ≥ x + 2y`, jisse `B ≥ ceil((x + 2y) / c)`. Chalo dekhte hain ki kya akela ye bound jawab hai. Hum 6 examples try karte hain, aasaan se mushkil tak.

**Example 1:** `x = 3`, `y = 2`, `c = 4`. Jawab 2 hai.

**Kyun ye example?** Ye pehla sample hai, to shuru karne ki achhi jagah hai. Kul size 3 + 4 = 7 hai. Ek carton 4 rakhta hai, to kam se kam `ceil(7 / 4) = 2` chahiye. Kya 2 cartons kar sakte hain? Dono bade packets carton 1 me rakho: `2 + 2 = 4`, bhara. 3 chhote packets carton 2 me rakho: 4 me se 3 units. Haan. Is example me jagah wala bound hi jawab hai.

**Example 2:** `x = 10`, `y = 0`, `c = 3`. Jawab 4 hai.

**Kyun ye example?** Sirf chhote packets. Ye sabse saada order hai, jisme jagah ke alawa sochne ko kuch nahi. `ceil(10 / 3) = 4`, aur 4 cartons `3 + 3 + 3 + 1` rakhte hain. Chhota packet kisi bhi khaali unit me fit hota hai, to sirf chhote packets ke saath jagah wala bound hamesha mil jaata hai.

**Example 3:** `x = 0`, `y = 3`, `c = 3`. Jawab 3 hai.

**Kyun ye example?** Ye ek chhota edge case hai: koi chhota packet nahi aur odd carton. Jagah wala bound kehta hai `ceil(6 / 3) = 2`. Par size 3 ka carton sirf 1 bada packet rakhta hai, kyunki 2 bade packets ko 4 units chahiye. To 3 bade packets ko 3 cartons chahiye, aur har ek 1 unit barbaad karta hai. Yahan jagah wala bound jawab **nahi** hai. Samples ye case kabhi nahi dikhate.

**Example 4:** `x = 2`, `y = 3`, `c = 3`. Jawab 3 hai.

**Kyun ye example?** Example 3 wale hi 3 bade packets, aur saath me 2 chhote packets. Bade packets ke liye ab bhi 3 cartons chahiye. Par ab barbaad units barbaad nahi hain: 2 chhote packets 3 chhedon me se 2 me chale jaate hain. To 4th carton nahi chahiye. Seekh: chhote packets ko wo chhed bharne chahiye jo bade packets chhodte hain.

**Example 5:** `x = 0`, `y = 5`, `c = 5`. Jawab 3 hai.

**Kyun ye example?** Ye Example 3 jaisi hi shape hai, bas bada. Size 5 ka carton zyaada se zyaada 2 bade packets rakhta hai, aur 5 bade packets ko `ceil(5 / 2) = 3` cartons chahiye. Jagah wala bound sirf `ceil(10 / 5) = 2` kehta hai. Ek hi pareshani wale 2 examples dekhna batata hai ki ye pattern hai, itefaq nahi.

**Example 6:** `x = 1000000000`, `y = 1000000000`, `c = 2`. Jawab 1500000000 hai.

**Kyun ye example?** Ye sabse bada case hai. Kul size 3 · 10^9 hai aur har carton 2 units rakhta hai, to jawab 1.5 · 10^9 hai. Ye example 2 baatein batata hai: hum packets ek-ek karke nahi rakh sakte, aur hume 64-bit numbers chahiye.

Ab ek example chunte hain jis par kaam karenge. Hum chunte hain **`x = 0`, `y = 3`, `c = 3`**. Kyun? Iska asli jawab hai, ye aasaan nahi hai, itna chhota hai ki dimaag me aa jaaye, aur ye pehle hi aasaan idea ko tod deta hai. Achha chuna hua example chhota hota hai, par itna chhota nahi ki koi problem chhupa le.

**Examples kya dikhate hain?**

- Jawab kam se kam `ceil((x + 2y) / c)` hai, kyunki packets kul jagah me aane chahiye.
- Kabhi-kabhi jawab isse bada hota hai (Examples 3 aur 5).
- Wo sirf odd `c` ke saath aur sirf tab bada tha jab chhote packets kam the (Examples 3 aur 4 ko compare karo).
- Jawab kam se kam 1 hai, aur 1.5 · 10^9 tak bada ho sakta hai.
- Har order ko kuch hi operations chahiye, to solution har order ke liye `O(1)` ya uske kareeb hona chahiye.

### Brute force

Pehle hume aisa solution chahiye jo saaf taur par sahi ho, chahe dheema ho. Isse hum baad me har idea ko check karenge.

Chalo chuna hua example `0 3 3` shuru se chalate hain. Hum un sab pairs `(small packed, big packed)` ka set rakhte hain jo ab tak use kiye cartons se ban sakte hain. Ek carton koi bhi `i` chhote aur `j` bade packets rakh sakta hai jab `i + 2j ≤ c`. `c = 3` ke liye ye hain `(0,0)`, `(1,0)`, `(2,0)`, `(3,0)`, `(0,1)` aur `(1,1)`. Hum `x` ya `y` se zyaada kabhi nahi ginte, kyunki extra packets hain hi nahi.

- 0 cartons ke saath: set `{(0,0)}` hai. Target `(0,3)` hai. Abhi nahi mila.
- 1 carton ke saath: `x = 0` hai, to sirf bade packets ki ginti badalti hai. Hum 0 ya 1 bada packet pack kar sakte hain. Set `{(0,0), (0,1)}` hai.
- 2 cartons ke saath: `{(0,0), (0,1), (0,2)}`. Ab bhi `(0,3)` nahi.
- 3 cartons ke saath: `(0,3)` aa gaya. Jawab 3 hai.

Idea pseudocode me:

```
reach = {(0, 0)}; boxes = 0
while (x, y) not in reach:
    boxes += 1
    reach = {(min(x, a + i), min(y, b + j))
             for (a, b) in reach for every (i, j) with i + 2j <= c}
answer boxes
```

Ye brute force har carton ka har mumkin content try karta hai, to wo koi behtar packing miss nahi kar sakta. Isiliye hum us par bharosa karte hain. Ab uski cost ginte hain. Set me zyaada se zyaada `(x + 1) · (y + 1)` pairs ho sakte hain. Ek carton ke lagbhag `c² / 4` mumkin contents hain. Ye hum utne rounds repeat karte hain jitna jawab hai. To time lagbhag `O(answer · x · y · c²)` hai, aur space `O(x · y)`. `x`, `y` aur `c` ke 10^9 ke paas hone par ye bekaar hai. Hum ise sirf 12 tak ki values par chalate hain, aur apne doosre ideas check karne ke liye itna kaafi hai. Sample 1 ke 4 orders aur Examples 1 se 5 par ye `2 5 4 1` aur `2 4 3 3 3` print karta hai, wahi jawab jo humne haath se nikale.

**Complexity ke baare me ye kya batata hai?** Hamari cost me 4 factors guna hue hain. Input bada hai, to hume har order ke liye `O(1)` ya `O(log n)` tak pahunchna hai. Yaad karo har complexity aam taur par kya matlab rakhti hai:

- `O(n log n)`: sorting. Ek order me sort karne ko kuch nahi.
- `O(n)`: counter, set ya map ke saath ek pass. Scan karne ko kuch nahi: har order bas 3 numbers hai.
- `O(log n)`: binary search. Ye chal sakta hai agar hum "kya `B` cartons kaafi hain?" tezi se jawab de saken.
- `O(1)`: formula. Ye lakshya hai.

> **Note:** Abhi ye chinta mat karo ki inme se kaunsa dabba kaam aayega. Bas yaad rakho. Aage dekhenge ki inme se 2, binary search aur formula, bahut nazdeeki rishtedaar hain.

### Ek lubhaawna galat mod: sirf space bound

Space bound poori kahani lagta hai: "har carton upar tak bharo, sirf aakhri carton aadha khaali". Code 1 line ka hai: `(x + 2y + c - 1) / c`. Ye saare samples par sahi jawab print karta hai. **Par ye galat jawab deta hai!**

Chalo kuch orders par chalate hain aur asli jawab se compare karte hain.

| `x y c` | space-only program | asli jawab |
|---|---|---|
| `3 2 4` | 2 | 2 |
| `10 0 3` | 4 | 4 |
| `2 3 3` | 3 | 3 |
| `0 3 3` | 2 | 3 |
| `0 5 5` | 2 | 3 |
| `0 7 7` | 2 | 3 |

Ye `3 2 4`, `10 0 3` aur `2 3 3` par sahi hai, aur `0 3 3`, `0 5 5` aur `0 7 7` par galat. "Har carton poora bhara ho" wala greedy hamesha mumkin nahi hota. Odd `c` aur bahut kam chhote packets ke saath, bade packets se bhare carton me ek chhed rah jaata hai jise koi nahi bhar sakta.

Ye bug kitna rare hai? Humne `x` aur `y` 0 se 8, `c` 2 se 8, aur `x + y ≥ 1` wale har order check kiya. Aise 560 orders hain, aur space-only program 25 par galat hai. Un sab 25 me `c` odd hai. Ye lagbhag 22 me se 1 order hai, to sirf kuch orders wali test file ise miss kar sakti hai.

**Seekh:** jo guess examples se mel khaata hai wo proof nahi hai. Humne guess banaya, use 3 examples par chalta dekha, aur lagbhag ruk gaye. Agli baar poochho: "kaunsa input mera jawab bahut chhota bana dega?"

### Doosra galat mod: alag cartons

Ab hume pata chala ki bade packets khaas hain. Naya idea: "bade packets pehle apne alag cartons me pack karo, phir chhote packets naye cartons me". Formula hoga `ceil(y / half) + ceil(x / c)`, jahan `half = c / 2` neeche ki taraf round hua.

Ise sample 1 par chalao. Ye `2 5 4 2` print karta hai. Asli jawab `2 5 4 1` hai. **Phir galat!** `1 1 5` par program bade packet ke liye 1 carton aur chhote packet ke liye 1 carton use karta hai. Par dono 1 carton me aa jaate hain: `2 + 1 = 3 ≤ 5`.

Ye program 560 chhote orders me se 216 par galat hai, to ye bahut kharab idea hai, aur sample 1 hi ise pakad leta hai. Galti saaf hai: bade packets ke chhode hue chhed khaali jagah hain, aur chhote packets ko unhe use karna chahiye.

### Teesra galat mod: pehle chhote packets

Humne seekha ki chhote packets ko chhed use karne chahiye. To teesra idea: "har carton pehle chhote packets se upar tak bharo, aur bade packets ko jo jagah bache usme rakho". Ye theek lagta hai, kyunki chhote packets zyaada aur flexible hain.

Ye sample 1 par sahi jawab print karta hai: `2 5 4 1`. **Par ye galat jawab deta hai!** `2 3 3` lo. Program dono chhote packets carton 1 me daalta hai, jisme 1 unit bachti hai. Bade packet ko 2 units chahiye, to wo wahan nahi jaata. 3 bade packets ko 3 naye cartons chahiye, aur program 4 print karta hai. Asli jawab 3 hai: 3 cartons me ek-ek bada packet, aur 2 chhote packets chhedon me. Ek aur failure `4 3 5` hai: program 3 print karta hai, aur asli jawab 2 hai. Ye program 560 chhote orders me se 67 par galat hai.

Chhote packets ko is tarah daala gaya ki bade packets ki jagah kharab ho gayi. Bade packet ko ek saath 2 khaali units chahiye, chhote ko sirf 1. Jo nakhre wala hai use pehle apni jagah chunni chahiye.

> **Note:** In galat modon se hum 3 cheezein seekhte hain. Pehla idea bade packets ki shape bhool gaya. Doosra chhedon ko bhool gaya. Teesre ne chhed galat kram me bhare. Sahi solution ko in sab ka dhyaan rakhna hoga: bade packets ko saath me 2 units chahiye, aur chhote packets kisi bhi chhed me fit hote hain. Hamare tool bag me ye line judti hai: "jab items 2 tarah ke ho, nakhre wale pehle rakho, phir flexible walon se khaali jagah bharo".

### Better

Chalo pichhle note ka idea seedha try karte hain. Hum cartons ko 1 baar me ek bharte hain. Har carton me jitne bade packets fit ho utne rakhte hain (zyaada se zyaada `c / 2`, neeche round), phir us carton ki baaki jagah chhote packets se bharte hain. Jab carton bhar jaaye ya kuch bache nahi, to agle carton par jaate hain.

Ise `7 5 5` par haath se chalate hain. `half = 2`.

- Carton 1: 2 bade packets (4 units), 1 unit khaali, to 1 chhota packet. Bacha: `x = 6`, `y = 3`.
- Carton 2: 2 bade packets, 1 chhota packet. Bacha: `x = 5`, `y = 1`.
- Carton 3: 1 bada packet (2 units), 3 units khaali, to 3 chhote packets. Bacha: `x = 2`, `y = 0`.
- Carton 4: 2 chhote packets. Bacha: kuch nahi.

Jawab 4 hai, aur ye asli jawab se milta hai. Ye simulation sahi hai, aur wajah ye hai. Ye bade packets ko theek `ceil(y / half)` cartons me rakhta hai (ise `by_big` kaho). Agar chhote packets in cartons tak chalte hain, to har carton jo ye kholta hai bhara hota hai, sirf aakhri ko chhodkar, to ye `by_space` cartons use karta hai. Warna ye `by_big` cartons ke baad ruk jaata hai. To ye dono me se bada number print karta hai. Par ye har carton ke liye ek baar chalta hai. 1 order me jawab 1,500,000,000 ho sakta hai, to loop 1.5 · 10^9 baar chalta hai. 10^4 orders ke saath ye 1.5 · 10^13 steps hain. Lagbhag 10^9 simple steps per second par ye lagbhag 15,000 second hai, 4 ghante se zyaada. Bahut dheema. Time har order ke liye `O(answer)` hai aur space `O(1)`.

Ab socho simulation hume kya batata hai. Agar hum "`B` cartons kaafi hain" ko jaldi test kar saken, to hum `B` search kar sakte hain. To agla sawaal hai: **`B` cartons kab kaafi hain?** Agla hissa isi ka jawab deta hai.

### Optimal

Har galat mod ne zyaada cartons lagne ki 1 wajah dekhi thi. Sahi jawab ko sab ka dhyaan rakhna hoga. To poochte hain: `B` cartons ke kaafi na hone ki saari wajahein kya hain?

1. **Jagah kaafi nahi.** Cartons me `B · c` units hain, aur packets ko `x + 2y` chahiye. Hume `B · c ≥ x + 2y` chahiye.
2. **Bade packets ke liye jagah kaafi nahi.** Bade packet ko 1 carton me 2 units chahiye, to ek carton zyaada se zyaada `half = floor(c / 2)` bade packets rakhta hai. Hume `B · half ≥ y` chahiye.

`B` par bounds ke roop me likho:

```
half = c / 2                      (integer division)
by_space = ceil((x + 2y) / c)
by_big = ceil(y / half)
answer = max(by_space, by_big)
```

Ab hum prove karte hain ki ye bilkul jawab hai, 2 hisson me.

**Hissa 1: kam cartons kaam nahi karenge.** `B` cartons me koi bhi packing lo. Saare packets cartons ke andar hain, to kul size zyaada se zyaada `B · c` hai, aur `B ≥ by_space`. Har carton zyaada se zyaada `half` bade packets rakhta hai, to saare `y` bade packets ko `B · half ≥ y` chahiye, aur `B ≥ by_big`. To har valid packing me `B ≥ max(by_space, by_big)`.

**Hissa 2: `B = max(by_space, by_big)` cartons hamesha kaam karte hain.** Hum 2 steps me packing banate hain.

1. **Pehle bade packets.** Unhe `B` cartons me rakho, har carton me zyaada se zyaada `half`. Ye kaam karta hai kyunki `B · half ≥ y`, aur ye isliye sach hai kyunki `B ≥ by_big`.
2. **Phir chhote packets, kisi bhi khaali unit me.** Bachi hui khaali jagah `B · c - 2y` hai. Kyunki `B ≥ by_space`, hume `B · c ≥ x + 2y` milta hai, to khaali jagah kam se kam `x` hai. Chhota packet kisi bhi ek khaali unit me fit hota hai, to saare `x` chhote packets ko jagah mil jaati hai. Isse fark nahi padta ki khaali units kin cartons me hain.

Hissa 1 kehta hai ki jawab kam se kam `max(by_space, by_big)` hai. Hissa 2 kehta hai ki itne cartons kaafi hain. To wahi bilkul jawab hai. "Pehle bade, baad me chhote" ka kram maayne rakhta hai: bade packets nakhre wale hain, kyunki unhe 1 carton me 2 units chahiye, jabki chhote kahin bhi ja sakte hain. Agar hum chhote packets pehle rakhte, to wo bade packets ki jagah bigaad dete, jaisa teesre galat mod me dikha.

> **Note:** Greedy tab tak sirf guess hai jab tak tum 2 baatein prove na karo: koi jawab chhota nahi ho sakta (lower bounds), aur tumhara construction us number tak pahunchta hai. Agar doosra hissa na likh sako, to uski jagah counterexample dhoondho. Is problem me pehle galat mod ke paas lower bound tha par construction nahi.

**Worked example A: `7 5 5`.** Ise humne simulation se nikala tha, ab formula use karte hain. `half = 2`. `by_space = ceil((7 + 10) / 5) = ceil(17 / 5) = 4`. `by_big = ceil(5 / 2) = 3`. Jawab `max(4, 3) = 4` hai. 3 kyun nahi? Teen cartons me 15 units hain aur packets ko 17 chahiye. 4 cartons ka construction: 5 bade packets ko baanto, har carton me zyaada se zyaada 2: 2, 2, 1, 0. Use hui units 4, 4, 2, 0 hain, to khaali units 1, 1, 3, 5 hain. Ye 10 khaali units hain, aur hume 7 chahiye. Chhote packets daalo: 1, 1, 3, 2. Cartons ab 5, 5, 5 aur 2 units rakhte hain, jo jodkar 17 hota hai. Program 4 print karta hai, aur brute force bhi yahi kehta hai.

**Worked example B: `0 7 7`.** `half = 3`. `by_space = ceil(14 / 7) = 2`. `by_big = ceil(7 / 3) = 3`. Jawab 3 hai. Yahan bade-packet bound jeetta hai. 2 cartons kaam kyun nahi karte? Unme har ek me zyaada se zyaada 3 bade packets aate hain, kul 6, aur humare paas 7 hain. 3 cartons ka construction: 3, 3, 1 bade packets baanto. Koi chhota packet nahi bacha, to cartons ho gaye. Pehle 2 cartons me 7 me se 6 units hain, aur aakhri me 7 me se 2. Program 3 print karta hai.

**Worked example C: `5 4 6`.** `half = 3`. `by_space = ceil((5 + 8) / 6) = ceil(13 / 6) = 3`. `by_big = ceil(4 / 3) = 2`. Jawab 3 hai. Yahan space bound jeetta hai. Construction: 3, 1, 0 bade packets baanto. Use hui units 6, 2, 0 hain, to khaali units 0, 4, 6 hain. 5 chhote packets daalo: 4 carton 2 me, 1 carton 3 me. Cartons 6, 6 aur 1 units rakhte hain, jo jodkar 13 hota hai. Program 3 print karta hai.

Hum apne pehle ke examples bhi check kar sakte hain. Example 3: `by_space = 2`, `by_big = ceil(3 / 1) = 3`, jawab 3. Example 4: `by_space = ceil(8 / 3) = 3`, `by_big = 3`, jawab 3. Example 5: `by_space = 2`, `by_big = ceil(5 / 2) = 3`, jawab 3. Example 1: `by_space = 2`, `by_big = ceil(2 / 2) = 1`, jawab 2. Example 6: `half = 1`, `by_space = ceil(3000000000 / 2) = 1500000000`, `by_big = 1000000000`, jawab 1500000000.

Ye table sirf bade packets ke saath hai, taaki dikhe ki 2 bounds kab alag hote hain:

| `y` | `c` | space bound | big-packet bound | asli jawab |
|---|---|---|---|---|
| 4 | 4 | 2 | 2 | 2 |
| 3 | 3 | 2 | 3 | 3 |
| 5 | 5 | 2 | 3 | 3 |
| 7 | 7 | 2 | 3 | 3 |
| 6 | 2 | 6 | 6 | 6 |

**`by_big` kab jeetta hai?** Even `c` ke liye `half · 2 = c`, to `by_big = ceil(2y / c) ≤ by_space`, aur space bound hamesha jawab hota hai. Sirf odd `c` `by_big` ko bada bana sakta hai, aur sirf tab jab 1-unit ke chhed bharne ke liye chhote packets kaafi na ho. Isiliye even cartons wale random samples bug kabhi nahi dikhate.

**Binary search se rishta.** Proof kehta hai: `B` cartons kaafi hain agar aur sirf agar `B · half ≥ y` aur `B · c ≥ x + 2y`. Dono conditions `B` badhne par aasaan hoti jaati hain, to "kaafi hona" monotone hai. Hum sabse chhota `B` binary search se dhoondh sakte hain, 1 se `x + y` tak lagbhag 31 steps me. Par har condition ko `B` ke liye akele solve karna bhi aasaan hai, aur wahi upar ke 2 ceilings deta hai. Formula wahi jawab hai, bina loop ke.

**Floating point ke bina ceiling.** Positive whole numbers ke liye `ceil(p / q)` hai `(p + q - 1) / q` integer division ke saath. Yahan iske liye floating point kabhi use mat karo. Ek asli program jisne `half` ke liye `c / 2.0` use kiya, wo `0 3 3` par 2 print karta hai, kyunki `3 / 1.5 = 2`. Wo aadhe packet ko asli maanta hai, aur asli jawab 3 hai. Isi tarah ki galti ceiling `(y + half) / half` hai, jo tab 1 zyaada deti hai jab `y`, `half` ka multiple ho: ye `0 5 2` par 5 ki jagah 6 print karta hai, aur sample 1 fail hota hai.

**Saar.** Humne 3 cheezein paayin.

1. Jagah ek lower bound deti hai: `by_space`.
2. Bade packets ki shape doosra lower bound deti hai: `by_big`.
3. Jawab un 2 ka maximum hai, aur "pehle bade, baad me chhote" packing wahan tak pahunchti hai.

**Pseudocode:**

```
for each order (x, y, c):
    half = c / 2
    by_space = (x + 2*y + c - 1) / c
    by_big = (y + half - 1) / half
    print max(by_space, by_big)
```

Sab kuch 64-bit me hai, aur `half ≥ 1` kyunki `c ≥ 2`, to zero se bhaag nahi hota. Agar `y = 0`, to `by_big = (0 + half - 1) / half = 0`, jo theek hai, kyunki tab maximum `by_space` le leta hai.

## Code likho

Agar examples aur pseudocode ho gaye, to ye hissa aasaan hai. Typing se pehle statement se ek checklist:

- Kya hum dono bounds ka maximum le rahe hain, sirf space bound nahi?
- Kya `half` integer division, `c / 2`, se nikla hai?
- Kya ceilings `(p + q - 1) / q` se nikal rahe hain, floating point se kabhi nahi?
- Kya C++ aur Java me saari values aur saare sums 64 bits me hain?
- Kya har variable use hua hai, aur kya `t` pehle padha gaya hai?
- Kya hum har order ke liye 1 line me 1 number print kar rahe hain, aur kuch nahi?
- `y = 0` ho to kya hota hai? Tab `by_big = 0` aur jawab `by_space` hai.

**C++ me input padhna.** Input me 1 integer hai, phir `t` lines me 3 integers. Hum saare numbers `cin` se padhte hain, aur numbers ko `long long` banate hain. Hum `cin` aur C ke input functions ke beech ka connection bhi band karte hain:

```cpp
ios::sync_with_stdio(false);
cin.tie(nullptr);
int t;
cin >> t;
while (t--) {
    long long x, y, c;
    cin >> x >> y >> c;
    // ... compute and append to the answer
}
```

Pehli 2 lines ke bina bhi 3 · 10^4 numbers kaafi tez hain, par ye aadat kuch kharch nahi karti aur bade problems me bachati hai. `x`, `y` aur `c` ka type sabse zaroori hai. Agar wo `int` hote, to `x + 2 * y` (3 · 10^9 tak) overflow ho jaata; akela `2 * y` bas fit ho jaata hai, isliye bug pakadna mushkil hai. Hum jawab 1 `string` me jama karte hain aur aakhir me ek baar print karte hain, taaki output 10^4 baar flush na ho.

**Java me input padhna.** `Scanner` dheema hai, to hum `BufferedReader` ke saath `StringTokenizer` use karte hain, aur ek chhota helper jo agla number `long` ke roop me padhta hai:

```java
static BufferedReader br;
static StringTokenizer st;

static long next() throws IOException {
    while (st == null || !st.hasMoreTokens()) st = new StringTokenizer(br.readLine());
    return Long.parseLong(st.nextToken());
}
```

Helper naye lines padhta rehta hai jab tak agla token na mile. Hum har order ke liye `next()` 3 baar bulate hain aur nateeje `long` variables me rakhte hain. Java me `int * int` chupchaap overflow karta hai, to `x + 2 * y` ke liye `long` hi akela surakshit type hai. Har jawab ek `StringBuilder` me jodte hain aur ek baar print karte hain.

Ab final code. Saare 5 versions 2 bounds integer ceiling division se nikalte hain aur bada wala print karte hain. Koi bhi packets ek-ek karke nahi rakhta, kyunki proof batata hai ki formula exact hai.

[[code-tabs]]

> **Note:** Dekho ye hissa kitna chhota hai. Asli kaam sochne me tha: code me logic ki 3 lines hain. Hamara zyaadatar time proof aur examples me gaya, aur wahi sahi jagah hai.

## Jaancho aur seekho

Chalo code ko 4 orders par chalte dekhte hain: `3 2 4`, `0 3 3`, `2 3 3` aur `0 7 7`. Doosra order wahi hai jiske baare me ye poora editorial hai.

[[visual:carton-bounds-dry-run]]

`3 2 4` ke liye, `half = 2`, space bound `ceil(7 / 4) = 2` hai aur big-packet bound `ceil(2 / 2) = 1`: jawab 2, aur space bound jeetta hai. `0 3 3` ke liye, `half = 1`, space bound `ceil(6 / 3) = 2` hai aur big-packet bound `ceil(3 / 1) = 3`: jawab 3, aur ab big-packet bound jeetta hai. `2 3 3` ke liye, `half = 1`, space bound `ceil(8 / 3) = 3` hai aur big-packet bound 3: jawab 3, barabari. `0 7 7` ke liye, `half = 3`, space bound `ceil(14 / 7) = 2` hai aur big-packet bound `ceil(7 / 3) = 3`: jawab 3, phir big-packet bound jeetta hai. Space-only guess 1st aur 3rd order par sahi hai aur 2nd aur 4th par galat, isiliye wo samples pass karta hai par yahan fail hota hai.

Asli test samples ke baad shuru hota hai. Aise orders chunte hain jo har galat idea ko todne ke liye bane hain:

- `0 3 3`: odd `c` aur sirf bade packets. Jawab 3. Space-only guess 2 kehta hai.
- `2 3 3`: chhote packets chhedon me fit hote hain. Jawab 3. Chhote aur bade packets ko alag cartons me rakhna 4 kehta hai, aur "pehle chhote packets" bhi.
- `1000000000 1000000000 2`: kul size 3 · 10^9 hai. Jawab 1500000000. `int` sum -1294967296 par wrap ho jaata hai, aur `int` wala Java program 1000000000 print karta hai.
- `1 0 1000000000`: bade carton me 1 chhota packet. Jawab 1.
- `1 0 2`: sabse chhota order. Jawab 1.

Phir humne stress test chalaya: brute force ko hamare solution ke saamne 300 files par, har file me 20 random orders, `x` aur `y` 0 se 8 aur `c` 2 se 8.

```
for i in $(seq 1 300); do
  echo "$i 20 small" | python3 gen.py > t.in
  python3 brute.py < t.in > a.out
  python3 reference.py < t.in > b.out
  cmp -s a.out b.out || { echo "differ on seed $i"; cat t.in; break; }
done
```

Saari 300 files match hui. Reference ki jagah space-only program rakhne par 300 me se 173 files alag nikli, aur sabse pehli file hi alag thi. Brute force ki asli keemat yahi hai: wo hamare greedy par bharosa nahi karta, bas har packing try karta hai.

**Aam galtiyaan aur unke verdicts.** Is editorial ka har galat program alag verdict paata hai, aur sirf sahi wala sab pass karta hai.

| Program | Verdict | Kahan fail hota hai |
|---|---|---|
| Sirf space bound | Wrong Answer | 3 samples pass karta hai; `0 3 3`, `0 5 5`, `0 7 7` par fail, aur har odd `c` test par jisme bahut bade packets hon |
| Chhote aur bade alag cartons me | Wrong Answer | sample 1 fail, `1 1 5` par |
| Pehle chhote packets | Wrong Answer | sample 1 pass; `2 3 3` aur `4 3 5` par fail |
| Sahi formula 32-bit `int` me | Wrong Answer | sample 2 fail, jahan `x + 2y` wrap hota hai: 3 ki jagah 2 print |
| Big-packet bound me `c / 2.0` | Wrong Answer | `0 3 3` par 3 ki jagah 2 print |
| Ceiling ke liye `(y + half) / half` | Wrong Answer | `0 5 2` par 5 ki jagah 6 print, to sample 1 fail |
| Har loop step me ek carton | Time Limit Exceeded | har order me jawab 1.5 · 10^9 ke paas |

**Samay complexity:** har order ke liye `O(1)`, kul `O(t)`. Hum har order me additions, divisions ki ek tay ginti aur 1 comparison karte hain, aur `t` zyaada se zyaada 10^4 hai.

**Space complexity:** output ke alawa `O(1)`, jisme `t` numbers hain. Hum bas kuch `long` values rakhte hain.

**Dilchasp observations:**

- **2 lower bounds, 1 jawab.** Sabse kam cartons "kaafi jagah" aur "bade packets ke liye kaafi slots" ka maximum hai. Har bound akela kuch inputs par galat hai.
- **Nakhre wale items pehle.** Bade packets ko saath me 2 units chahiye; chhote kahin bhi fit hote hain. Nakhre walon ko pehle rakhne se construction chalta hai, aur unhe aakhir me rakhna teesre galat mod ko tod gaya.
- **Even `c` samasya chhupa leta hai.** Even carton size ke saath space bound hamesha jawab hota hai, to bug kai tests me bach sakta hai. Sirf odd `c` use dikhata hai.
- **Chhote inputs par brute force ek lie detector hai.** Humne apne formula par tab tak bharosa nahi kiya jab tak wo saare chhote orders par brute force se mel nahi khaya.
- **Numbers ka size samasya ka hissa hai.** `x`, `y` 10^9 tak hone par kul size 2^31 se bada ho jaata hai, to variable ka type ek design decision hai.

### Do variants, hal ke saath

Chalo wahi tools se 2 paas ke sawaal hal karte hain.

**Variant 1: hum muft me kitne chhote packets jod sakte hain?** Maano humare paas sirf `y` bade packets aur size `c` ke cartons hain. Hum unke liye sabse kam cartons lete hain, `B = ceil(y / half)`. Kitne chhote packets unke saath bina extra carton ke jud sakte hain? Khaali jagah `B · c - 2y` hai, aur chhota packet kisi bhi khaali unit me jaata hai, to jawab bilkul `B · c - 2y` hai. `y = 3`, `c = 3` se check karo: `half = 1`, `B = 3`, khaali jagah `9 - 6 = 3`. To 3 chhote packets muft hain. Program se confirm karte hain: `3 3 3` 3 print karta hai, aur `4 3 3` 4 print karta hai. 4th chhote packet ko sach me naya carton chahiye.

**Variant 2: `B` cartons me kitne bade packets aate hain?** Maano humare paas size `c` ke `B` cartons aur `x` chhote packets hain. Sabse bada `y` kya hai jisse sab ab bhi `B` cartons me aa jaaye? Dono conditions sach honi chahiye: `y ≤ B · half` aur `x + 2y ≤ B · c`, jo hai `y ≤ floor((B · c - x) / 2)`. To jawab 2 numbers me se chhota hai. `B = 3`, `c = 5`, `x = 4` lo: `B · half = 6` aur `floor((15 - 4) / 2) = 5`. Sabse bada `y` 5 hai. Program mel khaata hai: `4 5 5` 3 print karta hai, par `4 6 5` 4 print karta hai. Yahan space condition tight hai.

Ye wahi bounds ki jodi hai, ulta padhi hui. Agar problem poochhe "kitne fit hote hain", to har bound ko unknown ke liye solve karo aur chhota jawab lo.

### Related problems

Is chapter ka `any-valid-split` bhi ek greedy par tika hai jise bharosa karne se pehle prove kiya jaata hai, aur S3 me pehle ka `greedy-coin-gifts` ek aisa greedy hai jo sirf ek chhote exchange proof ki wajah se sahi hai.

### Interview follow-ups

- **Agar size 3 ke packets bhi ho to?** Tab size 3 aur size 2 ke bade packets carton me jagah ke liye lad paate hain, aur 2 bounds akele kaafi nahi rehte. "Nakhre wale pehle" ab kaafi nahi: size 3, phir size 2, phir size 1 rakhna galat hai. `c = 7` lo, size 3 ke 2 packets aur size 2 ke 4 packets. Sabse bade pehle rakhne par `3 + 3` carton 1 me jaata hai (1 unit ka chhed), `2 + 2 + 2` carton 2 me, aur aakhri 2 carton 3 me, to 3 cartons. Par `3 + 2 + 2` 2 baar sirf 2 cartons leta hai. Tab jawab ke liye carton ke contents par search chahiye, hamare brute force jaisi, ya construction se prove kiya naya lower bound. Kisi bhi formula ko pehle brute force se check karo.
- **Agar `c = 1` allowed hota to?** Tab bada packet kisi carton me fit nahi hota. `y > 0` ho to jawab `-1` (impossible) hota, aur `y = 0` ho to seedha `x`. Hamara formula `half = 0` se bhaag deta, isiliye statement `c = 2` se shuru hota hai. Apne problems me hamesha check karo ki formula sabse chhoti allowed value par kya karta hai.
- **Agar har carton poora bhara hona zaroori ho to?** Tab cartons ki ginti tay hai: `B = (x + 2y) / c`. Ye tabhi mumkin hai jab `c`, `x + 2y` ko divide kare aur, odd `c` ke liye, `x ≥ B` ho, kyunki tab har carton ko odd ginti me chhote packets chahiye. Warna jawab `-1` hai. Yahan max formula lagu nahi hota.
- **Agar hume har carton ka content print karna ho to?** Construction follow karo: bade packets round robin baanto, har carton me zyaada se zyaada `half`, phir chhote packets khaali units me daalo. Ye `B` cartons ke liye `O(B)` me chalta hai, jo tabhi practical hai jab jawab chhota ho.
- **Interviewer ko ek minute me ye kaise prove karoge?** Bolo: "Har packing ko `B · c ≥ x + 2y` aur `B · half ≥ y` chahiye, to 2 ceilings ka maximum ek lower bound hai. Pehle bade packets, phir chhote khaali units me, wahan tak pahunch jaata hai." Ye 2 vaakya poora proof hain.

**Ye problem kaunsa jaal sikhati hai: ek unproven greedy jo samples se mel khaata hai.** Har submit se pehle likho ki tumhara greedy kyun haraya nahi ja sakta (lower bounds) aur wo kaise paaya jaata hai (ek construction). Agar 2 me se 1 gayab hai, to chhote inputs ko brute force ke saamne tab tak try karo jab tak wo case na mile jo wo miss karta hai.

**Har lower bound dhoondho, sabse bada lo, aur prove karo ki ek packing wahan tak pahunchti hai: jo greedy sirf samples se mel khaata hai wo ab bhi ek guess hai.**
