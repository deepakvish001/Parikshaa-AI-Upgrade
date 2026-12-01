## Samasya

**`t` strings `s` me se har ek ke liye batao ki kya theek 1 letter delete karke `w + w` shakal ki string bach sakti hai, jahan `w` khaali nahi. YES ya NO print karo; koi bhi letter case chalega.**

```
Input:
4
5
abxab
3
aba
4
abab
1
z

Output:
YES
YES
NO
NO
```

`abxab` se `x` delete karne par `abab` = `ab` + `ab` bachta hai. `aba` se `b` delete karne par `aa` = `a` + `a` bachta hai. `abab` pehle se ek word do baar likha hai, par hume theek 1 letter delete karna hai, aur 3 letters kabhi 2 barabar halves nahi ban sakte. `z` khaali ho jaata hai, aur `w` khaali nahi ho sakta.

## Samasya samjho

**Statement padhna.** Is problem ke peeche ka idea chhota hai. Statement me 4 phrases hain jo tay karte hain ki "sahi" ka matlab kya hai, aur hamare 3 me se 3 galat solutions unme se 1 ko laaparwaahi se padhne se aate hain. Chalo unhe ek ek karke padhte hain, har baar 1.

Apne shabdon me: Arjun ke guru use ek bol dete hain, aur use wo 2 baar lagaataar bajaana hai. Har koshish me wo theek 1 extra stroke bajaata hai. Hume har koshish letters ki string ke roop me milti hai. Hume batana hai ki kya koi akela letter hataya ja sakta hai taaki jo bache wo wahi bol 2 baar bajaya hua ho.

Phrases:

- **"theek 1 extra stroke" / "theek 1 letter delete karo".** "Zyaada se zyaada 1" nahi. "Kuch letters" nahi. To delete ke baad length hamesha `n - 1` hai. Baaki ke `w + w` banne ke liye `n - 1` even hona chahiye, to `n` odd hona chahiye. Har even `n` turant NO hai, `abab` bhi, jo pehle se perfect dikhta hai.
- **"`w` ek khaali nahi wali string hai".** `n = 1` par delete khaali string chhodta hai. Khaali string `"" + ""` hai, par `""` ko `w` banne ki ijaazat nahi. To `n = 1` NO hai. Pehle phrase ke saath: YES sirf tab mumkin hai jab `n` odd ho aur `n ≥ 3`.
- **"`t` recordings" aur "`n` ka sum zyaada se zyaada 2 · 10^5 hai".** Kai test cases, aur saari strings milkar zyaada se zyaada 2 · 10^5 letters. To hum har string par `O(n)` kharch kar sakte hain, par `O(n^2)` nahi: 1 string akele 2 · 10^5 letters ki ho sakti hai.
- **"Har jawab kisi bhi letter case me print kar sakte ho".** Ye output ka rule hai, aur iski baat hum neeche detail me karte hain. Chhote me: `yes`, `YES` aur `yEs` sab YES gine jaate hain. Iska matlab "koi bhi spelling" ya "koi bhi sentence" nahi.

Ab limits ko budget ki tarah dekho. 1 string me `n = 2 · 10^5` letters ho sakte hain. Har delete try karke har baar halves compare karna lagbhag `n · n = 4 · 10^10` letter comparisons hai: sau-guna se bhi zyaada slow. Hume har string par 1 ya 2 passes chahiye.

Output ke sawaal:

- Kya print karna hai? `t` lines, har ek me 1 word, input ke order me.
- Kaunse words? YES ya NO, kisi bhi letter case me.

> **Note:** Kai statements aisi line par khatam hote hain: "You can output the answer in any case (upper or lower)". Ye chhoti si baat lagti hai. Ye judge ke baare me ek waada hai: checker tumhara jawab upper aur lower case dekhe bina compare karega. Wo line na ho, to ulta maano.

**Judge ke liye "any case" ka matlab.** Judge tumhara output aankhon se nahi padhta. Ek chhota program, **checker**, tumhara output sahi output se compare karta hai. Sabse seedha checker har character compare karta hai, to `Yes` aur `YES` alag hain. Jab statement "any case" kehta hai, to checker pehle dono jawabon ko ek hi case me badalta hai, jaise upper case, aur phir compare karta hai. To:

