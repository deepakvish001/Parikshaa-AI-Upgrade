## Samasya

**`n` lowercase letters ki string di hai. Sabse kam kitne letters badlein ki wo palindrome ban jaaye, wo print karo, aur theek utne changes se banne wale saare palindromes me se wo jo dictionary order me sabse pehle aata hai.**

```
Input:
6
kxyzab

Output:
3
bayyab
```

Pehle letter ko aakhri se milao, doosre ko aakhri se doosre se, aur aise hi: k-b, x-a aur y-z. Teeno 3 pairs alag hain, to 3 letters badalne padenge. Har pair me hum chhota letter rakhte hain, to board `bayyab` ban jaata hai.

## Samasya samjho

Hum is chapter ke 4 steps follow karte hain: samjho, plan banao, code likho, jaancho. Step 1 samajhna hai, aur is problem me zyaadatar galtiyan isi step me paida hoti hain. Statement me ek fix order me 2 goals hain, aur unhe mila dena aasaan hai.

**Apne shabdon me kaho.** Palindrome dono taraf se ek jaisa padha jaata hai. Positions ke hisaab se, 0 se numbered: har `i` ke liye letter `i`, letter `n - 1 - i` ke barabar hona chahiye. `i` aur `n - 1 - i` ko hum **pair** kehte hain. Hume:

1. pehle, badle hue letters ki ginti jitni ho sake utni chhoti karni hai;
2. phir, us sabse chhoti ginti wale saare palindromes me se wo 1 chunna hai jo dictionary me sabse pehle aata hai.

Order maayne rakhta hai. Goal 2 sirf tie-breaker hai. Ek chhoti string jise 1 bhi zyaada change chahiye, allowed nahi hai. Jaise, `aaaaa` 5 letters ka sabse chhota palindrome hai, lekin `level` ko `aaaaa` banane me 4 changes lagte hain, jabki `level` ko khud 0.

> **Note:** Jab statement me 2 goals hon, to likh lo ki pehle kaunsa aata hai. "Sabse kam changes, phir sabse chhoti string" aur "sabse chhoti string, phir sabse kam changes" alag problems hain jinke jawab alag hain.

**"Dictionary me sabse pehle" ka matlab kya hai?** Same length ki 2 strings ko left se letter by letter compare karo. Pehli jagah jahan wo alag hain, jis string ka letter pehle aata hai wo pehle aati hai. To `bayyab`, `kxyyxk` se pehle aata hai kyunki position 0 par `b`, `k` se pehle aata hai. Sabse left wale letters sabse zyaada maayne rakhte hain.

### Input ke sawaal

- String kitni lambi? **`1 ≤ n ≤ 200000`.** To koi bhi O(n) ya O(n log n) idea theek hai, lekin har palindrome try karna nahi.
- Kaunse letters? **Sirf `a` se `z`.**
- Kya `n` odd ho sakta hai? **Haan.** Tab beech wala letter, position `n / 2` (integer division) par, khud se pair hota hai. Wo pehle se "apne mirror se match" karta hai, to use kabhi change ki zaroorat nahi.

### Output ke sawaal

- Kya print hota hai? **2 lines:** changes ki ginti, phir nayi string.
- Agar string pehle se palindrome hai to? **Tab ginti 0 hai** aur string bina badle print hoti hai, kyunki kuch bhi badalne me kam se kam 1 lagta.

Ab theek pata hai ki kya chahiye. Chalo plan banate hain.

## Hal tak pahuncho

Step 2 plan hai: haath se chhote examples, edge cases, brute force, aur observations.

**Example 1:** `parrop` → `1` aur `parrap`.

**Kyun ye example?** Isme 2 pairs pehle se match karte hain (p-p aur r-r) aur 1 pair nahi karta (a-o). Ye dikhata hai ki match karne wale pairs chhode jaate hain, aur alag pair ko bas 1 change chahiye, 2 nahi.

**Example 2:** `kxyzab` → `3` aur `bayyab`.

