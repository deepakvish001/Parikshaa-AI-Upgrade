## Samasya

**`t` malaen hain. Har ek me same kind ke har 2 phool `i < j` lambai `j - i` ke dhaage se bandhe hain. Har mala ke dhaage ki total lambai print karo.**

```
Input:
3
5
2 7 2 2 7
4
7 7 7 7
3
1 2 3

Output:
9
10
0
```

Mala 1 me kind 2 ke phool positions 1, 3 aur 4 par hain. Unke 3 dhaage 2, 3 aur 1 lambe hain. Kind 7 ke 2 phool 2 aur 5 par hain, 3 ke dhaage ke saath. Total 9 hai. Mala 2 me saare 4 phool kind 7 ke hain, aur 6 dhaage 1, 2, 3, 1, 2 aur 1 lambe hain: 10. Mala 3 me 3 alag kinds hain aur koi dhaaga nahi.

1 mala ka idea chhota hai, aur code ki 1 line me aa jaata hai. Ye problem is chapter me kaam ke doosre aadhe hisse ke liye hai: us line ke around wala program. 1 input me 10^4 tak malaen hain. Program ko unhe fast padhna hai, har mala ko saaf state se shuru karna hai bina uske liye zyada kharch kiye, 64-bit jawab rakhna hai, aur sab kuch ek baar me print karna hai. Wo frame contest template hai, aur yahan uska har hissa maayne rakhta hai.

## Samasya samjho

Seedhe code par mat koodo. Pehle pakka karo ki poocha kya gaya hai.

Statement ko hisson me todo:

- **Har mala ek alag task hai.** Har mala me positions 1 se shuru hoti hain, aur dhaaga kabhi 2 malaon ko nahi jodta. Mala 1 ke kind 7 ka mala 2 ke kind 7 se koi lena dena nahi.
- **Same kind ka har pair ek baar ginta hai.** 1 kind ke 3 phool 3 dhaage dete hain, 4 dete hain 6, aur `n` dete hain `n · (n - 1) / 2`.
- **Dhaage ki lambai positions ki doori hai,** `j - i`, unke beech ke phoolon ki ginti nahi.
- **Hum har mala ka 1 number print karte hain,** input ke order me.

Solution ka shape, use jaanne se pehle:

```
read t -> for each garland: read n and the kinds, compute its total, make the state clean again -> print all t totals at once
```

> **Note:** "1 file me bahut saare test cases" ek format hai, detail nahi. `t` aur `n` ke sum ki limits saath me padho. Wo batati hain ki har test par kya O(n) le sakta hai, aur kya usse zyada nahi lena chahiye.

### Input ke baare me sawaal

- Kitni malaen? **1 se 10^4 tak.**
- 1 mala kitni lambi? **1 se 2 · 10^5 phool.**
- Kul kitne phool? **Har mala par jod kar zyada se zyada 2 · 10^5.** Ye asli limit hai. 1 mala bahut badi ho sakti hai, ya 10^4 malaen chhoti ho sakti hain, par dono nahi. To har mala par O(n) kaam kul milakar O(2 · 10^5) hai. Par har mala ka koi fixed kharch, jaise 10^6 cells ke array ko clear karna, 10^4 baar dena padta hai.
- Ek kind kitna bada? **1 se 10^6 tak.** To kind size 10^6 + 1 ke array me index ho sakta hai. Hame hash map nahi chahiye.
- Ek jawab kitna bada? `n = 2 · 10^5` phoolon ki 1 kind wali 1 mala lo. 1 se `n - 1` tak har doori `d` ke liye `n - d` pairs hain, to total `d · (n - d)` ka sum hai, jo `(n^3 - n) / 6` hai. `n = 2 · 10^5` ke liye ye **1333333333300000** hai, lagbhag 1.3 · 10^15. Ek `int` 2147483647 par khatam hota hai. Jawab C++ me `long long` aur Java me `long` hona chahiye.

### Output ke baare me sawaal

