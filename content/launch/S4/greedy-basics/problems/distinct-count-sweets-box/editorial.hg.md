## Samasya

**Ek box me `n` kinds ki mithaiyon ki gintiyan `c[1..n]` di hain. Kam se kam pieces nikaalo taaki box me bache koi bhi 2 kinds ki ginti same na ho. Jis kind ke 0 pieces bache wo chala gaya aur kisi se nahi takraata. Kam se kam kitne pieces nikaalne hain, wo print karo.**

```
Input:
5
3 5 1 5 3

Output:
2
```

5 wale kinds me se ek se 1 piece nikaalo (wo 4 rakhta hai), aur 3 wale kinds me se ek se 1 piece (wo 2 rakhta hai). Box me ab 5, 4, 3, 2 aur 1 pieces hain: sab alag. Sirf 1 piece se koi tareeka nahi chalta, kyunki 2 alag takraav hain, isliye jawab 2 hai.

## Samasya samjho

Turant code par mat koodo. Niyam seedhe hain, par har ek me ek jaal chhupa hai, to chalo unhe likh kar dekhte hain.

- **Hum sirf pieces nikaal sakte hain.** Ginti neeche ja sakti hai, kabhi upar nahi. To `5, 5` `5, 6` nahi ban sakta; use `5, 4` (ya usse bura) banna padega.
- **Sirf box me bache kinds alag hone chahiye.** Agar kisi kind ke saare pieces chale gaye, to wo kind chala gaya. Ek saath kai kinds ja sakte hain, aur ja chuke 2 kinds nahi takraate. Numbers me: saari **positive** final gintiyan alag honi chahiye; ginti 0 repeat ho sakti hai.
- **Hum 1 number print karte hain:** nikaale gaye pieces ka total. Kaunse, ye nahi, aur final gintiyan bhi nahi.
- **Jawab bada ho sakta hai.** `10^9` pieces wale `2 · 10^5` kinds ke saath, kinds `10^9, 10^9 - 1, 10^9 - 2, ...` par khatam hote hain, aur nikle pieces `0 + 1 + 2 + ... + 199999` jodte hain, lagbhag `2 · 10^10`. Ye `2^31 - 1 = 2,147,483,647` se bahut aage hai, to total ko **64 bits** chahiye.

> **Note:** Interview me yahan achha sawaal hai "kya koi kind poora gaayab ho sakta hai, aur kya gaayab kind gina jaata hai?". Jawab problem badal deta hai: agar har kind ko box me rehna hota, to `1 1 1` ka koi jawab hi nahi hota. Yahan ye allowed hai, aur ja chuke kinds ignore hote hain.

Hal ka dhaancha, hal jaane se pehle:

```
read n and c[1..n] -> decide how many pieces each kind keeps -> print the total taken out
```

Kam se kam pieces nikaalna **sabse zyada pieces rakhne** jaisa hi hai, kyunki shuru ka total tay hai. Ye nazariya proof me madad karega.

### Input ke sawaal

- Kitne kinds? **1 se 2 · 10^5 tak.** 1 kind ko kabhi kisi badlaav ki zaroorat nahi.
- Har kind ke kitne pieces? **1 se 10^9 tak.** Har kind box me kam se kam 1 piece ke saath shuru hota hai.
- Kya gintiyan repeat ho sakti hain? **Haan,** yahi to poori baat hai. Saari barabar ho sakti hain.
- Kya gintiyan sorted hain? **Nahi.** Wo kisi bhi order me aati hain.

### Output ke sawaal

- Kya print hota hai? **1 integer, kam se kam nikle pieces.**
- Kya ye 0 ho sakta hai? **Haan,** jab saari gintiyan pehle se alag hon.
- Kya jawab hamesha hai? **Haan.** 1 ke alaawa saare kinds ka har piece nikaal dena hamesha chalta hai. Bas wo sabse achha nahi.
- Ye kitna bada ho sakta hai? **Lagbhag `2 · 10^10`,** jaisa upar nikala, to C++ me `long long` aur Java me `long`.

