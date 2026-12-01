## Samasya

**`n` cards diye hain jin par multipliers `a[1..n]` hain (har ek 1 se 1000 tak) aur ek limit `K`. Lagaatar cards ke un blocks ko gino jinka product `K` se strictly kam hai.**

```
Input:
5 20
4 2 3 1 5

Output:
11
```

5 akele cards sab 20 se kam hain. 4 jode 8, 6, 3 aur 5 dete hain, sab 20 se kam. 3 triples me se `2 · 3 · 1 = 6` aur `3 · 1 · 5 = 15` jeet te hain, par `4 · 2 · 3 = 24` nahi. 4 ya 5 cards ke har block me ek haarne wala triple hai ya wo aur bhi bada hai. To jawab `5 + 4 + 2 = 11` hai.

## Samasya samjho

Turant code par mat koodo. Pehle pakka karte hain ki hum theek kya gin rahe hain.

Ek **block** ek jodi `(l, r)` hai jahan `l ≤ r`: cards `l, l + 1, ..., r`. Do blocks alag hain jab unka start ya end alag ho. To `n` cards ke saath kul `n · (n + 1) / 2` blocks hain. `n = 5` par ye 15 hai, aur example me unme se 11 jeet te hain.

Block ka niyam hai: **product `K` se strictly kam**. `K` ke barabar matlab haar. Ye ek shabd "strictly" kai jawab tay karta hai, isliye ise dimaag me bold rakho.

Ab wo baatein jo hal ki shakal banati hain:

- **Har card kam se kam 1 hai.** Kam se kam 1 wale number se multiply karne par product kabhi chhota nahi hota. To block me card jodne par product badhta hai ya utna hi rehta hai.
- **Isse niyam monotone ban jaata hai.** Agar block `l..r` haarta hai (product kam se kam `K`), to use rakhne wala har block bhi haarta hai. Agar block `l..r` jeet ta hai, to uske andar ka har block bhi jeet ta hai.
- **`K` 1 ho sakta hai.** Tab koi block nahi jeet sakta, kyunki sabse chhota product 1 hai, aur 1, 1 se kam nahi hai. Jawab 0 hai.
- **Jawab bahut bada ho sakta hai.** Agar saare cards 1 hain aur `K ≥ 2`, to har block jeet ta hai: `n · (n + 1) / 2`, jo `n = 10^5` par `5000050000` hai. Ye `2^31 - 1 = 2147483647` se zyada hai, to count ko 64-bit type chahiye.

Hal ka dhaancha, hal jaanne se pehle:

```
read a, K -> for every block decide "product < K" without multiplying everything again -> count -> print
```

> **Note:** Jab window ki values ek quantity ko sirf ek taraf dhakel sakti hain (yahan: window badhne par product sirf badhta hai), to "kya ye window acchi hai?" wala sawaal monotone hai. Monotone sawaal theek wahi hain jinka jawab variable-size sliding window de sakti hai.

### Input ke baare me sawaal

- Kitne cards? **1 se 10^5 tak.**
- Ek card kitna bada? **1 se 1000 tak.** Na zero, na negative. Ye zaroori hai: 0 har product ko 0 bana deta, aur negative number sign palat deta.
- `K` kitna bada? **1 se 10^6 tak.**
- Kya product overflow ho sakta hai? **Haan, agar laaparwaahi ki.** 1000 wale 10^5 cards ka product `10^300000` hai. Lambe block ko kabhi fixed-size integer me multiply mat karo. Hamari window sirf `K` se kam wale products rakhegi, ek aur card se guna, to `10^6 · 1000 = 10^9` se kam.

### Output ke baare me sawaal

- Kya jawab 0 ho sakta hai? **Haan,** jaise jab `K = 1`, ya jab har card kam se kam `K` ho.
- Kitna bada ho sakta hai? **`5000050000` tak.** C++ me `long long` aur Java me `long` use karo.
- Kya sirf ek sahi jawab hai? **Haan,** ye ek ginti hai.

Chhote sawaal, par har ek code badalta hai: 64-bit count, strict `<`, aur `K = 1` ke liye ek guard.

Ab kaam pata hai. Chalo hal dhoondhte hain.

## Hal tak pahuncho

Kuch cases haath se karte hain.

**Example 1:** `K = 20`, cards `4 2 3 1 5` → `11`.

