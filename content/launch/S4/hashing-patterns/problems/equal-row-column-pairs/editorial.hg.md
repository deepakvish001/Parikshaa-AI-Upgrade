## Samasya

**Colour codes ka ek `n × n` grid diya hai. Wo pairs `(r, c)` gino jahan row `r`, baayen se daayen padhi hui, bilkul column `c` jaisi hai, upar se neeche padha hua.**

```
Input:
4
2 7 2 5
7 1 7 3
2 7 2 5
5 3 5 9

Output:
6
```

Rows 1 aur 3 dono `2 7 2 5` padhti hain. Column 1, neeche ki taraf padha hua, bhi `2 7 2 5` hai, aur column 3 bhi. To rows 1 aur 3 me se har ek columns 1 aur 3 se match karti hai: ye `2 · 2 = 4` pairs hain. Row 2 `7 1 7 3` padhti hai, column 2 jaisi: 1 aur pair. Row 4 `5 3 5 9` padhti hai, column 4 jaisi: 1 aur. Kul 6.

## Samasya samjho

Turant code par mat koodo. Pehle "match" ka matlab ekdum saaf karte hain, kyunki poora jawab isi par tika hai.

Row **baayen se daayen** padhi jaati hai: row `r` list `g[r][1], g[r][2], ..., g[r][n]` hai. Column **upar se neeche** padha jaata hai: column `c` list `g[1][c], g[2][c], ..., g[n][c]` hai. Dono lists me theek `n` codes hain. Row `r` column `c` se match karti hai jab 2 lists **position by position** barabar hon: row ka pehla code column ke pehle code ke barabar, doosra doosre ke barabar, aur aise hi `n`-ve tak.

Order maayne rakhta hai. Row `1 2 3` aur column `3 2 1` me same codes hain, par wo match nahi karte. Row `1 2 3` aur column `1 2 3` karte hain.

Ab ginti ke niyam, jahan log marks khote hain:

- **Hum pairs `(r, c)` ginte hain, rows nahi aur columns nahi.** Agar 2 rows `2 7 2 5` padhti hain aur 2 columns `2 7 2 5` padhte hain, to un rows me se har ek un columns me se har ek ke saath pair banati hai: `2 · 2 = 4` pairs.
- **Barabar rows phir bhi alag rows hain.** Example me rows 1 aur 3 ek jaisi dikhti hain, par har ek apne pairs banati hai.
- **`r = c` allowed hai.** Row 2 column 2 ke saath bilkul theek pair hai jab wo match karein. Aur kisi tarah ye khaas nahi hai: row 1 utni hi aasaani se column 3 se match kar sakti hai.
- **Jawab 0 ho sakta hai.** Tab hum 0 print karte hain.

Hal ka dhaancha, hal jaanne se pehle:

```
read the grid -> describe every row by 1 key -> count how many rows have each key
              -> for every column: build its key, add the number of rows with that key -> print the total
```

> **Note:** Jab problem poori cheezon ko compare karne ko kahe (ek row, ek word, stops ka ek set), to pehle poocho: "Kya main har cheez ko 1 value me badal sakta hoon, taaki barabar cheezon ko barabar values milein aur alag cheezon ko alag values?" Wo value ek **signature**, ya key, hai. Jab wo mil jaaye, to hash map saara comparing tumhare liye kar deta hai.

### Input ke baare me sawaal

- Grid kitna bada hai? **`n` 1 se 400 tak hai**, to zyada se zyada 160000 codes.
- Code kitna bada hai? **1 se 10^9 tak.** Codes me 1 se 10 digits ho sakte hain. Jab hum string keys banayenge to ye maayne rakhega, jaise aage dekhenge.
- Kya grid hamesha square hai? **Haan.** Rows aur columns dono me `n` codes hain, to har row har column se compare ho sakti hai.

### Output ke baare me sawaal

- Jawab kitna bada ho sakta hai? **Zyada se zyada `n · n = 160000`,** jab har row har column se match kare (jaise jab har code same ho). Ye 32-bit `int` me aaraam se fit hota hai. Phir bhi hum code me ise 64-bit variable me jodte hain, jiska koi kharcha nahi.
- Kya jawab 0 ho sakta hai? **Haan,** jab koi row kisi column jaisi nahi padhti.
- Kya theek 1 sahi output hai? **Haan,** ek single ginti.

