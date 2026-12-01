## Samasya

**`n` chhote letters ki string `s` di hai. Gino ki kitni alag strings `s` ki palindromic substrings hain. Palindromic substring (ek "mirror word") 1 ya zyada lagaatar letters hain jo dono taraf se same padhe jaate hain. 2 jagah mili same string ek hi baar ginti hai.**

```
Input:
6
abbaab

Output:
6
```

`abbaab` ke mirror words `a`, `b`, `aa`, `bb`, `abba` aur `baab` hain. Letter `a` 3 jagah aur `b` 3 jagah khada hai, aur jagah ke hisaab se gino to 10 mirror tukde hain, par alag strings sirf 6. Isliye jawab 6 hai.

## Samasya samjho

Seedha code par mat koodo. Ye ek ⭐ stretch problem hai, aur iski mushkil palindromes dhoondhne me nahi hai: lesson pehle hi dikha chuka hai ki har centre ke aas paas expand karke sab kaise milte hain. Mushkil shabd **alag** me hai. Kaam dheere se padhte hain.

- **Mirror word lagaatar letters ka ek tukda hai.** `abbaab` me letters 1 se 4 milkar `abba` banate hain. Sirf letters 1 aur 4 tukda nahi banate.
- **Ye dono siron se same padha jaata hai.** `abba` ulta karo to `abba`. `ab` ulta karo to `ba`, isliye `ab` mirror word nahi hai.
- **Har akela letter mirror word hai.** Lambai 1 ka word ulta padhne par hamesha same hai. Isliye jawab kam se kam `s` ke alag letters ki ginti hai, aur kam se kam 1.
- **Hum strings ginte hain, jagahen nahi.** Agar `a` 3 jagah khada hai, to wo jawab me 1 jodta hai, 3 nahi. Chapter ki problem `mirror-pieces-count` se yahi poora farak hai, jo har jagah ginti hai.
- **Khaali tukda nahi ginta.** Word me kam se kam 1 letter hai.

> **Note:** Interview me substring wale sawaal me shabd "distinct" ya "alag" problem ko poori tarah badal deta hai. Turant poochho: "agar `aba` 2 baar aaye, to 1 ya 2?" Phir `zzzz` jaise chhote input ke liye dono jawab bolo: jagah ke hisaab se 10 tukde, par sirf 4 alag words (`z`, `zz`, `zzz`, `zzzz`). Dono numbers zor se bolna interviewer ko dikhata hai ki tumne jaal dekh liya.

Hal ka dhaancha, use jaanne se pehle:

```
read n and s -> find every different mirror word of s -> print how many there are
```

### Input ke baare me sawaal

- Line kitni lambi hai? **1 se 4000 letters tak.** To `n^2` lagbhag `1.6 · 10^7` hai, jo theek hai, par `n^3` lagbhag `6.4 · 10^10` hai, jo bahut slow hai. Hum lagbhag O(n^2) ka nishana rakhte hain.
- Kaun se characters? **Sirf `a` se `z`, bina spaces ke.** Poori line 1 token hai, isliye `cin >> s` ya `next()` ise padh leta hai.
- Kya har letter same ho sakta hai? **Haan,** aur ye sabse zaroori input hai. `aaa...a` me har tukda mirror word hai, isliye `n = 4000` ke liye jagah ke hisaab se `n (n + 1) / 2 = 8002000` tukde hain, par alag words sirf `n = 4000`.
- Kya koi lamba mirror word bilkul na ho, aisa ho sakta hai? **Haan.** `abcabc` me koi 2 padosi barabar nahi, aur kisi letter ke dono taraf barabar padosi nahi, isliye sirf 3 akele letters ginte hain.

### Output ke baare me sawaal

- Kya print hota hai? **1 integer: alag mirror words ki ginti.**
- Ye kitna bada ho sakta hai? **Zyada se zyada `n`.** Ye ek hairaan karne wali baat hai, aur hum ise neeche prove karenge. Isliye `int` hamesha kaafi hai. (Jagah ke hisaab se ginti `n = 4000` ke liye lagbhag `8 · 10^6` tak ja sakti hai, jo bhi `int` me fit hoti hai, par hum wo print nahi karte.)
- Kya words print karne hain? **Nahi,** sirf unki ginti. Isliye kis order me milte hain, isse farak nahi padta.

Ab hum kaam jaante hain. Chalo hal dhoondhte hain.

## Hal tak pahuncho

Pehle kuch inputs haath se solve karte hain. Neeche ka har idea inhi par test hoga.

**Example 1:** Sample 1, `s = abbaab` → `6`.

**Kyun ye example?** Isme odd lambai ke mirror words (`a`, `b`) bhi hain aur even lambai ke bhi (`bb`, `aa`, `abba`, `baab`), aur same letter kai jagah khada hai. Jo hal even words bhool jaata hai, ya strings ki jagah jagahen ginta hai, wo yahan galat number print karta hai.