- `YES`, `yes`, `Yes`, `yEs` sab `YES` ban jaate hain aur accept hote hain.
- `Yes.` `YES.` banta hai, jo `YES` nahi. Dot ek extra character hai, aur case ka rule use maaf nahi karta.
- `Y`, `True` aur `1` alag words hain. Wo galat hain, case kuch bhi ho.
- Extra spaces aur khaali lines aksar maaf hoti hain, kyunki checkers word by word compare karte hain. Ye zyaadatar judges ki alag aadat hai, "any case" line iska waada nahi karti.

Is problem ka hamara checker theek yahi karta hai. Wo dono outputs ko words me todta hai, check karta hai ki ginti match kare, aur ek word tabhi accept karta hai jab upper case me wo `YES` ya `NO` ho aur upper case me sahi jawab ke barabar ho.

Case kab free **nahi** hai? Jab bhi statement exact words batata hai aur "any case" line nahi jodta, jaise "print `Possible` or `Impossible`". Tab `possible` ko WA mil sakta hai. Aur jin problems me jawab input ki ek string hai, jaise "word khud print karo", wahan case jawab ka hissa hai: `Abc` aur `abc` alag words hain. Surakshit aadat: statement ke words theek usi case me print karo jo dikhaya gaya hai, aur "any case" ko safety net samjho, laaparwaahi ki ijaazat nahi.

## Hal tak pahuncho

Hum chhote examples haath se karte hain, har ek 1 jaal ke liye chuna gaya.

**Example 1:** `abxab` → YES, aur `abab` → NO.

**Kyun ye example?** Inme 1 letter ka fark hai, aur jawab palat jaate hain. `abxab` me 5 letters hain. `x` hatao aur `abab` milta hai, jo `ab` + `ab` hai. `abab` me 4 letters hain. Koi bhi 1 hatao to 3 letters milte hain, jo kabhi 2 barabar halves me nahi bant sakte. Agar tum "theek 1" ko "zyaada se zyaada 1" padho, to tum `abab` ke liye bina kuch delete kiye YES doge. Ye pehla galat solution hai.

**Example 2:** `xabcabc` → YES.

**Kyun ye example?** Extra letter bilkul shuru me hai. Yahan `n = 7`, to delete ke baad `w` me `m = 3` letters hain. Lalchaane wala shortcut ye kehna hai ki "pehle 3 letters bache rehte hain, to `w = xab`". Par extra letter unhi pehle 3 letters ke andar hai. Asli `w` `abc` hai, aur **aakhri** 3 letters hain jo bina chhue rehte hain. Jo plan sirf pehle half par bharosa karta hai wo yahan NO deta hai.

**Example 3:** `aba` → YES, `z` → NO, `aaa` → YES.

**Kyun ye example?** Ye sabse chhoti strings hain. `aba` me `m = 1`: `b` delete karo, aur `aa` = `a` + `a`. `z` me `n = 1`: kuch nahi bachta, aur `w` khaali nahi ho sakta. `aaa`: 3 letters me se koi bhi delete karo aur `aa` bachta hai. 3 alag deletes ek hi nateeja dete hain, jo baad me kaam aata hai, jab hum saabit karte hain ki 1 delete check karna kaafi hai.

Edge cases, code se pehle:

- `n` even: hamesha NO, un strings samet jo pehle se `w + w` hain.
- `n = 1`: NO.
- Extra letter pehli position par, beech me, aakhri position par.
- Extra letter ke aas paas barabar letters ki ek run, jaise `aabab`: kai deletes kaam karte hain.
- Extra letter se door 1 galat letter wali string: NO.

### Brute force

Jo statement kehta hai wahi karo: har letter delete karke dekho, aur check karo ki baaki khaali nahi wala `w + w` hai ya nahi.

```
for p in 0 .. n-1:
    rest = s without s[p]
    if rest is non-empty, has even length, and first half == second half:
        answer YES
answer NO
```

Ye definition hi hai, to sahi hai. Par har delete `n - 1` letters ki string banata hai aur 2 halves compare karta hai: `O(n)` kaam, `n` baar. `n = 2 · 10^5` par ye lagbhag 4 · 10^10 steps hai. Hum ise apne stress test ke checker ki tarah rakhte hain.

