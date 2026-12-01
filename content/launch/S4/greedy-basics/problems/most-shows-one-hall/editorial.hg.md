## Samasya

**`n` shows diye hain, har ek ka start time `s[i]` aur end time `e[i]`. 1 hall jitne zyada se zyada shows chala sake, bina 2 shows ke overlap hue, utne chuno. Ek show theek tab shuru ho sakta hai jab doosra khatam ho. Sankhya aur chuni hui ids time ke kram me print karo; kai best plans me se wo print karo jiske shows show-by-show sabse pehle khatam hote hain (same ant par chhoti id).**

```
Input:
7
9 12
2 5
1 3
5 8
3 7
7 10
3 11

Output:
3
3 5 6
```

Show 3 time 1 se 3 tak chalta hai, show 5 time 3 se 7 tak aur show 6 time 7 se 10 tak. Ye chhoote hain par kabhi overlap nahi karte, to hall teeno 3 chala sakta hai. Kisi plan me 4 shows nahi hain. 3 ke aur plans bhi hain, jaise `2 4 6`, par `3 5 6` wo plan hai jiske shows sabse pehle khatam hote hain, isliye hum wahi print karte hain.

## Samasya samjho

Turant code par mat koodo. Greedy problems koodne waalon ko saza dete hain, kyunki jo pehla idea dimaag me aata hai wo aksar galat hota hai. Pehle theek se pakka karte hain ki dhoondhna kya hai.

Hamare paas **1 line par time slots ka ek set** hai. Hume jitne zyada ho sake utne chunne hain taaki **koi 2 chune hue slots overlap na karein**. 2 slots tab overlap karte hain jab ek doosre ke khatam hone se pehle shuru ho. Statement ek detail jodta hai jo code badal deti hai: **chhoona allowed hai**. Agar show A time 7 par khatam hota hai aur show B time 7 par shuru hota hai, to dono chal sakte hain. To "B, A ke baad aa sakta hai" ki jaanch `s[B] >= e[A]` hai, `>=` ke saath, `>` nahi.

Output ke 2 hisse hain:

- **Sankhya `k`.** Asli sawaal yahi hai: zyada se zyada kitne shows.
- **Ids, usi kram me jis kram me shows hote hain.** Id ke kram me nahi, input ke kram me nahi: time ke kram me.

Aur kyunki kai plans me `k` shows ho sakte hain, statement tay karta hai ki **kaunsa plan** print karna hai. Hum plans ko show-by-show time ke kram me milaate hain, aur pehle farak par jis plan ka show pehle khatam hota hai wo jeet ta hai; same ant par chhoti id jeet ti hai. Pehli nazar me ye ajeeb niyam lagta hai. Hum dekhenge ki ye theek wahi plan hai jo natural greedy banata hai, aur isiliye ye chuna gaya: checker outputs ko exact milaata hai, to output unique hona chahiye.

Hal ka dhaancha, hal jaanne se pehle:

```
read the shows -> decide an order -> walk the shows, take the ones that fit -> print k and the taken ids
```

Abhi hume kram nahi pata. Use dhoondhna, aur sahi saabit karna, yahi poora problem hai.

> **Note:** Interview me ek bhi line likhne se pehle chhoote hue intervals ke baare me poochho. "Kya 7 par khatam hone wala show 7 par shuru hone wale se clash karta hai?" Jawab `>=` ya `>` tay karta hai, aur galat andaaza kai tests par chupchaap fail hota hai.

### Input ke baare me sawaal

