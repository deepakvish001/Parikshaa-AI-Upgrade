## Samasya

**`n` rozana cash farak `a[1..n]` (kuch negative) aur bundle ka size `k` diya hai. Lagaatar dinon ke us sabse lambe stretch ki length dhoondho jiska total `k` ka multiple ho. 0 ka total ya negative multiple bhi ginta hai. Agar koi stretch nahi chalta to 0 print karo.**

```
Input:
7 4
-3 4 2 -1 5 -6 1

Output:
5
```

Din 2 se 6 dete hain `4 + 2 - 1 + 5 - 6 = 4`, 4 rupaye ka ek bundle. 6 ya 7 dinon ke kisi stretch ka total 4 ka multiple nahi hai: 7 din 2 dete hain, din 1 se 6 1 dete hain, aur din 2 se 7 5 dete hain. To jawab 5 hai.

## Samasya samjho

Turant code par mat koodo. Pehle pakka karte hain ki hum kya naap rahe hain aur kya chhod sakte hain.

Ek **stretch** din `l` se `r` tak hai, `l ≤ r` ke saath. Uska total `a[l] + ... + a[r]` hai, aur wo **theek-theek nipat sakta hai** jab wo total kisi poore number `t` ke liye `k · t` ho. `k = 4` ke saath totals 4, 8, 0, -4 aur -12 sab chalte hain; 1, -2 aur 6 nahi. Hume chalne wale stretches me sabse bada `r - l + 1` chahiye.

Wo details jo output tay karti hain:

- **Hum length print karte hain, din nahi.** Agar length 5 ke do alag stretch dono chalte hain, to jawab bas 5 hai. Tie ke kisi niyam ki chinta nahi.
- **0 `k` ka multiple hai.** Jis stretch me zyada cash aur kam cash ek doosre ko kaat dete hain, wo 0 bundles se nipat jaata hai.
- **Negative totals ginte hain.** Agar kuch dinon me box 8 rupaye kam tha aur `k = 4`, to wo doosri taraf 2 bundles hain.
- **Jawab 0 ho sakta hai.** Agar kam se kam 1 din ka koi stretch nahi chalta, to hum 0 print karte hain. Ye length 0 ka stretch nahi, "koi nahi" hai.
- **Jawab `n` ho sakta hai.** Agar saare dinon ka total `k` ka multiple hai, to poori list jeetti hai.

Lengths ke baare me ek chhoti par kaam ki baat: din `d + 1` se din `i` tak ke stretch me `i - d` din hain. Tez tareeke me hum stretch se uske do prefix indexes ke zariye milenge, `d = l - 1` aur `i = r`, aur tab uski length seedhe `i - d` hai, bina `+ 1` ke. Ise abhi saaf rakhna baad me ek off-by-one bachaata hai.

Remainder kaam me lene se pehle negative numbers ke liye uska matlab pakka kar lena achha hai. `x` ka `k` se remainder wo number `m` hai jisme `0 ≤ m ≤ k - 1` aur `x - m` `k` ka multiple hai. To -3 ka 4 se remainder 1 hai, kyunki `-3 = 4 · (-1) + 1`. Total theek tab nipat sakta hai jab uska remainder 0 ho.

Hal ka dhaancha, hal jaanne se pehle:

```
read n, k, a -> for every stretch (l, r): is total(l..r) a multiple of k? -> keep the largest r - l + 1 -> print it (0 if none)
```

> **Note:** Stretches par "sabse lamba" aur "ginti" wale problems ek jaise dikhte hain, par map se alag cheezein chahte hain. Ginti ko chahiye ki har key kitni baar aayi. Sabse lambe ko chahiye ki har key pehli baar kahan aayi. Loop likhne se pehle tay karo ki tumhe kaunsa chahiye.

### Input ke baare me sawaal

- Kitne din? **1 se 2 · 10^5 tak.**
- Ek farak kitna bada? **-10^9 se 10^9 tak.** Negative, zero aur positive.
- `k` kitna bada? **1 se 10^9 tak.** Kabhi 0 nahi, to `% k` surakshit hai. Size `k` ke array ke liye bahut bada.
- Prefix total kitna bada ho sakta hai? **Size me `2 · 10^5 · 10^9 = 2 · 10^14` tak.** 64 bits.

### Output ke baare me sawaal