**Kyun ye example?** Har pair alag hai, aur 3 me se 2 pairs me chhota letter **right** par hai: b, k se chhota hai, aur a, x se chhota hai. Jo solution hamesha left letter ko right par copy karta hai, uski ginti sahi aur string galat hoti hai.

**Example 3:** `level` → `0` aur `level`.

**Kyun ye example?** Ye pehle se palindrome hai, aur iski length odd hai jiska beech wala letter `v` hai. Beech wale ko `a` me "sudhaarne" ka mann karta hai. Lekin wo 1 change hai, aur sabse chhoti ginti 0 hai, to beech wala `v` hi rehna chahiye.

**Limits se edge cases:**

- `n = 1`: akela letter hamesha palindrome hai: `0` aur wahi letter.
- `n = 2` jisme 2 alag letters hon, jaise `zy`: 1 change, jawab `yy`.
- Saare letters same, jaise `zzz`: 0 changes, aur jawab `zzz` hai, `aaa` nahi.
- Har pair alag, chhota letter right par, jaise `zyxw`: jawab `2` aur `wxxw`.

### Brute force

Sabse seedha brute force length `n` ka har palindrome try karta hai. Palindrome apne left half aur beech wale letter se tay hota hai, to aise `26^((n + 1) / 2)` hain. Har ek ke liye gino ki wo hamari string se kitni positions par alag hai, aur (ginti, string) se best rakho. `n = 10` ke liye ye pehle hi 26^5 hai, lagbhag 12 million palindromes. `n = 200000` ke liye ye bekaar hai.

Phir bhi ise ek chhote case par haath se ek baar chalate hain, kyunki ye dikhata hai ki jawab kaisa dikhta hai. `zy` (`n = 2`) ke liye palindromes `aa`, `bb`, ..., `zz` hain: 26. `aa` ko 2 changes chahiye. `yy` ko 1 change (z ban jaata hai y). `zz` ko 1 change (y ban jaata hai z). Baaki har ek ko 2. Sabse kam changes 1 hain, `yy` aur `zz` se, aur `yy` pehle aata hai. To jawab `1` aur `yy` hai. Dhyaan do ki dono 2 jeetne walon ne sirf wahi letters use kiye jo pair me pehle se the. Ye ishaara, aur palindromes ki bekaar ginti, hume ek chhote observation ki taraf dhakelte hain.

**Observation 1: pairs ek doosre se azaad hain.** Pair (0, 5) ka letter chunne se pair (1, 4) ke best par koi asar nahi padta. Ginti pairs ka sum hai. Aur dictionary order ke liye left halves left se, pair by pair compare hote hain, to har pair ko akele best banana poori string ko best banata hai. Isse ek brute force milta hai jo saaf sahi hai aur jis par bharosa karna aasaan hai:

```
for each pair (i, j = n - 1 - i), and the middle if n is odd:
    for each letter c from a to z:
        cost = (c != s[i]) + (c != s[j])       (only (c != s[i]) for the middle)
    keep the c with the smallest cost, and among those the smallest c
    write c at i and j, add its cost to the total
```

Ye O(26 · n) hai: poore input ke liye bhi kaafi tez. Ye step 4 me hamara checker hai, kyunki ye maan kar nahi chalta ki kaunsa letter best hai. Ye saare try karta hai.

### Optimal

Ab 1 pair ko dhyaan se dekhte hain aur poochte hain ki kaunsa letter jeet sakta hai.

**Observation 2: match karne wale pair ki keemat 0 hai, to use chhodo.** Agar `s[i] = s[j]`, to unka apna letter likhne me 0 lagta hai. Koi bhi doosra letter 2 leta hai. Pair waisa hi rehta hai.

**Observation 3: alag pair ki keemat theek 1 hai, uske apne 2 letters me se 1 se.** Agar `s[i] ≠ s[j]`, to koi bhi letter `c` kam se kam 1 leta hai, kyunki `c` dono ke barabar nahi ho sakta. Keemat theek 1 tabhi aati hai jab `c`, `s[i]` ya `s[j]` ho. Har doosra letter 2 leta hai. To saste chunaav bas wahi 2 letters hain jo pehle se hain, aur dictionary order ke liye hum chhota lete hain: `min(s[i], s[j])`.