Ab hume task pata hai. Chalo hal dhoondhte hain.

## Hal tak pahuncho

Chalo kuch boxes haath se karte hain.

**Example 1:** `3 5 1 5 3` → `2`.

**Kyun ye example?** Isme 2 alag takraav hain (5 wale aur 3 wale), aur 5 walon ka fix (ek ko 4 par laao) kuch aur nahi chhoota, jabki 3 walon ka fix (ek ko 2 par laao) ek khaali jagah me fit ho jaata hai. Ye aam box hai.

**Example 2:** `1 1 1` → `2`.

**Kyun ye example?** 1 piece wale kind ko kisi nayi positive ginti par nahi laaya ja sakta. Ek hi raasta 0 hai. Ye jaanchta hai ki ja chuke kinds repeat ho sakte hain, aur koi 0 se neeche nahi jaata.

**Example 3:** `6 4 6 6` → `4`.

**Kyun ye example?** Ghataayi gayi gintiyan aapas me aur ek aisi ginti se takraati hain jo shuru me theek thi. 6 wale 6, 5 aur 4 bante hain, aur ab jis kind ke shuru se 4 the wo ek ghataaye gaye 6 se takraata hai, to use 3 par jaana padta hai. Ek fix doosra fix laata hai, girte dominoes ki line jaisa.

**Example 4:** `5 5` → `1`.

**Kyun ye example?** Ye sabse chhota takraav hai, aur yahi wo jagah hai jahan pehla lalchane wala idea galat hota hai.

Chalo index 0 se shuru karte hain aur Example 3, `6 4 6 6`, haath se karte hain, abhi bina kisi plan ke.

- Pehla `6`: box me abhi kuch nahi, to ye 6 rakhta hai.
- `4`: 6 se alag. 4 rakho.
- Doosra `6`: 6 le liya gaya hai. Ise 5 par laao. 1 piece bahar.
- Teesra `6`: 6 aur 5 le liye gaye, to ise 4 par laao. Par 4 bhi le liya gaya! Ise 3 par laao. 3 pieces bahar.

Isse kul 4 pieces bante hain, aur gintiyan 6, 4, 5, 3. Yahan ye sanyog se sahi hai. Par dekho humne kya kiya: jis order me humne kinds dekhe usne tay kiya ki kaun pieces khoyega. Kya alag order bura hota? Kinds ko `4, 6, 6, 6` order me aazmao: 4 rakho, 6 rakho, 5 par laao, laao... 4 le liya gaya, to 3. Wahi 4 pieces. Aur `6, 6, 6, 4`: 6, 5, 4, aur phir asli 4 ko 3 banna padta hai. Phir bhi 4. Is box me order se farak nahi pada. Kya ye hamesha sach hai? Abhi hume nahi pata, aur andaaza lagaana hi wo tareeka hai jisse greedy hal galat hote hain. Proof wala saaf niyam behtar hai.

Observations:

- **Sabse bade kind ko kabhi ek piece bhi nahi khona padta.** Uske upar kuch usse takra nahi sakta, kyunki uske upar kuch hai hi nahi. Agar wo same size ke kisi aur kind se takraata hai, to hum hamesha doosre ko ghata sakte hain.
- **Bade kinds ko badi gintiyan milni chahiye.** Agar 6 pieces wala kind 3 par khatam ho jabki 4 pieces wala kind 4 rakhe, to hum 6 wale ko 4 aur 4 wale ko 3 de sakte the, wahi total rakhte hue. Ye ek exchange hai, aur ye kehta hai: **kinds ko ginti se sort karo, sabse bada pehle, aur unki final gintiyan us order ke saath chal sakti hain.**
- **Sort ke baad har kind ki sabse achhi ginti tay ho jaati hai.** Wo zyada se zyada apne se pehle wale kind ke rakhe hue se 1 kam rakh sakta hai, aur zyada se zyada apni ginti. To wo dono me chhoti rakhta hai, aur kabhi 0 se kam nahi.
- **Kam se kam O(n).** Har ginti maayne rakhti hai, to hume sab padhni hain. Sorting O(n log n) jodti hai.

