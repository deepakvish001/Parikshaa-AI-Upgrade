## Samasya

**Har test ke liye YES aur `x` letters `a` aur `y` letters `b` ki aisi string print karo jisme koi 2 padosi barabar na hon, ya NO print karo agar aisi koi string nahi; koi bhi valid string accept hoti hai.**

```
Input:
4
3 3
4 3
2 3
1 5

Output:
YES
ababab
YES
abababa
YES
babab
NO
```

3 aur 3: `ababab` (aur `bababa` bhi theek hai). 4 aur 3: extra `a` dono siron par jaata hai, `abababa`. 2 aur 3: ab `b` ki copies zyaada hain, to wahi shuru aur khatam karta hai, `babab`. 1 aur 5: 5 neele beads ke beech doosre rang ke 4 beads chahiye, aur sirf 1 hai. NO.

## Samasya samjho

Kavya Jaipur me apne parivaar ki dukaan par bead strings banaati hai. 1 string ke liye uske paas `x` amber beads hain, `a` likhe hue, aur `y` neele beads, `b` likhe hue. Use har bead use karna hai, 1 seedhi line me, aur same rang ke 2 beads kabhi chhoone nahi chahiye.

Chalo har rule padhte hain.

- **"no 2 neighbours are equal".** Har `i` ke liye positions `i` aur `i + 1` par alag letters hone chahiye. Pehla aur aakhri bead padosi nahi hain: line circle nahi hai.
- **"exactly `x` letters `a` and `y` letters `b`".** Saare beads use hote hain. `x = 3`, `y = 2` ke liye `abab` jawab nahi hai, chahe usme koi barabar padosi na ho.
- **"any valid string is accepted".** Ek **checker** tumhari string padhta hai. Wo length, 2 counts aur padosiyon ka har pair test karta hai.
- **"YES or NO, in any letter case".** `yes`, `Yes` aur `YES` sab theek hain. String agli line par aati hai, sirf YES ke baad.
- **`0 ≤ x, y ≤ 2·10^5`, `x + y ≥ 1`, `x + y` ka sum zyaada se zyaada `4·10^5`.** 1 count 0 ho sakta hai. Ek string 400000 letters lambi ho sakti hai, to hum use kaise banaate hain ye maayne rakhta hai, khaas kar Java me.

Output ke sawaal:

- NO ke baad kya doosri line hai? Nahi. Sirf YES ke baad.
- Agar dono orders chalein (barabar counts), to kaunsa? Koi bhi. Hum `a` se shuru karte hain.
- Kya string 1 letter ki ho sakti hai? Haan: `x = 0`, `y = 1` `b` deta hai. Akele bead ka koi padosi nahi, to wo koi rule nahi todta.

Checker tumhara jawab kaise padhta hai? Har test ke liye wo 1 word padhta hai. Agar word capitals me `YES` ya `NO` nahi hai, to jawab galat hai. Agar wo `NO` hai par string hai, galat; agar wo `YES` hai par koi nahi, galat. `YES` ke baad wo 1 aur word padhta hai, string, aur 3 cheezein check karta hai: uski length `x + y` hai, usme theek `x` letters `a` hain aur baaki `b`, aur koi 2 padosi barabar nahi. To `4 3` ke liye `abababa` accept hota hai, aur `ababab` (bahut chhoti), `abababb` (galat counts) aur `aababab` (2 `a` chhoote hain) nahi.

> **Note:** Jab output YES plus ek example ho, to kaam ke 2 hisse hain 2 alag proofs ke saath: kab NO kehna hai, aur example kaise banana hai. Inhe alag alag karo.

## Hal tak pahuncho

### The first question to ask

Ye ek **YES/NO aur direct construction** problem hai. Pehla sawaal: **"Solution ko kya rokta hai? Wo quantity dhoondho jo kaafi badi honi chahiye, prove karo ki wo zaroori hai, phir jab bhi wo ho tab jawab banao."**

