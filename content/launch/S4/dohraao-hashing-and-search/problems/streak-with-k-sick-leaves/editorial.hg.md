## Samasya

**Ek student jin dinon present thi wo din (kisi bhi kram me, repeats ke saath) aur `k` certificates diye hain, jinme har ek 1 gayab din ko present din bana deta hai. Lagaatar present dinon ka sabse lamba run kitna lamba ho sakta hai, print karo.**

```
Input:
7 3
3 9 4 7 10 3 14

Output:
8
```

Present din 3, 4, 7, 9, 10 aur 14 hain (din 3 do baar likha hai). Dinon 5, 6 aur 8 ke liye 3 certificates ke saath din 3 se 10 sab present hain: 8 dinon ka run.

## Samasya samjho

Turant code par mat koodo. Ye revision ka problem hai, to koi chapter title tool nahi batata. Hum statement dheere padhte hain aur tathya likhte hain.

- **Register present dinon ko number se likhta hai, bina kram ke.** Kabhi do teachers ek hi din mark kar dete hain, to ek din do baar aa sakta hai. Wo abhi bhi 1 present din hai.
- **Run lagaatar din numbers ka ek block hai, sab present.** Din 3, 4, 5 3 ka run hain; din 3, 4, 6 run nahi hain.
- **Ek certificate 1 gayab din ko present din banata hai.** Zyada se zyada `k` use ho sakte hain, aur har ek theek 1 din dhakta hai.
- **Certificate kisi bhi din par use ho sakta hai,** register ke aakhri din ke baad wale din par bhi.
- **Hum 1 number print karte hain:** zyada se zyada `k` certificates use karne ke baad sabse lambe run ki lambai.

Hal ka dhaancha, hal jaane se pehle:

```
read n, k and the days -> sort and clean the days -> look at blocks of them cleverly -> print 1 length
```

> **Note:** Hal karne se pehle poochho "extra din kahan ja sakte hain?". Yahan wo kahin bhi ja sakte hain, aakhri present din ke baad bhi. Yahi chhota tathya tay karta hai ki bache certificates jawab me judte hain ya nahi, aur ise chhodna aasaan hai.

### Input ke sawaal

- Kitni entries? **1 se 2 · 10^5 tak.**
- Din number kitna bada? **1 se 10^9 tak.**
- `k` kitna bada? **0 se 10^9 tak.** `k = 0` par jawab pehle se maujood sabse lamba run hai.
- Kya din sorted hain? **Nahi.**
- Kya wo repeat ho sakte hain? **Haan,** aur repeat kuch nahi jodta.

### Output ke sawaal

- Kya print karna hai? **1 integer, dinon ki ek ginti.**
- Kya ye 0 ho sakta hai? **Nahi.** Kam se kam 1 present din hai, to jawab kam se kam `1 + k` hai.
- Ye kitna bada ho sakta hai? Zyada se zyada alag present dinon ki ginti plus `k`, yaani lagbhag `2 · 10^5 + 10^9`. Ye `int` me aata hai, par limit ke itna paas hai ki hum phir bhi 64-bit numbers use karte hain aur chinta chhod dete hain.

Ab task pata hai. Chalo hal dhoondhte hain.

## Hal tak pahuncho

**Example 1:** Sample 1, din `3 9 4 7 10 3 14`, `k = 3` → `8`.

**Kyun ye example?** Isme ek repeat hai, unsorted register hai, aur dinon ke kai block hain jo jode ja sakte hain. Sabse achha run (din 3 se 10) 5 present dinon ko saare 3 certificates se jodta hai, jabki block 7 se 14 ko 4 certificates chahiye aur wo fit nahi hota.

Example 1 ke jawab par ek baat. Kya 8 ka koi aur run hai? 8 dinon ka run jisme 5 present din hon theek 3 certificates maangta hai, to wo 5 present dinon ka block hona chahiye jinke beech zyada se zyada 3 gayab din hon. 5 ke block sirf `3..10` (3 gayab) aur `4..14` (6 gayab) hain. To run 3 se 10 hi akela hai, aur jawab unique hai, jabki problem sirf uski lambai poochhta hai.

**Example 2:** Sample 2, din `5 6 6 8`, `k = 0` → `2`.

**Kyun ye example?** Bina certificates ke jawab pehle se maujood sabse lamba run hai: din 5 aur 6. Din 6 do baar likha hai; agar wo do baar ginta, to run 3 dinon ka dikhta.