- Kya hamesha jawab hai? **Haan,** 0 se `n` tak ki ek length.
- Kya ye `int` me aata hai? **Haan,** ye zyada se zyada 2 · 10^5 hai. Sirf prefix ko 64 bits chahiye.
- Kya ye unique hai? **Haan,** ye ek number hai.

Chhote sawaal, aur ye pehle hi bata dete hain: 64-bit prefix, size `k` ke array ki jagah map, aur jawab jo 0 se shuru hota hai.

Ab hum task jaante hain. Chalo hal dhoondhte hain.

## Hal tak pahuncho

Chalo pehle kuch cases haath se nikaalte hain.

**Example 1:** `n = 7, k = 4`, farak `-3 4 2 -1 5 -6 1` → `5`.

**Kyun ye example?** Isme negative values hain, aur running total 0 se neeche shuru hokar uske upar jaata hai. Best stretch beech me hai, to na wo din 1 par shuru hota hai na din `n` par khatam.

**Example 2:** `n = 5, k = 3`, farak `1 2 3 -3 3` → `5`.

**Kyun ye example?** Poori list ka jod 6 hai, jo 3 ka multiple hai, to jawab `n` hai. Best stretch din 1 se shuru hota hai, jo tez tareeke ke liye ek khaas case hai.

**Example 3:** `n = 3, k = 5`, farak `1 1 1` → `0`.

**Kyun ye example?** Har stretch ka total 1, 2 ya 3 hai, to kuch nahi chalta aur jawab 0 hai. Ye jaanchta hai ki hum nakli length print na karein.

Chalo Example 1 par index 0 se shuru karte hain, aur kyunki hume sabse lamba chahiye, pehle sabse lambe stretches aazmaate hain:

- Length 7, din 1 se 7: `-3 + 4 + 2 - 1 + 5 - 6 + 1 = 2`. Remainder 2. Nahi.
- Length 6, din 1 se 6: `2 - 1 = 1`. Nahi. Din 2 se 7: `2 + 3 = 5`. Remainder 1. Nahi.
- Length 5, din 1 se 5: `-3 + 4 + 2 - 1 + 5 = 7`. Nahi. Din 2 se 6: `4 + 2 - 1 + 5 - 6 = 4`. **Haan.**

Hum pehli chalne wali length par ruk jaate hain: 5. Ye sahi tareeka hai, aur jab jawab lamba ho to jaldi hai. Par agar jawab 0 ho, to ye kehne se pehle har length ka har stretch jaanchta hai.

Observations:

- **Har stretch ka total prefixes ka fark hai.** `pre[0] = 0` aur `pre[i] = a[1] + ... + a[i]` ke saath, `l..r` ka total `pre[r] - pre[l - 1]` hai.
- **Sliding window nahi lagta.** Negative values ke saath stretch badhaane se uska total ghat sakta hai, to "bahut bada ho to sikodo" jaisa koi niyam nahi.
- **Sirf remainders maayne rakhte hain.** Total me ek poora bundle jodne se ye nahi badalta ki wo nipat sakta hai ya nahi.
- **Fixed end ke liye sabse lamba stretch sabse pehle chalne wale start ka hai.** Agar din `3..9` aur `6..9` dono chalte hain, to `3..9` lamba hai.

### Brute force

Har start aazmao, end ko running total ke saath badhao, aur chalne wali sabse lambi length rakho.

```
best = 0
for l = 1 to n:
    total = 0
    for r = l to n:
        total = total + a[r]
        if total % k == 0: best = max(best, r - l + 1)
print best
```

Ye sahi hai: har stretch ek baar jaancha jaata hai. `total % k == 0` negative totals ke liye bhi sahi hai, kyunki 0 ka remainder har language me 0 hai.

Ye kitna dheema hai? Ye saare `n(n + 1) / 2` stretches dekhta hai. `n = 2 · 10^5` ke liye ye lagbhag **2 · 10^10** jod aur remainders hain, C++ me dasiyon second, jabki limit 1 second hai. Haath wale run ka "sabse lamba pehle" kram bhi ise nahi bachaata: jab jawab chhota ya 0 ho, ye phir bhi lagbhag har stretch jaanchta hai. Chhote tests par brute force hamara checker hai, `brute.py`.

Kharcha har total nikaalne me nahi hai; running total use pehle se O(1) bana deta hai. Kharcha stretches ki ginti me hai. Tez chalne ke liye hume kai starts ka faisla ek saath karna hoga.