- Kitni lines? **Theek `t`,** har mala ki 1, aur bina dhaage wali mala ke liye 0.
- Kya output unique hai? **Haan.** Total mala se tay hai.

Ab hum task jaante hain. Chalo solution dhoondhte hain.

## Hal tak pahuncho

Chalo chhote cases haath se dekhte hain aur dekhte hain kya hota hai.

**Example 1:** upar wala sample, jawab 9, 10 aur 0.

**Kyun ye example?** Mala 1 me 2 kinds mile hue hain, to hum dekhte hain ki alag kinds ke dhaage bas jud jaate hain. Mala 2 me 1 kind 4 baar hai, jo dikhata hai ki har pair ginta hai, sirf padosi nahi. Aur kind 7 dono malaon me aata hai. Jo program mala 1 se kuch bhi mala 2 me le jaata hai wo kind 7 ke 2 extra phool dekhega aur galat number print karega.

**Example 2:**

```
2
1
1000000
6
1000000 5 1000000 5 5 1000000
```

Jawab 0 aur 16 hain.

**Kyun ye example?** Ye sabse bada kind 1000000 use karta hai. Mala 2 me wo kind 1, 3 aur 6 par hai, 2, 5 aur 3 ke dhaagon ke saath. Kind 5 2, 4 aur 5 par hai, 2, 3 aur 1 ke dhaagon ke saath. Total 16 hai. Mala 1 me bhi kind 1000000 ka ek phool tha. Jo program mala 1 ke baad apne arrays ke sirf pehle `n` cells clear karta hai wo sirf cell 1 clear karta hai, to kind 1000000 ka purana phool mala 2 me abhi bhi wahin hai.

**Example 3:** 2345 phoolon ki 1 mala, sab kind 1 ke.

Jawab `(2345^3 - 2345) / 6` = 2149201880 hai.

**Kyun ye example?** Ye 1 kind wali sabse chhoti mala hai jiska jawab 2147483647 ke paar jaata hai. `int` jawab ke saath Java -2145765416 print karta hai. Asli tests 1.3 · 10^15 tak jaate hain.

**Example 4:**

```
2
3
4 4 4
2
4 4
```

Jawab 4 aur 1 hain.

**Kyun ye example?** Dono malaen sirf kind 4 use karti hain. Mala 1 me 1, 2 aur 1 ke dhaage hain. Mala 2 me 1 ka 1 dhaaga hai. Agar program mala 1 ke baad apni state saaf nahi karta, to mala 2 -2 print karti hai, ek negative lambai.

Hum kya notice karte hain?

- **Dhaage unke right end se gine ja sakte hain.** Har dhaaga theek 1 phool `j` par khatam hota hai, apne pair ka right wala. Agar hum har `j` ke liye `j` par khatam hone wale dhaage jodein, to har dhaaga theek ek baar ginta hai.
- **`j` par khatam hone wale dhaage sirf same kind ke pehle ke phoolon par depend karte hain.** Unke order par nahi, doosre kinds par nahi.
- **Har mala kuch nahi se shuru hoti hai.** Kinds ke baare me jo bhi yaad rakhte hain wo malaon ke beech bhoolna hai.

Par pehle ek slow solution banate hain jis par hum poora bharosa kar sakein.

### Brute force

Har mala ke liye har pair dekho:

```
for each garland:
    total = 0
    for j in 2..n:
        for i in 1..j-1:
            if c[i] == c[j]: total += j - i
    print total
```

Ye sahi kyun hai? Ye word by word statement hai: same kind ka har pair `i < j` `j - i` jodta hai. Har mala ka apna `total` hai, to 1 mala se agli me kuch nahi rista.

Ye kitna fast hai? `n` phoolon ki mala me `n · (n - 1) / 2` pairs hain. 2 · 10^5 phoolon ki 1 mala ke liye ye lagbhag 2 · 10^10 pairs hain. Hamara C++ version aise test par 30 seconds me khatam nahi hua, jabki limit 1 second hai. Hum ise Python me likh kar chhote tests ke checker ki tarah rakhte hain.