- Kitne shows? **1 se 5 · 10^4 tak.** Hamesha kam se kam 1 show hai.
- Time kitne bade? **0 se 10^9 tak.** Ye 32-bit `int` me aa jaate hain, aur hum inhe sirf compare karte hain, jodte kabhi nahi.
- Kya kisi show ki length zero ho sakti hai? **Nahi.** `s[i] < e[i]`, to har show kam se kam 1 minute leta hai.
- Kya 2 shows bilkul same ho sakte hain? **Haan.** Tab unme se zyada se zyada 1 chal sakta hai, aur tie ka niyam chhoti id chunta hai.
- Kya kai shows ek hi time par khatam ho sakte hain? **Haan.** Wahin id wala niyam kaam aata hai.
- Kya input sorted hai? **Nahi.** Shows kisi bhi kram me aate hain.

### Output ke baare me sawaal

- Kya `k` kam se kam 1 hai? **Haan.** Koi bhi akela show ek sahi plan hai.
- Kya kai outputs sahi ho sakte hain? **Nahi.** Tie ka niyam 1 plan tay karta hai.
- Ids kis kram me print hoti hain? **Time ke kram me,** jo ek sahi plan ke liye end times ke kram jaisa hi hai.

Chhote sawaal, par har ek code me dikhta hai: `>=`, ids par tie, print ka kram.

Ab task pata hai. Chalo hal dhoondhte hain.

## Hal tak pahuncho

Chalo pehle kuch cases haath se nikaalte hain.

**Example 1:** upar wala sample, 7 shows → `3`, ids `3 5 6`.

**Kyun ye example?** Isme chhoote hue shows hain (3 phir 5, 5 phir 6), ek lamba show (7, time 3 se 11) jo lagbhag sabse overlap karta hai, aur 3 shows ke kai alag plans. Ye kaagaz par banane jitna chhota hai, aur itna bada ki galat niyam khud ko dikha de.

**Example 2:** shows `1 6`, `5 8`, `7 12` → `2`, ids `1 3`.

**Kyun ye example?** Show 2 sabse chhota hai, sirf 3 minute, par wo dono baaki shows se overlap karta hai. Ye niyam "sabse chhota pehle" ko todne ke liye bana hai.

**Example 3:** shows `0 20`, `2 4`, `4 6`, `2 4` → `2`, ids `2 3`.

**Kyun ye example?** Show 1 sabse pehle shuru hota hai par 20 minute chalta hai. Ye niyam "sabse pehle shuruaat pehle" ko todne ke liye bana hai. Isme 2 bilkul same shows bhi hain, 2 aur 4, to ye id wala tie ka niyam bhi jaanchta hai.

Chalo sabse seedhe idea ke saath index 0 se shuru karte hain. **Shows ka har subset ek mumkin plan hai.** Har subset ke liye use time se sort karo aur check karo ki har show pichhle ke khatam hone par ya uske baad shuru hota hai. Sabse bade sahi subsets rakho, aur unme se wo chuno jo tie ka niyam pasand karta hai. Ye pakka sahi hai. Example 2 par `2^3 = 8` subsets hain: `{1, 3}` 2 shows ke saath sahi hai, `{1, 2}` nahi (2 time 5 par shuru hota hai, 1 ke 6 par khatam hone se pehle), `{2, 3}` nahi (3 time 7 par shuru hota hai, 2 ke 8 par khatam hone se pehle), aur teeno 3 saath bhi nahi. To `k = 2` aur ids `1 3`.

Observations:

- **Jawab ek set hai, par jaanch time ke kram me hoti hai.** Jab plan time se sort ho jaaye, "koi overlap nahi" ka matlab hai har show pichhle ke khatam hone par ya baad me shuru ho. Sirf padosiyon ko check karna padta hai.
- **Ek greedy 1 show chunega, uske saath clash karne wala sab kuch phenk dega, aur dohraayega.** Sawaal ye hai ki pehle kaunsa show chuna jaaye.
- **Kai natural niyam hain:** sabse chhota show, sabse pehle shuru hone wala show, sabse kam clash wala show, sabse pehle khatam hone wala show. Ye sab sahi nahi ho sakte.
- **Sort ka kadam O(n log n) lega,** aur chalna O(n). Agar koi greedy kaam kare, to poori keemat yahi hai.