### Optimal

Maan lo `n = 2m + 1` hai, `m ≥ 1` ke saath. Index `p` ka letter delete karne ke baad nateeja `r` me `2m` letters hain, aur hume `r[0..m-1] = r[m..2m-1]` chahiye.

**Observation 1: 1 half hamesha bina chhua rehta hai.** Agar `p ≥ m`, to delete index `m` ya uske baad hota hai, to `s` ke pehle `m` letters theek `r` ka pehla half hain. Tab `w` ko `s[0..m-1]` hona hoga. Agar `p ≤ m`, to delete index `m` ya usse pehle hota hai, to `s` ke aakhri `m` letters theek `r` ka doosra half hain. Tab `w` ko `s[m+1..2m]` hona hoga. Har `p` in 2 cases me se kam se kam 1 me hai (`p = m` dono me hai). To `w` ke sirf 2 candidates hain, aur har ek hum seedha `s` se padh sakte hain.

Isse problem ek hi tarah ke 2 checks ban jaati hai:

- **Pehla half rakho:** kya hum `s[m..2m]` (`m + 1` letters) ka 1 letter delete karke `s[0..m-1]` pa sakte hain?
- **Doosra half rakho:** kya hum `s[0..m]` (`m + 1` letters) ka 1 letter delete karke `s[m+1..2m]` pa sakte hain?

**Observation 2: "1 letter delete karke `w` pao" ke liye sirf 1 walk chahiye.** Lambi string ko `L` kaho, jisme `w` se 1 letter zyaada hai. Left se tab tak chalo jab tak `w[i] = L[i]`. Maan lo `i` wo pehli position hai jahan wo alag hain (ya `i = m` agar kabhi alag nahi hote). Phir `L[i]` delete karo aur baaki compare karo: `w[i..] = L[i+1..]`.

Pehle fark par delete karna kaafi kyun hai? Maan lo position `q` par koi delete kaam karta hai. `q` se pehle `w` aur `L` match karte hain, to pehla fark `i` `q` par ya uske baad hai. `q` aur `i` ke beech, `q` wala delete kehta hai `L[k+1] = w[k]`, aur walk kehta hai `w[k] = L[k]`, to `q` se `i - 1` tak har `k` ke liye `L[k] = L[k+1]`. Saare letters `L[q], ..., L[i]` barabar hain, aur unme se koi bhi 1 delete karne par wahi string milti hai. To `L[i]` delete karna bhi kaam karta hai. Example 3 ne `aaa` ke saath theek yahi dikhaya tha.

```
one_off(w, L):              # len(L) = len(w) + 1
    i = 0
    while i < len(w) and w[i] == L[i]: i += 1
    return w[i..] == L[i+1..]

answer(s):
    if n is even or n == 1: return NO
    m = n / 2
    return one_off(s[0..m-1], s[m..2m]) or one_off(s[m+1..2m], s[0..m])
```

`xabcabc` (`m = 3`) par: pehla half rakhne ka matlab `w = xab` aur `L = cabc`. Wo turant alag hain (`x` vs `c`); `c` delete karo aur `xab` ko `abc` se compare karo: nahi. Doosra half rakhne ka matlab `w = abc` aur `L = xabc`. Wo turant alag hain; `x` delete karo aur `abc` ko `abc` se compare karo: haan. Jawab YES.

Kharcha: har check zyaada se zyaada `m + 1` letters chalta hai, to ek string `O(n)` leti hai, aur saari strings milkar `O(n ka sum)` = lagbhag 4 · 10^5 letter comparisons.

**Galat mod 1: "theek 1" ki jagah "zyaada se zyaada 1".** Ek natural pehla program check karta hai "kya `s` pehle se `w + w` hai?" aur "kya 1 delete use `w + w` bana sakta hai?". **Lekin ye galat jawab deta hai!** Sample 1 par ye `abab` ke liye YES print karta hai, kyunki `abab` bina delete ke `ab` + `ab` hai. Statement kehta hai Arjun **hamesha** theek 1 extra stroke bajaata hai, to 1 letter jaana hi chahiye, aur 3 letters 2 barabar halves nahi bana sakte. Hamare tests me aise even squares ki poori files hain.