**Example 2:** Sample 2, `s = papaya` → `6`.

**Kyun ye example?** Word `apa` doosre `p` ke aas paas baitha hai, aur uske andar ka akela letter `p` pehle mil chuka tha. Ye ek lalchane wala shortcut pakadta hai: "jaise hi koi jaana pehchana word mile, ruk jao". Is shortcut se hum neeche milenge.

**Example 3:** Sample 3, `s = zzzz` → `4`.

**Kyun ye example?** Har tukda mirror word hai: jagah ke hisaab se 10 tukde. Alag strings sirf 4 hain. Ye sabse bure input `aaa...a` ka chhota roop hai, jahan words dhoondhna aasaan hai par unhe seedhe tareeke se store karna bahut slow hai.

**Example 4:** `s = abab` → `4`.

**Kyun ye example?** Words `a`, `b`, `aba` aur `bab` hain. Word `bab` doosre `a` ke aas paas baitha hai, jo ek purana word hai. Shortcut wale jaal ke liye ye sabse chhota input hai.

**Example 5:** `s = abcabc` → `3`.

**Kyun ye example?** Koi mirror word 1 letter se lamba nahi. Har letter do baar aata hai, isliye jagah ke hisaab se ginti 6 deti hai, par jawab 3 hai.

Example 1 ke mirror words haath se list karte hain, lesson ke tool se: har mirror word ka ek **centre** hota hai. Odd lambai ke word ka beech wala letter hota hai; even lambai ke word ka beech me 2 letters ke beech ka gap hota hai. `n` letters ki line me `n` letters aur `n - 1` gaps hain, to `2n - 1` centres. Hum unhe `c = 0, 1, ..., 2n - 2` number dete hain: even `c` index `c / 2` wala letter hai, odd `c` index `c / 2` wale letter ke baad ka gap hai.

`abbaab` (indices 0 se 5) ke centres ye dete hain:

- `c = 0`, letter `a`: `a`. Iske padosi line ke bahar honge.
- `c = 1`, gap `a|b`: kuch nahi, kyunki `a ≠ b`.
- `c = 2`, letter `b`: `b`. Phir iske aas paas `a` aur `b` alag hain, to ruk jaata hai.
- `c = 3`, gap `b|b`: `bb`, phir `abba`. Phir line left me khatam.
- `c = 4`, letter `b`: `b`. Phir `b` aur `a` alag hain.
- `c = 5`, gap `b|a`: kuch nahi.
- `c = 6`, letter `a`: `a`. Phir `b` aur `a` alag hain.
- `c = 7`, gap `a|a`: `aa`, phir `baab`. Phir line right me khatam.
- `c = 8`, letter `a`: `a`.
- `c = 9`, gap `a|b`: kuch nahi.
- `c = 10`, letter `b`: `b`.

Ye 10 mirror tukde hain. Har alag string ek baar likho to `a, b, bb, abba, aa, baab` milte hain: 6.

Haath wala run jo dikhata hai use ikattha karte hain.

Observations:

- **Har mirror word ka theek 1 centre hai,** isliye saare `2n - 1` centres ke aas paas expand karna har mirror tukda theek ek baar dhoondhta hai.
- **1 centre par words ek doosre ke andar hain.** `c = 3` par humne `bb` aur phir `abba` paaya: har word pichhla word hai jisme har taraf 1 letter juda. Agar centre ka sabse lamba word `L` lambai ka hai, to centre par lagbhag `L / 2` words hain, sab ek doosre ke andar.
- **Mirror word ka andar ka hissa bhi mirror word hai.** `abba` ka pehla aur aakhri letter kaato to `bb` milta hai; `bab` ke kaato to `a`. Ise hum **trimming** kahenge.
- **Same string baar baar wapas aati hai.** `abbaab` me `a` aur `b` har ek 3 baar aate hain. `aaa...a` me lambai `k` ka word `aa...a` `n - k + 1` baar aata hai.

### Galat mod: har tukda gino

Lesson ka loop har tukda dhoondhta hai. To pehli koshish unhe ginna hai:

```
total = 0
for every centre c:
    expand; each step that still matches: total += 1
print total
```

Ise Example 3, `zzzz`, par chalao. 4 letters 4 tukde dete hain, 3 gaps `zz` 3 baar dete hain, `zzz` do baar aur `zzzz` ek baar: total 10. Program **10 print karta hai. Par ye galat jawab hai!** Jawab 4 hai, kyunki 3 jagah ka `zz` phir bhi 1 word hai.

**Seekh: loop dobara use karne se pehle sawaal ek baar aur padho.** Ye loop "kitne mirror tukde" ka jawab deta hai, chapter ka `mirror-pieces-count`. Yahan 2 barabar tukde 1 word hain, isliye hume kuch chahiye jo yaad rakhe ki kaun si strings hum pehle mil chuke. Wo hash set hai, is module ka main tool.