### Do lalchane wale greedy aur unke counter-examples

Sort-karke-ghataao greedy par bharosa karne se pehle, chalo wo greedy dekhte hain jo log pehle aazmaate hain, aur unhe todte hain.

**Lalchane wala greedy 1: "jab ginti le li gayi ho, us kind ko bahar phenk do."** Kinds par chalo; agar ginti pehle se use ho chuki hai, us kind ke saare pieces nikaal do, taaki wo chala jaaye aur takra na sake. Ise code karna aasaan hai aur ye hamesha alag gintiyan deta hai.

Example 4, `5 5` par: pehla kind 5 rakhta hai, doosra takraata hai, to uske saare 5 pieces nikalte hain. Ye 5 print karta hai. **Lekin ye galat jawab hai!** Sirf 1 piece nikaalne se `5, 4` banta hai, jo theek hai. Jawab 1 hai. **Seekh: jo greedy takraav ko sabse kathor tareeke se theek karta hai wo safe hai par fizool kharchi karta hai. Sawaal ye nahi ki "takraav kaise hataaun?" balki "sabse chhota badlaav kya hai jo use hata de?".**

**Lalchane wala greedy 2: "har kind ko pichhle kind se 1 neeche laao, jaisa wo diya gaya tha."** Gintiyon ko sabse badi se sort karo. Har kind ke liye, agar uski ginti pichhle kind ki ginti se chhoti nahi hai, use us ginti minus 1 par le aao.

`4 4 4` par: doosra 4 pehle 4 se chhota nahi, to wo 3 banta hai (1 piece bahar). Teesra 4 doosre kind ki **asli** ginti 4 se chhota nahi, to wo 4 - 1 = 3 banta hai (1 piece bahar). Ye 2 print karta hai, final gintiyon 4, 3, 3 ke saath. **Lekin ye galat jawab hai!** 2 kinds 3 par khatam hote hain. Jawab 3 hai: final gintiyan 4, 3, 2. Galti ye hai ki compare us cheez se kiya jo pichhle kind ke paas **thi**, us se nahi jo usne **rakhi**. **Seekh: greedy faislon ki chain me har faisla apne pichhle faisle ka nateeja dekhe, input nahi.**

**Aur ek teesri, chhoti chook:** ye bhoolna ki ginti 0 se neeche nahi ja sakti. `1 1 1` par niyam "pichhle kind ke rakhe hue se 1 kam rakho" 1, phir 0, phir -1 deta hai, jo hai "1 piece wale kind se 2 pieces nikaalna". Ye 2 ki jagah 3 print karta hai. Jab ek kind chala gaya, to har agla kind bhi 0 tak ja sakta hai, usse aage nahi.

### Brute force

Seedha simulation: kinds ko sabse badi se sort karo, box me pehle se maujood gintiyon ka ek set rakho, aur har kind se pieces **1 ek karke** nikaalo jab tak uski ginti set me na ho (ya wo 0 na ho jaaye). Phir uski ginti set me daalo (agar positive hai).

```
sort c from the biggest
used = empty set
removed = 0
for each x in c:
    while x > 0 and x is in used:
        x = x - 1
        removed = removed + 1
    if x > 0: add x to used
print removed
```

Ye sahi hai (jaise hum greedy ke liye saabit karenge, ye wahi chunaav karta hai: har kind apni ginti se upar na jaane wali sabse badi khaali ginti par khatam hota hai). Ye seedha hai. Par ye kitna kaam karta hai? Andar wale loop ka har pass theek 1 piece nikaalta hai, to passes ki ginti **khud jawab hai**. `10^5` pieces wale `10^5` kinds ke saath jawab `0 + 1 + ... + 99999` hai, lagbhag `5 · 10^9`, aur har pass ek hash set lookup hai. C++ me bhi ye 1 second ki limit ke saamne 15 seconds se bahut zyada leta hai. Poori limits par jawab `2 · 10^10` tak jaata hai.