### Optimal

Kind `x` ka 1 phool `j` fix karo. Maan lo `k` pehle ke phool kind `x` ke hain, positions `p1, p2, ..., pk` par. `j` par khatam hone wale dhaage jodte hain:

```
(j - p1) + (j - p2) + ... + (j - pk) = k * j - (p1 + p2 + ... + pk)
```

To har kind ke liye sirf 2 numbers chahiye: is mala me us kind ke kitne phool dekhe, aur unki positions ka sum. Inhe `cnt[x]` aur `pos[x]` kaho. Mala ko left se right chalo. Kind `x` ke phool `j` par:

1. jawab me `cnt[x] · j - pos[x]` jodo;
2. phir `cnt[x]` 1 badhta hai, aur `pos[x]` `j` se badhta hai.

Step 1 step 2 se pehle aata hai, to phool kabhi khud se nahi bandhta.

Chalo Example 1 ki mala 1 chalate hain, kinds 2 7 2 2 7:

| `j` | kind `x` | `cnt[x]`, `pos[x]` pehle | jodta hai | jawab |
|---|---|---|---|---|
| 1 | 2 | 0, 0 | 0 · 1 - 0 = 0 | 0 |
| 2 | 7 | 0, 0 | 0 | 0 |
| 3 | 2 | 1, 1 | 1 · 3 - 1 = 2 | 2 |
| 4 | 2 | 2, 4 | 2 · 4 - 4 = 4 | 6 |
| 5 | 7 | 1, 2 | 1 · 5 - 2 = 3 | 9 |

Jawab 9 hai. Phool 4 4 jodta hai, jo dhaage 4 - 1 = 3 aur 4 - 3 = 1 milkar hain.

Ab mala 2, kinds 7 7 7 7, **saaf arrays ke saath**: phool 2 1 · 2 - 1 = 1 jodta hai, phool 3 2 · 3 - 3 = 3 jodta hai, aur phool 4 3 · 4 - 6 = 6 jodta hai. Jawab 10 hai.

Aur Example 2 ki mala 2, kinds 1000000 5 1000000 5 5 1000000, phir saaf arrays ke saath. Phool 1 aur 2 apne kinds ke pehle hain aur 0 jodte hain. Phool 3 kind 1000000 ka hai: position 1 par 1 pehle ka phool, to wo 1 · 3 - 1 = 2 jodta hai. Phool 4 kind 5 ka hai: 2 par 1 pehle ka phool, to wo 1 · 4 - 2 = 2 jodta hai. Phool 5 kind 5 ka hai: 2 aur 4 par 2 pehle ke phool, to wo 2 · 5 - 6 = 4 jodta hai. Phool 6 kind 1000000 ka hai: 1 aur 3 par 2 pehle ke phool, to wo 2 · 6 - 4 = 8 jodta hai. Total 2 + 2 + 4 + 8 = 16 hai, 1 1 karke gine 6 dhaagon jaisa hi.

**Ye sahi kyun hai?** Har dhaaga `(i, j)` theek 1 phool `j` par khatam hota hai. Jab hum `j` par khade hain, arrays is mala ke theek phool `1` se `j - 1` rakhte hain, kyunki hum unhe use karne ke baad hi update karte hain aur har mala saaf shuru karte hain. To `cnt[x]` aur `pos[x]` theek kind `x` ke pehle ke phool ginte hain, aur step 1 theek `j` par khatam hone wale dhaage jodta hai. Sab `j` par, har dhaaga ek baar judta hai.

**Ye kitna fast hai?** Har phool O(1), to har mala O(n) aur poore input par O(2 · 10^5). Yani, agar safai bhi sasti ho.

### Reset: 3 tarike, aur sirf 1 sahi

Arrays me 10^6 + 1 cells hain, kyunki kind 10^6 jitna bada ho sakta hai. 2 malaon ke beech unhe phir saaf hona chahiye.