### Doosra galat mod: pehle purane word par ruk jao

To hum ek set rakhte hain. Centre ke aas paas expand karne par words chhote se lambe ki taraf milte hain. Ek chalaak dikhne wala shortcut: "agar current word pehle se set me hai, to is centre ke lambe words bhi shayad dekhe ja chuke, to ruk jao aur time bachao."

Ise Example 2, `papaya`, par chalao. Centre `c = 2`, pehla `a`, `a` (naya) aur `pap` (naya) deta hai. Centre `c = 4`, doosra `p`, pehle `p` deta hai. `p` pehle se set me hai, to shortcut ruk jaata hai. Par is centre ka agla word `apa` hai, aur `apa` abhi tak kisi ne nahi dekha! Program `p, a, pap, aya, y` dhoondhta hai aur **5 print karta hai. Par ye galat jawab hai!** Jawab 6 hai.

Example 4, `abab`, me bhi yahi hota hai: doosre `a` wala centre purane `a` se milta hai, ruk jaata hai, aur `bab` kabhi nahi dekhta.

**Seekh: "purana" sirf andar ki taraf jaata hai, kabhi bahar ki taraf nahi.** Agar ek lamba word purana hai, to uske andar ka word bhi purana hai (ye hum prove karenge). Par agar chhota word purana hai, to uske aas paas ka lamba word bilkul naya ho sakta hai, kyunki chhote word ki is copy ke aas paas ke letters uski pichhli copy ke aas paas ke letters se alag ho sakte hain. Ye seekh yaad rakho; optimal hal theek wahi disha use karta hai jo kaam karti hai.

### Teesra galat mod: sirf letters centre

Kuch learners sirf `n` letters ke aas paas expand karte hain. Isse odd lambai ka har word mil jaata hai. Ise Example 1 par chalao: ye `a` aur `b` dhoondhta hai aur kuch nahi, kyunki `abbaab` ka har lamba mirror word even lambai ka hai. Ye **2 print karta hai. Par ye galat jawab hai!** Jawab 6 hai.

**Seekh: centres `2n - 1` hain, `n` nahi.** Letters ke beech ke gaps bhi centres hain, aur har even word wahin rehta hai.

### Brute force

Sabse seedha sahi idea: har tukda `s[i..j]` lo, check karo ki wo apne ulte ke barabar hai, aur agar hai, to string ko set me daalo. Aakhir me set ka size jawab hai.

```
seen = empty set of strings
for i = 0 .. n - 1:
    for j = i .. n - 1:
        t = s[i..j]
        if t == reverse(t):
            add t to seen
print size of seen
```

Ye saaf sahi hai: har tukda check hota hai, aur set har string ek baar rakhta hai.

Ye kitna slow hai? `n = 4000` ke liye `n (n + 1) / 2 = 8002000` tukde hain. Average tukde me lagbhag `n / 3`, yaani lagbhag 1300, letters hain, aur har tukde ke liye hum use copy karte hain, uska ulta banate hain aur compare karte hain: har ek par kuch hazaar letter steps. Ye `10^10` se zyada letter steps hai. Hamara C++ version bade tests par 5 seconds se zyada leta hai, jabki limit 1 second hai.

**Ek pehla sudhaar jo phir bhi slow hai.** Centres use karo: har centre ke aas paas expand karo, aur jo bhi mirror word mile use set me daalo. Ab hum un tukdon ko kabhi nahi dekhte jo mirror words nahi. Random strings par ye tez hai. Par `aaa...a` par har tukda mirror word hai, isliye hum phir bhi lagbhag `8 · 10^6` strings set me daalte hain, aur unki kul lambai `n (n + 1) (n + 2) / 6` hai, `n = 4000` ke liye lagbhag `10^10` letters. String copy karna aur hash karna uski lambai jitna time leta hai, isliye is input par ye phir bhi `10^10` se zyada letter steps hai. Words dhoondhna kabhi slow hissa tha hi nahi. **Har word ki har copy store karna slow hissa hai.**

To sawaal ye banta hai: kya hum har alag word ko lagbhag ek baar set me daal sakte hain, aur hazaaron copies chhod sakte hain?

### Optimal

Galat modon ki 2 seekhon par wapas chalte hain. Purana andar ki taraf jaata hai. Aur 1 centre par words ek doosre ke andar hain. Pehli seekh ko pakka banate hain.

**Claim 1: agar lambai 3 ya zyada ka mirror word `w` `s` me kahin aata hai, to `trim(w)`, yaani pehle aur aakhri letter ke bina word, bhi `s` me aata hai, aur wo mirror word hai.** Ye aasaan hai: `trim(w)` `w` ke andar baitha hai, isliye `w` ki har copy ke andar baitha hai, aur mirror word ka andar ka hissa ulta padhne par same hai.