**Kyun ye example?** Isme chhote numbers hain jinhe dimaag me multiply kar sakte hain, window ko do baar sikudna padta hai (24 par aur 30 par), aur aakhri windows ke size alag hain. Pattern dikhane ke liye kaafi bada hai aur kaagaz par khatam karne ke liye kaafi chhota.

**Example 2:** `K = 1`, cards `1 1 1` → `0`.

**Kyun ye example?** Ye sabse chhota `K` hai. Har product kam se kam 1 hai, to kuch nahi jeet ta. Yahi wo jagah hai jahan laaparwaah shrink loop array ke end se bahar bhaagta hai, jaise hum dekhenge.

**Example 3:** `K = 6`, cards `2 3 1 6` → `4`.

**Kyun ye example?** Teen alag blocks ka product theek 6 hai: card 6, jodi `2 · 3` aur jodi `1 · 6`. Jo hal `<` ki jagah `≤` use karta hai wo inhe gin leta hai aur 8 print karta hai. Ye example shabd "strictly" ka test hai.

Example 1 par index 0 se shuru karte hain aur block ka **right end** fix karte hain, phir poochhte hain: kaunse starts chalte hain?

- Right end card 0 par (4): block `4` → 4 jeet ta. 1 block.
- Right end card 1 par (2): blocks `2` aur `4 2` → 2 aur 8 jeet te. 2 blocks.
- Right end card 2 par (3): `3` → 3, `2 3` → 6, `4 2 3` → 24. Pehle 2 jeet te. 2 blocks.
- Right end card 3 par (1): `1`, `3 1` → 3, `2 3 1` → 6, `4 2 3 1` → 24. Pehle 3 jeet te. 3 blocks.
- Right end card 4 par (5): `5`, `1 5` → 5, `3 1 5` → 15, `2 3 1 5` → 30. Pehle 3 jeet te. 3 blocks.

Kul `1 + 2 + 2 + 3 + 3 = 11`. Sahi.

Har line ki shakal dekho: fixed right end ke liye jeetne wale hamesha **sabse chhote blocks** hain, aur phir kisi start par product `K` tak pahunchta hai aur har lamba block bhi haarta hai. Ye monotone niyam ka kaam hai. To har right end ke liye jeetne wale theek wo starts hain jo kisi `left` se `right` tak hain, aur unki ginti `right - left + 1` hai.

Observations:

- **Fixed right end ke liye jeetne wale starts ek range `left..right` banate hain.** Start ko aur left le jaane se bas aur cards multiply hote hain.
- **Agle right end ka `left` kabhi chhota nahi hota.** Agar `a[left - 1..right]` pehle hi haar chuka, to `a[left - 1..right + 1]` bhi haarta hai (ek aur card, kam se kam 1). To `left` sirf aage badhta hai.
- **To hum blocks ko unke right end se gin sakte hain.** Blocks ko ek-ek karke list karne ki zaroorat nahi.
- **Lambe block ka product nahi rakhna hai.** Sirf current window ka product, jo chhota rehta hai.

### Brute force

Seedha tareeka har start aazmata hai aur aage multiply karta hai.

```
count = 0
for l = 0 to n - 1:
    prod = 1
    for r = l to n - 1:
        prod = prod * a[r]
        if prod >= K: break      // every longer block from l loses too
        count = count + 1
print count
```

`break` sahi hai kyunki product kabhi ghatta nahi, aur ye `prod` ko chhota bhi rakhta hai: jaise hi wo `K` tak pahunche hum ruk jaate hain, to wo hamesha `K · 1000` se kam rehta hai.

Ye kitna dheema hai? Ye cards par nirbhar hai. Bade cards ke saath product kuch kadmon me `K` tak pahunch jaata hai, aur har start jaldi rukta hai. Par bahut saare 1 ke saath product kabhi nahi badhta, aur har start end tak chalta hai. 1 wale `10^5` cards aur `K = 10^6` ke saath andar ka loop `n · (n + 1) / 2` baar chalta hai, lagbhag **`5 · 10^9` baar**. Tez C++ ek second me shayad `10^9` simple kadam karta hai, to ye kai second hai jabki limit 1 second hai. Hamare tests me theek yahi case hai. Brute force phir bhi kaam ka hai: ye hamara `brute.py` hai, chhote tests ka checker.

> **Note:** Jaldi `break` wala brute force random tests par tez dikh sakta hai. Poochho: kaunsa input `break` ko kabhi hone nahi deta? Yahan wo hai "saare 1". Tumhare tests me wo input hona chahiye, warna dheema hal chupke se nikal jaata hai.