**Galat mod 2: hamesha pehla half rakho.** `w = s[0..m-1]` fix karna aur extra letter sirf baaki me dhoondhna natural lagta hai. Ye tab chalta hai jab extra letter baad me ho, jo saare random cases ka aadha hai. `xabcabc` par ye YES ki jagah NO print karta hai. Fix Observation 1 hai: 2 candidates hain, to dono check karo.

**Galat mod 3: dot ke saath "Yes.".** Logic theek hai, par program `Yes.` aur `No.` print karta hai, jaise sentence likh raha ho. "Any case" `Yes` ko maaf karta hai, `Yes.` ko nahi. Har line WA hai. Yahi `YES!`, `Yes, it is` ya `Y` ke saath hota hai.

> **Note:** "Any case" ye badalta hai ki letters kaise compare hote hain, ye nahi ki kaunse characters allowed hain. Word print karo, aur sirf word.

**Verdict tumhe kya batata hai.** Dot wala program test 1 par, bilkul pehle sample par, WA ke saath fail hota hai. Jab jis program ke logic par tumhe bharosa hai use test 1 par WA mile, to algorithm se pehle output format dekho: ek extra dot, galat word, ya galat case jab case free nahi. Samples pass hone ke baad kisi baad wale test par WA logic ki taraf ishaara karta hai: even `n` jaisa edge case, ya doosre half jaisa chhoota candidate.

**C++ details.** String ko `const string&` se bhejo aur uske andar indices compare karo. Loop me har candidate ke liye `s.substr(...)` mat banao: har test case me 1 ya 2 substrings theek hain, par har delete par 1 phir se brute force hai. `ios::sync_with_stdio(false)` ke baad `cin >> n >> s` se padho.

**Java details.** `s.charAt(i)` comparisons, ya ek baar `s.toCharArray()`. `BufferedReader` se padho, kyunki 1 line me 2 · 10^5 letters ho sakte hain. Jawab `StringBuilder` me banao.

**Python details.** `s[:m]` jaise slices letters copy karte hain, par har ek `O(m)` leta hai aur hum har string par kuch hi banate hain, to total `O(n ka sum)` rehta hai. 2 slices ko `==` se compare karna C me chalta hai aur tez hai.

## Code likho

Type karne se pehle statement se ek checklist:

- Kya har even `n`, aur `n = 1`, NO hai?
- Kya `w` ke dono candidates check hote hain, pehle `m` letters aur aakhri `m` letters?
- Kya `one_off` `m` letters ki string ko `m + 1` letters ki string se compare karta hai?
- Kya har jawab theek `YES` ya `NO` hai, har line me 1, line par aur kuch nahi?

Hum `YES` aur `NO` upper case me print karte hain, jaise zyaadatar statements dikhate hain. Checker lower case bhi accept karta, par words ko theek waise print karna jaise statement likhta hai, ek aisi aadat hai jo kabhi WA nahi dilaati.

[[code-tabs]]

C++ aur Java versions `one_off` ko `w` ki shuruaat, lambe hisse ki shuruaat aur `m` dete hain, to koi substring nahi banta. Python version slice karta hai, jisse code chhota rehta hai aur phir bhi linear hai. Har version me dry run ke liye dono checks chalte hain; asli solution pehle YES ke baad ruk sakta hai.

## Jaancho aur seekho

Chalo code ko sample 2 par dekhte hain: `abcxabc`, `xabcabc` aur `abcde`.

[[visual:yes-case-dry-run]]

`abcxabc` ke liye `m = 3`. Pehla half rakhne par `w = abc` aur lamba hissa `xabc` hai: pehla fark turant hai, `x` delete karne par `abc` bachta hai, to `left_ok` true hai. Doosra half rakhne par `w = abc` aur lamba hissa `abcx` hai: walk 3 letters match karta hai aur phir aakhir ka `x` delete karta hai, to `right_ok` bhi true hai. Jawab YES hai. `xabcabc` ke liye sirf doosra check kaam karta hai, jaisa humne dekha. `abcde` ke liye `m = 2`: `ab` ke saamne `cde` fail hota hai, aur `de` ke saamne `abc` fail hota hai, to jawab NO hai.