Ab trick ye hai. Hum set `seen` ko **band** (closed) rakhte hain: jab bhi lambai 3 ya zyada ka word `w` `seen` me hai, `trim(w)` bhi `seen` me hai. Aur har centre par hum us disha me chalte hain jidhar "purana" jaata hai:

1. Centre ke aas paas **expand** karke wahan ka **sabse lamba** mirror word `s[l..r]` dhoondho.
2. **Andar ki taraf chalo**: `s[l..r]` dekho, phir `s[l+1..r-1]`, phir `s[l+2..r-2]`, aur aise hi.
3. Har word ke liye: agar wo **pehle se `seen` me hai, to is centre ko rok do**. Warna use daalo aur 1 kadam aur andar jao.

Rukna safe kyun hai? Maan lo hum word `w` par rukte hain, kyunki `w` `seen` me hai. `seen` band hai, isliye `trim(w)` `seen` me hai, phir `trim(trim(w))`, aur aise hi is centre ke sabse chhote word tak. To **is centre ka har word pehle se `seen` me hai, ya abhi daala gaya.**

`seen` band kyun rehta hai? 1 centre par jo words hum daalte hain unhe dekho: sabse lamba `P_k`, phir `P_(k-1)`, aur aise hi neeche, us word ke theek bahar wale word tak jahan hum ruke (ya sabse chhote word tak, lambai 1 ya 2, agar kabhi nahi ruke). Har daale gaye word ka trim andar ka agla word hai, aur wo word ya to isi walk me daala gaya ya wo purana word hai jahan hum ruke, jo pehle se `seen` me hai. Lambai 1 ya 2 ke words ka koi trim nahi jiski chinta ho. To centre ke baad bhi `seen` band hai. Shuru me `seen` khaali hai, wo bhi band hai.

To aakhri centre ke baad `seen` me har centre ka har mirror word hai, yaani `s` ka har mirror word, aur sirf `s` ke mirror words hain. **Iska size jawab hai.**

"Ruko" wale niyam ko doosre galat mod ke jaal par test karte hain, Example 2, `papaya`, indices 0 se 5:

- `c = 0`, `p`: sabse lamba `p`. Naya, daalo. `seen = {p}`.
- `c = 2`, pehla `a`: sabse lamba `pap` (indices 0 se 2). Naya, daalo. Andar: `a`, naya, daalo.
- `c = 4`, doosra `p`: sabse lamba `apa` (indices 1 se 3). Naya, daalo! Andar: `p`, purana, ruko.
- `c = 6`, doosra `a`: sabse lamba `a`, kyunki `p` aur `y` alag hain. Purana, ruko.
- `c = 8`, `y`: sabse lamba `aya`. Naya, daalo. Andar: `y`, naya, daalo.
- `c = 10`, aakhri `a`: sabse lamba `a`. Purana, ruko.
- Saare odd centres (gaps): koi 2 padosi barabar nahi, to kuch nahi.

`seen = {p, pap, a, apa, aya, y}`, 6 words. Kyunki hum har centre par **sabse lambe** word se shuru karte hain, naya `apa` purane `p` se pehle milta hai.

**Ye kitna kaam hai?** Set operations gino. Har centre par jo bhi word dekhte hain wo ya to daala jaata hai (ek naya alag word) ya wo 1 purana word hai jahan hum rukte hain. To set operations ki ginti zyada se zyada (alag mirror words ki ginti) + (centres ki ginti) = jawab + `2n - 1` hai. Har operation zyada se zyada `n` letters ke word par kaam karta hai: string banana, hash karna, aur stored word se compare karna, har ek O(lambai). To saara set ka kaam milakar zyada se zyada lagbhag `(answer + 2n) · n` letter steps hai. Aur jawab zyada se zyada `n` hai (agle claim me prove), to ye zyada se zyada `3n · n` hai, `n = 4000` ke liye lagbhag `5 · 10^7` letter steps, aur asal me bahut kam kyunki zyadatar words chhote hote hain.

Expand karna har centre par O(wahan ke sabse lambe word ki lambai) leta hai, zyada se zyada `n`, to kul O(n^2) letter comparisons: `aaa...a` par lagbhag `8 · 10^6` comparisons. Milakar: **O(n^2)**.

**Claim 2: `n` letters ki string me zyada se zyada `n` alag mirror words hote hain.** Line ko 1 letter karke banao. Jab index `r` ka letter aata hai, to sirf wahi words naye ho sakte hain jo `r` par **khatam** hote hain. Unme sabse lamba `P` ho. `r` par khatam hone wala koi bhi chhota mirror word `Q` `P` ka aakhri hissa hai. Kyunki `P` ulta padhne par same hai, `P` ke pehle `|Q|` letters uske aakhri `|Q|` letters ka ulta hain, yaani `Q` ka ulta, jo khud `Q` hai, kyunki `Q` mirror word hai. To `Q` `P` ki shuruaat me bhi aata hai, jo index `r` se pehle khatam hoti hai. To `Q` purana hai. Sirf `P` naya ho sakta hai. To har letter zyada se zyada 1 naya word jodta hai, aur `n` letters zyada se zyada `n`.