### Optimal

Humne dekha ki `left` sirf aage badhta hai. Ye lesson wali **sliding window** hai: right se badhao, jab tak window tooti hai left se sikodo.

Ek window `a[left..right]` aur uska product `prod` rakho. Har naye right end ke liye:

1. **Badhao:** `prod = prod * a[right]`.
2. **Tooti ho to sikodo:** jab tak `prod >= K`, left wala card divide karke nikaalo, `prod = prod / a[left]`, aur `left` aage badhao.
3. **Gino:** window `left..right` ab jeet ti hai, aur uske andar ka har block bhi jo `right` par khatam hota hai. `right - left + 1` jodo.

Division exact hai: `prod` window ke cards ka product hai, to `a[left]` use bina remainder ke divide karta hai. Aur `prod` chhota rehta hai: kadam 1 se pehle wo `K` se kam hai, to kadam 1 ke baad `K · 1000 ≤ 10^9` se kam.

Ab pench: **`K = 1`.** Tab khaali window bhi, product 1 ke saath, "tooti" hai, kyunki 1, 1 se kam nahi hai. Agar loop sirf `while prod >= K` kehta hai, to wo har card nikaal deta hai, phir khaali window se ek aur card nikaalne ki koshish karta hai, aur `left`, `right` ke aage aur aakhir me array ke end ke aage bhaag jaata hai. Fix ek aur condition hai: **`while left <= right and prod >= K`**. Jab window khaali ho, hum ruk jaate hain. Tab `right - left + 1 = right - (right + 1) + 1 = 0`, aur hum 0 jodte hain, jo sahi hai.

Example 1 ko is loop se chalate hain. `K = 20`, cards `4 2 3 1 5`, `left = 0`, `prod = 1`, `count = 0`.

- `right = 0`: `prod = 4`. Tooti nahi. `0 - 0 + 1 = 1` jodo. `count = 1`.
- `right = 1`: `prod = 8`. `1 - 0 + 1 = 2` jodo. `count = 3`.
- `right = 2`: `prod = 24 ≥ 20`. 4 divide karke nikaalo: `prod = 6`, `left = 1`. `2 - 1 + 1 = 2` jodo. `count = 5`.
- `right = 3`: `prod = 6`. `3 - 1 + 1 = 3` jodo. `count = 8`.
- `right = 4`: `prod = 30 ≥ 20`. 2 divide karke nikaalo: `prod = 15`, `left = 2`. `4 - 2 + 1 = 3` jodo. `count = 11`.

Hum 11 print karte hain. Jodi gayi raashiyaan 1, 2, 2, 3, 3 haath wali ginti jaisi hi hain, jo formula ko check karta hai.

Guard ke saath Example 2: `K = 1`, cards `1 1 1`. `right = 0` par `prod = 1 ≥ 1`, to card 0 divide karke nikaalte hain aur `left = 1`. Ab `left > right`, loop rukta hai, aur hum `0 - 1 + 1 = 0` jodte hain. Har right end par yahi hota hai. Hum 0 print karte hain.

**Ye sahi kyun hai?** Shrink loop ke baad `left` sabse chhota start hai jiske liye `a[left..right]` ka product `K` se kam hai (ya `right + 1` jab koi start nahi chalta). Ye isse chhota nahi ho sakta: `left` se pehle ka har start isliye nikala gaya kyunki use rakhne wali ek window, jo `right` par ya pehle khatam hoti thi, ka product kam se kam `K` tha, aur cards jodne se product kabhi nahi ghatta. Aur `left` se `right` tak ka har start chalta hai, kyunki wo blocks window ke andar hain aur unke product zyada se zyada `prod` hain. To theek `right - left + 1` jeetne wale blocks `right` par khatam hote hain. Har block ka theek ek right end hai, to jod har jeetne wale block ko theek ek baar ginta hai.

**Ye O(n) kyun hai?** Andar wala `while` loop ke andar loop jaisa dikhta hai. Par uska har kadam `left` ko 1 aage badhata hai, aur `left` sirf 0 se `n` tak jaata hai. Poore run me `while` ki body kul milake zyada se zyada `n` baar chalti hai. Har card window me ek baar aata hai (right se) aur zyada se zyada ek baar jaata hai (left se). Ye lesson wala amortised argument hai: lagbhag `2n` kadam, `n^2` nahi.

Ab lalchaane wale galat raaste.