- **Unhe saaf mat karo.** Tab Example 1 ki mala 2 mala 1 se `cnt[7] = 2` aur `pos[7] = 7` ke saath shuru hoti hai. Mala 2 ka phool 1 2 · 1 - 7 = -5 jodta hai. Ye mala 2 print karti hai, aur mala 3 -2 print karti hai.
- **Har mala se pehle sab ko `memset` ya `fill` se saaf karo.** Ye sahi hai. Par 10^6 `long long` values ke 2 arrays 1.6 · 10^7 bytes hain. 10^4 malaon ke saath ye likhne ke liye 1.6 · 10^11 bytes hain, jabki malaon me khud sirf 2 · 10^5 phool hain. Iska hamara version lagbhag 7 seconds chala.
- **Sirf wahi saaf karo jo is mala ne use kiya.** Mala ke baad uske phool phir se chalo aur `cnt[c[j]]` aur `pos[c[j]]` ko wapas 0 karo. `n` phoolon ki mala ne zyada se zyada `n` cells chhuye, to ye O(n) leta hai, mala padhne jitna. Kul milakar ye O(2 · 10^5) hai.

3rd tarika jawab hai. Ise mala ke kinds 2nd baar chahiye, to hum unhe size `n + 1` ke ek chhote array `c` me rakhte hain, jo har mala par banta hai.

> **Note:** "Sirf wahi clear karo jo chhua" kisi bhi value se index hone wale array par kaam karta hai: counts, last positions, visited marks. Rule simple hai: reset ka kharch test case ke apne kaam se zyada nahi hona chahiye.

### Har language me template

Ye wo frame hai jo hum ab se har multi-test problem ke liye use karte hain, C++ me:

```cpp
#include <bits/stdc++.h>
using namespace std;

string out;

void solve() {
    // read 1 test case, compute, append to out with '\n'
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int t;
    cin >> t;
    while (t--) solve();
    cout << out;
}
```

**C++.** `ios::sync_with_stdio(false)` `cin` ko bade blocks me padhne deta hai, aur `cin.tie(nullptr)` `cin` ko har read se pehle `cout` flush karne se rokta hai. Jawab `'\n'` ke saath 1 `string` me jaate hain aur end par ek baar print hote hain. `endl` har line ke baad flush karega. 10^4 lines ke saath ye kam kharch hai, par 10^6 lines ke saath ye asli slowdown hai, to aadat `'\n'` ki hai. Bade arrays global aur `static` hain. `solve()` ke andar wo stack par rehte, aur 1.6 · 10^7 bytes aam 8 MB stack se zyada hai, to program crash hoga. Wo har mala ke liye dobara bhi bante.

**C++ types.** `cnt` aur `pos` `long long` hain, aur jawab bhi. Product `cnt[x] · j` akela 2 · 10^5 · 2 · 10^5 = 4 · 10^10 tak pahunch sakta hai. Agar `cnt` `int` array hota, to `cnt[x] * j` `int` me compute hota aur `long long` jawab me judne se pehle overflow ho jaata. `1LL * cnt[x] * j` likho, ya `cnt` ko `long long` rakho.

**Java.** Template ke 3 hisse hain. Ek chhoti `FastReader` class `BufferedReader` aur `StringTokenizer` ko lapet-ti hai: `next()` agla token leta hai, aur nayi line sirf tab padhta hai jab current wali khatam ho jaaye. `BufferedWriter` ke around `PrintWriter` output ikattha karta hai, aur bilkul end me `pw.flush()` use bahar likhta hai. `solve(in, pw)` 1 mala handle karta hai. Arrays `static long[]` hain, ek baar bane. `solve` ke andar `new long[1000001]` har mala par 1.6 · 10^7 bytes banata, 10^4 baar, aur time memory aur garbage collector me chala jaata.

**Java types.** `cnt`, `pos` aur jawab ke liye `long`. `int` arrays ke saath `(long) cnt[x] * j` likho, aur jawab `long` rakho.