Ise `zzzz` par check karo: letters `z`, `zz`, `zzz` aur `zzzz` jodte hain, har ek 1, aur jawab theek `n = 4` hai. `abcabc` par pehle 3 letters har ek 1 word jodte hain aur aakhri 3 kuch nahi: 3.

Claim 2 hi wajah hai ki set kabhi `n` words se bada nahi hota, aur set operations ki ginti `n` me linear hai.

Yahan Example 1 ek baar aur hai, `abbaab`, jaise program use dekhta hai. "Sabse lamba" wo word hai jo expand karke mila.

| c | centre | sabse lamba | dekhe gaye words, bahar se andar | kaam | `seen` ka size |
|---|---|---|---|---|---|
| 0 | letter `a` | `a` | `a` | daalo | 1 |
| 1 | gap `a|b` | koi nahi | - | - | 1 |
| 2 | letter `b` | `b` | `b` | daalo | 2 |
| 3 | gap `b|b` | `abba` | `abba`, `bb` | daalo, daalo | 4 |
| 4 | letter `b` | `b` | `b` | purana, ruko | 4 |
| 5 | gap `b|a` | koi nahi | - | - | 4 |
| 6 | letter `a` | `a` | `a` | purana, ruko | 4 |
| 7 | gap `a|a` | `baab` | `baab`, `aa` | daalo, daalo | 6 |
| 8 | letter `a` | `a` | `a` | purana, ruko | 6 |
| 9 | gap `a|b` | koi nahi | - | - | 6 |
| 10 | letter `b` | `b` | `b` | purana, ruko | 6 |

10 set operations, 6 words, jawab 6. Itne chhote input par bachat chhoti hai. `n = 4000` wale `aaa...a` par farak bahut bada hai: program har naye centre par sabse lamba word daalta hai aur 1 kadam andar ruk jaata hai, to `8 · 10^6` ki jagah lagbhag `3n = 12000` set operations.

Ise `zzzz`, `n = 4`, par dekho. `c = 0`: `z`, daalo. `c = 1`: `zz`, daalo. `c = 2`: `zzz` (indices 0 se 2), daalo; phir `z`, purana, ruko. `c = 3`: `zzzz`, daalo; phir `zz`, purana, ruko. `c = 4`: `zzz` (indices 1 se 3), purana, ruko. `c = 5`: `zz`, purana, ruko. `c = 6`: `z`, purana, ruko. Ye 4 daalna aur 5 rukna hai, kul 9 set operations.

**C++.**

```cpp
unordered_set<string> seen;
seen.reserve(2 * n + 2);
for (int c = 0; c < 2 * n - 1; c++) {
    int l = c / 2;
    int r = l + c % 2;
    while (l >= 0 && r < n && s[l] == s[r]) {
        l--;
        r++;
    }
    l++;
    r--;
    while (l <= r) {
        string p = s.substr(l, r - l + 1);
        if (seen.count(p)) {
            break;
        }
        seen.insert(p);
        l++;
        r--;
    }
}
cout << seen.size() << '\n';
```

Pehla `while` tab tak expand karta hai jab tak 2 letters alag na hon ya line khatam na ho, to uske baad `l` aur `r` sabse lambe word se 1 kadam **bahar** khade hain; `l++` aur `r--` unhe wapas us par laate hain. Jis gap ke 2 letters alag hain, uske liye pehla `while` kuch nahi karta, aur `l++` aur `r--` ke baad `l = r + 1` milta hai, to doosra `while` nahi chalta: us centre ka koi word nahi. `substr` ek start aur ek **lambai** leta hai, isliye lambai `r - l + 1` hai.

**Java.**

```java
HashSet<String> seen = new HashSet<>(4 * n + 4);
for (int c = 0; c < 2 * n - 1; c++) {
    int l = c / 2;
    int r = l + c % 2;
    while (l >= 0 && r < n && s.charAt(l) == s.charAt(r)) {
        l--;
        r++;
    }
    l++;
    r--;
    while (l <= r) {
        String p = s.substring(l, r + 1);
        if (seen.contains(p)) {
            break;
        }
        seen.add(p);
        l++;
        r--;
    }
}
System.out.println(seen.size());
```

Wahi program. Java ka `substring` ek start aur ek **end leta hai jo shaamil nahi hota**, isliye ye `substring(l, r + 1)` hai. C++ aur Java ke matlab mila dena ek classic galti hai: Java me `s.substring(l, r - l + 1)` galat tukda deta hai aur aksar galat ginti, crash nahi.