### Brute force

Subset wala idea pseudocode me:

```
best = none
for every subset S of the shows:
    sort S by (end, id)
    if some show in S starts before the previous one ends: skip S
    compare (size of S, its list of (end, id)) with best; keep the better one
print best
```

Ye paribhasha se hi sahi hai: ye har plan dekhta hai. Par `2^n` subsets hain. `n = 50` ke liye ye pehle hi lagbhag 10^15 hai, aur hamara `n` 5 · 10^4 tak jaata hai. Brute force sirf chhote tests par asli hal ko jaanchne ke kaam ka hai, aur hamara `brute.py` theek yahi karta hai, `n` 14 tak.

To hume ek niyam chahiye jo seedha 1 plan banaye. Chalo lalchaane wale niyam aazmaate hain, aur har ek ke liye ek chhota case dhoondhte hain jo use tod de. **Is chapter ki sabse zaroori aadat yahi hai: greedy par bharosa karne se pehle use todne ki koshish karo.**

**Lalchaane wala niyam 1: sabse chhota show pehle.** Chhota show sabse kam time leta hai, to doosron ke liye sabse zyada jagah chhodna chahiye. Length se sort karo, har wo show lo jo pehle liye shows se clash na kare. Example 2 par: show 2 (length 3) pehle aata hai aur liya jaata hai. Show 1 (length 5) usse clash karta hai. Show 3 (length 5) usse clash karta hai. Kul: 1 show. **Lekin ye galat jawab hai!** Shows 1 aur 3 saath fit hote hain, to jawab 2 hai. Jo chhota show 2 lambe shows ke jod par baitha hai wo dono ko rok deta hai. Seekh: **chhota hona bekhatar hona nahi hai**; maayne ye rakhta hai ki show kahan baitha hai, ye nahi ki kitna lamba hai.

**Lalchaane wala niyam 2: sabse pehle shuruaat pehle.** Hall khaali nahi rehna chahiye, to pehla show jitna jaldi ho sake shuru karo. Example 3 par: show 1 time 0 par shuru hota hai aur liya jaata hai. Ye 20 tak chalta hai, to shows 2, 3 aur 4 sab usse clash karte hain. Kul: 1 show. Par shows 2 aur 3 ek ke baad ek fit hote hain, to jawab 2 hai. Seekh: **jaldi shuru karne ka koi matlab nahi agar der se khatam karo.** Pehle shuru hone wala lamba show poora din kha sakta hai.

**Lalchaane wala niyam 3: sabse kam clash pehle.** Wo show chuno jo sabse kam doosron se overlap karta hai. Ye hamare 3 examples par bach jaata hai, aur kai random tests par bhi, jo ise khatarnaak banata hai. Par ye bhi galat hai: lagbhag ek darjan shows ke jaane-maane patterns hain jahan sabse kam clash wala show kisi bhi best plan me nahi hota. Ye dheema bhi hai aur code karna mushkil bhi. Hum is par aur waqt nahi lagaayenge; baat ye hai ki "mere examples par chalta hai" koi saboot nahi hai.

> **Note:** Ek counter-example sau pass hote tests se zyada keemti hai. Jab koi greedy idea aaye, 2 minute use 3 ya 4 items se todne me lagao. Agar na tode, tab saboot dhoondho. Agar dono kadam chhod diye, to tum andaaza laga rahe ho.

**Niyam 4: sabse pehle ant pehle.** Wo show chuno jo sabse pehle khatam hota hai, use lo, har wo show phenko jo uske khatam hone se pehle shuru hota hai, aur dohraao. Ye accha kyun hoga? Kyunki jo show sabse pehle khatam hota hai wo **hall ko jitna jaldi ho sake khaali karta hai**. Uske baad hum jo bhi karein, hamare paas sabse zyada time bachta hai. Chalo ise 3 examples par aazmaate hain.