**Observation 4: beech wala letter jaisa hai waise 0 ka hai.** Wo apna mirror khud hai. Koi bhi change 1 leta hai aur kabhi zaroori nahi.

**"Pair by pair best" poori string ko best kyun deta hai?** Pakka kar lete hain, kyunki 2 goals ek doosre ke khilaaf kheench sakte hain. Sabse kam changes wala koi bhi palindrome `P` lo. Uska total pairs ka sum hai, aur koi pair apni sabse chhoti keemat se behtar nahi kar sakta. Agar `P` ka koi pair apni sabse chhoti keemat se upar hota, to hum bas wo pair theek karke kam changes paa lete, jo namumkin hai. To `P` me har pair apni sabse chhoti keemat par hai. Ab `P` ko hamare jawab `A` se left se compare karo. Pehli jagah jahan wo alag hain, wo jagah kisi pair ki hai, aur `P` aur `A` dono wahan sabse sasta letter use karte hain. Hamare rule ne sabse chhota sasta letter chuna, to `A` ka letter pehle aata hai, aur `A` pehle aata hai. To sabse kam changes wala koi palindrome `A` se pehle nahi aata.

Sab milakar:

```
changes = 0
for i from 0 to n / 2 - 1:
    j = n - 1 - i
    if t[i] != t[j]:
        t[i] = t[j] = min(t[i], t[j])
        changes = changes + 1
print changes, t
```

Changes ki ginti bas alag pairs ki ginti hai. Loop `n / 2` baar chalta hai, to ye O(n) hai.

Chalo ise Example 2, `kxyzab`, par chalate hain. Pair (0, 5): k aur b alag, b likho. Pair (1, 4): x aur a alag, a likho. Pair (2, 3): y aur z alag, y likho. Nateeja `bayyab`, 3 changes. Match karta hai.

Ab lalchaane wale galat mod. Har ek kuch samples paas karta hai.

**Galat mod 1: dono sire ginna.** Loop alag pair dhoondhta hai aur `changes += 2` karta hai, ye sochkar ki "2 letters shaamil the". **Lekin ye galat jawab deta hai!** Example 1 par ye `1` ki jagah `2` print karta hai. Sirf 1 letter dobara paint hota hai: o ban jaata hai a, aur left wala a chhua nahi jaata. Alag pair ki keemat 1 change hai, jo Observation 3 ne prove kiya. Ye bug aksar ek alag loop se aata hai: string ko uske reverse se saari `n` positions par compare karna har alag pair ko do baar ginta hai, har taraf se ek baar. Example 1 par dekho. `parrop` ka reverse `porrap` hai. Position by position compare karne par wo position 1 (a aur o) aur position 4 (o aur a) par alag hain. Ye 2 farak hain, lekin ye wahi pair do baar dikha hai. 2 se divide karna ginti theek kar deta, par sirf tab jab yaad rahe, aur pairs wala loop ye sawaal hi khatam kar deta hai.

**Galat mod 2: hamesha left letter copy karna.** `t[j] = t[i]` "right side ko match karwane" ka sabse natural tareeka hai. Ginti sahi hai. **Lekin ye galat jawab deta hai!** Example 2 par ye `kxyyxk` print karta hai. Ye 3 changes wala palindrome hai, lekin `bayyab` bhi 3 changes ka hai aur dictionary me pehle aata hai. Hamare restatement ke goal 2 ne chhota letter maanga tha, aur sirf `min(t[i], t[j])` wo deta hai.

