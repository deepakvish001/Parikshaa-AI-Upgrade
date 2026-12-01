## Samasya

**Colour codes ka ek `n × m` block diya hai. Use rings me kaato (border, phir bache hisse ka border, aur aise hi aage). Har ring `k` steps clockwise ghoomti hai, aur `k` `10^9` tak hai. Ghoomne ke baad block print karo.**

```
Input:
3 5 5
1 2 3 4 5
6 7 8 9 10
11 12 13 14 15

Output:
14 13 12 11 6
15 8 9 7 1
10 5 4 3 2
```

Bahari ring, apne top-left student se clockwise padhne par, `1 2 3 4 5 10 15 14 13 12 11 6` hai, 12 cards. 5 steps ke baad har card 5 jagah aage baitha hai, to jagah 0 (top-left kona) par wo card hai jo usse 5 jagah peeche tha: `14`. Andar wali ring akeli row `7 8 9` hai; 3 ki ring par 5 steps 2 steps ke barabar hain, aur wo `8 9 7` ban jaati hai.

## Samasya samjho

Turant code par mat koodo. "Rings" wale matrix problem ke andar 3 alag sawaal hain, aur inhe milaane se hi bugs aate hain:

- **Kaunse students ek ring banaate hain?** Ring `t` (0 se ginti) har wo student hai jiski block ke sabse paas wale kinare se doori theek `t` hai. Ring 0 border hai.
- **Ring kis order me padhi jaati hai?** Apne top-left student se clockwise: top row right ki taraf, right column neeche, bottom row left ki taraf, left column upar.
- **1 step kya karta hai?** Har card us order me 1 jagah aage jaata hai, aur aakhri jagah wala card jagah 0 par koodta hai.

To ring asal me ek **circular list** hai, jo grid par rectangle ki shakal me bani hai. List mil gayi to grid ka koi matlab nahi bachta: poora kaam hai "circular list ko `k` jagah ghumao", har ring ke liye ek baar, aur phir "list ko grid par wapas rakho".

Chalo 3 × 5 block ki rings dekhte hain, har student par us ring ka number likh kar jisme wo hai:

```
0 0 0 0 0
0 1 1 1 0
0 0 0 0 0
```

Ring 0 me 12 students hain. Ring 1 me sirf 3 hain, aur teeno 1 row me baithe hain: iski alag bottom row nahi hai aur left column bhi nahi. **Isi case par statement ek poora sentence kharch karta hai**, aur yahin zyaadatar hal toot-te hain. 5 × 3 block me yahi cheez karvat le kar hai, beech ki ring 3 ka 1 column. 3 × 3 block 1 student ki ring par khatam hota hai, aur 4 × 4 block ek aam 2 × 2 ring par.

> **Note:** Interview me loop likhne se pehle tedhi-medhi shakalon ke baare me poochho: "agar block me rows odd hon to kya hota hai?" aur "kya akeli row ek ring hai?". Yahan statement dono ka jawab deta hai: akeli row left se right padhi jaati hai, akela column upar se neeche, aur akela student kabhi nahi hilta.

Hal ki shakal, details jaanne se pehle:

```
read n, m, k and the grid -> for each ring: read it into a list -> turn the list -> write it back -> print the grid
```

### Input ke sawaal

- Block kitna bada hai? **1 × 1 se 500 × 500 tak**, yaani `2.5 · 10^5` students tak.
- Kya `n` aur `m` odd ya alag ho sakte hain? **Haan,** 1 se 500 tak koi bhi jodi.
- `k` kitna bada hai? **0 se `10^9` tak.** Ye 32-bit `int` me aa jaata hai, par grid ke muqable bahut bada hai.
- Codes kya hain? **0 se 99 tak integers**, aur codes repeat ho sakte hain. Ye bas label hain; hum inhe kabhi jodte nahi.

### Output ke sawaal

- Kya print hota hai? **Poora block**, ghoomne ke baad `m` codes ki `n` lines.
- Kya hamesha jawab hai? **Haan.** `k = 0` bhi block ko bina badle print karta hai.
- Output kitna bada hai? 1 ya 2 digits ke `2.5 · 10^5` numbers tak, lagbhag 750 KB, isliye use 1 string me banao aur ek baar print karo.