### Strings ki jagah numbers hash kyun nahi?

String key ko hash aur compare karne me O(lambai) lagta hai. Ek aam speed-up **rolling hash** hai: `s` ke prefix hashes ek baar nikaalo, phir kisi bhi tukde `s[l..r]` ka hash 1 formula hai, O(1). Isse tum har mirror tukde ko 64-bit numbers ke set me bhi daal sakte ho, jo `aaa...a` par lagbhag `8 · 10^6` inserts hai: C++ me tez, Python me slow. Par 2 alag words ka hash same ho sakta hai (collision), aur tab ginti 1 kam aati hai. Acche 64-bit hash aur 1 random base ke saath ye chance bahut chhota hai, par zero nahi, aur fixed base ke khilaaf likha gaya test use jaan boojh kar tod sakta hai.

Band set wali walk ko koi hashing trick nahi chahiye: ye normal string keys use karti hai, hamesha exact hai, aur iska kul kaam phir bhi O(n^2) hai, kyunki ye sirf lagbhag `3n` set operations karti hai. Isliye hum yahan ise use karte hain. Interview me rolling hash ko alternative ke roop me batao aur saaf bolo ki wo randomized hai.

> **Note:** Yaad rakhne wala pattern hai "**jaldi ruko, par sirf safe disha me**". Yahan "ye word purana hai" ka matlab hai "iske andar ke words purane hain", isliye hume pehle bahar wala dekhna hai. Kai speed-ups ka yahi roop hai: ek baat jo sirf 1 disha me jaati hai, aur loop ka order aisa chuna jaata hai ki jaldi rukna usi disha ke saath chale.