Chhote sawaal, par ye code ko shape dete hain: key ko codes ka order rakhna hai, alag lengths ke codes ko mix nahi karna hai, aur map ko rows ginni hain, sirf yaad nahi rakhni.

Ab task pata hai. Chalo hal dhoondhte hain.

## Hal tak pahuncho

Chalo pehle kuch cases haath se nikaalte hain.

**Example 1:** upar wala 4 by 4 grid → `6`.

**Kyun ye example?** Isme 2 barabar rows hain jo 2 barabar columns se match karti hain, jo 1 key se 4 pairs deta hai. Ye symmetric bhi hai (`g[r][c] = g[c][r]`), to har row same number wale column se match karti hai. Jo hal sirf `r = c` ginta hai use 4 milta hai, aur jo repeat rows ko ignore karta hai use bhi 4. Dono 6 tak nahi pahunchte.

**Example 2:**

```
4 4 4
8 4 4
4 4 4
```

→ `4`.

**Kyun ye example?** Ye grid symmetric nahi hai. Rows 1 aur 3 `4 4 4` padhti hain, aur columns 2 aur 3 bhi, to matches `(1, 2)`, `(1, 3)`, `(3, 2)` aur `(3, 3)` hain. 4 me se 3 pairs me `r ≠ c` hai. Column 1 `4 8 4` padhta hai aur row 2 `8 4 4`: same codes, alag order, koi match nahi. Jo hal sirf row `r` ko column `r` se check karta hai use sirf `(3, 3)` milta hai aur wo 1 print karta hai.

**Example 3:**

```
1 2
3 4
```

→ `0`.

**Kyun ye example?** Kuch match nahi karta. Rows `1 2` aur `3 4` padhti hain, columns `1 3` aur `2 4`. Jawab 0 phir bhi print hona chahiye.

Chalo Example 2 par index 0 se shuru karte hain aur slow tareeke se karte hain, har row ko har column se compare karke:

- Row 1 `4 4 4` column 1 `4 8 4` ke saath: doosra code alag hai. Nahi.
- Row 1 column 2 `4 4 4` ke saath: saare 3 barabar. Haan, 1 pair.
- Row 1 column 3 `4 4 4` ke saath: haan, 2 pairs.
- Row 2 `8 4 4` columns 1, 2, 3 ke saath: pehla code 8 hai, jabki har column 4 se shuru hota hai. Nahi, nahi, nahi.
- Row 3 `4 4 4` column 1 ke saath: nahi. Column 2 ke saath: haan, 3 pairs. Column 3 ke saath: haan, 4 pairs.

Jawab 4 hai. Dekho kitna dohraaya hua kaam tha: row 3 row 1 jaisi hai, aur humne use har column se phir se compare kiya.

Observations:

- **Match poori lines ke baare me hai.** Ya to saare `n` codes milte hain, ya pair nahi ginta.
- **Barabar rows ek jaisa bartaav karti hain.** Agar rows 1 aur 3 same hain, to jo column ek se match karta hai wo doosri se bhi karta hai. To hume sirf ye jaanna hai ki har content wali **kitni** rows hain.
- **Kisi column ki match hone wali rows ki ginti theek uske content wali rows ki ginti hai.** To jawab hai: har column ke liye wo rows jodo jo uske jaisa padhti hain.
- **Ye ek lookup hai.** Agar har row ka content map me key ki tarah count ke saath stored hai, to har column ko 1 lookup chahiye.

### Brute force

Seedha tareeka har row ko har column se code-dar-code compare karta hai:

```
pairs = 0
for r = 1 to n:
    for c = 1 to n:
        same = true
        for k = 1 to n:
            if g[r][k] != g[k][c]: same = false, stop
        if same: pairs = pairs + 1
print pairs
```

Index ki baat jo sahi honi chahiye: row `r` ka `k`-va code `g[r][k]` hai, aur column `c` ka `k`-va code `g[k][c]` hai. Inhe ulta karna ek alag (galat) comparison deta hai.

