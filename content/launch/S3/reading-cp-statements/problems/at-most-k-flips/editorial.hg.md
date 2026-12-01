## Samasya

**`t` test cases hain. Har ek me `0` aur `1` ke `n` characters ki string `s` hai, aur ek number `k`. Tum **zyaada se zyaada** `k` characters `0` ko `1` me badal sakte ho. Lagaataar `1`s ke sabse lambe segment ki length print karo jo tum bana sakte ho.**

```
Input:
3
10 2
1001011101
5 1
00000
4 3
1101

Output:
7
1
4
```

Pehle test me `1011101` (positions 4 se 10) ke andar ke 2 zeros repair karne se lagaataar 7 ones milte hain. Doosre me 1 repair se ek akela 1 milta hai. Teesre me sirf 1 zero hai, to hum 3 allowed repairs me se 1 use karte hain aur poori string `1111` ban jaati hai.

## Samasya samjho

**Statement padhna.** Is problem ko 3 phrases tay karte hain: **at most `k`**, **segment of consecutive**, aur limits **`0 ≤ k ≤ n`** ke saath **sum of `n` ≤ 2·10^5**. Pehla 1 classic jaal hai, doosra task ko window problem bana deta hai, aur limits batati hain ki O(`n^2`) nahi chalega.

Kahaani: Bhopal ke ek school ki chhat par `n` solar panels ki row. `1` chalta hua panel hai, `0` toota hua. Technician aaj zyaada se zyaada `k` panels repair kar sakta hai. School saath-saath chalte panels ka sabse lamba hissa chahta hai. Kahaani ke bina: 0/1 string me zyaada se zyaada `k` zeros ko ones banao, aur ones ki sabse lambi run maximise karo.

Phrases, 1-1 karke:

- **"At most `k`".** Tum 0, 1, 2, ..., `k` tak badlaav kar sakte ho. Sab use karna zaroori nahi. Agar string me sirf 1 zero hai aur `k = 3`, to tum wo 1 zero theek karke ruk jaate ho. "At most" "exactly" nahi hai.
- **"Segment of consecutive `1`s".** Jawab 1 contiguous hisse ke baare me hai. Us hisse ke bahar ke badlaav bekaar hain.
- **`0 ≤ k ≤ n`.** `k` 0 ho sakta hai: tab koi badlaav nahi, aur jawab pehle se maujood sabse lambi run hai. Agar string me koi `1` nahi aur `k = 0`, to jawab 0 hai. `k` zeros ki ginti se bada bhi ho sakta hai.
- **`t` tests, sum of `n` ≤ 2·10^5.** Har test lagbhag O(`n`) me hal hona chahiye. Ek akele test me `n` = 2·10^5 ho sakta hai, aur `n^2 / 2` = 2·10^10 1 second ke liye bahut zyaada hai.

Galat solutions ke peeche ki galat padhaai:

- "At most `k`" ko "exactly `k`" padhna.
- "`k` badlaav ke baad sabse lamba segment" ko "maujood sabse lambi run, plus `k`" padhna.
- Limits jaldi me padh kar har segment try karna.

> **Note:** "At most", "at least", "exactly", "no more than", "fewer than": contest statements ye shabd dhyaan se chunte hain, aur har 1 alag jawab deta hai. Padhte waqt inhe underline karo, aur wo case test karo jahan limit tak pahuncha hi nahi gaya.

Hal ka dhaancha:

```
read t -> for each test: read n, k and s -> longest window with at most k zeros -> print 1 number
```

## Hal tak pahuncho

Pehle task ko dekhne ka behtar tareeka. `s` ka koi bhi segment chuno. Hum use poora ones tabhi bana sakte hain jab usme zyaada se zyaada `k` zeros hon: hum theek uske zeros badalte hain, aur usme utne hi badlaav lagte hain jitne zeros hain. To sawaal ban jaata hai:

**`s` ka wo sabse lamba segment dhoondho jisme zyaada se zyaada `k` zeros hon.**