Pehla hai shrink loop me `prod >= K` ki jagah `prod > K`. Ye "bahut bada ho to sikodo" jaisa padhta hai, aur Example 1 par ye phir bhi 11 print karta hai, kyunki wahan kisi block ka product theek 20 nahi hai. **Lekin ye galat jawab deta hai!** Example 3 par ye product 6 wale blocks rakh leta hai aur 4 ki jagah 8 print karta hai. Seekh: shrink condition niyam ka theek ulta hai. Niyam hai "`prod < K` jeet ta hai", to window tab tooti hai jab `prod >= K`.

Doosra galat raasta guard ka na hona hai. Kai log `while (prod >= K)` likhte hain kyunki `K ≥ 2` par window ko kabhi khaali karne ki zaroorat nahi lagti: `K` se kam wala akela card hamesha jeet ta hai. Par akela card bhi `≥ K` ho sakta hai (`K = 6` ke saath card 6), aur `K = 1` par kuch bhi nahi jeet ta. `left <= right` ke bina loop un cards se divide karta hai jo window me nahi hain, ya array ke end ke aage padhta hai. Python me ye `IndexError` hai, Java me `ArrayIndexOutOfBoundsException`, aur C++ me undefined behaviour jo koi bhi number print kar sakta hai.

Teesra hai `count` ka type. `int` har chhote test par chalta hai aur tabhi fail hota hai jab `2147483647` se zyada blocks jeetein. 1 wale 10^5 cards `5000050000` jeetne wale dete hain, aur `int` count ghoom kar galat, negative tak, number ban jaata hai.

> **Note:** "Un subarrays ko gino jahan ..." wale monotone niyam ke liye pattern hamesha yahi hai: right end fix karo, sabse chhote valid left tak sikodo, `right - left + 1` jodo. Window blocks ko list nahi karti; unhe unke right end se ginti hai.

**C++: `long long` product aur count ke saath window.**

```cpp
int left = 0;
long long prod = 1, count = 0;
for (int right = 0; right < n; right++) {
    prod *= a[right];
    while (left <= right && prod >= K) {
        prod /= a[left];
        left++;
    }
    count += right - left + 1;
}
cout << count << "\n";
```

**Java: wahi `long` ke saath.**

```java
int left = 0;
long prod = 1, count = 0;
for (int right = 0; right < n; right++) {
    prod *= a[right];
    while (left <= right && prod >= K) {
        prod /= a[left];
        left++;
    }
    count += right - left + 1;
}
System.out.println(count);
```

Dono me `right - left + 1` `int` me banta hai aur phir 64-bit `count` me judta hai. Ye safe hai, kyunki ek window me zyada se zyada `10^5` cards hain. Sirf jod ko 64 bits chahiye.

## Code likho

Agar upar wali chaal saaf hai, to code chhota hai. Pehle sanity checks:

- Kya shrink condition `prod >= K` hai, "jeet ta hai" ka ulta?
- Kya shrink loop khaali window par rukta hai (`left <= right`)?
- Kya division exact hai, aur kya `prod` ek 64-bit value hai jo `10^9` se neeche rehti hai?
- Kya `count` 64-bit hai?
- Kya hum `right - left + 1` shrink ke baad jodte hain, pehle nahi?

[[code-tabs]]

Saare 5 programs window badhaate hain, jab tak product kam se kam `K` hai aur window khaali nahi hai use sikodte hain, phir `right` par khatam hone wale blocks ki ginti jodte hain. C, C++ aur Java product aur count ke liye 64-bit integers use karte hain. JavaScript numbers `2^53` tak exact hain, lagbhag `9 · 10^15`, to `5 · 10^9` ka count aur `10^9` se kam products safe hain, aur division `prod / a[left]` poora number deta hai kyunki `a[left]`, `prod` ko divide karta hai. Java `Scanner` ki jagah `In` reader se padhta hai, kyunki 10^5 numbers ke liye wo bahut dheema hai.

## Jaancho aur seekho

Code ko Example 1 par chalao aur dekho window do baar sikudti hai aur count badhta hai.

[[visual:product-window-dry-run]]

Window `4 2 3` tak badhti hai, 24 par toot ti hai, aur 4 chhodti hai. Baad me wo `2 3 1 5` tak badhti hai, 30 par toot ti hai, aur 2 chhodti hai. Jodi gayi raashiyaan 1, 2, 2, 3 aur 3 hain, kul count 11.

