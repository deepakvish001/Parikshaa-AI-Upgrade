## Samasya

**Crates ke `m` kinds hain. Kind `i` ke `c[i]` crates hain, har ek `u[i]` kilo ka. Ek tempo zyada se zyada `C` crates rakhta hai, aur kisi kind ke kitne bhi crates load ho sakte hain. Tempo zyada se zyada kitne kilo le ja sakta hai, wo print karo.**

```
Input:
5 13
3 5
4 9
2 7
6 4
5 8

Output:
100
```

Tempo me 13 slots hain. Sabse bhaari crates 9 kilo ke 4 crates hain, phir 8 ke 5 crates, phir 7 ke 2 crates. Ye 11 slots bharte hain aur `36 + 40 + 14 = 90` kilo ke hain. Bache 2 slots 5 kilo ke 3 crates me se 2 lete hain, 10 aur. Total 100. 4 kilo ke 6 crates mandi me reh jaate hain.

## Samasya samjho

Turant code par mat koodo. Kahani me har kind ke kai numbers hain, aur pehla kaam ye dekhna hai ki unme se sach me kaunse maayne rakhte hain.

Tempo ki limit **crates ki ginti** hai, wazan nahi. Har crate **theek 1 slot** leta hai, chahe usme 1 kilo ho ya 10^6. To tempo `C` khaali slots ki ek line hai, aur har slot ko 1 crate milta hai ya wo khaali rehta hai.

Ek slot se hume kya milta hai? Us crate ke kilo jo hum usme rakhte hain. Bas itna. Crate kis kind se aaya, us kind me kitne crates hain, kind ka kul wazan: inme se koi bhi 1 slot ki keemat nahi badalta. Sirf `u[i]`, **us akele crate ke kilo**, badalta hai.

Zaroori details:

- **Kind poora lena zaroori nahi.** Ramesh kisi kind ke 3 me se 2 crates load kar sakta hai. Ye bahut maayne rakhta hai, jaise Example 2 dikhayega.
- **Crates baante nahi jaate.** Hum poore crates ginte hain, to jawab poore crate wazanon ka jod hai.
- **Tempo shayad poora na bhare.** Agar slots se kam crates hain, to sab jaate hain, aur jawab unka kul wazan hai.
- **Jawab bahut bada ho sakta hai.** `10^6` kilo ke `10^9` crates tak `10^15` kilo hai, `int` se bahut aage.

Hal ka dhaancha, hal jaanne se pehle:

```
read the kinds -> choose which crates fill the slots -> add their kilos -> print the total
```

> **Note:** Jab kahani har item ke kai numbers de, to poochho ki jo cheez limited hai uski 1 unit ki keemat inme se kaun tay karta hai. Yahan limit slots ki hai, aur 1 slot ki keemat `u[i]` hai. Ginti `c[i]` sirf batati hai ki ek kind aise kitne slots bhar sakta hai.

### Input ke baare me sawaal

- Kitne kinds? **1 se 10^5 tak.**
- Kitne slots? **1 se 10^9 tak.** Ye `int` me aa jaata hai, par hum ise crate counts ki tarah 64-bit type me rakhte hain, taaki `min(c, left)` same type ke numbers compare kare.
- Har kind me kitne crates? **1 se 10^9 tak.** Ek-ek karke list karne ke liye bahut zyada.
- Crate kitna bhaari? **1 se 10^6 kilo tak.** Koi zero ya negative wazan nahi.
- Kya input sorted hai? **Nahi.**

### Output ke baare me sawaal

- Kya jawab kam se kam 1 hai? **Haan.** Kam se kam 1 crate aur kam se kam 1 slot hai.
- Kitna bada ho sakta hai? **`C · max(u) = 10^9 · 10^6 = 10^15` tak.** Iske liye C++ me `long long` aur Java me `long` chahiye.
- Kya kai outputs sahi ho sakte hain? **Nahi.** Hum sirf number print karte hain.

Chhote sawaal, par har ek code badalta hai: total ka type, aadha lena, aur tempo bharne par rukna.

Ab task pata hai. Chalo hal dhoondhte hain.

## Hal tak pahuncho

Chalo pehle kuch cases haath se nikaalte hain.

**Example 1:** `C = 13`, kinds `(3, 5) (4, 9) (2, 7) (6, 4) (5, 8)` (crates, kilo) ke roop me → `100`.

**Kyun ye example?** Isme mile-jule kram me 5 kinds hain, tempo ek kind ke beech me bhar jaata hai, aur 1 kind poora chhoot jaata hai. Ye haath se karne jitna chhota hai, aur ye lalchaane wala niyam "sabse zyada crates pehle" bhi todta hai, jaise hum dekhenge.