Kya haath wale run ka "sabse lamba pehle" kram behtar idea ho sakta hai? Ye length `n` aazmaata hai, phir `n - 1`, aur aise hi, aur us pehli length par rukta hai jisme koi chalne wala stretch ho. Prefix sums ke saath har stretch ek ghataav hai, to length `L` ke `n - L + 1` checks lagte hain. Agar jawab `n` hai, to ye 1 check hai. Par Example 3 par, aur jawab 0 wale kisi bhi input par, ye har length 1 tak aazmaata hai aur saare `n(n + 1) / 2` stretches jaanchta hai. Worst case nahi badalta, aur hamare tests me aise bade inputs hain jinka jawab 0 hai. Achha kram tabhi madad karta hai jab input meharbaan ho. Hume aisa idea chahiye jiska kharcha jawab par nirbhar na kare.

### Optimal

Chalo "stretch chalta hai" ko uske do prefixes ki baat me badalte hain.

`l..r` ka total `pre[r] - pre[l - 1]` hai. Har prefix ko poore bundles plus remainder likho: `pre[i] = k · q_i + m_i`, `0 ≤ m_i ≤ k - 1` ke saath. Tab

```
pre[r] - pre[l - 1] = k · (q_r - q_(l-1)) + (m_r - m_(l-1))
```

Pehla hissa `k` ka multiple hai. Doosra hissa `-k` aur `k` ke theek beech hai, aur wahan `k` ka akela multiple 0 hai. To:

**Stretch `l..r` theek tab nipat sakta hai jab `pre[r]` aur `pre[l - 1]` ka remainder same ho.**

Ab end `r` ko fix karo. Har start `l` jiska `pre[l - 1]` `pre[r]` wale remainder dabbe me hai, chalta hai. Unme se sabse lamba stretch **sabse chhota** aisa index `l - 1` use karta hai. To har remainder ke liye hume sirf ek number chahiye: **wo pehla prefix index jahan wo remainder dikha.** Baad ki occurrences kisi bhi aane wale end ke liye kabhi lamba stretch nahi de sakti, kyunki pehla hamesha zyada baayein hai.

Isse loop milta hai. Remainder se uske pehle index tak ek map `first` rakho. `i = 1..n` par chalo:

- `rem` nikaalo, `pre[i]` ka remainder.
- Agar `rem` map me nahi hai, to `first[rem] = i` store karo. Ye prefix baad me kisi stretch ka baayan sira ho sakta hai.
- Agar `rem` pehle se hai, to din `first[rem] + 1` se din `i` tak ka stretch chalta hai. Uski length `i - first[rem]` hai. Use `best` se compare karo, aur **`first[rem]` mat badlo**.

Map **`{0: 0}`** se shuru hota hai: prefix `pre[0] = 0` index 0 ka hai, din 1 se pehle, aur uska remainder 0 hai. Ye din 1 se shuru hone wale har stretch ka baayan sira hai.

Chalo Example 1 ko `k = 4` ke saath chalate hain. Map `{0: 0}` aur `best = 0` se shuru hota hai.

- Din 1: `pre = -3`, remainder 1. Naya, `first[1] = 1` store karo.
- Din 2: `pre = 1`, remainder 1. Index 1 par dikha tha, length `2 - 1 = 1` (akela din 2, total 4). `best = 1`.
- Din 3: `pre = 3`, remainder 3. Naya, `first[3] = 3` store karo.
- Din 4: `pre = 2`, remainder 2. Naya, `first[2] = 4` store karo.
- Din 5: `pre = 7`, remainder 3. Index 3 par dikha tha, length `5 - 3 = 2` (din 4 se 5, total 4). `best = 2`.
- Din 6: `pre = 1`, remainder 1. Index 1 par dikha tha, length `6 - 1 = 5` (din 2 se 6). `best = 5`.
- Din 7: `pre = 2`, remainder 2. Index 4 par dikha tha, length `7 - 4 = 3`. `best` 5 hi rehta hai.

Hum 5 print karte hain. Din 6 dekho: remainder 1 index 1 par dikha aur phir index 2 par. Kyunki humne index 1 rakha, stretch 5 din lamba hai. Agar map index 2 par update ho jaata, to humein sirf 4 din milte.

Example 2 shuruaati entry ko kaam karte dikhata hai. `1 2 3 -3 3` ke prefixes `1, 3, 6, 3, 6` hain, aur 3 se unke remainders `1, 0, 0, 0, 0`. Din 2 par remainder 0 index 0 par milta hai, length 2. Din 5 par bhi wo index 0 hai, length 5. `{0: 0}` ke bina pehla 0 index 2 par store hota, aur best `5 - 2 = 3` hota.