Ye saaf taur par sahi hai. Ye kitna slow hai? `n · n` pairs hain, aur har pair `n` comparisons tak le sakta hai, to `n^3` steps tak. `n = 400` ke liye worst case me ye **6.4 · 10^7** comparisons hain, jo tab hota hai jab kai rows kai columns se lagbhag match karti hain (sab barabar codes wala grid sabse bura hai: har comparison end tak chalta hai). C ya C++ me ye theek hai, kuch das milliseconds; hamara C program theek yahi karta hai, kyunki C me built-in hash map nahi hai. Python me 6.4 · 10^7 steps kai seconds lete hain. Aur ye idea badhta nahi: 2000 by 2000 grid ke liye ye 8 · 10^9 steps honge. Brute force hamara `brute.py` hai, chhote tests par chalta hai.

> **Note:** Jo brute force C++ me limits me aa jaata hai, use bhi sudhaarna faayde ka hai jab behtar idea utna hi chhota ho. Yahan hashing wala version O(n^2) hai, har code constant baar padhta hai, aur yahi pattern tum is chapter me words, routes aur dominoes ke liye dobara use karoge.

### Optimal

Hum har row ko ek **key** me badalte hain, keys ko hash map me ginte hain, aur phir har column ki key dhoondhte hain.

Key kya ho? Use codes ka order rakhna hai, aur 2 alag rows ko kabhi same key nahi milni chahiye. Sabse aasaan choice ek **string** hai: codes ek ke baad ek likhe hue, unke beech **separator ke saath**. Example 1 ki row 1 `"2 7 2 5"` ban jaati hai. Python me `(2, 7, 2, 5)` jaisa **tuple** bhi chalta hai, kyunki tuples dictionary keys ban sakte hain.

```
rows = empty map from key to count
for r = 1 to n:
    key = g[r][1] + " " + g[r][2] + " " + ... + g[r][n]
    rows[key] = rows[key] + 1
pairs = 0
for c = 1 to n:
    key = g[1][c] + " " + g[2][c] + " " + ... + g[n][c]
    pairs = pairs + (rows[key] if key is in rows, else 0)
print pairs
```

Chalo Example 2 chalate hain. Rows keys `"4 4 4"`, `"8 4 4"` aur `"4 4 4"` deti hain, to map `{"4 4 4": 2, "8 4 4": 1}` hai. Ab columns:

- Column 1 `4 8 4` padhta hai, key `"4 8 4"`. Map me nahi: 0 jodo. `pairs = 0`.
- Column 2 `4 4 4` padhta hai, key `"4 4 4"`. Map kehta hai 2: `pairs = 2`.
- Column 3 phir `4 4 4` padhta hai: 2 jodo, `pairs = 4`.

Hum 4 print karte hain, haath wale jaisa hi, 9 poore comparisons ki jagah 6 key builds aur 3 lookups ke saath.

**Ye sahi kyun hai?** Column `c` row `r` se theek tab match karta hai jab unki code lists barabar hon, jo theek tab hota hai jab unki keys barabar hon (iska hum abhi pakka intezaam karenge). To column `c` jitni rows se match karta hai wo un rows ki ginti hai jinki key column ki key ke barabar hai, yaani `rows[key]`. Ise saare columns par jodna har matching pair `(r, c)` ko theek ek baar ginta hai: har pair tab gina jaata hai jab hum uska column `c` sambhalte hain, aur sirf tab.

Ab lalchaane wale galat mod.

Pehla hai rows ko **set** me rakhna. Ye natural lagta hai: "kya is column jaisi koi row hai?" set ka sawaal hai. Example 1 par column 1 set me `"2 7 2 5"` paata hai aur 1 jodta hai. **Par ye galat jawab deta hai!** 2 rows `2 7 2 5` padhti hain, to column 1 2 pairs banata hai, 1 nahi. Set version 6 ki jagah 4 print karta hai. Seekh: jab sawaal "kitne" ka ho, to har key ke liye **count** rakho, sirf uski maujoodgi nahi.

Doosra galat mod bina separator ki key hai. Codes ko text ki tarah chipkaana chhote digits par theek lagta hai: `2 7 2 5` `"2725"` ban jaata hai. Par codes me kai digits ho sakte hain. Dekho

```
11 2
1 11
```