Ab kaam pata hai. Chalo hal dhoondhte hain.

## Hal tak pahuncho

Chalo kuch blocks haath se ghumaate hain.

**Example 1:** Sample 1, upar wala 3 × 5 block `k = 5` ke saath → `14 13 12 11 6 / 15 8 9 7 1 / 10 5 4 3 2`.

**Kyun ye example?** Isme bahut alag size ki 2 rings hain, 12 aur 3, isliye har ek ka `k mod L` alag hai (5 aur 2). Aur andar wali ring akeli row hai, wahi shakal jo "4 sides" wala loop todti hai.

**Example 2:** `2 × 2` block `1 2 / 3 4` `k = 10^9` ke saath → bina badlaav.

**Kyun ye example?** Ring me 4 cards hain aur `10^9` 4 ka multiple hai, to har card 250000000 poore chakkar lagata hai aur ghar par khatam hota hai. Jo hal sach me `10^9` steps karta hai wo yahan sahi hoga par kabhi khatam nahi hoga. Ye dikhata hai ki `k` khud kaam ki maatra nahi hai.

**Example 3:** ek akela column `5 6 7 8` `k = 3` ke saath → `6 7 8 5`.

**Kyun ye example?** Poora block 1 column hai, to akeli ring upar se neeche padhi jaati hai, aur ek step har card ko neeche le jaata hai, sabse neeche wala card upar jaata hai. Ye check karta hai ki 1-column ring ek baar list hoti hai, do baar nahi.

**Example 4:** ek 3 × 3 block `1 2 3 / 4 5 6 / 7 8 9` `k = 1` ke saath → `4 1 2 / 7 5 3 / 8 9 6`.

**Kyun ye example?** Beech wala student 1 ki ring hai. Use 5 rakhna hai, aur `k mod 1 = 0` theek yahi kehta hai. Bahari ring `1 2 3 6 9 8 7 4` 1 step ghoomti hai: `4 1 2 3 6 9 8 7`, clockwise wapas likhi jaati hai.

Chalo Example 1 haath se karte hain, ring 0 se.

**Ring 0, padhna.** Top-left student `(0, 0)` se shuru karo aur row 0 par right chalo: `1 2 3 4 5`. Phir column 4 par neeche, kone ke theek neeche se: `10 15`. Phir row 2 par left, kone ke theek left se: `14 13 12 11`. Phir column 0 par upar, shuruaat ke theek neeche ruk kar: `6`. List hai

```
place:  0  1  2  3  4  5  6  7  8  9 10 11
card :  1  2  3  4  5 10 15 14 13 12 11  6
```

**Ring 0, ghumaana.** 1 step ke baad jagah `p` ka card jagah `p + 1` par jaata hai, aur jagah 11 ka card jagah 0 par. 5 steps ke baad jo card jagah `p` par tha wo jagah `(p + 5) mod 12` par baitha hai. Ise ulta socho: **jagah `p` ka naya card jagah `(p - 5) mod 12` ka purana card hai**. To jagah 0 ko purani jagah 7 (`14`) milti hai, jagah 1 ko purani jagah 8 (`13`), aur aise hi:

```
place:  0  1  2  3  4  5  6  7  8  9 10 11
card : 14 13 12 11  6  1  2  3  4  5 10 15
```

List ki bhasha me, aakhri 5 cards `14 13 12 11 6` aage aa gaye, aur baaki 7 cards 5 jagah aage khisak gaye.

**Ring 0, wapas likhna.** Wahi 12 jagahen usi order me chalo aur naye cards rakhte jao. Jagah 0 se 4 row 0 hain, to row 0 `14 13 12 11 6` banti hai. Jagah 5 `(1, 4)` hai aur use `1` milta hai. Jagah 6 kona `(2, 4)` hai aur use `2` milta hai. Jagah 7, 8, 9 aur 10 hain `(2, 3)`, `(2, 2)`, `(2, 1)` aur `(2, 0)`, aur unhe `3`, `4`, `5` aur `10` milte hain. Jagah 11 `(1, 0)` hai aur use `15` milta hai. Dekho kaise kone ke cards kono ke paar khisak gaye: `5` top-right kone se neeche `(2, 1)` tak gaya, aur `1` top-left kone se right column me.