**Example 3:** Sample 3, din `100`, `k = 4` → `5`.

**Kyun ye example?** Jodne ko kuch nahi, to har certificate akele present din ke baad jaata hai: din 100 se 104. Jo solution sirf present dinon ke beech ke din ginta hai wo 1 print karta hai.

**Example 4:** din `1 2 10`, `k = 5` → `7`.

**Kyun ye example?** Din 2 aur 10 ko jodne me 7 certificates lagte, 5 se zyada. To sabse achha block 1, 2 hai, plus dinon 3 se 7 ke liye 5 certificates: 7 ka run. Certificates ko kaam aane ke liye gap band karna zaroori nahi.

Chalo pehle din se shuru karke Example 1 ko haath se karte hain. Pehle register saaf karte hain: sorted aur har din ek baar, ye `3 4 7 9 10 14` hai. Padosiyon ke beech gayab din hain:

| beech | 3 aur 4 | 4 aur 7 | 7 aur 9 | 9 aur 10 | 10 aur 14 |
|---|---|---|---|---|---|
| gayab din | 0 | 2 (5, 6) | 1 (8) | 0 | 3 (11, 12, 13) |

Ab jo run present din 3 se shuru hokar present din 10 par khatam hota hai use `0 + 2 + 1 + 0 = 3` certificates chahiye: chalega. Use din 14 tak badhane me 3 aur chahiye: nahi chalega. Din 4 se 14 ke run ko `2 + 1 + 0 + 3 = 6` chahiye: nahi chalega. Din 7 se 14 ke run ko `1 + 0 + 3 = 4` chahiye: nahi chalega. Sabse achha block din 3 se 10 hai, jisme 5 present din hain, aur wo saare 3 certificates use karta hai, to run 8 dinon ka hai.

Agar block har certificate use na kare to? `k = 3` ke saath block 9 se 10 lo: use 0 certificates chahiye, to 3 bache hue din 11, 12 aur 13 par jaate hain, aur run 9 se 13 hai, 5 din. **Aam taur par present dinon ka block `d[l..r]` jise `g ≤ k` certificates chahiye, apne andar `(r - l + 1) + g` dinon ka run deta hai, plus uske baad `k - g` din aur, yaani kul `(r - l + 1) + k`.** Certificates hamesha saare use hote hain; sawaal bas ye hai ki run me kitne present din hain.

### Clues padho

Ye revision chapter hai, to batate hain ki kaunsa shabd kis tool ki taraf ishaara karta hai.

- **"bina kram ke"** aur **"lagaatar din"**: "lagaatar" din numbers ke kram ki baat hai, aur input me koi kram nahi. Ye "pehle sort karo" ka clue hai. Sort ke baad list ke padosi samay ke bhi padosi hain, aur unke beech ke gayab din bas `d[i + 1] - d[i] - 1` hain.
- **"ek din do baar aa sakta hai"**: repeats hatao, warna repeat wala din 2 present din ginega. Sort ke baad ye 1 pass hai.
- **"sabse lamba run"** aur **"zyada se zyada `k`"**: hume sorted list ka sabse lamba block chahiye jiski keemat budget me rahe. Block kisi bhi taraf badhe, uski keemat sirf badhti hai, kyunki har gap kam se kam 0 ka hai. Ye theek **variable sliding window** ki setting hai: right par badhao, budget se upar ho to left se chhota karo.
- **"`k` `10^9` tak"** aur **"din `10^9` tak"**: hum din-ba-din nahi chal sakte; present dinon ki list par kaam karna hoga.

Window kya rakhti hai? Block `d[l..r]` ke liye `d[l]` se `d[r]` tak ke faasle me `d[r] - d[l] + 1` din hain, aur unme se `r - l + 1` present hain. To

```
missing(l, r) = (d[r] - d[l]) - (r - l)
```

din ko certificates chahiye. Example 1 par `l = 0` (din 3) aur `r = 4` (din 10) ke saath: `(10 - 3) - (4 - 0) = 3`. Ye table se milta hai.

Observations:

- **Jawab `k` plus `missing ≤ k` wala sabse bada block hai.** Bache certificates kabhi bekaar nahi jaate, kyunki wo aakhri din ke baad ja sakte hain.
- **Block badhne par gayab din sirf badhte hain.** Right par din jodna kam se kam 0 ka gap jodta hai. Left se din hatana kam se kam 0 ka gap hatata hai.
- **To agar ek block budget se upar hai, use rakhne wala har bada block bhi upar hai.** Yahi gun left end ko sirf aage badhne deta hai.
- **Repeats formula tod dete hain.** Repeats ke saath `r - l` bahut bada hota hai, aur `missing` negative bhi ho sakta hai.

**Pehle ek galat raasta.** Run ko uske faasle se naapna aur wahin rukna swabhaavik hai: `missing ≤ k` wala sabse lamba `d[r] - d[l] + 1`. Sample 3 par akela block din 100 hai, uska faasla 1 hai, aur print hota hai 1. **Lekin ye galat jawab hai!** Jawab 5 hai: 4 certificates din 101 se 104 par jaate hain. **Seekh: jab budget "zyada se zyada `k`" ho, poochho ki jo hissa kharch nahi hua uska kya hota hai. Yahan wo bhi run ko lamba karta hai.**

**Ek doosra galat raasta.** Koi window ko tab tak chhota karta hai jab tak uska faasla `d[r] - d[l]` `k` se zyada ho, jaise faasle ka har din ek certificate leta ho. Example 1 par block 3 se 10 ka faasla 7 hai, 3 se zyada, to wo reject hota hai; tab sabse achha maana gaya block 7, 9, 10 (faasla 3) hai, aur print hota hai `3 + 3 = 6`. **Lekin ye galat jawab hai!** Present din muft hain; sirf gayab din certificate lete hain. **Seekh: loop code karne se pehle window ki keemat formula me likho aur use 1 block par haath se jaancho.**

### Brute force

Sorted, bina repeat wale dinon ka har block aazmao.

```
sort the days and remove repeats -> d[0..m-1]
best = 0
for l = 0 .. m - 1:
    r = l, used = 0
    while r + 1 < m and used + (d[r + 1] - d[r] - 1) <= k:
        used += d[r + 1] - d[r] - 1
        r += 1
    best = max(best, r - l + 1)
print best + k
```

Ye sahi hai: har pehle din ke liye ye block ko jitna budget de utna badhata hai, jo wahan se shuru hone wala sabse bada block hai, aur saare starts me sabse achha hi sabse achha block hai.

Ye kitna dheema hai? Jab `k` bada ho, har walk list ke ant tak jaata hai, to ye lagbhag `m^2 / 2` steps karta hai. `m = 2 · 10^5` ke liye ye `2 · 10^10` hai. `1.45 · 10^5` alag dinon aur `k = 10^9` wale hamare sabse bade test par is loop ke C++ version ne 5 seconds se zyada liye, jabki limit 1 second hai.

Isse bhi seedha idea calendar par chalta hai: har present din ke liye din-ba-din aage badho, har gayab din par ek certificate kharch karo, aur khatam hone par ruko. Present dinon ke hash set ke saath har step O(1) hai, par run `10^9 + 2 · 10^5` din tak lamba ho sakta hai, to ek walk me `10^9` steps lag sakte hain. Calendar ki jagah present dinon ki list par kaam karna hi sizes ko sambhaalne layak banata hai: hum poore gap ko 1 ghatane me paar kar dete hain.

Barbaadi kahan hai? `l` se walk `r` par rukne ke baad, `l + 1` se walk phir `l + 1` se shuru hokar `l + 2, ..., r` par dobara chalta hai. Par hum pehle se jaante hain ki block `l + 1 .. r` fit hota hai, kyunki wo `l .. r` ke andar hai. To agla walk `r` se shuru ho sakta tha. Yahi sliding window hai.

### Optimal

Ek window `d[l..r]` rakho jisme `missing(l, r) ≤ k`. `r` ko left se right chalao. `d[r]` jodne ke baad, jab tak window budget se upar hai, `l` ko right le jaao. Tab window `r` par khatam hone wala sabse bada valid block hai, aur `r - l + 1` ek candidate hai.

```
l = 0, best = 0
for r = 0 .. m - 1:
    while (d[r] - d[l]) - (r - l) > k: l += 1
    best = max(best, r - l + 1)
print best + k
```

Chalo Example 1 chalaate hain: `d = 3 4 7 9 10 14`, `k = 3`.