Row 2 `1 11` padhti hai. Column 1 `11 1` padhta hai. Ye alag hain: pehle codes 1 aur 11 hain. Bina separator chipkaane par dono `"111"` ban jaate hain, to program ek aisa match ginta hai jo hai hi nahi aur 0 ki jagah 1 print karta hai. Space ke saath keys `"1 11"` aur `"11 1"` hain, jo alag hain. Separator aisa character hona chahiye jo code ke andar na aa sake: space ya comma chalta hai, kyunki codes seedhe digits hain.

Teesra galat mod row `r` ko sirf column `r` se compare karna hai. Ye **symmetric** grid ka test hai, ek alag sawaal. Ye Example 1 ke 4 diagonal pairs dhoondhta hai aur 2 cross pairs chhod deta hai, rows 1 aur 3 columns 3 aur 1 ke saath.

Ek aur jaal hai jo chhote tests me nahi dikhta: key ki tarah kamzor "summary" use karna, jaise codes ka sum. Rows `1 3` aur `2 2` dono ka sum 4 hai. Key **exact** honi chahiye: alag lists, alag keys. Separators wali string ya tuple exact hai. (Polynomial hashes tez hain, par wo takra sakte hain, aur tab lists bhi compare karni padti hain.)

**C++: har code ke baad space wali string keys.**

```cpp
unordered_map<string, int> rows;
rows.reserve(2 * n);
for (int r = 0; r < n; r++) {
    string key;
    for (int c = 0; c < n; c++) { key += g[r][c]; key += ' '; }
    rows[key]++;
}
long long pairs = 0;
for (int c = 0; c < n; c++) {
    string key;
    for (int r = 0; r < n; r++) { key += g[r][c]; key += ' '; }
    auto it = rows.find(key);
    if (it != rows.end()) pairs += it->second;
}
cout << pairs << "\n";
```

Yahan `g` strings ka grid hai: hum har code `cin >> g[r][c]` se text ki tarah padhte hain, to wo key me bilkul waisa hi jaata hai jaisa likha hai. Input me leading zeros nahi hain, to barabar codes ka text hamesha barabar hota hai. Columns ke liye hum `rows.find` use karte hain, `rows[key]` nahi: `rows[key]` har us column ke liye count 0 wali nayi key daal deta jo kisi se match nahi karta. Jawab ke liye ye nuksaan nahi karta par memory barbaad karta hai.

**Java: wahi `StringBuilder` aur `getOrDefault` ke saath.**

```java
HashMap<String, Integer> rows = new HashMap<>();
for (int r = 0; r < n; r++) {
    StringBuilder key = new StringBuilder();
    for (int c = 0; c < n; c++) key.append(g[r][c]).append(' ');
    rows.merge(key.toString(), 1, Integer::sum);
}
long pairs = 0;
for (int c = 0; c < n; c++) {
    StringBuilder key = new StringBuilder();
    for (int r = 0; r < n; r++) key.append(g[r][c]).append(' ');
    pairs += rows.getOrDefault(key.toString(), 0);
}
System.out.println(pairs);
```

`StringBuilder` use karo, loop me `key = key + ...` nahi: `String` me jodna har baar use copy karta hai, jo 1 key banana O(n^2) kaam bana deta hai. `getOrDefault(key, 0)` us column ke liye 0 deta hai jiski key map me nahi hai.

## Code likho

Agar key ka idea saaf hai, to ye hissa chhota hai. Pehle sanity checks:

- Kya row key row ko column 1 se column `n` tak padhti hai, aur column key column ko row 1 se row `n` tak?
- Kya codes ke beech separator hai?
- Kya map har key ke liye **count** rakhta hai?
- Kya har column apni key ka count jodta hai, aur key na ho to 0?
- Kya aakhri ginti tab bhi print hoti hai jab wo 0 ho?

[[code-tabs]]

Python, C++, Java aur JavaScript programs spaces wali string keys banate hain aur hash map use karte hain. C program ke paas hash map nahi hai, to wo har row ko har column se compare karta hai aur pehle fark par ruk jaata hai; `n ≤ 400` ke saath ye zyada se zyada 6.4 · 10^7 sasti comparisons hain, C me theek. Java codes ko `In` reader ke `next()` se padhta hai, jo har code ko `String` ki tarah lautaata hai, key ke liye tayyar.

## Jaancho aur seekho

Chalo code ko Example 1 par chalate hain aur row keys ke map ko bharte, phir columns ko serve karte dekhte hain.