**Ring 1.** Top-left `(1, 1)` hai. Row 1 par column 1 se column 3 tak right: `7 8 9`. Right column par row 2 se row 1 tak neeche: kuch nahi, kyunki top = bottom = 1. Aur yahi jaal hai: chalne ke liye koi bottom row aur koi left column nahi hai, kyunki wo phir se wahi students honge. List `7 8 9` hai, `L = 3`, `5 mod 3 = 2`, aur nayi list `8 9 7` hai (aakhri 2 cards `8 9` aage aaye).

Sab jod kar:

```
14 13 12 11  6
15  8  9  7  1
10  5  4  3  2
```

jo expected output hai.

Observations:

- **Ring ek circular list hai.** Use ek tay order me padhna 2D problem ko 1D bana deta hai, aur wapas likhne me wahi order use hota hai.
- **`L` cards ki ring har `L` steps me dohraati hai.** To sirf `s = k mod L` steps maayne rakhte hain, aur `s < L`.
- **Rings ek doosre se azaad hain.** Koi card apni ring nahi chhodta, to har ring akele aur kisi bhi order me ghumaayi ja sakti hai.
- **Har ring ki apni length hai.** Height `h` aur width `w` wale block me poori ring me `2(h + w) - 4` students hote hain, akeli row me `w`, akele column me `h`. Isliye `k mod L` har ring ke liye alag nikalna padta hai.

**Pehle ek galat mod.** Is chapter ke lesson ne spiral ke liye 4 loops use kiye the, to haath khud hi likh deta hai: top row, right column, bottom row, left column, bina kisi check ke. Example 1 par ring 1 me top = bottom = 1 aur left = 1, right = 3. Top row deti hai `(1,1) (1,2) (1,3)`. Right column row 2 se row 1 tak kuch nahi deta. Par bottom row, column 2 se neeche column 1 tak chal kar, phir se `(1,2) (1,1)` deti hai, aur left column kuch nahi deta. List `7 8 9 8 7` hai, `L = 5` ke saath. Ise `5 mod 5 = 0` se ghumaana `7 8 9 8 7` wapas likhta hai, jagah 3 aur 4 jagah 1 aur 0 ko overwrite karti hain, aur row `7 8 9` hi rehti hai. **Par ye galat jawab deta hai!** Row `8 9 7` honi chahiye. **Seekh: bottom row tabhi hai jab `top < bottom`, aur left column tabhi jab `left < right`. Wahi 2 checks jo spiral print ko ek cell do baar print karne se rokte hain, yahan bhi chahiye.**

**Doosra galat mod.** Kitni rings hain? "Har ring 2 rows aur 2 columns kha jaati hai, to `min(n, m) / 2` rings." 3 × 5 block par ye `3 / 2 = 1` ring hai, aur beech ki row `7 8 9` kabhi nahi ghoomti. **Par ye galat jawab deta hai!** Output beech me `8 9 7` ki jagah `7 8 9` dikhayega. Jab `min(n, m)` odd ho, aakhri ring patli hoti hai: ek row, ek column ya 1 student. **Seekh: rings ki ginti `(min(n, m) + 1) / 2` hai, jo upar round karti hai.**

**Teesra galat mod, disha ke baare me.** `new[p] = old[(p + s) % L]` likhna aasaan hai. Example 1 par ring 1, `s = 2` ke saath: jagah 0 ko purani jagah 2 (`9`) milti hai, jagah 1 ko purani jagah 0 (`7`), jagah 2 ko purani jagah 1 (`8`): `9 7 8`. **Par ye galat jawab deta hai!** Ye 2 steps anticlockwise hai. Khud se poochho ki jagah 0 ka card kahan pahunchta hai: clockwise use aage, jagah `s` par le jaata hai, to jagah `s` ko purani jagah 0 milti hai, matlab jagah `p` ko purani jagah `p - s` milti hai. **Seekh: disha 1 card se tay karo, aadhe yaad formula se nahi.**

### Brute force

Seedha tareeka kahani ke peeche chalta hai: `k` baar seeti bajao, aur har baar har ring ko 1 step chalao.