**Galat mod 3: "muft" beech wala.** Koi "dictionary order me sabse pehle" padhta hai aur beech wale letter ko bhi `a` banane ka faisla karta hai, kyunki uska koi saathi nahi aur wo aazaad lagta hai. **Lekin ye galat jawab deta hai!** Example 3 par ye `0` aur `leael` print karta hai. Lekin `leael`, `level` se 1 jagah alag hai, to ginti `0` jhooth hai, aur 1 change ke saath jawab minimum nahi hota. Ye theek step 1 wala goal 1 aur goal 2 ka ghaal-mel hai.

> **Note:** Teeno 3 galat mod step 1 se aate hain, code se nahi. Galat mod 1 "badalne wale letters" ko galat padhta hai. Galat mod 2 aur 3 tie-breaker ko bura sambhaalte hain: ek use nazarandaaz karta hai, doosra use main goal ke upar rakh deta hai.

**C++.** `std::string` ko in place badla ja sakta hai, to `t[i] = t[j] = min(t[i], t[j]);` seedha chalta hai. Fast I/O lines ke baad `cin >> n >> t` se padho.

**Java.** `String` badla nahi ja sakta, to use `toCharArray()` se `char[]` banao. 2 `char` values par `Math.min` `int` return karta hai, to `(char)` se wapas cast karo. `StringBuilder.append(char[])` array ko text ki tarah print karta hai.

**Python.** Strings bhi immutable hain, to `list(s)` aur aakhir me `"".join(t)` use karo. `min` 1-letter strings par chalta hai kyunki wo unhe alphabet ke hisaab se compare karta hai.

**JavaScript.** Python jaisa: `split("")` se array, `<` se compare, aur `join("")`.

**C.** 200005 size ka `char` array `scanf("%200004s")` ke saath, phir wahi loop.

## Code likho

Step 3 code hai. Pseudocode 6 lines ka hai, to ye zyaadatar details sahi karne ke baare me hai. Type karne se pehle checks:

- Kya loop beech se pehle, `i < n / 2` par rukta hai?
- Kya `j` ko `n - 1 - i` nikaala hai, `n - i` nahi?
- Kya alag pair theek 1 jodta hai?
- Kya chhota letter dono jagah likha gaya?
- Kya beech wala letter chhoda gaya?

[[code-tabs]]

Teeno 3 references line by line ek jaise hain. Language ki bas ek detail hai ki string in place kaise badalti hai: C++ me seedha, Java me `char[]` se, Python me list se.

## Jaancho aur seekho

Step 4 jaanch hai. Chalo Example 2 ko pair by pair dekhte hain.

[[visual:mirror-dry-run]]

`i = 0, j = 5` par letters k aur b hain: alag hain, dono b bante hain, aur ginti 1 hai. `i = 1, j = 4` par x aur a hain: dono a bante hain, ginti 2. `i = 2, j = 3` par y aur z hain: dono y bante hain, ginti 3. Pointers beech me milte hain, aur loop rukta hai. Output `3` aur `bayyab` hai.

Step 2 ke edge cases, haath se:

- `z` (`n = 1`): loop 0 baar chalta hai: `0` aur `z`.
- `zy`: 1 alag pair: `1` aur `yy`.
- `zzz`: pair z-z match karta hai, beech wala rehta hai: `0` aur `zzz`. "Muft beech" wala version `zaz` print karta hai.
- `zyxw`: pairs z-w aur y-x, dono me chhota letter right par: `2` aur `wxxw`. Copy-left wala version `zyyz` print karta hai.
- `abcdefg`: 3 pairs alag, beech wala `d` rehta hai: `3` aur `abcdcba`.

Kisi script se pehle, apni machine par 1 minute ka test har galat mod pakad leta hai: 3 samples type karo. `parrop` ko `1` dena chahiye; double count `2` deta hai. `kxyzab` ko `bayyab` dena chahiye; left letter copy karna `kxyyxk` deta hai. `level` ko `level` hi rehna chahiye; muft beech `leael` deta hai. Agar teeno 3 paas hote hain, to jo 3 jaal hume pata hain wo gaye, aur stress test un jaalon ko dhoondhta hai jinke baare me humne socha nahi.

### Ek chhota stress test