Pehle 3 samples chalao. Sample 1 "zyaada se zyaada 1" wali galti pakadta hai, aur sample 2 "pehla half rakho" ko. Phir kuch cases haath se check karo:

- `aabab` (`m = 2`): pehla half `aa` ke saamne `bab` fail hota hai, aur doosra half `ab` ke saamne `aab` 2 `a` letters me se 1 delete karne par kaam karta hai. YES.
- `abcxabd`: dono checks fail hote hain kyunki `c` aur `d` alag hain. NO.
- `aa`: even, NO. `a`: `n = 1`, NO.

Phir stress test: brute force hamare solution ke khilaaf, `a` aur `b` letters ki bahut saari chhoti strings par, jahan YES aur NO dono aksar aate hain.

```
for i in $(seq 1 300); do
  echo "$i 8 small" | python3 gen.py > t.in
  python3 brute.py < t.in > a.out
  ./ref < t.in > b.out
  cmp -s a.out b.out || { echo "differ on seed $i"; cat t.in; break; }
done
```

Yahan `cmp` exact compare karta hai, jo sahi hai: dono programs same upper case words print karte hain. Judge ka checker `cmp` se sirf case ke maamle me zyaada maaf karne wala hai.

Time ke liye sabse badi akeli string maayne rakhti hai: 199999 letters ki 1 string. Hamara C++ solution us par lagbhag 0.01 seconds leta hai, aur Python solution lagbhag 0.03 seconds, kyunki har check 1 walk plus baaki ka 1 comparison hai.

> **Note:** Agar tum expected output se alag case me print karte ho, to tumhara apna `cmp` ya `diff` fark dikhayega, chahe judge use accept kare. Samples wale case me print karo, aur tumhare local tests seedhe rehte hain.

**Time complexity:** har string par O(n), saare test cases par O(`n` ka sum).

**Space complexity:** string ke liye O(n).

Dilchasp baatein:

- **"Theek" cases hata deta hai.** "Theek 1 delete" koi kaam kiye bina har even `n` ko NO bana deta hai.
- **1 half hamesha surakshit hai.** 1 letter kahin bhi delete ho, nateeje ka 1 half `s` ke 1 sire ki seedhi copy hai. Isse `n` ki jagah 2 candidates bachte hain.
- **Pehle fark par delete karo.** "`w` `L` minus 1 letter hai" test karne ke liye pehle mismatch tak chalo aur wo letter chhod do. Barabar letters ki run kai deletes ko ek jaisa bana deti hai.

Aam galtiyan:

- Us even `n` ke liye YES dena jo pehle se `w + w` hai.
- Sirf 1 half check karna.
- `n = 1` bhoolna.
- `Yes.`, `Y`, ya poora sentence print karna.
- Har mumkin delete ke liye nayi string banana: `O(n^2)`.

Is chapter ke related problems: `many-tests-light-reset` (wahi `t` test cases sum limit ke saath) aur `impossible-gives-minus-one` (ek aur output rule: koi hal na ho to ek fixed jawab).

Interview follow-ups:

- **Agar ginna ho ki kitni positions delete ki ja sakti hain?** Har candidate `w` ke liye kaam karne wali positions pehle fark ke aas paas barabar letters ki 1 run banati hain. Dono runs gino, aur jo position dono me ho use do baar mat gino.
- **Agar delete karne wala letter print karna ho?** `one_off` se `true` ki jagah index `i` (ya `m + i`) lautao. Koi bhi sahi index chalega, to checker ko delete khud verify karna padega.
- **Agar bol 3 baar bajaana ho?** Tab `n - 1 = 3m`. Delete hua letter index `m` ya baad me hai, aur tab pehle `m` letters `w` hain, ya pehle hai, aur tab aakhri `m` letters `w` hain. To abhi bhi sirf 2 candidates hain; har ek ke liye `s` ko `w + w + w` ke saamne 1 skip ki ijaazat ke saath chalo.

**Output rules ko kaam jitna hi dhyaan se padho: "any case" letter case maaf karta hai, extra characters kabhi nahi, aur "theek 1" "zyaada se zyaada 1" nahi hai.**