```
repeat k times:
    for each ring (as a list of places):
        last = card at the last place
        for p = L - 1 down to 1: card[p] = card[p - 1]
        card[0] = last
```

Ye saaf sahi hai: ye theek wahi karta hai jo PT teacher karte hain. Peeche se aage chalne ka matlab hai ki koi card copy hone se pehle overwrite nahi hota.

Ye kitna dheema hai? Har step har student ko chhoota hai, `n · m` students ko. `k = 10^9` aur `n · m = 2.5 · 10^5` ke saath ye `2.5 · 10^14` moves hain. `10^9` simple moves per second par bhi ye lagbhag 3 din hai, jabki limit 1 second hai. `k = 10^9` wala sabse chhota test bhi, ek 2 × 2 block, `4 · 10^9` moves maangta hai, jo pehle hi limit ke paar chala jaata hai.

Ek behtar brute force upar wala observation use karta hai: har ring ke liye `k mod L` single steps karo. Ye zyada se zyada `L - 1` steps hain, har ek me `L` moves, yaani har ring ke liye `O(L^2)`. Chhote blocks ke liye ye tez aur saaf sahi hai, jo ise accha checker banata hai, par 500 × 500 block me akeli bahari ring me 1996 students hain, aur saari rings ka jod lagbhag `3 · 10^8` moves hai, jo kai bhashaon me ab bhi bahut dheema hai.

Barbaadi kahan hai? Hum har card ko ek baar me 1 jagah, `s` baar, khiskaate hain, jabki humein pehle se pata hai ki wo kahan khatam hoga: `s` jagah aage. Har card ki ek chhalaang kaafi hai.

### Optimal

Har ring `t` ke liye, 0 se `(min(n, m) + 1) / 2 - 1` tak:

**Step 1: jagahen list karo.** `top = t`, `left = t`, `bottom = n - 1 - t`, `right = m - 1 - t` ke saath:

1. Row `top`, columns `left` se `right` tak.
2. Column `right`, rows `top + 1` se `bottom` tak.
3. Sirf agar `top < bottom`: row `bottom`, columns `right - 1` se neeche `left` tak.
4. Sirf agar `left < right`: column `left`, rows `bottom - 1` se neeche `top + 1` tak.

Chalo 4 shakalen check karte hain. `h = bottom - top + 1 ≥ 2` aur `w = right - left + 1 ≥ 2` wali poori ring ko `w + (h - 1) + (w - 1) + (h - 2) = 2(h + w) - 4` jagahen milti hain, sahi ginti. Akeli row (`h = 1`) ko `w + 0` milta hai, aur dono checks faltu loops ko band rakhte hain. Akele column (`w = 1`) ko `1 + (h - 1) = h` milta hai: pehla loop top cell deta hai aur doosra loop baaki, jabki check 4 left column ko rokta hai. Akele student ko 1 jagah milti hai.

**Step 2: un jagahon ke cards** usi order me `ring` me padho. `L = len(ring)`.

**Step 3: ghumao.** `s = k mod L`. Nayi list hai `moved[p] = ring[(p - s + L) mod L]`. Slices me: `moved = ring[L - s:] + ring[:L - s]`, aakhri `s` cards aage aa gaye. `mod` se pehle `L` jodna C++ aur Java me index ko non-negative rakhta hai, jahan negative number ka `%` negative hota hai.

**Step 4: wapas likho** `moved[p]` ko jagah `p` me.

Phir grid print karo.

Chalo ise Example 4 par chalaate hain, 3 × 3 block `k = 1` ke saath. Ring 0 me `top = left = 0`, `bottom = right = 2`. Jagahen: `(0,0) (0,1) (0,2)`, phir `(1,2) (2,2)`, phir (kyunki 0 < 2) `(2,1) (2,0)`, phir (kyunki 0 < 2) `(1,0)`. Ye 8 jagahen hain, aur `2(3 + 3) - 4 = 8`. Cards hain `1 2 3 6 9 8 7 4`. `s = 1 mod 8 = 1`, `moved = 4 1 2 3 6 9 8 7`. Wapas likhne par row 0 `4 1 2` hai, `(1,2)` ko 3 milta hai, `(2,2)` ko 6, `(2,1)` ko 9, `(2,0)` ko 8 aur `(1,0)` ko 7. Ring 1 me `top = bottom = left = right = 1`: sirf pehla loop chalta hai, jo `(1,1)` deta hai, `L = 1`, `s = 0`, aur 5 wahin rehta hai. Result `4 1 2 / 7 5 3 / 8 9 6` hai, jaisa chahiye tha.