Ye naya roop hi poori trick hai. Ye problem se "badlaav" hata deta hai aur segments ke baare me ek ginti ka sawaal chhodta hai.

Ye dono taraf se sateek kyun hai? Agar kisi segment me zyaada se zyaada `k` zeros hain, to theek unhi zeros ko badalna zyaada se zyaada `k` badlaav leta hai aur segment ko poora ones banata hai, to uski length mil sakti hai. Ab ulta. Maan lo zyaada se zyaada `k` badlaav ka koi choice position `l` se position `r` tak ones ki run banata hai. `l..r` ke andar ka har zero badla gaya hoga, warna run toot jaati. To `l..r` me zyaada se zyaada `k` zeros the. 2 sawaalon ka jawab ek hi hai.

**Example 1:** `1001011101`, `k = 2` → 7.

**Kyun ye example?** Sabse achcha segment sabse lambi run ke aas-paas nahi hai. Sabse lambi maujood run `111` hai (positions 6 se 8). Sabse achcha segment positions 4 se 10 hai, `1011101`, jisme theek 2 zeros hain aur jo ones ki 3 runs jodta hai. Length 8 ke har segment me kam se kam 3 zeros hain. To jawab 7 hai.

**Example 2:** `00000`, `k = 1` → 1.

**Kyun ye example?** Koi one hai hi nahi. 1 badlaav 1 one banata hai. Yahan length 2 ke har segment me 2 zeros hain, jo bahut zyaada hain. Jawab 1.

**Example 3:** `1101`, `k = 3` → 4.

**Kyun ye example?** Ye "at most" test karta hai. String me sirf 1 zero hai, par `k = 3`. Wo 1 zero theek karne se `1111` milta hai, length 4. Jo program theek 3 zeros par adda rahe, use aisa koi segment nahi milta aur wo 0 print karta hai.

**Example 4:** `0101010`, `k = 2` → 5.

**Kyun ye example?** Maujood saari runs ki length 1 hai. Jawab 5 `10101` se aata hai, jo 2 zeros theek karke 3 runs jodta hai. Yahan kuch bhi "sabse lambi run plus 2" nahi hai.

Edge cases, kisi bhi code se pehle:

- `k = 0`: jawab ones ki sabse lambi maujood run hai, shayad 0.
- `k ≥` zeros ki ginti: poori string theek ho sakti hai, jawab `n` hai.
- `n = 1`: jawab 1 hai, jab tak string `0` aur `k = 0` na ho.
- Saare ones: kisi bhi `k` ke liye jawab `n` hai.

### Brute force

Har segment try karo, uske zeros gino, zyaada se zyaada `k` zeros wala sabse lamba rakho.

```
best = 0
for l = 0 .. n-1:
    zeros = 0
    for r = l .. n-1:
        if s[r] == '0': zeros = zeros + 1
        if zeros > k: stop this l
        best = max(best, r - l + 1)
```

Upar ke naye roop se ye sahi hai. Iska kharcha `n^2 / 2` steps tak hai. Pehle extra zero par andar ke loop se nikalna tab madad karta hai jab zeros aam hon, par ones ki string par har andar ka loop end tak chalta hai: `n` = 2·10^5 ke liye 2·10^10 steps. Humne aisi string par ek C++ version naapa: lagbhag 8 seconds.

### Optimal

Segments ko behtar order me dekho. Har right end `r` ke liye sabse achcha left end kya hai? Hum segment `l..r` jitna lamba ho sake chahte hain, to hume **sabse chhota** `l` chahiye jiske saath `l..r` me abhi bhi zyaada se zyaada `k` zeros hon. Ise `left(r)` kaho.

**Mukhya baat: `r` badhne par `left(r)` kabhi peeche nahi jaata.** Agar `left(r)..r` ko `r + 1` tak badhane par zeros zyaada ho jaate hain, to aur baayen se shuru karna sirf aur zeros jodega. To `r + 1` ka sabse achcha left end `left(r)` par ya uske daayen hai.

Isse classic **sliding window** milta hai, jise **two pointers** bhi kehte hain:

```
left = 0, zeros = 0, best = 0
for right = 0 .. n-1:
    if s[right] == '0': zeros = zeros + 1
    while zeros > k:
        if s[left] == '0': zeros = zeros - 1
        left = left + 1
    best = max(best, right - left + 1)
```

`while` loop ke baad window `s[left..right]` me hamesha zyaada se zyaada `k` zeros hote hain. Har `right` ke liye ye `right` par khatam hone wali aisi sabse lambi window hai, mukhya baat ki wajah se. Jawab in windows me sabse achchi hai.

**Ye tez kyun hai?** `right` `n` baar chalta hai. `left` bhi sirf daayen chalta hai, aur kabhi `right + 1` se aage nahi jaata, to kul milakar wo zyaada se zyaada `n` baar chalta hai. `while` loop 1 `right` ke liye kai baar chal sakta hai, par saare `right` par uska jod zyaada se zyaada `n` hai. To ek test O(`n`) leta hai, aur saare tests milkar O(`n` ka sum).

Example 1 par: window `1001` tak badhti hai (positions 1 se 4, 2 zeros). Position 5 ka zero teesra zero hai, to `left` positions 1 aur 2 ke aage jaata hai, aur window `010` ban jaati hai (positions 3 se 5). Ye `010111` tak badhti hai, length 6. Position 9 ka zero `left` ko position 3 ke aage dhakelta hai. Window `1011101` (positions 4 se 10) ki length 7 hai: jawab.

**Galat mod 1: "exactly `k`".** Statement jaldi me padho to "`k` zeros flip karo" aisa lagta hai ki saare `k` flips use karne hain. To tum **theek** `k` zeros wali sabse lambi window dhoondhte ho. Dilchasp baat, ye tab sahi jawab deta hai jab string me kam se kam `k` zeros hon: zyaada se zyaada `k` zeros wali sabse lambi window ko hamesha tab tak badhaaya ja sakta hai jab tak usme theek `k` na hon, chhoti hue bina. Par agar string me `k` se kam zeros hain, to theek `k` wali koi window nahi, aur program 0 print karta hai. Example 3, `1101` `k = 3` ke saath, par ye 4 ki jagah 0 print karta hai. Hamare tests me `k` se kam zeros wali kai strings hain.

Ye bug itni achchi tarah kyun chhupta hai? Zyaada se zyaada `k` zeros wali sabse achchi window lo. Agar usme `k` se kam zeros hain aur string me kam se kam `k` hain, to koi zero window ke bahar hai. Window ko us zero ki taraf badhao, 1 character ek baar me. Window sirf lambi hoti hai, aur uske zeros har kadam par zyaada se zyaada 1 badhte hain, to kisi pal usme theek `k` zeros hote hain. Wo window sabse achchi 1 jitni hi lambi ya usse lambi hai, to dono programs ek hi number print karte hain. Bug sirf tab dikhta hai jab string me khud `k` se kam zeros hon.

**Galat mod 2: sabse lambi run plus `k`.** Ek shortcut jo smart lagta hai: "ones ki sabse lambi run lo aur `k` badlaav uske paas kharch karo", to jawab `min(n, sabse lambi run + k)`. **Lekin ye galat jawab deta hai!** Example 4, `0101010` `k = 2` ke saath, par sabse lambi run 1 hai, to ye 3 print karta hai. Asli jawab 5 hai, `10101` se. Badle hue zeros ko 1 run se chipakna zaroori nahi; wo kai chhoti runs ke beech baith kar unhe jod sakte hain. Example 1 par shortcut isi wajah se 7 ki jagah 3 + 2 = 5 print karta hai.

**Galat mod 3: brute force hi rakho.** Ye sahi hai aur har chhota test pass karta hai. Phir 2·10^5 ones aur chhote `k` wala 1 test lagbhag 8 seconds leta hai.