Barbaadi kahan hai? Andar wala loop 1 ek step neeche ek aise number tak chalta hai jo hum seedha nikaal sakte hain: sort ke baad, pehle se use hui gintiyan theek wahi hain jo pehle ke kinds ne rakhin, aur wo ek girta hua sequence banati hain. `x` se upar na jaane wali sabse badi khaali ginti bas `min(x, last kept - 1)` hai.

### Optimal

Gintiyon ko sabse badi se sort karo, phir:

1. `allowed = c[0]`, sabse badi ginti. Pehla kind sab kuch rakhta hai.
2. Sorted order me har kind `i` ke liye: `keep = min(c[i], allowed)`. Jawab me `c[i] - keep` jodo.
3. Phir `allowed = max(0, keep - 1)`: agla kind is wale se strictly neeche khatam hona chahiye, jab tak ye pehle se chala na gaya ho.

Chalo ise Example 3, `6 4 6 6` par chalaate hain, sort hokar `6 6 6 4`:

| i | c[i] | allowed | keep | nikle | total |
|---|---|---|---|---|---|
| 0 | 6 | 6 | 6 | 0 | 0 |
| 1 | 6 | 5 | 5 | 1 | 1 |
| 2 | 6 | 4 | 4 | 2 | 3 |
| 3 | 4 | 3 | 3 | 1 | 4 |

Jawab 4 hai, jaisa haath se. Example 2, `1 1 1` par: allowed 1, keep 1; allowed 0, keep 0 (1 bahar); allowed `max(0, -1) = 0`, keep 0 (1 bahar). Jawab 2 hai, aur 0 par floor hi aakhri step ko bachaata hai. Example 4, `5 5` par: 5 rakho, phir allowed 4, keep 4: 1 bahar.

Example 1, `3 5 1 5 3` par, sort hokar `5 5 3 3 1`: 5 rakho; allowed 4, keep 4 (1 bahar); allowed 3, keep 3; allowed 2, keep 2 (1 bahar); allowed 1, keep 1. Jawab 2 hai.

**Ek tasveer jo madad karti hai.** Sorted gintiyon ko towers ki row ki tarah draw karo, sabse ooncha baayein. Rakhi hui gintiyan ek seedhi banati hain jo har tower par kam se kam 1 neeche utarni chahiye, jab tak wo 0 ke farsh tak na pahunch jaaye. Har tower seedhi tak kaat diya jaata hai ya waisa hi chhoda jaata hai, jo bhi neecha ho. Greedy sabse oonchi fit hone wali seedhi banata hai: har step theek 1 neeche jaata hai, jab tak tower khud pehle se neecha na ho, aur tab seedhi us tower ki choti tak gir jaati hai.

**Ye sahi kyun hai? Hissa 1: exchange argument.** Pieces nikaalne ka koi bhi sabse achha tareeka lo, aur uski final gintiyan `k[i]` dekho (`k[i] ≤ c[i]` ke saath, aur positive wali sab alag). Kinds ko sorted order me rakho, sabse badi ginti pehle. Maano 2 kinds "order se bahar" hain: kind `a` ke shuru me kind `b` se zyada pieces hain (`c[a] ≥ c[b]`), par wo kam ke saath khatam hota hai (`k[a] < k[b]`). **Unki final gintiyan swap karo**: `a` ko ginti `k[b]` do aur `b` ko ginti `k[a]`.

- Kya ye allowed hai? `a` ko `k[b] ≤ c[b] ≤ c[a]` milta hai, to `a` ab bhi sirf pieces khota hai. `b` ko `k[a] < k[b] ≤ c[b]` milta hai, to `b` bhi sirf pieces khota hai.
- Kya final gintiyan ab bhi alag hain? Final gintiyon ka set nahi badla; sirf ye badla ki kiske paas kaunsi hai.
- Kya ye bura hai? Kul rakhe hue `k[a] + k[b]` pehle bhi aur baad me bhi. Wahi.