> **Note:** Extra lists zaroori nahi hain. Tum list ke 3 hisse reverse bhi kar sakte ho (classic "array ko reversals se in place rotate karo") ya `std::rotate` use kar sakte ho. Par 1 ring ki copy zyada se zyada `2(n + m)` extra memory leti hai, aur index wala formula pressure me sahi likhna sabse aasaan hai.

**C++.**

```cpp
int rings = (min(n, m) + 1) / 2;
for (int t = 0; t < rings; t++) {
    int top = t, left = t, bottom = n - 1 - t, right = m - 1 - t;
    vector<pair<int, int>> cells;
    for (int j = left; j <= right; j++) cells.push_back({top, j});
    for (int i = top + 1; i <= bottom; i++) cells.push_back({i, right});
    if (top < bottom)
        for (int j = right - 1; j >= left; j--) cells.push_back({bottom, j});
    if (left < right)
        for (int i = bottom - 1; i > top; i--) cells.push_back({i, left});
    int L = cells.size();
    int s = (int)(k % L);
    vector<int> ring(L);
    for (int p = 0; p < L; p++) ring[p] = grid[cells[p].first][cells[p].second];
    for (int p = 0; p < L; p++) grid[cells[p].first][cells[p].second] = ring[(p - s + L) % L];
}
```

Jagahon ki list har ring ke liye ek baar banti hai aur do baar use hoti hai, padhne aur likhne ke liye, to 2 walks kabhi alag nahi ho sakte. `k` ko `long long` me padha jaata hai taaki `k % L` surakshit rahe, chahe limits badh jaayen.

**Java.**

```java
int rings = (Math.min(n, m) + 1) / 2;
int[] ci = new int[2 * (n + m)], cj = new int[2 * (n + m)];
for (int t = 0; t < rings; t++) {
    int top = t, left = t, bottom = n - 1 - t, right = m - 1 - t;
    int L = 0;
    for (int j = left; j <= right; j++) { ci[L] = top; cj[L++] = j; }
    for (int i = top + 1; i <= bottom; i++) { ci[L] = i; cj[L++] = right; }
    if (top < bottom)
        for (int j = right - 1; j >= left; j--) { ci[L] = bottom; cj[L++] = j; }
    if (left < right)
        for (int i = bottom - 1; i > top; i--) { ci[L] = i; cj[L++] = left; }
    int s = (int) (k % L);
    int[] ring = new int[L];
    for (int p = 0; p < L; p++) ring[p] = grid[ci[p]][cj[p]];
    for (int p = 0; p < L; p++) grid[ci[p]][cj[p]] = ring[(p - s + L) % L];
}
```

Java me sasta pair type nahi hai, to jagahen 2 parallel `int` arrays hain, jo bahari ring ki jagah ke saath ek baar banti hain (`2(n + m)` hamesha kaafi hai). Java me `-3 % 8` `-3` hai, C++ jaisa hi, isliye `+ L` zaroori hai.

**Ye sahi kyun hai?** 1 ring ke andar 1 step jagah `p` ke card ko jagah `(p + 1) mod L` bhejta hai. `k` steps ke baad wo `(p + k) mod L` par hai, aur kyunki `(p + k) mod L = (p + (k mod L)) mod L`, `s = k mod L` se ghumaana har card ko theek wahin rakhta hai jahan `k` steps rakhte. Alag rings kabhi koi student share nahi karti, to unhe ek ke baad ek ghumaana wahi result deta hai jo sabko ek saath ghumaana. Aur 2 checks wale 4 loops ring ke har student ko theek ek baar, clockwise order me, list karte hain, jaisa upar shakal wale check ne dikhaya.