**Ek aur sahi tareeka.** Zeros ke prefix counts banao, `z[i]` = pehle `i` characters me zeros. Har left end `l` ke liye, `z[r] - z[l] ≤ k` wala sabse bada `r` binary search se mil sakta hai, kyunki `z` kabhi ghat-ta nahi. Ye O(`n log n`) hai, jo yahan bhi pass hota hai. 2 pointers wahi search karte hain, par pichhle left end ka jawab dobara use karte hain shuru se dhoondhne ki jagah, isiliye wo linear hain.

> **Note:** Sliding window tab kaam karti hai jab shart "monotone" ho: agar koi window theek hai, to uske andar ki har chhoti window bhi theek hai. "Zyaada se zyaada `k` zeros" monotone hai. "Theek `k` zeros" nahi, aur ye ek aur ishaara hai ki problem "at most" chahti hai.

**C++.** `n`, `k` aur string `cin >> n >> k >> s` se padho. Har number `int` me aata hai. `best`, `zeros` aur `left` ko test loop ke **andar** declare karo, taaki har test 0 se shuru ho; reset na hone wala global `left` agle test ko kahin beech me shuru karega. Jawab ek `string` me jama karo.

**Java.** String ko token ki tarah padho aur `toCharArray()` bulao. Characters ko `'0'` se compare karo, number 0 se nahi. `BufferedReader`, `StringTokenizer` aur output ke liye 1 `StringBuilder` use karo.

**Python.** `bytes` object par loop numbers deta hai (`'0'` ke liye 48), jabki `str` characters deta hai. 1 chuno aur milti value se compare karo; dono ko milana chupchaap ek bhi zero nahi ginta. Hamara reference string ko characters ki list me decode karta hai.

## Code likho

Type karne se pehle check karo:

- Kya `left`, `zeros` aur `best` har test ke liye reset hote hain?
- Kya `while` loop `zeros > k` (strictly zyaada) use karta hai, taaki theek `k` zeros wali window rahe?
- Kya `best` window theek hone ke **baad** update hota hai, pehle nahi?
- Kya `k = 0` chalta hai, aur kya saare-zero string `k = 0` ke saath 0 deti hai?

[[code-tabs]]

Saare 5 versions wahi loop hain. Right end ek baar me 1 kadam chalta hai aur naya zero ginta hai. Jab tak zeros bahut zyaada hain, left end daayen chalta hai aur zeros waapas deta hai. Phir length `right - left + 1` ko `best` se compare kiya jaata hai. Har test output me 1 number jodta hai, aur output ek baar print hota hai.

## Jaancho aur seekho

Chalo Python version ko sample 2 par dekhte hain: `110111` `k = 0` ke saath, phir `0101010` `k = 2` ke saath.

[[visual:flips-dry-run]]

Pehle test me `k = 0`, to window me ek bhi zero nahi ho sakta. Ye `11` tak badhti hai (length 2). Position 3 ka zero `left` ko uske aage le jaata hai, aur window uske baad phir shuru hoti hai. Ye `111` tak badhti hai, length 3, aur jawab 3 hai: bina repair ke, pehle se maujood sabse lambi run. Doosre test me window `0101` tak badhti hai, length 4, 2 zeros ke saath. Teesra zero `left` ko pehle zero ke aage dhakelta hai. Phir window `10101` length 5 tak pahunchti hai. Aakhri zero `left` ko phir dhakelta hai, aur koi lambi window nahi aati. Jawab 5 hai.

Edge cases haath se:

- `0`, `k = 0` ke saath: window hamesha khaali, `best` 0 rehta hai. Sahi.
- `0`, `k = 1` ke saath: window `0` allowed hai, jawab 1.
- `1101`, `k = 3` ke saath: window kabhi chhoti nahi hoti, poori string ban kar khatam hoti hai, jawab 4.
- `00000`, `k = 1` ke saath: window hamesha 1 character ki, jawab 1.

Phir brute force ke saamne stress test:

```
for i in $(seq 1 200); do
  echo "$i 0 small" | python3 gen.py > t.in
  python3 brute.py < t.in > a.out
  ./ref < t.in > b.out
  cmp -s a.out b.out || { echo "differ on seed $i"; cat t.in; break; }
done
```