Yahan rokne wali cheez aasaani se dikhti hai. Zyaada copies wala letter lo, maan lo `a`, `x` copies ke saath. String me lagaatar 2 `a` ke beech kam se kam 1 `b` hona chahiye, warna 2 `a` chhoo jaayenge. Lagaatar `a` ke beech `x − 1` gaps hain, aur har ek ko apna `b` chahiye. To `y ≥ x − 1`. `b` ke liye wahi argument `x ≥ y − 1` deta hai. Dono milkar: `|x − y| ≤ 1`.

### Small cases by hand

Chalo kuch pairs likhte hain aur strings banaane ki koshish karte hain.

- `1 0`: `a`. YES.
- `2 0`: `aa`. 2 `a` chhoote hain. NO.
- `1 1`: `ab`. YES.
- `2 1`: `aba`. YES.
- `3 1`: `a?a?a` ko 2 `b` chahiye, hamare paas 1 hai. NO.
- `2 2`: `abab`. YES.
- `0 2`: `bb`. NO.

**Example 1:** `x = 4`, `y = 3`.

**Kyun ye example?** Counts me theek 1 ka fark hai. Zyaada copies wala letter dono siron par hona chahiye: `abababa`. Agar hum `b` se shuru karte, to `bababa` milta aur phir aakhri `a` ke liye koi jagah nahi hoti.

**Example 2:** `x = 2`, `y = 3`.

**Kyun ye example?** Example 1 jaisa hi, par ab `b` ki copies zyaada hain. Jo program hamesha `a` se shuru karta hai wo `ababa` likhta hai: usme 3 `a` aur 2 `b` hain, galat counts. Rule hai "zyaada copies wale letter se shuru karo", "`a` se shuru karo" nahi.

**Example 3:** `x = 0`, `y = 1`.

**Kyun ye example?** Ye sabse chhota YES hai, aur isme sirf 1 letter hai. Jo program sochta hai "bina barabar padosiyon wali string me dono letters hone chahiye" wo yahan NO kehta hai. Par 1 bead kisi ko nahi chhoota.

**Example 4:** `x = 3`, `y = 1`.

**Kyun ye example?** Fark 2 hai. String ko `a` ko 3 jagah `b` se alag karke chahiye: `a b a ? a`. Hamare paas sirf 1 `b` hai, to 2 `a` ko chhoona hi padega. NO. Ye case samples me nahi hai, aur yahi sahi rule aur ek lubhaane wale galat rule ke beech faisla karta hai.

Edge cases, code se pehle likhe hue:

- 1 count 0 hai aur doosra 1: 1 letter ke saath YES.
- 1 count 0 hai aur doosra 2 ya zyaada: NO.
- Barabar counts: YES, koi bhi letter shuru kar sakta hai.
- Theek 1 ka fark, dono dishaaon me: bada letter shuru karna chahiye.
- Theek 2 ka fark: NO, sabse paas wala NO.
- Sabse lambi strings, `x = y = 2·10^5`: jaldi banaane ke liye 400000 letters.

### The guess

- Agar `|x − y| ≥ 2`: NO.
- Warna: YES. Zyaada copies wale letter se shuru karo (barabar counts me koi bhi), aur baari baari likho.

### The proof

**NO wala hissa.** Maan lo ek valid string hai, aur maan lo `x ≥ y`. `a` wali `x` positions ko left se right dekho. Lagaatar 2 ke beech kam se kam 1 position hai, aur usme `a` nahi ho sakta (wo ek aur paas wala `a` hota) aur wo khaali nahi ho sakti, to usme `b` hai. Alag gaps string ke alag hisse hain, to ye `b` alag hain. Isse kam se kam `x − 1` letters `b` milte hain: `y ≥ x − 1`, to `x − y ≤ 1`. Agar `y ≥ x`, to letters badal kar wahi argument `y − x ≤ 1` deta hai. To har valid string me `|x − y| ≤ 1` hai.