**Complexity ke khaane.** Brute force `O(k · n · m)` hai, aur `k mod L` ke saath bhi `O(sum of L^2)`. Isse behtar kya ho sakta hai? Har student padhna aur print karna padta hai, to `O(n · m)` farsh hai. List wala tareeka har student ko constant baar chhoota hai (list, padha, likha, print), to wo us farsh tak pahunchta hai.

## Code likho

Agar 4 loops aur 2 checks saaf hain, to code chhota hai. Pehle sanity checks:

- Kya rings ki ginti `(min(n, m) + 1) / 2` hai, upar round karke?
- Kya bottom row sirf `top < bottom` par chalti hai, aur left column sirf `left < right` par?
- Kya right column aur left column un kono ko chhodte hain jo rows pehle le chuki hain (`top + 1` se `bottom`, aur `bottom - 1` se neeche `top + 1` tak)?
- Kya `s = k % L` har ring ke liye nikala gaya, `L` us ring ki asli length ke saath?
- Kya jagah `p` ko jagah `(p - s + L) % L` ka purana card mila (clockwise), `(p + s) % L` nahi?
- Kya ring wapas likhne se pehle copy hui, taaki koi card padhne se pehle overwrite na ho?
- Kya output 1 string me bana aur ek baar print hua?

**Input size ke baare me.** Sabse bade tests me `2.5 · 10^5` codes andar aur utne hi bahar hain, har taraf lagbhag 745 KB. C++ `ios::sync_with_stdio(false)` aur `cin.tie(nullptr)` use karta hai, Java `BufferedReader` wali `In` class, aur dono print karne se pehle output 1 string (ya `StringBuilder`) me jama karte hain.

**Brute force ke khilaaf test karo.** 10 × 10 tak ke random blocks aur random `k` wala stress loop patli ring ka bug turant pakad leta hai, kyunki lagbhag aadhe random blocks ka `min(n, m)` odd hota hai. Ye anticlockwise wali chook bhi pakadta hai, jab tak har ring ke liye `s` sanyog se 0 ya `L / 2` na ho, jo random `k` ke saath lagbhag kabhi nahi hota.

[[code-tabs]]

C++ aur Java programs step by step milte hain: grid padho, phir har ring ke liye jagahen list karo, cards padho, `s` se ghumao aur wapas likho, phir print karo. C version grid ko 1 flat array `g[i * m + j]` me rakhta hai aur har jagah ko 1 flat index ki tarah. JavaScript ek saade array ke saath yahi karta hai; `k` zyada se zyada `10^9` hai, to JavaScript number par `k % L` exact hai.

## Jaancho aur seekho

Chalo code ko Sample 1 par chalaate hain. Hum dekhte hain ki har ring ek list me padhi jaati hai, `k mod L` se ghoomti hai, aur wapas likhi jaati hai, aur phir 3 rows print hoti hain.

[[visual:card-rings-dry-run]]

Ring 0 12 cards padhti hai aur 5 se ghoomti hai; ring 1 akeli row `7 8 9` padhti hai aur `5 mod 3 = 2` se ghoomti hai. Print hui rows hain `14 13 12 11 6`, `15 8 9 7 1` aur `10 5 4 3 2`.

**Time complexity:** har student ek baar list hota hai, ek baar padha jaata hai, ek baar likha jaata hai aur ek baar print hota hai, to time `O(n · m)` hai. `k` ki value bilkul maayne nahi rakhti: `k = 10^9` ki keemat `k = 1` jitni hai. 500 × 500 block ke liye ye lagbhag `10^6` simple operations hain, step-by-step brute force ke `2.5 · 10^14` ke muqable.

**Space complexity:** grid ke liye `O(n · m)`, plus 1 ring ki list ke liye `O(n + m)`.

Dilchasp observations:

- **Rings grid problem ko array problem bana deti hain.** Yahi trick (list banao, list par hal karo, wapas likho) spirals, rings ke jod aur kisi picture ke bahari frame ko ghumaane me kaam aati hai.
- **`k mod L` hi poori speed-up hai.** `L` length ka cycle har `L` steps me dohraata hai, to bade counts `L` se chhote ho jaate hain. Yahi idea tumne array ko bade `k` se rotate karte waqt dekha tha.
- **Har ring ko apna `L` chahiye.** Bahari length se `k mod` le kar use har ring ke liye use karna ek chupa bug hai: andar ki rings chhoti hain.
- **Patli ring hi akela special case hai,** aur 2 chhote checks use bina kisi alag code path ke sambhaal lete hain.
- **Disha 1 card se tay hoti hai.** Clockwise ka matlab hai jagah 0 ka card jagah `s` par jaata hai.