**Time complexity:** O(n). Right end `n` baar chalta hai, aur `left` kul milake zyada se zyada `n` baar, to zyada se zyada `2n` window kadam hain. `n = 10^5` par ye lagbhag `2 · 10^5` kadam hain, jabki saare 1 par brute force `5 · 10^9` karta hai.

**Space complexity:** Input ke alawa O(1): `left`, `prod` aur `count`.

Dilchasp observations:

- **Yahan product sum jaisa kaam karta hai** kyunki har card kam se kam 1 hai: window badhne par uski value sirf badhti hai, aur sikudne par sirf ghat ti hai.
- **Right end se ginne par double counting nahi hoti.** Har block ka theek ek right end hai.
- **Window ko kabhi lambe block ka product nahi chahiye.** Wo zyada se zyada "`K` se kam, ek card se guna" rakhti hai.
- **`K = 1` khaali window ka case hai.** Jo bhi template apni window khaali kar sakta hai use `left <= right` chahiye.
- **Wahi dhaancha** sum at most `S` wale subarrays ginta hai (`count-subarrays-sum-at-most`): sirf "badhao", "sikodo" aur "tooti" wali lines badalti hain.

Humne kaise test kiya:

- Brute force, har start se aage multiply karke, ne har chhota test check kiya.
- Theek `K` product wale tests `<` ki jagah `<=` pakadte hain.
- `K = 1` wale tests, aur jahan akele cards kam se kam `K` hain, missing `left <= right` guard pakadte hain.
- `K ≥ 2` ke saath 1 wale 10^5 cards count ko `5000050000` banate hain aur `int` count pakadte hain.
- Wahi saare-1 input aage-multiply wale brute force se lagbhag `5 · 10^9` kadam karwata hai.
- 1000 tak ke random cards, aur zyaadatar-1 cards kuch bade cards ke saath, window ko chhota aur lamba dono banate hain.

Aam galtiyan:

- `prod > K` par sikodna, jo `K` ke barabar products gin leta hai.
- Shrink loop me `left <= right` nahi, jo `K = 1` par toot ta hai.
- `count` ko `int` me rakhna.
- Shrink se pehle `right - left + 1` jodna, jo tooti windows gin leta hai.
- Har start ke liye poora block shuru se multiply karna, jo saare 1 par O(n^2) hai.
- 0 wale cards allow karna: tab har product 0 hai aur "sirf badhta hai" wali baat galat hai. Ye problem use mana karta hai, par follow-up shayad na kare.

Is chapter ke related problems: `count-subarrays-sum-at-most` (sum ke saath wahi ginti ka dhaancha), `budget-longest-stretch` (ginti ki jagah budget ke andar sabse lambi window), aur `longest-k-distinct-letters` (ek window jiska niyam alag letters ke baare me hai).

Interview follow-ups:

- **Agar card 0 ho sakta ho to?** 0 wale block ka product 0 hai, jo kisi bhi `K ≥ 1` se kam hai. Product ab sirf nahi badhta, to zeros ko alag sambhalo: 0 wale blocks seedhe gino, aur zeros ke beech ke tukdon par window chalao.
- **Agar cards fractions ho sakte hain, jaise 0.5?** Tab window badhne par product ghat sakta hai, niyam monotone nahi hai, aur sliding window fail hoti hai. Logarithms aur prefix sums, ya koi aur tareeka use karo.
- **Agar cards bahut bade hain, ki ek product bhi overflow ho jaaye?** Logarithms me compare karo: `log(prod) < log(K)` logs ka jod ban jaata hai, rounding ka dhyaan rakhte hue. Ya multiply se pehle `prod > (K - 1) / a[right]` check karo.
- **Agar theek `K` product wale blocks chahiye?** "`K + 1` se kam" minus "`K` se kam" gino: lesson wali at-most trick `atMost(k) - atMost(k - 1)` jaisi.
- **Agar sawaal sabse lamba jeetne wala block ho?** `right - left + 1` jodne ki jagah sabse bada rakho.

**Revision card:** har `right` ke liye: `prod *= a[right]`; `while left <= right and prod >= K: prod /= a[left], left++`; `count += right - left + 1`; 64-bit count; O(n) kyunki `left` sirf aage badhta hai.

**Jab window ki value badhne par sirf badh sakti hai, to acche blocks ko unke right end se gino: sabse chhote acche left tak sikodo, window ka size jodo, aur khaali window ka guard rakho.**