**Example 2:** `C = 3`, kinds `(5, 10) (1, 1)` → `30`.

**Kyun ye example?** Sabse acche kind me tempo ki jagah se zyada crates hain. Jo hal kind ko sirf tab load karta hai jab wo poora fit ho, wo use chhod deta hai aur 1 print karta hai. Sahi jawab uske 5 me se 3 crates leta hai.

**Example 3:** `C = 100`, kinds `(2, 3) (1, 6) (4, 2)` → `20`.

**Kyun ye example?** Sab kuch fit ho jaata hai. Sirf 7 crates hain, to kram maayne nahi rakhta, aur jawab un sab ka wazan hai: `6 + 6 + 8 = 20`. Hal ko ye nahi maanna chahiye ki tempo aakhir me bhara hoga.

Chalo sabse seedhe idea ke saath index 0 se shuru karte hain. **Har ek crate ko uske wazan se list karo.** Example 1 me 20 crates hain: teen 5, chaar 9, do 7, chhah 4 aur paanch 8. Unhe sabse bhaari se sabse halke tak sort karo:

```
9 9 9 9 8 8 8 8 8 7 7 5 5 5 4 4 4 4 4 4
```

Ab 13 slots ko pehle 13 crates se bharo: chaar 9 (36), paanch 8 (40), do 7 (14), do 5 (10). Total 100. Mel kha gaya.

Kya ye saaf hai ki 13 sabse bhaari crates hi sabse acchi pasand hain? Lagbhag: 13 crates ke kisi bhi set me ek 1st sabse bhaari, ek 2nd sabse bhaari, aur aage hote hain, aur unme se har ek hamari sorted list ke milte crate se zyada nahi. To 13 crates ka koi set zyada bhaari nahi ho sakta. Neeche hum ise pakka karenge.

Observations:

- **Har crate ki keemat theek uske apne kilo hai, aur keemat theek 1 slot.** To sabse accha load bas `C` sabse bhaari crates hain (ya saare crates, agar kam hon).
- **Ek kind ke crates bilkul same hain,** to hume unhe ek-ek karke list karne ki zaroorat nahi: sorted list me ek kind `c[i]` barabar values ka ek block hai.
- **Kinds ko `u` se sort karna wahi kram deta hai jo crates ko sort karna,** block-by-block.
- **Tempo zyada se zyada 1 kind ke andar bharta hai.** Usse pehle kinds poore jaate hain; uske baad kuch nahi jaata.

### Brute force

List wala idea pseudocode me:

```
crates = empty list
for each kind (c, u): add c copies of u to crates
sort crates from heaviest to lightest
print the sum of the first min(C, number of crates) values
```

Ye sahi hai, aur yahi hamara `brute.py` hai. Par kitne crates hain? `10^5` kinds tak, har ek me `10^9` crates tak, to `10^14` values tak. Sirf list ko sainkdon terabytes chahiye. `c = 10^9` wala ek akela kind bhi likhne ke liye bahut zyada hai. Chhote tests par, kuch sau crates tak, ye accha checker hai.

Isse bhi bhola brute force har kind se har mumkin sankhya ke crates aazmaata: `(c[1] + 1) · (c[2] + 1) · ...` combinations. Kisi bhi asli input ke liye ye bekaar hai, aur hume iski zaroorat nahi, kyunki list wala idea pehle hi sahi hai.

To hume poore kinds ke saath kaam karna hai. Niyam chunne se pehle, chalo lalchaane wale niyam aazmaate hain, aur har ek ke liye ek chhota case dhoondhte hain jo use tod de. **Greedy par bharosa karne se pehle hamesha use todne ki koshish karo.**

**Lalchaane wala niyam 1: sabse zyada crates wala kind pehle.** "Bada kind tempo jaldi bharta hai." Example 1 par: crates se sort karke kinds `(6, 4) (5, 8) (4, 9) (3, 5) (2, 7)` hain. 4 ke 6 crates load karo (24 kilo, 7 slots bache), 8 ke 5 crates (40 aur, 2 slots bache), aur 9 ke 2 crates (18 aur). Total 82. **Lekin ye galat jawab hai!** Sahi jawab 100 hai. Isse bhi chhota tod: `C = 2` aur kinds `(5, 1) (1, 9)`. Sabse zyada crates pehle 1 kilo ke 2 crates load karta hai, total 2, jabki 9 ka 1 crate aur 1 ka 1 crate 10 deta hai. Seekh: **crates ki ginti batati hai ki kind kitne slots bhar sakta hai, ye nahi ki kitna accha bharta hai.**