[[visual:row-key-dry-run]]

4 rows map `{"2 7 2 5": 2, "7 1 7 3": 1, "5 3 5 9": 1}` deti hain. Phir columns 2, 1, 2 aur 1 jodte hain, to total 6 hai.

**Time complexity:** average me O(n^2). 1 key banana `n` codes padhta hai, to `2n` keys har code ko do baar padhti hain, kul `2 · n^2` codes (har code ke kuch digits guna). `2n` map operations me se har ek O(n) length ki key hash karta hai, jo bhi kul milakar O(n^2) hai. `n = 400` ke liye ye kuch lakh characters hain, worst case me brute force ke 6.4 · 10^7 comparisons ke saamne.

**Space complexity:** grid aur keys ke liye O(n^2).

Dilchasp observations:

- **Signature "cheezein compare karo" ko "ek value dhoondho" me badal deta hai.** Poori row 1 key ban jaati hai, aur map hamare liye keys compare karta hai.
- **Key exact honi chahiye.** Separators `1 11` aur `11 1` ko alag rakhte hain; seedha sum nahi rakhta.
- **Jab jawab pairs ginta hai to counts, sets nahi.** Duplicate rows me se har ek apne pairs banati hai.
- **Rows map me jaati hain, columns dhoondhe jaate hain.** Ulta bhi kar sakte ho, aur jawab same hai: har pair kisi bhi taraf se ek baar gina jaata hai.

Humne kaise test kiya:

- Brute force, har pair ko code-dar-code compare karne wala, har chhote test par check hua.
- Kuch row "types" se bane grids, jahan kai rows repeat hoti hain, set wali galti pakadte hain.
- 1, 11 aur 111 jaise codes wale grids, aise rakhe ki rows aur columns same digit string me chipak jaayein, missing separator pakadte hain.
- Symmetric nahi wale grids, jahan row `r` aur column `c ≠ r` me matches hain, "row `r` sirf column `r` ke saath" wali galti pakadte hain.
- Sab codes barabar wale grids sabse bada jawab, `n · n`, dete hain, aur bina matches wale grids 0.
- `n = 400` wale grids speed check karte hain.

Aam galtiyan:

- Rows ko set me rakhna aur har column par 1 jodna.
- Codes ko bina separator chipkaana.
- Row `r` ko sirf column `r` se compare karna.
- Column ko `g[k][c]` ki jagah `g[c][k]` padhna, jo phir se row `c` padhta hai.
- Nuksaan wali key use karna, jaise sum ya sorted codes, jo order bhool jaati hai.
- Java me loop ke andar `String +` se keys banana, jo slow hai.

Is chapter ki related problems: `same-route-groups` (aisa signature jahan order maayne **nahi** rakhta, to stops pehle sort hote hain), `matching-domino-pairs` (2 numbers ka signature jo chhote ko pehle rakhkar banta hai) aur `shortest-span-max-frequency` (single numbers par frequency map).

Interview follow-ups:

- **Agar grid `n × m` ho aur `n ≠ m`?** Row me `m` codes hain aur column me `n`, to koi row kisi column se match nahi kar sakti: jawab 0 hai. Interview me ye edge case zor se bolo.
- **Agar har matching row-column pair har alag content ke liye ek hi baar ginna ho?** Rows aur columns dono me aane wali alag keys gino: counts ke sum ki jagah set intersection.
- **Agar `n` 5000 hota, to keys bahut lambi ho jaati?** Har line ka polynomial hash, har line par O(n) me nikla hua, map key ki tarah use karo, aur asli lists sirf tab compare karo jab 2 hashes barabar hon, takraav hatane ke liye.
- **Agar row `r` ko column `c` neeche se upar padha hua match karna ho?** Column keys row `n` se row 1 tak banao. Sirf key badalti hai; ginti waisi hi rehti hai.

**Revision card:** key = separator ke saath jode codes (ya tuple); `rows[key]` rows ginta hai; har column ke liye `rows[column key]` jodo, na ho to 0; O(n^2); jaal: counts ki jagah set, separator nahi, row `r` sirf column `r` ke saath.

**Jab compare hone wali cheezein poori lines hon, to har line ko 1 exact key banao, keys gino, aur har column ka 1 lookup comparisons ki poori row ki jagah le leta hai.**