**YES wala hissa.** Maan lo `|x − y| ≤ 1`, aur zyaada copies wale letter ko `F` (first) aur doosre ko `S` (second) kaho; barabar counts me `F = a`. `x + y` letters ke liye `F S F S ...` likho. Padosi hamesha `F S` ya `S F` hain, to koi 2 barabar nahi. Letters gino: positions 1, 3, 5, ... par `F` hai, jo `ceil((x + y) / 2)` letters hain; positions 2, 4, ... par `S` hai, jo `floor((x + y) / 2)` letters hain.

- Agar counts barabar hain, to `x + y` even hai aur dono `(x + y) / 2` hain. Sahi.
- Agar `F` ke paas 1 zyaada hai, to `x + y` odd hai, aur `F` ko `(x + y + 1) / 2` milta hai, jo bilkul bada count hai. Sahi.

To baari baari wali string me sahi counts hain aur koi barabar padosi nahi.

Chalo Example 4 par asli positions ke saath NO wala hissa chalate hain. Maan lo string ki length 4 hai aur 3 `a` hain. `a` positions 1, 2, 3, 4 me se 3 par baithte hain. Pehle aur doosre `a` ke beech ek `b` hona chahiye, aur doosre aur teesre `a` ke beech ek aur `b`. To 3 `a` ko 1, 3, 5 jaisi positions chahiye: par string me sirf 4 positions hain, kyunki sirf 1 `b` hai. Koi bhi placement 2 `a` ko saath saath rakhta hai. Dono hisse prove ho gaye, to rule `|x − y| ≤ 1` exact hai.

> **Note:** Yahan NO ka proof ek counting argument hai: "1 kism ke `k` objects ko `k − 1` separators chahiye". Ye baar baar aata hai, seating, scheduling aur string problems me.

### Brute force

Chhoti strings ke liye har arrangement try karo: chuno ki `x + y` positions me se kaunsi `x` par `a` hai, aur saare padosi check karo.

```
for each set of x positions out of x + y:
    build the string; if no 2 neighbours are equal: print YES and it; stop
print NO
```

`C(x + y, x)` sets hain, jo `x = y = 6` ke liye 924 hai, par `x = y = 2·10^5` ke liye lagbhag `10^120000`. Sirf testing ke liye.

### Optimal

```
if |x - y| > 1: print NO
else:
    first = 'a' if x >= y else 'b'; second = the other
    print YES
    print first, second, first, second, ... (x + y letters)
```

Sample 1 par: `3 3`: barabar, `a` se shuru, 6 letters: `ababab`. `4 3`: `a` zyaada hai, 7 letters: `abababa`. `2 3`: `b` zyaada hai: `babab`. `1 5`: fark 4: NO.

String banaana O(x + y) hai, aur use print karna bhi utna hi. `x + y` ka sum zyaada se zyaada `4·10^5` hone par ye har language me tez hai, bas string O(length) me bane, O(length²) me nahi.

### A wrong turn that fits the samples

Ek lubhaane wala argument ye hai: "Extra letters siron par ja sakte hain. String ke 2 sire hain, to bada count chhote se 2 tak zyaada ho sakta hai." Ye theek lagta hai, aur har sample se milta hai: sample 1 me `3 3`, `4 3`, `2 3` aur `1 5`, aur sample 2 me `0 1`, `1 1` aur `0 3`. Kisi sample me theek 2 ka fark nahi, to "`|x − y| ≤ 2`" aur "`|x − y| ≤ 1`" un sab par same jawab dete hain.

**Lekin ye galat jawab deta hai!** Example 4 lo, `x = 3`, `y = 1`. Argument YES kehta hai, to wo `abaa` jaisa kuch banata hai: aakhir me 2 `a` chhoote hain. Galti siron ko do baar ginna hai: `aba` me 2 sire pehle se `a` letters khud use kar rahe hain. `a` siron par baithte hain; wahan unhe separator nahi chahiye. Gaps sirf `a` ke beech hain, aur wo `x − 1` hain. Hamara `wrong-diff-two.py` isi argument par chalta hai aur 2 ke fark wale hidden tests par fail hota hai.