**Python.** Har token ek baar me `sys.stdin.buffer.read().split()` se padho, aur unhe 1 index `p` se chalo. `cnt` aur `pos` size 10^6 + 1 ki lists hain, upar ek baar bani. Python integers kabhi overflow nahi hote, to 64-bit ka sawaal yahan exist hi nahi karta. Har mala ke liye naya bana `dict` bhi sahi hoga, aur wo khud saaf hota hai. Reset wali list thodi fast hai aur C++ code se match karti hai.

**JavaScript.** Poora stdin padho, use tokens me split karo, aur 1 pointer se chalo. `Float64Array` ek baar bane numbers ke arrays deta hai. Jawab 1.4 · 10^15 se neeche rehta hai, aur 2^53 lagbhag 9 · 10^15 hai, to `Number` exact hai.

**C.** C reference poora input `fread` se padhta hai aur numbers haath se parse karta hai, jo sabse fast reader hai. Wo har jawab `sprintf` se 1 buffer me likhta hai aur 1 `fwrite` se print karta hai.

> **Note:** Debug output `cerr` ya `System.err` par jaata hai, kabhi `cout` ya `System.out` par nahi. `solve()` ke andar `cerr << "garland " << g << " ans " << ans << '\n';` jaisi line dikhati hai ki kaunsi mala pehle galat hoti hai, aur judge use ignore karta hai. 10^4 malaon ki file submit karne se pehle use hata do, kyunki wo phir bhi time leti hai.

### Apni machine par template test karna

Multi-test program me 2 tarah ke bugs hote hain: formula galat hai, ya frame galat hai. Samples dono ko achhe se nahi pakadte, kyunki unme sirf 2 ya 3 chhoti malaen hain. 2 saste habits dono ko pakadte hain.

**Brute force ke against stress test.** Ek chhota generator likho jo kuch malaon ka random input print kare, 8 phoolon tak, kinds 1 se 3, taaki kinds mala ke andar aur malaon ke paar dohraaye jaayein. Phir dono programs ko loop me chalao aur pehle farak par ruko:

```
for i in $(seq 1 500); do
    python3 gen.py $i > in.txt
    ./main < in.txt > a.txt
    python3 brute.py < in.txt > b.txt
    cmp -s a.txt b.txt || { echo "differs on seed $i"; break; }
done
```

Missing reset ya `1..n` ka reset pehle kuch seeds me hi dikh jaata hai, itne chhote input par ki haath se check ho sake.

**Limits par timing test.** 2 badi files banao: 2 · 10^5 phoolon ki 1 mala, aur 20 phoolon ki 10^4 malaen. Dono par `time ./main < big.txt` chalao. 1st file O(n^2) idea pakadti hai, aur 2nd har mala ka kharch, jaise poora `memset`. Yahan padhna khud problem nahi: template ke saath 2 · 10^5 numbers kuch milliseconds me padhe jaate hain. Template un problems ki aadat hai jahan input 10 guna bada hai, aur unke liye wahi verdict tay karta hai.

### Lalchane wale galat raaste

**Galat raasta 1: reset bhoolna.** Formula sahi hai, padhna fast hai, aur 1st mala sahi hai. Sirf us 1 mala ko test karna natural hai.

**Lekin ye galat jawab deta hai!** Mala 2 se aage arrays me abhi bhi pehle ki malaen hain. Example 1 me mala 2 10 ki jagah 2 print karti hai, aur mala 3 -2 print karti hai. Example 4 me mala 2 -2 print karti hai. Negative total dhaaga lambai saaf nishani hai ki purani state andar aa gayi.

**Galat raasta 2: har baar poore arrays reset karna.** `solve()` ke shuru me `memset(cnt, 0, sizeof cnt)` safe aur saaf lagta hai. Ye sahi hai, aur TLE leta hai: 20 phoolon wali 10^4 malaen 1.6 · 10^7 bytes 10^4 baar clear karti hain.