| `r` | `d[r]` | chhota karne ke baad `l` | `missing(l, r)` | window size | `best` |
|---|---|---|---|---|---|
| 0 | 3 | 0 | 0 | 1 | 1 |
| 1 | 4 | 0 | 0 | 2 | 2 |
| 2 | 7 | 0 | 2 | 3 | 3 |
| 3 | 9 | 0 | 3 | 4 | 4 |
| 4 | 10 | 0 | 3 | 5 | 5 |
| 5 | 14 | 3 | 3 | 3 | 5 |

`r = 5` par window `3..14` me 6 din gayab hain, to `l` khiskta hai: `4..14` me 6 gayab, `7..14` me 4, `9..14` me 3. Ab ye fit hai, size 3 ke saath. Sabse bada size 5 hai, to hum `5 + 3 = 8` print karte hain.

Sample 2, `d = 5 6 8`, `k = 0`: window `5, 6` fit hai (0 gayab), phir 8 jodne se `5..8` me 1 din gayab hota hai, to `l` 6 par jaata hai, aur `6..8` me abhi bhi 1 gayab hai, to `l` 8 par jaata hai. Sabse bada size 2 hai: hum `2 + 0 = 2` print karte hain.

Example 4, `d = 1 2 10`, `k = 5`: `1, 2` fit hai, phir `1..10` me 7 gayab aur `2..10` me 7 gayab, to `l` 10 par jaata hai. Sabse bada size 2 hai: hum `2 + 5 = 7` print karte hain.

> **Note:** Chhota karne wala `while` 1 step me kai baar chal sakta hai, par `l` sirf aage jaata hai aur kabhi `r` ko paar nahi karta. Poore loop me wo zyada se zyada `m` baar khiskta hai, to 2 loops milkar O(m) kaam karte hain, O(m^2) nahi.

**C++.**

```cpp
sort(d.begin(), d.end());
d.erase(unique(d.begin(), d.end()), d.end());
long long best = 0;
long long l = 0;
for (long long r = 0; r < (long long)d.size(); r++) {
    while ((d[r] - d[l]) - (r - l) > k) {
        l++;
    }
    best = max(best, r - l + 1);
}
cout << best + k << '\n';
```

Indexes `long long` hain taaki `(d[r] - d[l]) - (r - l)` shuru se ant tak 1 type rahe. `l` kabhi `r` ko paar nahi karta, kyunki 1 din ki window me 0 din gayab hain, jo hamesha fit hai.

**Java.**

```java
Arrays.sort(t);
int m = 0;
long[] d = new long[n];
for (int i = 0; i < n; i++)
    if (m == 0 || t[i] != d[m - 1]) d[m++] = t[i];
long best = 0;
int l = 0;
for (int r = 0; r < m; r++) {
    while ((d[r] - d[l]) - (r - l) > k) {
        l++;
    }
    best = Math.max(best, r - l + 1);
}
System.out.println(best + k);
```

Java me `unique` nahi hai, to hum har nayi value ek baar `d` me copy karte hain, jo isliye chalta hai kyunki sort ke baad barabar values paas-paas baithti hain. `d[r] - d[l]` ek `long` hai, aur `r - l` ek `int` hai jise Java ghatane se pehle `long` me badal deta hai.

**Ye sahi kyun hai?** Har `r` ke liye maano `L(r)` sabse chhota `l` hai jisme `missing(l, r) ≤ k`. Kyunki `l` ke left jaane par `missing` badhta hai, `L(r)` se `r` tak har `l` fit hai aur har chhota `l` nahi, to `r` par khatam hone wala sabse bada valid block `L(r)..r` hai. Aur `r` badhne par `L(r)` kabhi nahi ghatta, kyunki budget se upar wala block right par badhne par upar hi rehta hai. To left pointer ko sirf aage jaana hai, aur `while` ke baad wo theek `L(r)` hai. Saare `r` me sabse achha block mil jaata hai, aur jawab uska size plus `k` hai.

**Ek aur tareeka: left end ke liye binary search.** Maano `miss[i] = d[i] - d[0] - i`, pehle present din se `d[i]` tak ke gayab din. Ye kabhi neeche nahi jaata, aur block ke gayab din `miss[r] - miss[l]` hain. To har `r` ke liye tum `miss[r] - miss[l] ≤ k` wala sabse chhota `l` binary search kar sakte ho. Ye O(m log m) hai, ye bhi kaafi tez. Example 1 par `miss = 0 0 2 3 3 6`; `r = 5` ke liye hume `miss[l] ≥ 6 - 3 = 3` chahiye, aur aisa pehla `l` 3 hai, wahi jo window ne dhoondha. Window zyada seedhi hai aur extra array nahi maangti, par ye dekhna achha hai ki is module ke 2 tools, binary search aur 2 pointers, dono "sabse door ka left end jo abhi bhi fit ho" ka jawab de sakte hain.