To samples ne galti nahi pakdi, aur sirf counting proof dikhata hai ki limit 1 hai, 2 nahi. Ye chhote roop me chapter ki warning hai: samples ko samjhaane wali kahani proof nahi hai.

### Other wrong turns

**Hamesha `a` se shuru karna.** YES/NO rule sahi hai, par string har baar `abab...` hai. Jab `y = x + 1`, ye `x + 1` letters `a` aur `x` letters `b` rakhta hai, counts ulat dete hue. Hamara `wrong-start-a.cpp` sample 1 me `2 3` par fail hota hai.

**"Dono letters aane chahiye".** Jo program `x = 0` ya `y = 0` hone par hamesha NO kehta hai wo `0 1` aur `1 0` chhod deta hai, jahan akela letter achha jawab hai. Hamara `wrong-needs-both.py` sample 2 par fail hota hai.

**Java me string ko `s = s + c` se banaana.** Jawab sahi hai, par har `+` naya `String` banata hai aur saare purane letters copy karta hai. Length `L` ki string ke liye ye lagbhag `L² / 2` copies hain: `L = 4·10^5` ke liye `8·10^10`. Hamara `wrong-concat.java` aise test par 12 seconds se zyaada chala, 2 ki limit ke saamne. 1 `StringBuilder` aur `append` use karo, jaise hamara reference karta hai. C++ me `std::string` par `out += c` amortised O(1) hai, to theek hai; `s = s + c` har baar poori string copy karega, Java wala hi jaal. Python me `*` (`"ab" * k`) ya `"".join` se banaana O(length) hai.

> **Note:** Immutable string me 1 character jodne wala loop quadratic hai. Java aur C# me, aur C++ me `s = s + c` ke saath, builder use karo.

## Code likho

Type karne se pehle checks:

- Kya NO ke liye test `|x − y| > 1` hai (taaki 2 ka fark NO ho)?
- Kya bada count shuru karta hai?
- Kya `x = 0, y = 1` YES aur `b` print karta hai?
- Kya string builder se, 1 output buffer me banti hai?

[[code-tabs]]

C++ code har letter ko 1 output `string` me jodta hai. Java code 1 `StringBuilder` me jodta hai. Python code string ko `(first + second) * (n // 2)` se banata hai aur `n` odd hone par aakhri letter jodta hai.

## Jaancho aur seekho

Chalo code ko sample 1 par dekhte hain.

[[visual:bead-line-dry-run]]

Variable `d` `x − y` hai, aur code sirf poochta hai ki wo −1 aur 1 ke beech hai ya nahi. `3 3` ke liye fark 0 hai, to jawab `ababab` ke saath YES hai. `4 3` ke liye wo 1 hai: `abababa`. `2 3` ke liye wo −1 hai, to `b` shuru karta hai: `babab`. `1 5` ke liye wo −4 hai: NO.

Kai strings sahi ho sakti hain, to test loop checker use karta hai:

```
for i in $(seq 1 300); do
  echo "$i 50 7 mixed" | python3 gen.py > t.in
  python3 reference.py < t.in > r.out
  python3 brute.py < t.in > b.out
  python3 checker.py t.in r.out r.out > /dev/null || { echo "reference bad on $i"; break; }
  python3 checker.py t.in r.out b.out > /dev/null || { echo "brute bad on $i"; break; }
done
```

Brute har arrangement try karta hai, to jab wo NO kehta hai, koi string nahi hoti; jab wo YES kehta hai, uski string aksar hamari se alag hoti hai, aur checker dono accept karta hai.

Humne ise kaise test kiya:

- Theek 2 ke fark wale tests "2 sire" wale argument ko pakadte hain.
- `y = x + 1` wale tests "hamesha `a` se shuru" ko pakadte hain.
- 1 count 0 wale tests "dono letters aane chahiye" ko pakadte hain.
- `x = y = 2·10^5` wala 1 test quadratic string building ko pakadta hai.

Haath se checks:

- `1 0`: YES, `a`.
- `2 0`: NO, 2 `a` chhoo jaayenge.
- `5 6`: YES, `bababababab`: 11 letters, `b` se shuru aur khatam.
- `5 7`: NO, 2 ka fark.

**Time complexity:** har test O(x + y), to kul O(`x + y` ka sum).

**Space complexity:** output ke liye O(x + y).

Dilchasp observations:

- **Jawab tay hai.** 1 ke fark ke saath string unique hai: bada letter dono siron par. Barabar counts ke saath theek 2 strings hain, `abab...` aur `baba...`.
- **1 ke fark par string unique kyun hai?** Maan lo `x = y + 1`. Har valid string baari baari chalti hai, kyunki har letter ke baad doosra aata hai, to pehla letter chunte hi string tay ho jaati hai. Agar wo `b` se shuru ho, to `b` odd positions bharta hai: wo `(x + y + 1) / 2 = x` jagah hain, par sirf `y = x − 1` letters `b` hain. To use `a` se shuru hona hi hai, aur ek hi valid string `abab...a` hai. Barabar counts me dono pehle letters chalte hain, to theek 2 strings hain.
- **Sire extra slots nahi hain.** Wahan bada letter baithta hai; separators sirf uski copies ke beech chahiye.
- **Checker "print any" ko imaandaar banata hai.** Wo counts, length aur padosi test karta hai, bilkul 3 rules.

Aam galtiyan:

- 2 ka fark allow karna.
- Hamesha `a` se shuru karna.
- 1 count 0 hone par NO kehna.
- Java me quadratic string building.

Is chapter ki related problems: `build-yes-array` (sabse saste jawab se prove hua YES/NO bound, phir direct construction) aur `parity-swap-sort` (ek rule jo limit karta hai ki kaunse arrangements tak pahuncha ja sakta hai).

Interview follow-ups:

- **Agar beads circle banaayein to?** Tab pehla aur aakhri bhi padosi hain, aur baari baari wali string ki length even honi chahiye barabar counts ke saath: 2 ya zyaada beads ke liye ye bilkul tab possible hai jab `x = y`. Ise usi gap count se prove karo: circle me `x` letters `a` ke beech `x` gaps hain, `x − 1` nahi, to `y ≥ x`, aur isi tarah `x ≥ y`.
- **Agar 3 rang hon to?** Bilkul tab possible jab sabse bada count baaki 2 ke sum plus 1 se zyaada na ho. Ise greedy banao: hamesha wo rang rakho jiski sabse zyaada copies bachi hain aur jo pichhle rakhe bead se alag hai. Counts `3 1 1` ke liye ye `a b a c a` deta hai, aur `4 1 1` ke liye impossible hai, kyunki 4 copies ko 3 separators chahiye aur sirf 2 hain.
- **Agar 2 barabar beads chhoo sakein, par kabhi 3 ek line me nahi to?** Tab har `a` block ki length 1 ya 2 hai, aur `x` letters `a` ko kam se kam `ceil(x / 2) − 1` separators chahiye: possible jab `x ≤ 2(y + 1)` aur `y ≤ 2(x + 1)`.

**Revision card:** YES bilkul tab jab `|x − y| ≤ 1`: ek letter ki `k` copies ko unke beech `k − 1` separators chahiye. Banao: bade count se shuru, baari baari. Jaal: 2 ka fark (samples se fit), hamesha `a` se shuru, `0 1` ke liye NO, Java me `s = s + c`.

**Har NO ko aisi wajah chahiye jo saari strings par sach ho, aur har YES ko aisi string jise tum check kar sako: gap count pehla deta hai, baari baari wali string doosra.**