Brute force har pair ke liye saare 26 letters try karta hai. Hamara solution sirf pair ke 2 letters dekhta hai. Agar Observation 3 galat hota, to dono alag jawab dete:

```
for t in $(seq 1 500); do
  echo "$t 9 two" | python3 gen.py > in.txt
  python3 brute.py < in.txt > want.txt
  ./fast < in.txt > got.txt
  cmp -s want.txt got.txt || { echo "differs on test $t"; cat in.txt; break; }
done
```

`two` mode sirf letters a aur b use karta hai, to match aur alag dono tarah ke pairs aam hain, aur 9 length me beech wala letter hai. Ise mode `right` ke saath phir chalao, jahan har pair ka chhota letter right par hai, taaki copy-left bug turant dikhe.

> **Note:** Stress-test inputs aise chuno ki wo tumhari apni maanyataon par hamla karein. Yahan humne maana ki best letter pair ke apne letters me se 1 hai, aur beech wala kabhi nahi badalta. Chhota alphabet aur odd lengths theek in 2 daavon ko test karte hain.

**Time complexity:** O(n): `n / 2` pairs, har ek ek baar check.

**Space complexity:** string ki badalne layak copy ke liye O(n).

Dilchasp observations:

- **Pehle azaadi.** Jaise hi dikha ki pairs ek doosre par asar nahi daalte, 26^100000 strings ki global khoj 100000 chhote local chunaav ban gayi.
- **Saste chunaav pehle se page par hain.** Alag pair uske apne 2 letters me se 1 se theek hota hai; koi teesra letter utna sasta nahi ho sakta.
- **Tie-breaker tie-breaker hi rehte hain.** "Sabse chhoti string" sirf unhi jawabon me faisla karti hai jo ginti ke liye pehle se best hain.

Humne kaise test kiya:

- 26-letter brute force ne har sample, edge aur chhota random test check kiya.
- Right par chhote letter wali strings copy-left bug ko pakadti hain.
- Beech me `z` wali odd lengths muft-beech bug ko pakadti hain.
- Lagbhag har random string me alag pairs hain, to double count har jagah dikhta hai.

Aam galtiyan:

- `changes += 2`, ya `s` ko uske reverse se saari `n` positions par compare karna.
- Chhota letter liye bina `t[j] = t[i]`.
- Beech wale letter ko chhuna, ya `i <= n / 2` tak loop chalana.
- Java me `Math.min` ke baad `(char)` cast bhoolna.

Is chapter ki related problems: `digit-root-steps` (ek aur chhota process jiski keemat hum code se pehle bound karte hain) aur `window-of-k-sum` (2 positions jo array me saath chalti hain).

Interview follow-ups:

- **Agar har letter ki repaint keemat alag ho to?** Tab alag pair ko sasti side dobara paint karni chahiye. Match karne wale pairs ki keemat abhi bhi 0 hai, aur pairs abhi bhi azaad hain.
- **Agar sabse bada palindrome chahiye to?** Alag pair me `min` ki jagah `max` use karo. Beech wala ab bhi rehta hai, kyunki use badalne me 1 lagta hai.
- **Agar bas ye jaanna ho ki string zyaada se zyaada `k` changes me palindrome ban sakti hai ya nahi to?** Alag pairs gino aur ginti ko `k` se compare karo. String khud nahi chahiye, to jawab 2 pointers ke saath ek single pass hai, bina copy ke.
- **Agar string bahut lambi ho, jaise 10^7 letters, aur memory tight ho to?** Use 1 byte array me padho aur in place badlo; 2-pointer walk ko khud bas 2 indices aur ek counter chahiye.

**Revision card:** har alag pair `(i, n - 1 - i)` ke liye dono jagah chhota letter likho aur 1 gino. Match karne wale pairs aur beech wale ko chhod do. Ginti alag pairs ki ginti hai. O(n).

**Padho ki kaunsa goal pehle aata hai: sabse kam changes faisla karte hain, aur chhota letter sirf har pair ke andar tie todta hai.**