To hum tab tak swap karte reh sakte hain jab tak final gintiyan **sorted order ke saath girne lagein**: shuru me zyada pieces wala kind kabhi shuru me kam pieces wale kind se kam par khatam nahi hota. Aise hal me positive final gintiyan kind se kind strictly girti hain, aur jab ek kind 0 par ho, to baad ke saare bhi 0 par hain.

**Ye sahi kyun hai? Hissa 2: greedy aage hi rehta hai.** Ab greedy ko kisi bhi aise hal se compare karo jiski final gintiyan sorted order ke saath girti hain. Greedy ki rakhi gintiyon ko `g[i]` kaho aur doosre ki `k[i]`. Daava: **har `i` ke liye `g[i] ≥ k[i]`.**

- `i = 0` ke liye: `g[0] = c[0]`, kind 0 jitna zyada se zyada rakh sakta hai. To `g[0] ≥ k[0]`.
- Baad ke `i` ke liye: agar `k[i] = 0`, to dikhaane ko kuch nahi. Agar `k[i] > 0`, to `k[i] ≤ c[i]`, aur kyunki final gintiyan girti hain, `k[i] ≤ k[i - 1] - 1 ≤ g[i - 1] - 1`, `i - 1` ke liye daave ko use karke. Greedy `g[i] = min(c[i], max(0, g[i - 1] - 1))` rakhta hai, aur us minimum ke dono hisse kam se kam `k[i]` hain. To `g[i] ≥ k[i]`.

Greedy har position par doosre hal jitna kam se kam rakhta hai, to wo kul me bhi kam se kam utna rakhta hai, matlab wo zyada se zyada utne hi pieces nikaalta hai. Aur greedy ki apni gintiyan sahi hain: positive rehte hue wo strictly girti hain, to koi 2 positive barabar nahi. **To greedy optimal hai.** Hissa 1 aur 2 milkar poora proof hain: exchange hume sirf achhi shakal wale halon se compare karne deta hai, aur unme greedy kabhi peeche nahi.

> **Note:** "Aage hi rehta hai" sahi auzaar hai jab greedy apna jawab ek ek position karke banata hai. Tum induction se dikhaate ho ki har step ke baad greedy ka adhoora jawab kisi aur ke jitna achha hai. Exchange argument aksar pehle chahiye, taaki "kisi aur ka" jawab greedy wale order me aa jaaye.

**Complexity ke dabbe.** Brute force O(n log n + answer) leta hai, aur answer `2 · 10^10` ho sakta hai. Behtar kya ho sakta hai? Gintiyan sort hone ke baad har kind par O(1) ke saath ek pass mumkin hai, to poora kharcha sort ka hai: O(n log n). Kya sort chhod sakte hain? Gintiyan `10^9` tak jaati hain, to counting sort nahi chalega, aur greedy ko sach me kinds sabse bade se neeche ki taraf chahiye. `2 · 10^5` numbers ke liye O(n log n) lagbhag `3.5 · 10^6` steps hai, kuch bhi nahi.

## Code likho

Agar upar ki table saaf hai, to code ek sort aur ek loop hai. Pehle sanity checks:

- Kya array **sabse badi** ginti se neeche ki taraf sorted hai? Ulta sort karna chupchaap galat jawab deta hai.
- Kya `allowed` sabse badi ginti se shuru hota hai (ya kisi bhi utne bade number se)?
- Kya `keep` ginti aur `allowed` ka minimum hai, aur kya `allowed` `keep` se set hota hai, `c[i]` se nahi?
- Kya `allowed` `max(0, keep - 1)` se 0 ya usse upar rakha gaya hai?
- Kya total 64-bit hai? Aur subtraction `c[i] - keep` bhi?
- Kya code `n = 1` ke liye chalta hai? Wo sab kuch rakhta hai aur 0 print karta hai.

**C++.**