Example 2: ant 6, 8 aur 12 hain. Show 1 lo (6 par khatam). Show 2 time 5 par shuru hota hai, 6 se pehle: chhodo. Show 3 time 7 par shuru hota hai, 6 ke baad: lo. Kul 2, ids `1 3`. Sahi.

Example 3: (end, id) se sort karke shows 2 (4 par khatam), 4 (4 par khatam), 3 (6 par khatam), 1 (20 par khatam) hain. Show 2 lo. Show 4 time 2 par shuru hota hai, 4 se pehle: chhodo. Show 3 time 4 par shuru hota hai, theek jab show 2 khatam hota hai: lo. Show 1 time 0 par shuru hota hai: chhodo. Kul 2, ids `2 3`. Sahi, aur id ka niyam sort ke kram se muft me mil gaya.

Example 1, sorted list ke index 0 se. Ant se sort karke: show 3 (1 se 3), show 2 (2 se 5), show 5 (3 se 7), show 4 (5 se 8), show 6 (7 se 10), show 7 (3 se 11), show 1 (9 se 12). `lastEnd = -1` se shuru karo, matlab hall khaali hai.

- Show 3: time 1 par shuru, `1 >= -1`. Lo. `lastEnd = 3`.
- Show 2: time 2 par shuru, `2 < 3`. Chhodo.
- Show 5: time 3 par shuru, `3 >= 3`. Lo (ye show 3 ko chhoota hai). `lastEnd = 7`.
- Show 4: time 5 par shuru, `5 < 7`. Chhodo.
- Show 6: time 7 par shuru, `7 >= 7`. Lo. `lastEnd = 10`.
- Show 7: time 3 par shuru, `3 < 10`. Chhodo.
- Show 1: time 9 par shuru, `9 < 10`. Chhodo.

Humne 3 shows liye: `3 5 6`. Sahi. Niyam 4 har example paas karta hai, unke saath bhi jo niyam 1 aur 2 todne ke liye bane the. Ab hume jaanna hai ki ye kabhi fail nahi hota.

### Optimal

**Algorithm:** shows ko end time se sort karo, aur same ant par chhoti id se. Sorted list par ek baar `lastEnd` ke saath chalo, yaani aakhri chune show ka ant (-1 se shuru). Har show ke liye, agar `s >= lastEnd`, to use lo aur `lastEnd = e` karo; warna chhod do. Kitne liye wo aur unki ids liye gaye kram me print karo.

Dhyaan do ki sorted list par chalna wahi karta hai jo "sabse pehle khatam hone wala show lo, har clash karne wala show hatao, dohraao". Chhoda gaya show `lastEnd` se pehle shuru hota hai, to wo kisi chune show se clash karta hai; wo waise bhi hat jaata. Aur pehla show jo `lastEnd` par ya baad me shuru hota hai, wo theek bache hue shows me sabse pehle khatam hone wala hai.

**Ye sahi kyun hai? Exchange argument.** Koi bhi best plan `O` lo, uske shows time ke kram me: `o1, o2, ..., ok`. Maan lo `g1` wo pehla show hai jo hamara greedy leta hai, sabse chhote end time wala show. Tab `e[g1] <= e[o1]`, kyunki koi show `g1` se pehle khatam nahi hota. Ab plan `O` me **`o1` ko `g1` se badlo**. Kya kuch clash karta hai? `o2` time `e[o1]` par ya baad me shuru hota hai, aur `e[g1] <= e[o1]`, to `o2` time `e[g1]` par ya baad me bhi shuru hota hai. Aur kuch nahi badla. To naya plan ab bhi sahi hai, aur usme wahi `k` shows hain. **Hamare paas ek best plan hai jo greedy ki pasand se shuru hota hai.**