**Complexity boxes.** Brute force O(n^3) hai. Centres ke aas paas expand karke har tukda store karna bhi `aaa...a` par O(n^3) hai. Band set wali walk O(n^2) hai: expand karne ke liye O(n^2) letter comparisons, plus lagbhag `3n` set operations, har ek zyada se zyada `n` letters ka. Isse tez tareeke bhi hain (Manacher's algorithm har sabse lamba word O(n) me dhoondhta hai, aur palindromic tree, yaani eertree, naam ka structure alag mirror words O(n) me ginta hai), par wo is chapter se aage hain, aur `n ≤ 4000` ke liye O(n^2) walk time limit se bahut neeche hai.

## Code likho

Agar centre numbering aur "andar chalo, pehle purane word par ruko" wala niyam saaf hai, to code chhota hai. Pehle sanity checks:

- Kya `2n - 1` centres hain, `c = 0` se `c = 2n - 2` tak?
- Centre `c` ke liye kya `l = c / 2` aur `r = l + c % 2` hai, taaki even `c` letter ho aur odd `c` gap?
- Expand wale loop ke baad kya hum `l` aur `r` ko 1 kadam wapas andar laate hain?
- Kya andar wali walk **sabse lambe** word se shuru hoti hai aur **andar** jaati hai?
- Kya hum pehle aise word par rukte hain jo pehle se set me hai, aur usse pehle ka har word daalte hain?
- Kya jawab set ka size hai, tukdon ki ginti nahi?
- Kya `q`, `ab` aur `kk` 1, 2 aur 2 dete hain?

**1 centre par 2 loops.** Inhe 2 alag kaam ki tarah dekhna madad karta hai. Pehla loop sirf ye dhoondhta hai ki sabse lamba word kahan khatam hota hai; wo kisi set ko nahi chhoota. Doosra loop sirf un words par andar chalta hai jo hum jaante hain ki mirror words hain; wo kabhi letters compare nahi karta, kyunki mirror word ka har trim mirror word hai. Inhe 1 loop me mat milao jo expand karte hue daalta jaaye: wo bahar wali walk hai, aur jaldi rukne ke saath wo doosra galat mod hai.

**Strings keys ki tarah.** C++ me `unordered_set<string>` poori string hash karta hai; ye O(lambai) hai, aur yahan theek hai kyunki hum kam operations karte hain. `reserve` ek baar jagah bana deta hai, to table badhte hue dobara nahi banti. Java me `HashSet<String>` `String.hashCode` use karta hai, jo pehli baar bhi O(lambai) hai; `substring` har baar nayi `String` banata hai. Dono languages me key banana utna hi mehnga hai jitna use hash karna, isliye upar wali kaam ki seema dono ko cover karti hai.

**Input ke baare me.** Input 1 number aur 4000 letters tak ka 1 word hai, bina spaces ke. C++ me `cin >> n >> s` dono padhta hai. Java me `In` class ka `next()` poora word 1 token ki tarah deta hai. Python me `sys.stdin.buffer.read().split()` number aur word deta hai.

**Brute force ke khilaaf test karo.** 2 ya 3 letters ki, 15 tak lambai ki random strings wala stress loop saare 3 galat mod kuch hi koshishon me pakad leta hai: tukde ginna, bahar chalte hue pehle purane word par rukna, aur gaps bhool jaana. Jaan boojh kar kam letters use karo: 26 letters ke saath chhoti random strings me 1 letter se lamba mirror word lagbhag kabhi nahi hota, aur har program alag letters ki ginti print karta hai.

Jab aisa loop bahar wali walk pakadta hai to ye dikhata hai. `abab` par brute force 4 print karta hai. Bahar wala program `a` (naya) dhoondhta hai, phir agle letter par `b` (naya) aur `aba` (naya); doosre `a` par `a` (purana) milta hai aur ruk jaata hai; aakhri `b` par `b` (purana) milta hai aur ruk jaata hai. Ye 3 print karta hai. Chhoota word `bab` hai. Jis centre par galti hui, doosra `a`, use likh kar dekho to wajah turant dikhti hai.

**C version kya alag karta hai.** C me hash set nahi hai, isliye C reference ek chhota sa khud banata hai. Ek word 2 numbers ki tarah store hota hai: wo `s` me kahan shuru hota hai aur uski lambai. Table size `cap` 2 ki power hai jo kam se kam `2 (n + 1)` hai, aur kyunki zyada se zyada `n` alag words hain (Claim 2), table zyada se zyada aadhi bhari hai. Word rakhne ke liye ye word ke letters par FNV hash nikaalta hai, neeche ke bits rakhta hai, aur slot dar slot aage chalta hai jab tak khaali slot ya wahi word na mile (same lambai aur `memcmp` barabar). Ye kabhi word copy nahi karta: stored word bas `s` me ek pointer hai. Iski ginti bas daale gaye words ki ginti hai.

**Python version kya karta hai.** Har word ke liye ye `s[l:r + 1]` slice karta hai; slicing aur string hash karna Python ke C code ke andar hote hain, isliye tez hain. Expand wala loop plain Python hai aur sabse slow hissa hai; `n = 4000` wale `aaa...a` par ye lagbhag `8 · 10^6` comparisons chalata hai aur 1 second se kaafi kam me khatam hota hai.

[[code-tabs]]

Saare 5 versions har centre par wahi 2 loops follow karte hain: sabse lambe word tak expand karo, phir andar chalo aur set me daalo jab tak koi word pehle se wahan na ho. C version har word ko (start, lambai) ki tarah apni hash table me rakhta hai aur words ko `memcmp` se compare karta hai.

## Jaancho aur seekho

Code ko Sample 1 par chalate hain. Har daala gaya word dikhta hai, aur har wo centre jo purane word par rukta hai.

[[visual:chalk-mirror-dry-run]]

Centres 0 aur 2 `a` aur `b` daalte hain. Centre 3 `abba` aur phir `bb` daalta hai. Centres 4 aur 6 turant purane akele letters se milte hain aur rukte hain. Centre 7 `baab` aur phir `aa` daalta hai. Centres 8 aur 10 turant rukte hain. Alag letters ke beech ke gaps ka koi word hi nahi. Set me 6 words hain, aur 6 print hota hai.

**Time complexity:** O(n^2). Expand karna har centre par zyada se zyada `n` letter comparisons leta hai, to kul zyada se zyada lagbhag `2n · n / 2`, `n = 4000` ke liye lagbhag `1.6 · 10^7`. Zyada se zyada jawab + `2n - 1` ≤ `3n - 1` set operations hain, har ek zyada se zyada `n` letters ke word par, to keys, hashes aur comparisons ke liye zyada se zyada lagbhag `3n · n` letter steps.

**Space complexity:** set ke liye sabse bure case me O(n^2): zyada se zyada `n` words, par unki kul lambai `1 + 2 + ... + n` ho sakti hai, `n = 4000` wale `aaa...a` ke liye lagbhag `8 · 10^6` letters, lagbhag 8 MB. C version har word ke 2 numbers rakhta hai, to O(n).

Dilchasp observations:

- **Zyada se zyada `n` alag mirror words.** Har naya letter sirf us par khatam hone wala sabse lamba mirror word jod sakta hai. Jo strings theek `n` tak pahunchti hain, jaise `aaa...a`, `abacaba` ya Fibonacci word `abaababaabaab...`, unhe rich kehte hain.
- **"Purana" andar ki taraf jaata hai.** Agar mirror word purana hai, to uska trim bhi. Ulta sach nahi: `papaya` me `p` purana hai, par uske aas paas ka `apa` naya hai.
- **Loop ki disha hi poora idea ho sakti hai.** Andar wali walk aur bahar wali walk same words dekhti hain. Sirf andar wali jaldi ruk sakti hai.
- **Dhoondhna sasta hai, store karna mehnga.** Centres ke aas paas expand karna saare tukde O(n^2) comparisons me dhoondh leta hai; laakhon lambi copies store karna O(n^3) leta hai.
- **Jagah ke hisaab se ginti aur strings ki ginti alag sawaalon ke jawab hain.** `zzzz` par wo 10 aur 4 hain; `abcabc` par 6 aur 3.

Humne ise kaise test kiya:

- Brute force, set ke saath har tukda try karke, ne har chhota test check kiya.
- `abbaab`, `aabbaa` aur `abcddcba`, even words se bhare, us hal ko pakadte hain jo sirf letters ko centre maanta hai.
- `papaya`, `abab` aur 2 ya 3 letters ki kai random strings bahar wali walk pakadti hain jo pehle purane word par rukti hai.
- `zzzz`, `abcabc` aur repeat letters wali har string jagah ke hisaab se ginti pakadti hai.
- Lambai 4000 ka `aaa...a`, Fibonacci word aur word `abacaba...` sabse bade jawab, `n`, tak pahunchte hain.
- Cycle me 26 letters lambi line ka sabse chhota jawab dete hain, 26, aur cycle me 3 letters 3 dete hain.
- `a` ke lambe runs jinke beech akele doosre letters hain, aur 2 ya 3 letters ke repeat blocks, hazaaron lambe mirror tukde banate hain aur O(n^3) brute force pakadte hain.

Aam galtiyan:

- Har alag string ki jagah har mirror tukda ginna.
- `n - 1` gaps bhool jaana, jisse even lambai ka koi word nahi milta.
- Bahar chalna aur pehle purane word par rukna: uske aas paas ke lambe words naye ho sakte hain.
- Expand wale loop ke baad `l` aur `r` ko wapas andar laana bhool jaana, jisse pehla dekha gaya word har taraf 1 letter zyada chauda hota hai.
- C++ ke `substr(l, r)` ko aise use karna jaise doosra argument end ho, ya Java ke `substring(l, r)` ko aise jaise uska end shaamil ho.
- Har tukda set me daalna, jo sahi hai par `aaa...a` par O(n^3).

Is chapter ki related problems: `longest-mirror-chant` (wahi expand karna, sirf sabse lamba word rakhna), `mirror-pieces-count` (wahi expand karna, har tukda jagah ke hisaab se ginna), `front-letters-to-mirror` (pehle letter se shuru hone wala sabse lamba mirror word) aur `mirror-word-couples` (2 poore words se bane mirror words, ulte words ke hash map ke saath).

Interview follow-ups:

- **Agar hume alag mirror words khud chahiye?** Set print karo. Uska size zyada se zyada `n` hai, to output chhota hai, par kul lambai O(n^2) ho sakti hai.
- **Agar `n` `10^5` ho?** O(n^2) bahut slow hai. Manacher's algorithm har centre ka sabse lamba word kul O(n) me deta hai, aur rolling hash har set operation ko O(1) banata hai, to band set wali walk tab average me sirf O(n) leti hai, hash collision ke chhote risk ke saath. Exact O(n) tareeka palindromic tree (eertree) hai, jo 1 letter karke jodta hai aur Claim 2 use karta hai: har letter zyada se zyada 1 naya node banata hai.
- **Agar sawaal un alag words ki ginti ho jo kam se kam do baar aate hain?** Ek doosra band set rakho, `twice`. Jab koi centre purane word `w` par rukta hai, to `w` ki ye copy ek nayi jagah par hai, to `w` aur uske andar ka har word ab kam se kam do baar aata hai: `w` se aage andar chalo, `twice` me daalte hue, aur pehle aise word par ruko jo pehle se `twice` me hai. Pehle wala hi argument dikhata hai ki rukna safe hai aur kaam O(n^2) rehta hai.
- **Agar sirf kam se kam `k` lambai ke mirror words ginne hon?** Wahi walk chalao aur sirf `k` ya zyada lambai ke daale gaye words gino.
- **Kya tum board par prove kar sakte ho ki jawab zyada se zyada `n` hai?** Haan: "naye letter par khatam hone wala chhota mirror word sabse lambe wale ke andar mirror hota hai, isliye wo pehle aa chuka".

**Revision card:** saare `2n - 1` centres ke aas paas sabse lambe mirror word tak expand karo; andar chalo aur har word hash set me daalo jab tak koi pehle se wahan na ho; set trimming ke under band rehta hai, isliye rukna safe hai; zyada se zyada `n` alag words, lagbhag `3n` set operations, kul O(n^2).

**Jab zyadatar kaam repeats store karne me jaata ho, to aisi baat dhoondho jo bataye "is point ke baad sab pehle se pata hai", aur loop ka order aisa rakho ki wo point jitna jaldi ho sake aaye: yahan sabse lambe word se andar chalna pehle purane word ko poora centre khatam karne deta hai.**