```cpp
sort(c.begin(), c.end(), greater<long long>());   // the biggest count first
long long allowed = c[0];   // the most this kind may keep: below the last kept count
long long removed = 0;
for (int i = 0; i < n; i++) {
    long long keep = min(c[i], allowed);
    removed += c[i] - keep;
    allowed = max(0LL, keep - 1);
}
cout << removed << "\n";
```

`greater<long long>()` sabse badi se sort karta hai. Gintiyan `long long` ki tarah rakhi gayi hain, jisse `min` aur `max` bina casts ke chalte hain; `0LL` `max` ke dono arguments ka type same rakhta hai, jo C++ ko chahiye.

**Java.**

```java
Arrays.sort(c);   // ascending: we walk it from the end, the biggest count first
long allowed = c[n - 1];   // the most this kind may keep: below the last kept count
long removed = 0;
for (int i = n - 1; i >= 0; i--) {
    long keep = Math.min(c[i], allowed);
    removed += c[i] - keep;
    allowed = Math.max(0, keep - 1);
}
System.out.println(removed);
```

Java me primitive `long[]` ke liye "descending sort" nahi hai, to hum ascending sort karke end se chalte hain. Ye aam trick hai: reverse comparator ke saath `Long[]` sort karna bhi chalega, par wo objects sort karta hai, jo slow hai aur zyada memory leta hai. `Math.max(0, keep - 1)` ek `int` aur ek `long` milata hai; Java `0` ko khud `long` me badha deta hai.

**Brute force ke khilaaf test karo.** Ek chhota stress test kinds ke order par har shak door kar deta hai: 6 kinds tak aur 5 tak ki gintiyon wale random boxes, final gintiyon ke har sambhav set par search se compare kiye hue. Ye "asli ginti se compare karo" ko kuch hi koshishon me pakadta hai, aur "poora kind phenk do" ko turant.

[[code-tabs]]

C version `qsort` aur ek comparison function se sort karta hai jo `(x < y) - (x > y)` lautata hai, jo sabse badi se order karta hai aur bade numbers par `return y - x` ke overflow se bachta hai. JavaScript version ek `Float64Array` sort karta hai, jo numbers ko value se sort karta hai (bina comparator ke plain array ka `sort()` unhe strings ki tarah sort karega: `9` se pehle `10`). Uska total `2^53` se neeche rehta hai, to plain number use theek theek rakhta hai.

## Jaancho aur seekho

Chalo code ko Sample 1, `3 5 1 5 3` par chalaate hain. Hum sorted gintiyan, `allowed`, har kind kya rakhta hai, aur nikle pieces ka running total dekhte hain.

[[visual:sweets-box-dry-run]]

Sorted gintiyan 5, 5, 3, 3, 1 hain. Kinds 5, 4, 3, 2 aur 1 rakhte hain, to doosre kind se 1 piece nikalta hai aur chauthe se 1. Program 2 print karta hai.

**Time complexity:** sort ke liye O(n log n), aur loop ke liye O(n). `n = 2 · 10^5` ke liye ye kuch million steps hain, brute force ke `2 · 10^10` tak ke saamne.

**Space complexity:** gintiyon ke liye O(n), aur O(1) extra.

Dilchasp observations:

- **"Sabse kam nikaalo" matlab "sabse zyada rakho".** Sawaal ko ulatne se proof kehna aasaan hua: har hal jo rakhta hai use position by position compare karo.
- **Sorting ne greedy ko uska order diya.** Bina sort ke, neeche rehne ke liye koi "pichhla kind" nahi. Exchange argument hi batata hai ki sorted order safe hai.
- **0 khaas hai.** Sirf 0 wali ginti repeat ho sakti hai, aur greedy use ek floor se sambhaalta hai, special case se nahi.
- **Chain reaction bhi har step par O(1) hai.** Example 3 girte dominoes jaisa laga, par har kind ko sirf apne se pehle rakhi gayi ek value chahiye.
- **Slow idea ka kharcha khud jawab hai.** Jab koi simulation har step par 1 unit hilata hai, wo formula dhoondho jo seedha wahan kood jaaye jahan steps khatam hote.