**Galat raasta 3: `cnt[1..n]` reset karna.** Ye `n` cells clear karta hai, to fast hai, aur "jo use kiya wo clear karo" jaisa lagta hai. Par kinds positions nahi hain. Example 2 me mala 1 me `n = 1` hai, to sirf cell 1 clear hota hai, aur kind 1000000 bach jaata hai. Mala 2 16 ki jagah 23 print karti hai.

**Galat raasta 4: `int` jawab.** Input ka har number `int` me fit hota hai, to `int ans` theek lagta hai. Example 3 ko hi 2149201880 chahiye, aur Java -2145765416 print karta hai.

**Galat raasta 5: brute force.** Ye sahi hai, aur har mala par O(n^2) 2 · 10^5 phoolon wali mala par TLE leta hai.

**Galat raasta 6: pairs gino aur multiply karo.** Koi soch sakta hai: "kind 2 ke 3 phool hain, to 3 pairs, guna ek average doori". Pairs ki lambai alag alag hai, aur use karne ke liye koi ek average nahi. Formula `k · j - (sum of positions)` is idea ka exact version hai.

## Code likho

Plan saaf hai, to code chhota hai. Pehle sanity checks:

- Kya `t` ek baar padha gaya, aur kya `solve()` theek `t` baar bulaya gaya?
- Kya har mala me positions 1 se gini gayi?
- Kya step 1 (`cnt[x] · j - pos[x]` jodo) step 2 (`cnt[x]` aur `pos[x]` update karo) se pehle hua?
- Mala ke baad kya theek use kiye kinds wapas 0 hue?
- Kya `cnt`, `pos` aur jawab 64-bit hain?
- Kya bade arrays ek baar, `solve()` ke bahar, bane, aur kya saare jawab ek baar print hue?

[[code-tabs]]

C++ aur Java code line by line match karte hain: size 10^6 + 1 ke global arrays `cnt` aur `pos`, ek `solve()` jo `n` aur kinds padhta hai, har phool ke liye `k · j - s` jodta hai aur phir kind update karta hai, ek 2nd loop jo use kiye kinds clear karta hai, aur ek `main` jo `t` padhta hai aur `solve()` ko `t` baar bulata hai. C++ jawab ek `string` me ikattha karta hai, aur Java unhe ek baar flush hone wale `PrintWriter` se print karta hai. Python wahi 2 lists rakhta hai, JavaScript `Float64Array` use karta hai, aur C 1 buffer haath se parse karta hai.

## Jaancho aur seekho

Chalo Python reference ko 2 malaon ke chhote input par chalate hain, `3 5 3 3` aur phir `5 5`, aur current kind ke counts aur jawab dekhte hain.

[[visual:garland-threads-dry-run]]

Mala 1 me pehle 2 phool kuch nahi jodte: har ek apne kind ka pehla hai. Phool 3 kind 3 ka 2nd phool hai aur 1 · 3 - 1 = 2 jodta hai. Phool 4 3rd hai aur 2 · 4 - 4 = 4 jodta hai. Jawab 6 hai, aur kinds 3 aur 5 clear hote hain. Mala 2 me kind 5 ka 1st phool count 0 paata hai, mala 1 se bacha 1 nahi, to 2nd phool bas 1 · 2 - 1 = 1 jodta hai.

**Time complexity:** O(sum of n). Har phool ek baar padha, ek baar use aur ek baar clear hota hai. Brute force har mala par O(n^2) hai, aur poora reset har mala par O(10^6) jodta hai.

**Space complexity:** kind se index hone wale 2 arrays ke liye O(10^6), plus current mala ke kinds ke liye O(n).

Dilchasp baatein:

- **Har pair ko uske right end par gino.** Ye pairs ke sum ko har kind ke ek count aur ek sum wale 1 pass me badal deta hai.
- **Sum-of-n limit reset tay karti hai.** Har test case ka kaam O(n) hona chahiye, aur usme safai bhi shaamil hai.
- **Template solution ka hissa hai.** Fast reading, har test ka 1 `solve()`, end me 1 print, ek baar bane bade arrays: inme se koi galat karo aur sahi formula bhi fail hota hai.
- **Negative jawab debugging ka tohfa hai.** Lambai kabhi negative nahi ho sakti, to negative total seedha missing reset ya overflow ki taraf ishara karta hai.

Humne ise kaise test kiya:

- Brute force, jo har pair check karta hai, ne har chhota test check kiya.
- Har random test me pehle ki malaon ke kinds dobara use karne wali malaen missing reset pakadti hain.
- Chhoti mala ke baad bada kind aane wali malaen sirf `1..n` wala reset pakadti hain.
- 20 phoolon ki 10^4 malaon ka test, aur 1 phool ki 10^4 malaon ka ek test, poore reset ka time khatam kar dete hain.
- 1 kind ke 2 · 10^5 phoolon ki mala sabse bada jawab 1333333333300000 deti hai.
- 1 kind ke 2345 phoolon ki mala 2149201880 deti hai, `int` range ke theek paar.
- 9 kinds ke 2 · 10^5 phoolon ki mala brute force ka time khatam kar deti hai.

Aam galtiyan:

- Test cases ke beech reset na karna.
- Har test case ke liye poora array reset karna.
- Use ki gayi values ki jagah index range se reset karna.
- Bade arrays `solve()` ke andar declare karna: C++ me stack overflow, Java me slow allocation.
- `int` jawab, ya `cnt[x] * j` ko `int` me compute karna.
- Jodne se pehle `cnt[x]` update karna, jo phool ko khud se baandh deta hai.
- Har jawab ke baad `endl` ya flush.
- Java `PrintWriter` par `flush()` bhoolna.

Is chapter ke related problems: `names-after-count` (ek count padhna aur phir uske baad aane wale items) aur `scattered-number-tokens` (lines par kaise bhi bikhre numbers, token stream ki tarah padhe gaye).

Interview follow-ups:

- **Agar dhaaga `j - i - 1` hota, beech ke phool?** Har pair 1 khota hai, to same kind ke pairs ki ginti ghatao. Phool `j` par `cnt[x] · j - pos[x] - cnt[x]` jodo.
- **Agar hame doori ke squares ka sum chahiye?** `(j - p)^2 = j^2 - 2 · j · p + p^2`, to har kind ke liye positions ke squares ka sum bhi rakho. Tab jawab ke size par aur dhyan chahiye: wo 2^63 ke paar ja sakta hai, to C++ me `__int128` ya Java me `BigInteger` use karo.
- **Agar kinds 10^9 tak ho sakte?** Array bahut bada hai. Har mala ke liye naya bana hash map use karo, ya pehle mala ke kinds sort karke unhe chhote numbers do.
- **Agar hame koi reset loop nahi chahiye?** Ek 3rd array `seen[x]` rakho, us mala ka number jisne kind `x` ko aakhri baar chhua. Agar `seen[x]` current mala nahi hai, to `cnt[x]` aur `pos[x]` ko 0 maano aur `seen[x]` set karo. Ye "version stamp" reset ko muft bana deta hai.

**Revision card:** kind `x` ke phool `j` par `cnt[x] · j - pos[x]` jodo, phir `cnt[x] += 1` aur `pos[x] += j`; jawab 1.3 · 10^15 tak jaata hai, to 64 bits use karo; arrays ek baar banao aur har mala ke baad sirf uske use kiye kinds clear karo; reset na karna WA hai, har mala par `memset` 10^4 malaon ke saath TLE hai, `1..n` clear karna WA hai; template: fast I/O, `t` padho, har mala par `solve()`, ek baar print; O(sum of n).

**Har dhaage ko uske right end par gino, sirf wahi saaf karo jo mala ne chhua, aur 10^4 malaon ko template uthane do: tab 1 line ka formula ek fast, sahi program ban jaata hai.**