Chhote tests `k` ko 0 se `n` tak kahin bhi chunte hain, to "`k` se kam zeros" aksar hota hai. Hamara solution saare 200 par mila. "Exactly `k`" version unme se 150 par alag tha, aur "sabse lambi run plus `k`" version 63 par.

> **Note:** Stress test ko `k` uski poori range me, 0 se `n` tak, chunne do. Agar tum sirf chhote `k` try karo, to string me lagbhag hamesha `k` se zyaada zeros hote hain, aur "exactly" bug chhupa rehta hai.

**Time complexity:** har test O(`n`), kul O(`n` ka sum): har pointer zyaada se zyaada `n` baar chalta hai.

**Space complexity:** string ke liye O(`n`).

Dilchasp baatein:

- **Pehle naya roop do.** "Zyaada se zyaada `k` zeros badlo, phir sabse lambi run dhoondho" ban gaya "zyaada se zyaada `k` zeros wali sabse lambi window dhoondho". Doosra ek standard pattern hai; pehla sirf naya dikhta hai.
- **Exactly banaam at most.** Jab kam se kam `k` zeros hon to dono milte hain, isiliye bug zyaadatar tests se bach nikalta hai.
- **Monotone shart, 2 pointers.** Jab valid window ko chhota karna use valid rakhe, to sabse achcha left end sirf daayen chalta hai, aur poora scan linear hai.

Humne kaise test kiya:

- Brute force ne 0 se `n` tak har `k` ke saath tiny strings check ki.
- `k` se kam zeros wali strings "exactly `k`" pakadti hain.
- `0101010` jaisi alternating strings "sabse lambi run plus `k`" pakadti hain.
- Chhote `k` ke saath 2·10^5 ones ki string O(`n^2`) scan pakadti hai.
- 10^4 chhote tests check karte hain ki har variable har test me reset ho.

Aam galtiyan:

- "At most" ko "exactly" padhna.
- Sabse lambi maujood run me `k` jodna.
- Har segment try karna.
- Tests ke beech window reset na karna.
- Character `'0'` ko number 0 se compare karna.

Is chapter ki related problems: `inclusive-range-count` (ek aur statement jahan 1 chhota shabd, "inclusive", ginti badal deta hai) aur `non-decreasing-fix` (theek kya badla ja sakta hai, ye padhna).

Interview follow-ups:

- **Agar ye bhi batana ho ki kaunse zeros repair karne hain?** Sabse achchi window ka `left` aur `right` yaad rakho; uske andar ka har zero repair karo.
- **Agar string ek circle ho?** `s` ko do baar likho, `s + s`, aur zyaada se zyaada `k` zeros aur zyaada se zyaada `n` length wali sabse lambi window dhoondho.
- **Agar panel `i` repair karne me `c_i` rupees lagein aur budget `B` ho?** Wahi window chalti hai: window ke andar ke zeros ki kul cost zyaada se zyaada `B` rakho. Shart abhi bhi monotone hai, kyunki window se panel hatana cost kabhi nahi badhata.
- **Agar sawaal ho ki kam se kam `L` length ki run ke liye sabse kam repairs kitne?** String par fixed length `L` ki window chalao aur uske andar zeros ki sabse chhoti ginti rakho. Phir O(`n`), aur phir 1 chhota shabd, "at least", hal ka roop tay karta hai.

**Revision card:** segment poora ones tabhi ban sakta hai jab usme zyaada se zyaada `k` zeros hon. Sliding window: `right` chalao, zeros gino, jab tak `k` se zyaada hon `left` chalao, sabse lambi window rakho. O(`n`). Jaal: "exactly `k`" (`k` se kam zeros hone par fail), sabse lambi run plus `k`, saare segments par O(`n^2`).

**Kahaani ko window me badlo, "at most" ko "tak, usko milakar" padho, aur sirf aage chalne wale 2 pointers ko baaki kaam karne do.**