Ab bache hisse par yahi soch dohraao. `g1` lene ke baad, bacha problem hai "un shows me sabse zyada shows jo `e[g1]` par ya baad me shuru hote hain". Best plan ka baaki hissa, `o2, ..., ok`, us chhote problem ka sahi plan hai, aur greedy ki agli pasand phir usme sabse pehle khatam hone wala show hai. Wahi badla phir kaam karta hai. Kadam-kadam, hum best plan ko greedy plan me badal dete hain, use kabhi chhota kiye bina. To greedy plan me bhi `k` shows hain: **ye ek best plan hai.**

Yahi baat kehne ka doosra tareeka hai, jise **"greedy stays ahead"** kehte hain. Maan lo greedy ke shows `g1, g2, ...` hain aur kisi bhi sahi plan ke shows `o1, o2, ...`, dono time ke kram me. Daava: har `j` ke liye `e[gj] <= e[oj]`, greedy ka `j`-th show doosre plan ke `j`-th show se der se khatam nahi hota. `j = 1` ke liye ye sach hai, kyunki `g1` sabse pehle khatam hota hai. Agar ye `j` ke liye sach hai, to `o(j+1)` time `e[oj] >= e[gj]` par ya baad me shuru hota hai, to jab greedy ne apna `(j+1)`-th show chuna tab `o(j+1)` uplabdh tha, aur greedy uplabdh shows me sabse pehla ant chunta hai, to `e[g(j+1)] <= e[o(j+1)]`. Greedy kabhi peeche nahi hota. Agar doosre plan me greedy se zyada shows hote, to uska extra show doosre plan ke aakhri show ke khatam hone ke baad shuru hota, yaani greedy ke aakhri show ke khatam hone ke baad, aur greedy use le leta. To doosra plan lamba nahi ho sakta.

"Stays ahead" wala daava tie ka niyam bhi samjhaata hai. Greedy ka `j`-th ant saare sahi plans ke `j`-th ant me sabse chhota mumkin hai. To saare best plans me, greedy plan wahi hai jiske shows show-by-show sabse pehle khatam hote hain, theek jaisa statement maangta hai. Aur jab 2 uplabdh shows ek hi time par khatam hote hain, hamara sort chhoti id ko pehle rakhta hai, to greedy chhoti id leta hai. **Statement ka niyam greedy ke apne output ko hi bayaan karta hai.**

> **Note:** Exchange argument ke 3 kadam hain jo tum har greedy problem me dobara use kar sakte ho: (1) koi bhi best hal lo, (2) pehli jagah dhoondho jahan wo greedy se alag hai, (3) greedy ki pasand wahan daalo aur dikhao ki hal ab bhi sahi hai aur bura nahi hua. Agar kadam 3 fail ho, to shayad tumhe apna counter-example mil gaya.

Chalo chhoone wali detail par waapas aate hain, kyunki ye ek classic bug hai. Agar hum `s > lastEnd` likhein, to Example 1 me show 5 (3 par shuru) show 3 (3 par khatam) ke baad chhoot jaata hai. Phir walk show 4 aur show 1 leta hai, aur `3 4 1` print karta hai: yahan ab bhi 3 shows, par wo plan nahi jo statement maangta hai. 2 shows `0 5` aur `5 10` par ye aur bura hai: ye 2 ki jagah sirf 1 show leta hai. Statement kehta hai ki chhoote shows clash nahi karte, to jaanch `s >= lastEnd` hai.

Aur aakhir me ek aur jaal: print karna. Chuni hui ids time ke kram me nikalti hain, kyunki hum unhe sorted list ke saath lete hain. Agar tum unhe "output saaf dikhe" isliye id se sort kar do, to kram galat hai. Example 1 me time ka kram `3 5 6` sanyog se sorted hai, par shows `10 12`, `0 2`, `5 7` jaise case me jawab `2 3 1` hai, `1 2 3` nahi.

**C++: lambda se sort, phir 1 walk.**