Example 3 shaant case hai. `1 1 1` ke prefixes `1, 2, 3` hain, aur `k = 5` ke saath unke remainders `1, 2, 3`. Har ek apne aane par naya hai, to har din sirf apna index store karta hai aur candidate 0 hai. `best` kabhi 0 se nahi hilta, aur hum 0 print karte hain, theek wahi "koi nahi" jo statement maangta hai. Kuch khaas nahi karna pada: 0 ka jawab bas "koi remainder kabhi dobara nahi aaya" hai.

Ab lalchaane wale galat raaste.

Pehla hai negative number ka remainder. Example 1 me pehla prefix -3 hai. C++, Java, C aur JavaScript me `-3 % 4` **-3** hai, 1 nahi. Ye languages quotient ko 0 ki taraf round karti hain, to remainder baayein hisse ka sign copy kar leta hai. Python neeche round karta hai, aur uska `-3 % 4` 1 hai. Raw `pre % k` ko key banane par prefix -3 dabba -3 me baithta hai aur prefix 1 dabba 1 me. Inka fark theek ek bundle hai, par map inhe kabhi nahi milata. Example 1 par program tab sirf din 3 se 6 dhoondhta hai (dabba 1 pehli baar din 2 par dikha), length 4. **Lekin ye galat jawab hai!** Ye bug har us test par chhup jaata hai jahan saare prefixes ka sign same ho. Ilaaj hai remainder ko `0..k - 1` me khiskaana:

```
rem = ((pre % k) + k) % k
```

Java me `Math.floorMod(pre, k)` yahi karta hai.

> **Note:** Agar prefix negative ho sakta hai aur tum C++, Java, C ya JavaScript me `pre % k` ko key, index ya comparison me use karte ho, to `((pre % k) + k) % k` ya `Math.floorMod(pre, k)` likho. Ek negative number par haath se jaancho: -3 ka 4 se remainder 1 aana chahiye.

Doosra galat raasta hai har baar map update karna: har din `first[rem] = i`. Ye aasan chook hai, kyunki is problem ke counting version me map har din update hota hai. Yahan ye "pehla index" ko "aakhri index" bana deta hai, aur `i - last[rem]` `i` par khatam hone wala **sabse chhota** milta stretch hai, sabse lamba nahi. Example 1 par ye bhi 4 print karta hai. Seekh: jab sabse lamba chahiye, to map har key ke liye ek baar likha jaata hai aur uske baad sirf padha jaata hai.

Teesra galat raasta hai `{0: 0}` bhoolna. Example 1 par isse kuch nahi badalta, kyunki jawab din 1 se shuru nahi hota. Example 2 par ye 5 ki jagah 3 print karta hai. Prefixes wale har "sabse lamba stretch" problem me ek candidate din 1 se shuru hota hai, aur index 0 hi wo akela tareeka hai jisse map use dekh sakta hai.

Chautha idea size ki wajah se fail hota hai: length `k` ka array `first`, "nahi dikha" se bhara. `k` 10^9 tak hone par ye gigabytes hai. Map zyada se zyada `n + 1` keys rakhta hai, `k` chahe jo ho.

**Ye sahi kyun hai?** Kisi bhi end `i` ke liye, `i` par khatam hone wale chalne wale stretches theek wo hain jinke baayein prefix index `d = l - 1` ka remainder `pre[i]` jaisa hai. Unme se sabse lambe ka `d` sabse chhota hai, aur `first[rem]` `0..i - 1` me us remainder wala theek sabse chhota index hai, kyunki hum har remainder ko uske pehle aane par store karte hain aur kabhi nahi badalte. To `i - first[rem]` `i` par khatam hone wala sabse lamba stretch hai, aur saare `i` par maximum kul sabse lamba stretch. Agar koi remainder kabhi dobara nahi aata, to koi stretch nahi chalta, aur `best` 0 rehta hai.

**C++: khiskaaya hua remainder, `try_emplace` pehla index rakhta hai.**

```cpp
unordered_map<long long, int> first;
first[0] = 0;
long long pre = 0;
int best = 0;
for (int i = 1; i <= n; i++) {
    pre += a[i];
    long long rem = ((pre % k) + k) % k;
    int j = first.try_emplace(rem, i).first->second;
    best = max(best, i - j);
}
cout << best << "\n";
```