Humne kaise test kiya:

- 1 ek karke wale simulation ne har chhota test jaancha, aur tests likhne se pehle saari final gintiyon par search ne greedy ko bahut se chhote boxes par jaancha.
- `5 5` aur bahut repeats wale boxes poora kind phenkne ko pakadte hain.
- Barabar ya paas paas ki gintiyon ki lambi chains (jaise `4 4 4` aur "pairs" tests `V, V, V - 1, V - 1, ...`) asli ginti se compare karne ko pakadti hain.
- Bahut se 1s wale boxes, aur `1 1 1 1`, 0 par missing floor ko pakadte hain.
- `10^9` pieces wale `8 · 10^4` kinds lagbhag `3.2 · 10^9` ka jawab dete hain, jo `int` total ko pakadta hai.
- `10^5` pieces wale `10^5` kinds, aur paas paas ki gintiyon ka ek shuffled band, 1 ek karke wale simulation ko limit se bahut aage chala dete hain.

Aam galtiyan:

- Sabse chhoti ginti se sort karke aage se chalna.
- Pichhle kind ki rakhi ginti ki jagah `c[i - 1]` se compare karna.
- `allowed` ko negative jaane dena.
- `int` total, ya `c[i] - keep` ko `int` me nikaalna.
- Ye sochna ki ja chuka kind kisi aur ja chuke kind se takraata hai, aur "impossible" jawab dena ya zyada nikaal dena.

Is chapter ke related problems: `diwali-sale-every-third-free` (sabse bade se sort, phir ek tay greedy niyam, exchange se saabit), `tempo-load-most-units` (sort, phir greedy se lo, 64-bit total ke saath) aur `toffees-by-rank-in-line` (faislon ki chain jahan har ek padosi ke nateeje par depend karta hai, uske input par nahi).

Interview follow-ups:

- **Agar box ek string ho, aur kinds letters hon to?** 26 letters gino, zeros hatao, aur zyada se zyada 26 gintiyon par wahi greedy chalao. Wahan to 1 ek karke wala simulation bhi tez hai, kyunki wo string ke letters se zyada pieces kabhi nahi nikaal sakta; greedy phir bhi saaf tareeka hai.
- **Har kind ki final ginti input order me print karo.** Gintiyon ki jagah indexes ko ginti se sort karo, aur har kind ka `keep` uske index par rakho. Barabar ginti wale kinds ke beech ties ko niyam chahiye, jaise "pehle wala kind zyada rakhta hai".
- **Agar kisi kharche par pieces jode bhi ja sakte to?** Tab problem "sirf neeche jao" nahi rehta, aur sabse bade se chalne wala greedy akela kaam nahi karta; ye ek assignment problem ban jaata hai.
- **Agar har kind ko box me rehna ho to?** Tab final gintiyan `n` alag positive numbers honi chahiye, to sorted order ki position `i` wale kind ko kam se kam `n - i` pieces chahiye. Pehle ye jaancho, aur fail ho to "impossible" print karo.
- **Agar gintiyan ek ek karke aayein aur har ek ke baad jawab dena ho to?** Gintiyon ko sorted structure me rakho; ek kind jodna saare chhote kinds ki rakhi gintiyan badal sakta hai, to jawab dhyaan se update karna padta hai, dobara nahi nikaalna.

**Revision card:** sabse badi se sort karo; `keep = min(c, allowed)`, `answer += c - keep`, `allowed = max(0, keep - 1)`; O(n log n); 64-bit total; proof: sorted order me exchange, phir greedy aage hi rehta hai; jaal: poora kind phenkna, original pichhli ginti se compare karna, 0 par floor nahi, `int`, 1 ek piece karke.

**Jab greedy faislon ki chain banata hai, use 2 kadam me saabit karo: ek exchange jo har achhe jawab ko greedy ke order me laata hai, aur ek "aage hi rehta hai" induction jo dikhata hai ki us order me greedy kabhi peeche nahi.**