**Lalchaane wala niyam 2: sabse bade kul wazan wala kind pehle.** "Wo kind lo jo kul milakar sabse keemti hai." Ye zyada samajhdaar lagta hai, kyunki ye dono numbers use karta hai. `C = 2` aur kinds `(100, 2) (1, 50)` aazmao. Pehla kind kul `100 · 2 = 200` kilo ka hai, doosra sirf 50, to ye niyam 2 kilo ke 2 crates load karta hai: total 4. Par 50 ka 1 crate aur 2 ka 1 crate 52 deta hai. Seekh: **poore kind ki keemat ek slot ki keemat nahi hai.** Limit har crate par hai, to tulna bhi har crate par honi chahiye.

**Lalchaane wala niyam 3: sabse bhaari crates pehle, par sirf poore kinds.** Isme kram sahi hai, par ye har kind ko sab ya kuch nahi maanta hai. Example 2 par ye 10 ke 5 crates chhod deta hai (wo 3 slots me fit nahi hote) aur 1 ka 1 crate load karta hai: total 1, 30 ke muqaable. Seekh: **jab statement aadha lene deta hai, to use karo.** Aakhri poore kind ke baad bache slots ko abhi uplabdh sabse acche crates se bharna faayde ka hai.

> **Note:** Har galat niyam ka counter-example sirf 2 kinds ka hai. Ye aam baat hai. Jab greedy test karo, to 2 aise items se shuru karo jo alag dishaon me kheenchte hain: zyada par halke ke saamne kam par bhaari, kul me bada ke saamne har unit me bada. Zyaadatar galat niyam turant gir jaate hain.

**Niyam 4: sabse bhaari crates pehle, har kind se jitne abhi fit hon utne lekar.** Ye theek list wala idea hai, kind-by-kind kiya hua. Chalo ise Example 1 par index 0 se chalaate hain. Kinds ko `u` se sort karo, sabse bhaari pehle: `(4, 9) (5, 8) (2, 7) (3, 5) (6, 4)`. `left = 13` khaali slots aur `total = 0` se shuru karo.

- 9 kilo wala kind: 4 crates, sab fit. `take = min(4, 13) = 4`, `total = 36`, `left = 9`.
- 8 kilo wala kind: 5 crates, sab fit. `take = min(5, 9) = 5`, `total = 76`, `left = 4`.
- 7 kilo wala kind: 2 crates, sab fit. `take = min(2, 4) = 2`, `total = 90`, `left = 2`.
- 5 kilo wala kind: 3 crates, sirf 2 fit. `take = min(3, 2) = 2`, `total = 100`, `left = 0`.
- 4 kilo wala kind: `left = 0`, tempo bhar gaya. Ruko.

Total 100. Sahi. Example 2 par: `take = min(5, 3) = 3`, total 30, bhara. Sahi. Example 3 par har kind poora fit hota hai aur loop `left = 80` ke saath khatam hota hai: total 20. Sahi.

### Optimal

**Algorithm:** kinds ko har crate ke kilo se sort karo, sabse bhaari pehle. `left` rakho, yaani khaali slots, `C` se shuru. Har kind ke liye `min(c, left)` crates lo, `take · u` total me jodo, `take` ko `left` se ghatao, aur jaise hi `left` 0 ho, ruk jaao. Total print karo.

**Ye sahi kyun hai? Exchange argument.** Koi bhi best load `B` lo. Maan lo wo sabse bhaari crates se nahi bana: usme `a` wazan ka koi crate hai, jabki `b > a` wazan ka ek crate mandi me reh gaya. **Unhe badlo:** `a` wala crate nikaalo aur `b` wala crate daalo. Crates ki sankhya wahi hai, to load ab bhi fit hai, aur uska wazan `b - a > 0` badh jaata hai. Ye `B` ke best hone ke khilaaf hai. To best load me, peeche chhoota har crate load hue har crate se zyada bhaari nahi.

Ek case aur hai jahan `B` ek slot khaali chhodta hai jabki koi crate abhi mandi me hai. Tab wo crate daal do: wazan badhta hai, phir se virodh. To best load `min(C, total crates)` slots use karta hai.

Dono milkar kehte hain: **best load theek `min(C, total crates)` sabse bhaari crates hain.** Jab kai crates ka wazan same ho, to unme se kaunse liye gaye isse farak nahi padta; total wahi rehta hai. Aur hamara greedy theek wahi crates load karta hai: ye wazanon par sabse bhaari se sabse halke tak chalta hai aur slots khatam hone tak crates leta hai. To uska total best total ke barabar hai.