`try_emplace(rem, i)` `i` ko sirf tab insert karta hai jab `rem` naya ho, aur dono haalat me store hui entry lautata hai. Naye remainder ke liye `j = i`, candidate 0 hai aur kuch nahi badalta. Purane ke liye `j` uska pehla index hai. Ye "naya ya purana" niyam ek line me likh deta hai, bina doosre lookup ke.

**Java: `Math.floorMod` aur `putIfAbsent`.**

```java
HashMap<Long, Integer> first = new HashMap<>();
first.put(0L, 0);
long pre = 0;
int best = 0;
for (int i = 1; i <= n; i++) {
    pre += a[i];
    long rem = Math.floorMod(pre, k);
    Integer old = first.putIfAbsent(rem, i);
    int j = (old == null) ? i : old;
    best = Math.max(best, i - j);
}
System.out.println(best);
```

`putIfAbsent` `i` ko sirf nayi key ke liye store karta hai aur purani value lautata hai, ya `null` jab key nayi thi. Key `Long` hai, to shuruaati entry `0L` hai. `best` `int` ho sakta hai, kyunki wo zyada se zyada `n` hai.

Bina map ka bhi ek tareeka hai, aur hamara C solution wahi use karta hai: saare `n + 1` prefixes ke jode `(remainder, index)` banao, unhe remainder aur phir index se sort karo, aur barabar remainders ke har group me sabse lamba stretch aakhri index minus pehla hai. Ye O(n log n) hai, aur wahi idea doosre kone se dikhata hai: ek remainder dabbe me sirf sabse baayan aur sabse daayan prefix maayne rakhte hain.

## Code likho

Agar remainder wala tark saaf hai, to ye hissa chhota hai. Pehle sanity checks:

- Kya prefix 64-bit hai?
- Kya Python ke bahar remainder `0..k - 1` me khiskaaya gaya?
- Kya map `{0: 0}` se shuru hota hai?
- Kya remainder sirf pehli baar dikhne par store hota hai, kabhi overwrite nahi?
- Kya candidate `i - first[rem]` hai, yaani `first[rem] + 1` se `i` tak ke din?
- Kya `best` 0 se shuru hota hai, taaki "koi stretch nahi" 0 print kare?

[[code-tabs]]

Python, C++, Java aur JavaScript programs remainder se pehle index tak ke map ke saath dinon par ek baar chalte hain. C program jode `(remainder, index)` sort karke har group naapta hai. JavaScript me prefixes 2^53 se kaafi neeche rehte hain, to saade numbers exact hain. Java input `In` reader se padhta hai.

## Jaancho aur seekho

Chalo code ko Example 1 par chalate hain aur dekhte hain ki map tika rehta hai jabki best badhta hai.

[[visual:exact-note-dry-run]]

Prefixes ke remainders 1, 1, 3, 2, 3, 1, 2 hain. Remainder 1 din 1 par index 1 par store hota hai aur kabhi nahi hilta. Din 6 par wo din 2 se din 6 ka stretch deta hai, length 5.

**Time complexity:** average me O(n). Har din ek jod, ek remainder aur ek map operation karta hai. `n = 2 · 10^5` ke liye ye 10^6 se kam saade steps hain, brute force ke 2 · 10^10 ke muqable. Sorting wala version O(n log n) hai.

**Space complexity:** map ke liye O(n), zyada se zyada `n + 1` keys.

Dilchasp observations:

- **Same remainder, divisible fark.** Barabar remainders wale do prefixes hamesha aise stretch ko gherte hain jiska total `k` ka multiple hai.
- **Sabse lambe ko pehli occurrence chahiye; ginti ko saari.** Wahi remainders dono sawaalon ka jawab dete hain, map me alag value ke saath.
- **Ek baar likho, baar-baar padho.** "Sabse lamba" problems me key ki entry uske pehle aane par set hoti hai aur uske baad sirf padhi jaati hai.
- **Nayi key ka candidate 0 hai.** Naye remainder ko "pehla index = `i`" maanna loop ko ek jaisa aur bekhatar banata hai.
- **`{0: 0}` khaali prefix hai,** din 1 se shuru hone wale har stretch ka baayan sira.

Humne kaise test kiya:

- Brute force ne, har stretch jaanch kar, har chhota test jaancha.
- Jin tests me running total 0 paar karta hai, moderate `k` ke saath, wo raw negative remainder ko pakadte hain. Pehla sample bhi yahi karta hai.
- Ek test jisme remainder 0 6 baar dohraata hai, aur pehla sample, aakhri index rakhne wale map ko pakadte hain.
- Jin tests me poori list `k` ka multiple hai, wo gayab `{0: 0}` ko pakadte hain; unka jawab `n` hai.
- Sirf positive values aur bahut bade `k` wale tests me koi remainder nahi dohraata, to jawab 0 hai.
- `n = 2 · 10^5` wale tests brute force ko 20 second se zyada chalaate hain.

Ek hidden edge test haath se chalaana achha hai: `k = 4` aur `-1 -1 -1 5 1`. Prefixes `0, -1, -2, -3, 2, 3` hain, sahi remainders `0, 3, 2, 1, 2, 3` ke saath. Remainder 3 index 1 par aur phir index 5 par aata hai, to din 2 se 5 chalte hain, length 4 (`-1 - 1 + 5 + 1 = 4`). Raw C++ remainders `0, -1, -2, -3, 2, 3` sab alag hain, to buggy program 0 print karta hai.

Doosra edge test overwrite karne wale map par nishana hai: `k = 5` aur `5 0 0 0 0 1`. Prefixes `5, 5, 5, 5, 5, 6` hain, to remainder 0 indexes 0, 1, 2, 3, 4 aur 5 par aata hai. Pehla index rakhne par din 5 naapta hai `5 - 0 = 5`: din 1 se 5, total 5. Overwrite karne wala map har din remainder 0 ko aage khiskaata hai, to har din wo sirf 1 naapta hai, aur 1 print karta hai. Hit ke baad zeros "pehle" aur "aakhri" ko door karne ka classic tareeka hain.

Ye problem aur `stretches-divisible-by-k` wahi remainders padhte hain, to ek pass dono ka jawab de sakta hai: stretches ki ginti ke liye har remainder ka count rakho, aur sabse lambe ke liye uska pehla index. Do maps keys par kabhi asahmat nahi hote. Wo har key ke baare me bas alag baat rakhte hain, aur dono problems ka poora fark yahi hai.

Aam galtiyan:

- Negative remainder ko key banaana.
- Har din map update karna, jo aakhri index rakhta hai.
- `{0: 0}` bhoolna.
- `i - first[rem] + 1` naapna, jo ek din zyada ginta hai: stretch `first[rem] + 1` se shuru hota hai.
- `best` ko 0 ki jagah 1 ya `-1` se shuru karna.
- Size `k` ka array banane ki koshish.

Is chapter ke related problems: `stretches-divisible-by-k` (wahi remainders, par stretches gino), `longest-zero-total-stretch` (wahi pehli-occurrence map, key ke roop me prefix khud), aur `longest-target-stretch-signed` (`pre - k` ke lookup ke saath pehli-occurrence map).

Interview follow-ups:

- **Agar stretch khud print karna ho, tie par sabse pehla?** `best_l` aur `best_r` rakho, aur unhe sirf strictly lambe candidate par badlo. Kyunki `i` badhta hai, best length ka pehla mila stretch wahi hai jo sabse pehle khatam hota hai.
- **Agar iski jagah sabse chhota aisa stretch chahiye?** Har remainder ka aakhri index rakho, ulta chunaav. Ye theek is problem ka "galat" map hai, jaan-boojh kar use kiya hua.
- **Agar `k` chhota ho, maan lo 10^5 tak?** -1 se bhara size `k` ka array map ki jagah le leta hai aur tez hai.
- **Agar wo sabse lamba stretch chahiye jiska total remainder `t` chhode?** `rem` ki jagah remainder `(rem - t) mod k` ka pehla index dhoondho.
- **Agar values itni badi hon ki prefix 64 bits se overflow ho?** Sirf remainder rakho: `rem = (rem + a[i] mod k) mod k`.

**Revision card:** `first = {0: 0}`; har din `pre += a[i]`, `rem = ((pre % k) + k) % k`; agar `rem` naya hai to `first[rem] = i` store karo, warna `best = max(best, i - first[rem])`; kabhi overwrite nahi. O(n), 64-bit prefix.

**Same remainder wale do prefixes ek divisible stretch ko gherte hain: use sabse lamba banane ke liye sirf ye yaad rakho ki har remainder pehli baar kahan dikha, aur kisi baad ki copy ko use hilaane mat do.**