```cpp
vector<array<int, 3>> shows(n);  // {start, end, id}
for (int i = 0; i < n; i++) {
    cin >> shows[i][0] >> shows[i][1];
    shows[i][2] = i + 1;
}
sort(shows.begin(), shows.end(), [](const array<int, 3>& a, const array<int, 3>& b) {
    if (a[1] != b[1]) return a[1] < b[1];  // earlier end first
    return a[2] < b[2];                    // same end: smaller id first
});
int lastEnd = -1;
vector<int> chosen;
for (const auto& sh : shows) {
    if (sh[0] < lastEnd) continue;  // starts before the hall is free
    chosen.push_back(sh[2]);
    lastEnd = sh[1];
}
```

`vector<array<int, 3>>` ek show ke 3 numbers ko memory ke 1 block me saath rakhta hai, jo sort karne me tez hai. Lambda theek wahi kehta hai jo statement kehta hai: pehle ant, phir id.

**Java: wahi `int[][]` aur comparator ke saath.**

```java
int[][] shows = new int[n][];
for (int i = 0; i < n; i++) {
    int s = in.nextInt(), e = in.nextInt();
    shows[i] = new int[] {s, e, i + 1};  // {start, end, id}
}
Arrays.sort(shows, (x, y) -> x[1] != y[1] ? Integer.compare(x[1], y[1]) : Integer.compare(x[2], y[2]));
int lastEnd = -1, k = 0;
int[] chosen = new int[n];
for (int[] sh : shows) {
    if (sh[0] < lastEnd) continue;  // starts before the hall is free
    chosen[k++] = sh[2];
    lastEnd = sh[1];
}
```

`int[][]` par `Arrays.sort` ek object sort hai, ek stable merge sort. Ye `int[]` sort karne se thoda dheema hai, par 5 · 10^4 shows ke liye limit ke bahut andar hai. `Integer.compare` purani trick `x[1] - y[1]` se bachata hai, jo badi values par overflow kar sakti hai.

## Code likho

Agar examples aur saboot saaf hain, to ye hissa chhota hai. Pehle sanity checks:

- Kya sort pehle ant aur phir id compare karta hai?
- Kya `lastEnd` har mumkin start time se neeche shuru hota hai (yahan -1, kyunki time kam se kam 0 hain)?
- Kya jaanch `s >= lastEnd` hai, taaki chhoote shows dono chalein?
- Kya `lastEnd` abhi liye show ke ant se update hota hai, uski shuruaat se nahi?
- Kya ids usi kram me print hoti hain jis kram me li gayin, aur 1-based?
- Kya sankhya ids se pehle apni line par print hoti hai?

[[code-tabs]]

Ye chapter ka blank-file problem hai, to padhna aur print karna tumne khud likha. Saare 5 programs `n` aur pairs padhte hain, (end, id) se sort karte hain, ek baar chalte hain aur print karte hain. C++ aur Java versions poora output pehle ek string me banate hain aur ek baar print karte hain, kyunki doosri line me 5 · 10^4 ids ho sakti hain.

## Jaancho aur seekho

Chalo code ko Example 1 par chalaate hain aur dekhte hain ki har show liya jaata hai ya chhoota hai.

[[visual:hall-dry-run]]

Sorted kram 3, 2, 5, 4, 6, 7, 1 hai. Shows 3, 5 aur 6 liye jaate hain; baaki har ek hall khaali hone se pehle shuru hota hai. 3 aur 7 par dono chhoona allowed hai.

**Time complexity:** sort ke liye O(n log n), aur walk ke liye O(n). `n = 5 · 10^4` ke liye ye 10^6 se kam basic kadam hain, jabki brute force ke liye `2^n` subsets.

**Space complexity:** shows aur chuni ids ke liye O(n).

Dilchasp observations:

- **Greedy ka matlab: abhi sabse acchi dikhne wali pasand lo aur use kabhi waapas mat lo.** Yahan sabse acchi dikhne wali pasand wo show hai jo hall ko sabse pehle khaali karta hai.
- **Zyaadatar natural greedy niyam galat hain.** Sabse chhota pehle aur sabse pehle shuruaat pehle, dono 3 ya 4 shows par fail hote hain. Kisi niyam par bharosa karne se pehle hamesha use todne ki koshish karo.
- **Exchange argument saboot ka auzaar hai.** Best plan ke pehle show ko greedy ki pasand se badlo; kuch nahi tootta, to greedy ki pasand surakshit hai.
- **"Stays ahead" tie ka niyam muft me deta hai.** Greedy ka `j`-th show kisi bhi doosre plan ke `j`-th show se der se khatam nahi hota, to uska plan sabse pehle khatam hone wala hai.
- **Sort tie ka niyam uthaata hai.** Output unique banane ke liye (end, id) se sort karna hi kaafi hai.

Humne ise kaise test kiya:

- Brute force ne, har subset aazma kar, har chhota test jaancha (14 shows tak).
- Lambe shows ke jod par chhote shows wale tests "sabse chhota pehle" todte hain.
- Pehle shuru hone wale lambe show wale tests "sabse pehle shuruaat pehle" todte hain.
- Theek chhoote shows ki chains `s > lastEnd` todti hain.
- Same end time wale kai shows, aur bilkul same shows, id ka niyam jaanchte hain.
- Jin tests me time ka kram id ke kram se alag hai, wo sorted ids print karna pakadte hain.
- 5 · 10^4 shows wale bade tests, kuch 10^9 tak ke time ke saath, speed aur lambi output line jaanchte hain.

Aam galtiyan:

- End time ki jagah length ya start time se sort karna.
- Jahan chhoona allowed hai wahan `>` use karna.
- `lastEnd` ko chune show ki shuruaat se update karna.
- Same ant par id bhool jaana, to output sort ke mood par nirbhar ho jaata hai.
- Ids ko id se sort karke, ya 0-based, print karna.
- Java me `x[1] - y[1]` se compare karna, jo overflow kar sakta hai.

Is chapter ke related problems: `tempo-load-most-units` (ek aur "sort karo, phir greedy se lo" problem, aasan saboot ke saath), `cheapest-pairing-of-rates` (intervals ki jagah pairs par exchange argument), aur `chai-stall-change` (ek greedy jise chunna hai ki kaunse notes waapas dene hain).

Interview follow-ups:

- **Agar sirf sankhya chahiye?** Wahi walk; ids rakhne ki jagah bas gino.
- **Agar 2 halls hon?** Seedha greedy waise ka waisa kaam nahi karta. Tumhe track rakhna hoga ki har hall kab khaali hai aur har show sahi hall ko dena hoga; ye aage ke stage me heaps ke saath aata hai.
- **Agar har show ki ek value ho, aur sabse zyada shows ki jagah sabse bada kul value chahiye?** Tab greedy fail hota hai (ek bahut keemti lamba show kai chhote shows ko hara sakta hai), aur auzaar dynamic programming hai, stage S7 me.
- **Agar sabse kam shows cancel karne hon?** Ye wahi problem doosri taraf se hai: sabse kam cancel `n - k` hain.
- **Agar chhoote shows clash karte?** `>=` ko `>` karo. Baaki sab, saboot samet, wahi rehta hai.

**Revision card:** (end, id) se sort; `lastEnd = -1`; show lo jab `s >= lastEnd`, phir `lastEnd = e`; sankhya aur liye gaye kram me ids print karo; saboot: best plan ke pehle show ko sabse pehle khatam hone wale show se badlo; O(n log n).

**Greedy utna hi accha hai jitna uska saboot: lalchaane wale niyamon ko chhote counter-examples se todo, phir exchange argument ko dikhane do ki sabse pehle khatam hone wala show hamesha surakshit pehli pasand hai.**