Ise dekhne ka ek aur tareeka hai **"greedy stays ahead"**: greedy ke `j` slots bharne ke baad, uska total kinhi bhi `j` crates ka sabse bada mumkin total hai, kyunki uske `j` crates `j` sabse bhaari hain. Ye har `j` ke liye sach hai, to khaas taur par `j = min(C, total crates)` ke liye bhi.

> **Note:** Ye problem ek knapsack hai jisme har item ka size same hai, 1 slot. Isiliye greedy kaam karta hai. Agar crates alag-alag jagah lete aur unhe poora lena padta, to sabse bhaari pehle wala niyam fail hota, aur problem ko dynamic programming chahiye hoti (stage S7). Jab capacity dikhe, hamesha check karo: kya saare items ki keemat same hai, ya kya items baante ja sakte hain? Agar haan, to value se greedy accha daanv hai. Agar nahi, to shak karo.

Code ki 2 chhoti details.

Pehli, **aadha lena `min(c, left)` hai.** Ye teeno 3 haalaat sambhaalta hai: kind poora fit hota hai (`c <= left`, sab lo), kind kat jaata hai (`c > left`, jitna fit ho utna lo), aur tempo pehle se bhara hai (`left = 0`, kuch mat lo). `left = 0` par saaf rukna sirf shortcut hai; uske bina bhi loop sahi hota.

Doosri, **product `take · u` 64 bits me nikalna chahiye.** C++ me, agar `take` aur `u` `int` hain, to `take * u` `int` me nikalta hai aur `long long` total me judne se pehle overflow kar sakta hai. Kam se kam ek ko `long long` banao. Hamare code me kind ke saare numbers `long long` (ya Java me `long`) me rakhe hain, to product surakshit hai. Sabse bada akela product `10^9 · 10^6 = 10^15` hai.

**C++: kinds ko `u` se sort karo, sabse bhaari pehle.**

```cpp
vector<array<long long, 2>> kinds(m);  // {kilos per crate, crates}
for (int i = 0; i < m; i++) cin >> kinds[i][1] >> kinds[i][0];
sort(kinds.begin(), kinds.end(), [](const array<long long, 2>& a, const array<long long, 2>& b) {
    return a[0] > b[0];  // heavier crates first
});
long long left = cap, total = 0;
for (const auto& kd : kinds) {
    if (left == 0) break;
    long long take = min(kd[1], left);
    total += take * kd[0];
    left -= take;
}
cout << total << "\n";
```

Input `c` ko `u` se pehle deta hai, to hum unhe `kinds[i][1]` aur `kinds[i][0]` me padhte hain: array me wazan pehle hai kyunki usi se sort karte hain.

**Java: wahi `long[][]` ke saath.**

```java
long[][] kinds = new long[m][];
for (int i = 0; i < m; i++) {
    long c = in.nextLong(), u = in.nextLong();
    kinds[i] = new long[] {u, c};  // {kilos per crate, crates}
}
Arrays.sort(kinds, (x, y) -> Long.compare(y[0], x[0]));  // heavier crates first
long left = cap, total = 0;
for (long[] kd : kinds) {
    if (left == 0) break;
    long take = Math.min(kd[1], left);
    total += take * kd[0];
    left -= take;
}
System.out.println(total);
```

`Long.compare(y[0], x[0])`, `y` pehle, sabse bhaari se sabse halke tak sort karta hai. `(int) (y[0] - x[0])` likhna bhi yahan chal jaata kyunki wazan zyada se zyada 10^6 hain, par `Long.compare` kisi bhi value ke liye surakshit hai, to yahi aadat rakho.

## Code likho

Agar examples aur saboot saaf hain, to ye hissa chhota hai. Pehle sanity checks:

- Kya sort har crate ke kilo use karta hai, crates ki ginti ya `c · u` nahi?
- Kya ye sabse bhaari pehle (descending) hai?
- Kya har kind `min(c, left)` leta hai, taaki kind kat sake?
- Kya `left` abhi liye crates se kam hota hai?
- Kya total aur product `take · u` 64-bit hain?
- Agar saare crates fit hon, kya loop sab ke wazan ke saath saaf khatam hota hai?

[[code-tabs]]

Saare 5 programs kinds ko har crate ke wazan se sort karte hain, sabse bhaari pehle, aur slots khatam hone tak crates lete hain. C++, Java aur C 64-bit integers use karte hain. JavaScript me total zyada se zyada `10^15` hai, `2^53` se neeche, to saada Number exact rehta hai.