**Complexity ke dabbe.** Brute force O(m^2) hai. Input unsorted hai aur "lagaatar" ko kram chahiye, to sorting ka O(n log n) yahan swabhaavik farsh hai. Sort ke baad window O(m) hai. Hash set pehle se maujood runs ko O(n) me dhoondh sakta hai, jaise hash sets wale chapter me, par budget ke saath runs jodne ke liye gaps ka kram chahiye, to sorting hi sahi tool hai.

## Code likho

Pehle sanity checks:

- Kya din sorted hain, aur repeats hat gaye?
- Kya window ki keemat `(d[r] - d[l]) - (r - l)` hai, gayab din, faasla nahi?
- Kya `while` sirf tab chhota karta hai jab keemat `k` se **zyada** ho?
- Kya ant me sabse bade size me `k` joda gaya?
- Kya numbers 64-bit hain, taaki `10^9 + 2 · 10^5` ke paas kuch overflow na ho?

**JavaScript me sorting ke baare me.** Bina compare function ke `array.sort()` numbers ko strings ki tarah sort karta hai, to `10` `9` se pehle aata hai. Typed array use karo (`Float64Array` value se sort karta hai) ya `(a, b) => a - b` do. Ye purani galti hai, aur yahan chupchaap galat jawab deti.

**Types ke baare me.** Yahan har value 32-bit `int` me aati hai: din zyada se zyada `10^9` hain, block ke gayab din zyada se zyada `10^9`, aur jawab zyada se zyada `10^9 + 2 · 10^5`, jo `2,147,483,647` se neeche hai. Par `best + k` pehle hi us limit ke lagbhag aadhe tak pahunchta hai, aur limits me baad ka badlaav, jaise `k` `2 · 10^9` tak, ise chupchaap tod dega. `long long` aur `long` use karne me yahan kuch kharch nahi, to hum unhe use karte hain.

**Brute force se jaancho.** 1 se 20 tak ke 10 din aur 0 se 4 tak `k` wala stress test brute force ko pal me chala deta hai. Ye faasla-only galti turant pakad leta hai (lagbhag har case me certificates bachte hain) aur repeat wali galti kuch koshishon me. Faasle-ko-keemat wali galti ke liye koi bhi block jiske andar present din ho, fark dikha deta hai.

[[code-tabs]]

5 programs ek hi kaam karte hain: sort, repeats hatao, phir 2 pointers ke saath 1 pass. C++ `sort` aur `unique` use karta hai; Java aur C har nayi value ek baar copy karte hain; Python `sorted(set(...))` use karta hai; JavaScript ek `Float64Array` sort karta hai.

## Jaancho aur seekho

Chalo code ko Sample 1 par chalaate hain. Hum present dinon ki window ko right par badhte aur left se sikudte, aur ab tak ka sabse achha size dekhte hain.

[[visual:sick-leave-streak-dry-run]]

Window 5 present dinon aur 3 gayab dinon ke saath `3..10` tak badhti hai. Din 14 use 6 gayab karata hai, to left end 3 baar khiskta hai. Sabse achha 5 rehta hai, aur `5 + 3 = 8` print hota hai.

**Time complexity:** sorting aur repeats hatane ke liye O(n log n), phir window ke liye O(m), kyunki har pointer zyada se zyada `m` baar khiskta hai. `n = 2 · 10^5` ke liye ye kuch million steps hain.

**Space complexity:** sorted dinon ke liye O(n).

Dilchasp observations:

- **Unsorted input me "lagaatar" ka matlab pehle sort.** Sort ke baad gap 1 ghatana hai.
- **Sorting 2 safaai ke kaam 1 bana deti hai.** Sort ke baad repeats paas-paas baithte hain aur gaps padosiyon ka fark hain, to repeats hatana aur gaps naapna dono usi array par single pass ban jaate hain.
- **Block ki keemat uske gayab din hain.** `(d[r] - d[l]) - (r - l)` unhe block ke andar dekhe bina ginta hai.
- **Jo budget window ke bahar kharch ho sakta hai wo har window me judta hai.** To jawab "sabse badi window plus `k`" hai, aur window search ko sirf sabse bada block dhoondhna hai.
- **`k = 0` par ye pehle se maujood sabse lamba run hai.** Ye course me pehle aaya classic hash-set problem hai; sorting plus window bhi ise hal karte hain, aur budget hi naya hissa hai.
- **Window isliye chalti hai kyunki keemat monotone hai.** Har gap kam se kam 0 hai, to budget se upar wala block badhkar kabhi valid nahi banta.

Humne kaise test kiya:

- Brute force ne har chhota test jaancha, har pehla din aazma kar.
- Sample 3 aur kai hidden tests certificates bachaate hain, jo sirf faasla print karna pakadte hain.
- Jin registers me zyadatar din 2 ya 3 baar likhe hain wo repeats rakhna pakadte hain.
- Andar present dinon wale blocks faasle ko keemat maanna pakadte hain.
- `k = 0` wale tests jaanchte hain ki jawab pehle se maujood sabse lamba run hai.
- Chhote gaps wale lagaatar dinon ke runs kai medium size ki windows banate hain.
- `k = 10^9` ke saath `1.45 · 10^5` alag din brute force ke har walk ko ant tak pahunchate hain, jo bahut dheema hai.
- `10^9` ke paas din aur `k = 10^9` sabse bade jawab dete hain.

Aam galtiyan:

- Bache certificates jodna bhoolna.
- Repeat din rakhna.
- Gayab dinon ki jagah faasle `d[r] - d[l]` ko keemat maanna.
- `>` ki jagah `>=` se chhota karna, jo aakhri certificate bekaar kar deta hai.
- JavaScript me numbers ko strings ki tarah sort karna.

Test kiye gaye edge cases: 1 present din; har din ek hi; `k = 0`; `k` saare gaps ke jod se bada, to saare din jud jaate hain; ulte kram me diye din; budget ke theek barabar gaps; aur sabse bade din numbers.

Is chapter ke related problems: `kth-free-locker` (sorted alag numbers aur gayab numbers usi tarah gine jaate hain), `trim-k-outliers` (sort, phir padosiyon ki windows dekho) aur `stretches-averaging-target` (phir stretches, par aise array me jiska kram fixed hai).

Interview follow-ups:

- **Agar run ko term ke andar, din 1 se `D` tak, rehna ho?** Tab bache certificates block se pehle (din 1 tak) ya baad me (din `D` tak) ja sakte hain, par run term se lamba nahi ho sakta, to block `min(size + k, D)` deta hai. Window search khud nahi badalta.
- **Agar har gayab din ki keemat alag ho, jaise Saturday ke liye 2 certificates?** Window ki keemat uske gaps ka jod ban jaati hai, abhi bhi monotone; formula ki jagah gap keemat ka running sum rakho, aur wahi window chalti hai.
- **Agar 2 tarah ke certificates hon, medical kisi bhi din ke liye aur sports sirf Saturdays ke liye?** Window ki keemat ab 2 numbers hai, gayab Saturdays aur baaki gayab din, aur Saturday dono tarah ka use kar sakta hai. Window tab bhi chalti hai agar har window ke liye jaancho ki baaki din medical me fit hon aur bache din jo bacha hai usme; dono ginti window badhne par sirf badhti hain.
- **Agar ye bhi print karna ho ki run kahan shuru hota hai?** Jab bhi `best` sudhre `d[l]` rakho; run `d[l]` se shuru hota hai aur bache din `d[r]` ke baad jaate hain.
- **Agar din ek-ek karke aayein aur har baar jawab dena ho?** Pehle se sorting mumkin nahi. Dinon ko ordered structure me rakho aur naye din ke aas-paas dobara hisaab karo, ya saare din unke aane ke samay ke saath sort karke offline jawab do.

**Revision card:** sort karo, repeats hatao; window `d[l..r]` me `(d[r] - d[l]) - (r - l)` din gayab hain; `r` badhao, jab tak wo `k` se zyada ho `l` chhota karo; jawab = sabse badi window ka size + `k`; O(n log n).

**Jab unsorted data se budget ke saath lagaatar values ka run banana ho, data ko sort aur saaf karo, har block ko uske chhedon se naapo, aur sliding window ko wo sabse bada block dhoondhne do jiska budget bhar sake.**