Humne kaise test kiya:

- `k mod L` single steps wale brute force ne har chhota test check kiya.
- Odd `min(n, m)` wale blocks (3 × 5, 5 × 3, 3 × 7, 3 × 500, 500 × 5, 499 × 499) patli ring par khatam hote hain aur 4-sides loop aur `min(n, m) / 2` ginti ko pakadte hain.
- 3 × 3 block apna centre rakhta hai aur 1 student ki ring check karta hai.
- Akeli row aur akele column wale blocks (1 × 7, 4 × 1, 1 × 500, 500 × 1) bina kisi kone wali ring check karte hain.
- `k = 0`, 2 × 2 block par `k = 10^9`, aur 4 × 6 block par `k = 16` (dono ring lengths, 16 aur 8, ka multiple) check karte hain ki poore chakkar ring ko waisa hi chhodte hain.
- `(row · m + col) mod 100` ki tarah bichhe codes padosiyon ko alag rakhte hain, to galat jagah ka koi bhi card dikh jaata hai.
- 500 × 500 blocks par `10^9` ke paas ka `k` step-by-step simulation ko pakadta hai.

Aam galtiyan:

- 1 row ya 1 column wali ring ki 4 sides chalna, jo uske students do baar list karta hai.
- `min(n, m) / 2` rings ginna aur beech ki patli ring bhool jaana.
- `new[p] = old[(p + s) % L]`, jo rings ko anticlockwise ghumaata hai.
- Saari rings ke liye `k mod L` ki 1 hi value use karna, ya patli ring ke liye formula `2(h + w) - 4`, jahan wo galat length deta hai.
- C++ ya Java me `+ L` ke bina `(p - s) % L`, jo negative index deta hai.
- Grid me wapas likhna jabki usi ring ko abhi usse padh rahe ho.

Is chapter ke related problems: `spiral-kth-cell` (wahi 4 boundaries, 1 cell tak chalne ke liye), `layer-sums-rings` (wahi rings, ghumaane ki jagah jodi hui) aur `rotate-anticlockwise-in-place` (poore grid ko 90° ghumaana, jo har ring ko uski apni length ke ek chauthai se khiskaata hai).

Interview follow-ups:

- **Agar odd number wali rings anticlockwise ghoomen to?** Even `t` ke liye `s` aur odd `t` ke liye `L - s` (mod `L`) use karo; baaki code waisa hi rehta hai.
- **Agar `O(1)` extra memory hi use karni ho to?** Jagahon ki list par 3 reversals se ring ko in place ghumao: saari `L` jagahen reverse karo, phir pehli `s`, phir baaki. Jagahen index se nikaali ja sakti hain, to koi list store nahi hoti.
- **Square ka 90° ghumaav isse kaise juda hai?** `n × n` block par ring `t` ki side `w = n - 2t` aur length `4(w - 1)` hai; 90° clockwise ghumaav har card ko uski ring par `w - 1` jagah khiskaata hai. To matrix rotate karna yahi problem hai, har ring ke liye alag `s` ke saath.
- **Agar bahut se queries hon "`k` steps ke baad `(i, j)` par kaunsa card hai?"** `(i, j)` ki ring dhoondho, us ring me uski jagah `p` formula se (bina list ke), aur jawab do `old[(p - s + L) mod L]`, phir se formula se. Har query `O(1)` hai.

**Revision card:** ring `t` = top row, right column, bottom row agar `top < bottom`, left column agar `left < right`; `(min(n, m) + 1) / 2` rings; har ring ke liye `s = k mod L`; jagah `p` ko `old[(p - s + L) % L]` milta hai; `O(n · m)`, `k` chahe jo ho.

**Jab steps ki bahut badi ginti cheezon ko ek cycle me ghumaati hai, pehle use cycle ki length se chhota karo, aur jab rectangle ke border par chalo, to check karo ki uski abhi bhi bottom aur left side hai.**