## Jaancho aur seekho

Chalo code ko Example 1 par chalaate hain aur slots bharte dekhte hain.

[[visual:tempo-dry-run]]

Kinds 9, 8, 7 aur phir 5 ka hissa, is kram me jaate hain. 5 kilo wale crates ke baad tempo me 0 khaali slots hain, to 4 kilo wale crates kabhi load nahi hote.

**Time complexity:** sort ke liye O(m log m) aur walk ke liye O(m). `m = 10^5` ke liye ye kuch million kadam hain, jabki list wale brute force ke liye `10^14` crates tak. Dhyaan do ki time complexity `C` ya crate counts par bilkul nirbhar nahi, sirf kinds ki sankhya par.

**Space complexity:** kinds ke liye O(m).

Dilchasp observations:

- **Wo unit dhoondho jo limit ginti hai.** Tempo crates ginta hai, to maayne rakhne wali value har crate ke kilo hai.
- **Har galat niyam 2 kinds ke counter-example se gira.** Zyada par halke ke saamne kam par bhaari, ye pehla test hai.
- **Exchange argument 1 badla hai:** andar ek halka crate, bahar ek bhaari crate. Agar aisi jodi hai, to load sudhar sakta hai.
- **Same size ke items greedy ko surakshit banate hain.** Alag sizes aur bina baante, wahi niyam tootta hai; wo 0/1 knapsack hai, baad me DP se hal hota hai.
- **`min(c, left)` kind ka har case sambhaalta hai:** poora, kata hua, ya bilkul nahi.

Humne ise kaise test kiya:

- Brute force ne, har crate list karke, har chhota test jaancha.
- Jin tests me zyada crates wale kinds ke crates halke hain, wo "sabse zyada crates pehle" aur "sabse bada total pehle" todte hain.
- Jin tests me tempo ek bade bhaari kind ke andar bharta hai, wo "sirf poore kinds" todte hain.
- Jin tests me sab fit hota hai, ya theek fit hota hai, wo loop ka ant jaanchte hain.
- `10^15` tak ke jawab wale tests, aur jin bade tests ke total `2^31 - 1` se aage jaate hain, `int` total pakadte hain.
- `10^5` kinds wale bade tests sort ki speed jaanchte hain.

Aam galtiyan:

- Crates ki ginti, ya `c · u` se sort karna.
- Descending ki jagah ascending sort karna.
- Kind ko sirf tab lena jab wo poora fit ho.
- `take * u` ko 64-bit total me jodne se pehle `int` me nikalna.
- `left` kam karna bhool jaana, to tempo kabhi nahi bharta.

Is chapter ke related problems: `most-shows-one-hall` (ek greedy jahan sahi kram bahut kam saaf hai, lambe exchange argument ke saath), `cheapest-pairing-of-rates` (2 lists ko ek doosre ke khilaaf sort karna), aur `chai-stall-change` (ek greedy jise tay karna hai ki kaunse notes dene hain).

Interview follow-ups:

- **Agar crates alag size ke hote aur tempo ki wazan limit hoti, aur crates baante nahi ja sakte?** Ye 0/1 knapsack hai. Size ki har unit par kilo se greedy fail hota hai, aur DP chahiye (stage S7).
- **Agar crate baanta ja sakta, jaise khula anaaj?** Tab size ki har unit par value se sort karo aur hisse lo: wahi greedy, "fractional knapsack".
- **Agar 2 trips hoti?** Har trip ki same limit ke saath ye bas kul `2 · C` slots hai, kyunki crates ko farak nahi padta ki wo kis trip me jaate hain.
- **Agar `m` 10^7 hota aur sort bahut dheema hota?** Wazan zyada se zyada 10^6 hain, to wazan par counting sort O(m + 10^6) me chalta hai. Cut wala wazan selection algorithm se bhi dhoondh sakte ho.
- **Agar kuch kinds ko saath jaana ho, ya bilkul nahi?** Exchange tootta hai, kyunki ab 1 crate ko azaadi se badal nahi sakte. Ye ek mushkil optimisation problem ban jaata hai.

**Revision card:** kinds ko `u` se sort karo, sabse bhaari pehle; `take = min(c, left)`, `total += take · u`, `left -= take`, `left = 0` par ruko; 64-bit total; saboot: halka crate andar ko bahar ke bhaari se badlo; O(m log m).

**Jab har item limit ki same 1 unit leta hai, to sabse acchi pasand bas sabse keemti items hain: wo unit dhoondho, har unit ki value se sort karo, aur ek akele badle se saabit karo.**
