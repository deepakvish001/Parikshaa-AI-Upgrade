## Samasya

**`t` trains me se har ek ke liye decide karo ki clerk ka code `c` wagon list `s` ka theek run code hai ya nahi: barabar letters ka har run uske letter aur phir uski length se likha jaata hai, bina leading zeros ke. YES ya NO print karo; koi bhi letter case chalega.**

```
Input:
3
cccoog
c3o2g1
cccoog
c3o3g1
abc
abc

Output:
YES
NO
NO
```

`cccoog` me 3 runs hain: `ccc`, `oo` aur `g`. To sahi code `c3o2g1` hai, aur pehla jawab YES hai. Doosra code 3 oil wagons bolta hai, par train me 2 hain. Teesra code `abc` saare counts chhod deta hai. 1 wagon ka run bhi apne count ke saath likha jaata hai, isliye `abc` ka sahi code `a1b1c1` hai.

## Samasya samjho

**Statement padhna.** Ye ek practice set ka problem B2 hai, to idea chhota hai. Khatra format ki details me hai. Chalo pehle statement ko apne shabdon me likhte hain.

Train letters ki ek string `s` hai. Ek **run** padosi barabar letters ka sabse lamba block hai. "Sabse lamba" zaroori hai: `aaab` me run `aaa` hai, kabhi `aa` ke baad ek aur `a` nahi. Yard master train ko engine se end tak chalta hai. Har run ke liye wo uska letter aur phir uski length normal number ki tarah likhta hai. Clerk humein apni string `c` deti hai. Humein batana hai ki uski string **theek wahi** hai ya nahi jo yard master likhta.

Jo phrases jawab tay karte hain:

- **"sabse lambe blocks".** To sahi code me 2 padosi groups ka letter kabhi same nahi hota. `a1a2` type `a` ke 3 wagons batata hai, par yard master `a3` likhta hai. To `a1a2` NO hai.
- **"uski length decimal me, bina leading zeros ke".** 3 wagons `3` likhe jaate hain, `03` nahi aur `003` nahi. Aur length hamesha kam se kam 1 hoti hai, isliye `b0` jaisa group sahi code me kabhi nahi aata.
- **"12 coal wagons `c12` likhe jaate hain".** Length me kai digits ho sakte hain. 101 wagons `c101` hain, count ke liye 3 characters.
- **"theek".** "Wahi wagons batata hai" nahi. `a03`, `a1a2` aur `a3b0` teeno dheele padhne par train `aaa` batate hain. Inme se koi bhi sahi code nahi.
- **"`|s|` ka sum zyaada se zyaada 2 · 10^5 hai, aur `|c|` ka bhi".** 1 file me bahut trains, par total letters kam. Har string par 1 pass hum afford kar sakte hain.

Ab output ke sawaal. Hum `t` lines print karte hain, har line me 1 word: YES ya NO, kisi bhi letter case me, jaise reading chapter ke problem `yes-in-any-case` me. Checker upper aur lower case dekhe bina words compare karta hai. Wo dot ya extra word maaf nahi karta.

`c` kaisa dikh sakta hai? Lowercase letters aur digits ki koi bhi string. Wo digit se shuru ho sakti hai (`1z`), letter par khatam ho sakti hai (`z5z`), usme 25 digits ka count ho sakta hai, ya sirf digits ho sakte hain (`12`). Statement ye promise nahi karta ki `c` "lagbhag sahi" hai. Hamara method in sab par bina crash hue NO dena chahiye.

> **Note:** Jab statement kahe "check karo ki X theek Z ka Y hai", ruko aur poochho: Z ke kitne Y ho sakte hain? Agar jawab 1 hai, to poori problem hai "Y banao aur compare karo". Format ke rules ab aise rules nahi rehte jinhe ek ek karke check karna pade.

## Hal tak pahuncho

> **Note:** Set B, problem B2. Suggested time: 10 minute. Agar wo time khatam hone par bhi atke ho, to aage badho aur set ke baad lauto; hints sirf upsolve karte waqt padho.

Hum haath se chhote examples se shuru karte hain. Har 1 example 1 trap dikhane ke liye chuna gaya hai.

**Example 1:** `s = aaaaaaaaaaaa` (12 wagons), `c = a12` → YES.

**Kyun ye example?** Sirf isi tarah ke example me count ke 2 digits hote hain. Teeno 3 samples 1 se 8 tak ke counts use karte hain, to jo program count ko 1 character me likhta hai wo sab pass kar leta hai. Yahan sahi code letter `a` hai, phir 2 characters `1` aur `2`. Code me 3 characters hain, 2 nahi.

**Example 2:** `s = aaa`, aur 3 codes: `a1a2`, `a03`, `a3b0`. Teeno 3 → NO.

**Kyun ye example?** In me se har code, dheele padhne par, theek `aaa` wapas deta hai. `a1a2` deta hai `a` + `aa`. `a03` 3 wagons deta hai, kyunki `03` number 3 hai. `a3b0` deta hai `aaa` aur phir type `b` ke 0 wagons. Jo program "code padho aur wagons likh do" karta hai, wo teeno 3 ko YES bolta hai. Par yard master sirf `a3` likhta hai, to teeno 3 NO hain.

**Example 3:** `s = abba`, `c = a1b2a1` → YES.

**Kyun ye example?** Letter `a` 2 groups me aata hai. Ye allowed hai, kyunki 2 groups padosi nahi hain: unke beech `bb` hai. Rule hai "padosi groups ke letters alag", na ki "har letter 1 baar aaye". Jo program `c` me kahin bhi repeat letter reject karta hai, wo isme galat hota hai.

Code se pehle edge cases:

- Length 1 ka run: phir bhi count ke saath likha jaata hai, `b1`.
- Length 9, 10, 99, 100 ke runs: jahan digits ki ginti badalti hai.
- Leading zero wala count: `a03`, `b01`.
- Count 0 wala group: `b0`, `c` me kahin bhi.
- 2 groups me toota run: `a1a2`, `a2a1`.
- Missing count wala code: `abc`, `z5z`. Digit se shuru hone wala code: `1z`. Sirf digits: `12`.
- Bahut saare digits wala count: `c99999999999999999999`. Isse program crash nahi hona chahiye.

### Brute force

Zyaadatar logon ka pehla idea: `c` padho, check karo ki wo format follow karta hai, aur dekho ki wo `s` ko batata hai ya nahi.

```
read c group by group:
    a group is 1 letter, then 1 or more digits
    the digits must not start with 0
    the letter must differ from the letter of the group before
    the number must match the length of the next run of s
answer YES if every group passed and all of s was used
```

Ye sahi hai jab chaaron 4 rules maujood hon. Hamara `brute.py` theek yahi karta hai: "ek letter, phir 1 se upar ka number bina leading zero" ke liye regular expression, padosi letters ka check, aur aakhri comparison. Ye `O(|s| + |c|)` me chalta hai, to slow bhi nahi hai.

Problem speed nahi hai. Problem ye hai ki isme 4 alag rules hain, aur har bhoola hua rule ek WA hai. Live contest me, timer chalte hue, tum 3 likhoge aur 4th bhool jaoge. Ye rahe realistic versions.

**Galat mod 1: code expand karo aur compare karo.** Har group ko "letter, phir digits" padho, utne letters likho, aur result ko `s` se compare karo. Ye har sample pass karta hai. **Lekin ye galat jawab deta hai!** `aaa` aur `a1a2` par ye `a` + `aa` = `aaa` likhta hai aur YES print karta hai. `a03` aur `a3b0` par bhi yahi. Program sawaal "kya ye wagons match karte hain?" ka jawab deta hai, jabki statement poochhta hai "kya ye sahi code hai?". Ye alag sawaal hain.

**Galat mod 2: leading zeros chhod kar sab check karo.** Ek dhyaan rakhne wala contestant "padosi letters alag" aur "count 0 nahi" jod deta hai. Phir count C++ me `stoll` se ya Java me `Long.parseLong` se padha jaata hai. Dono `03` ko bina kuch kahe 3 padh lete hain. `aaa` ke liye `a03` ko YES milta hai.

**Galat mod 3: count padhte waqt overflow.** Agar tum har count ko `long long` me parse karte ho, to 25 nines ka count overflow hota hai. Java me `Long.parseLong` exception phenkta hai, jo runtime error hai. C++ me `stoll` bhi throw karta hai, aur seedha `x = x * 10 + d` loop ghoom kar kisi random number par pahunch jaata hai. Tumhe haath se jodna padta hai "agar count me bahut digits hain, NO bolo".

To brute force sahi hai, par ye baaroodi surangon ka maidan hai. Kya chaaron 4 rules bina likhe check karne ka koi tareeka hai?

### Optimal

**Observation: sahi code unique hai.** `s` ke runs fixed hain: har run sabse lamba block hai, isliye `s` ko runs me kaatne ka sirf 1 tareeka hai. Har run ka letter fixed hai, aur uski length 1 fixed number hai. 1 se upar ke number ka bina leading zeros wala decimal roop theek 1 hota hai. To poora code 1 fixed string hai. Chalo ise `code(s)` kehte hain.

Check ke liye `aabbba` lo. Run sabse lamba block hona chahiye, to pehla run 1 `a` ke baad nahi ruk sakta: agla letter bhi `a` hai. Wo index 1 ke aage bhi nahi ja sakta: index 2 par `b` hai. To pehla run `aa` hai, agla `bbb`, aakhri `a`, aur code `a2b3a1` hai. Kisi bhi point par koi choice nahi thi. Yahan "unique" ka yahi matlab hai, aur method ke kaam karne ki poori wajah yahi hai.

Phir jawab bas itna hai:

```
answer YES  if and only if  c == code(s)
```

Ye har rule free me kaise check karta hai? Dekho har kharab code `code(s)` ke saamne kya karta hai:

- Toota run, jaise `a1a2`: `code(s)` me kabhi 2 padosi groups ka same letter nahi hota, to `a1a2` usse alag hai.
- Leading zero, jaise `a03`: `code(s)` `3` likhta hai, to `a03` `a` ke baad wale character par alag hai.
- Count 0 wala group: `code(s)` kabhi 0 count nahi likhta, kyunki har run me kam se kam 1 wagon hai.
- Missing count, letter se pehle count, beech me bhatka digit: `code(s)` kabhi aisa nahi dikhta.
- Bahut bada count: hum `c` ko kabhi number me nahi badalte. Hum sirf characters compare karte hain, to kuch overflow nahi ho sakta.

`code(s)` banana `s` par 1 walk hai:

```
code = ""
i = 0
while i < n:
    j = i
    while j < n and s[j] == s[i]: j += 1     # s[i..j-1] is 1 run
    code += s[i] + to_string(j - i)
    i = j
answer = (code == c)
```

Andar ka loop `j` ko aage badhata hai, aur bahar ka loop `i` ko `j` par kooda deta hai. To `s` ka har index 1 baar visit hota hai: `O(|s|)`. Comparison zyaada se zyaada `O(|c|)` hai. Saari trains par ye `O(sum of |s| + sum of |c|)` hai, lagbhag 4 · 10^5 steps.

Chalo samples par chalate hain.

- `cccoog`: runs `ccc` (3), `oo` (2), `g` (1). `code = c3o2g1`. `c3o2g1` ke barabar: YES. `c3o3g1` ke barabar nahi: NO.
- `abc`: runs `a`, `b`, `c`, har ek length 1 ka. `code = a1b1c1`, jo `abc` nahi hai: NO.
- `abba`: runs `a`, `bb`, `a`. `code = a1b2a1`: sample 3 me clerk ke code ke barabar, to YES. `a1b2a` 1 character chhota hai: NO.

Ab is method ke andar bhi 1 cheez galat ho sakti hai: **length likhna.**

**C++ details.** `code += to_string(j - i);` likho. Lalchane wala chhota roop `code += char('0' + (j - i));` sirf length 1 se 9 tak sahi digit deta hai. 10 par wo `:` deta hai, 12 par `<`. Har sample phir bhi pass hota hai, kyunki kisi sample me 8 se lamba run nahi hai. Yahi wo galat solution hai jo saare samples pass karta hai, aur lambe run wale pehle hidden test par fail hota hai. Input `ios::sync_with_stdio(false)` ke baad `cin >> s >> c` se padho.

**Java details.** `StringBuilder.append(int)` poora number likhta hai, to `code.append(s.charAt(i)).append(j - i)` sahi hai. `append(char)` aur `append(int)` me dhyaan rakho: `append((char) ('0' + len))` wahi 1-character bug hai jo C++ me tha. `code.toString().equals(c)` se compare karo, `==` se kabhi nahi, jo 2 object references compare karta hai aur alag se bani 2 barabar strings ke liye false deta hai.

**Python details.** `str(j - i)` poora number likhta hai. Parts ki list banana aur ek baar `"".join(parts)` call karna linear hai. Loop me `+=` se strings jodna CPython me aam taur par theek hai, par list surakshit aadat hai.

> **Note:** "Unique jawab banao aur compare karo" ek aisa tool hai jo tum phir use karoge. Sorted order check karna, fraction ka canonical roop, `hh:mm` me likha time: jab sahi roop unique ho, rules ek ek karke check karne ke bajaye usse compare karo.

## Code likho

Type karne se pehle statement se ek checklist:

- Kya har run ko, 1 wagon wale run ko bhi, uska letter aur count milta hai?
- Kya count apne saare digits ke saath likha gaya hai (`to_string`, `append(int)`, `str`)?
- Kya comparison poori strings ke beech hai, aur `c` se kuch bhi number ki tarah nahi padha gaya?
- Kya har jawab theek `YES` ya `NO` hai, har line me 1, line par aur kuch nahi?

[[code-tabs]]

C version har count ko `sprintf` se `2 · |s|` characters ke buffer me likhta hai: length `k` ka run 1 letter aur zyaada se zyaada `k` digits leta hai, to code train se dugne se lamba kabhi nahi hota. JavaScript version parts ko array me rakhta hai aur ek baar join karta hai. Har version me `s` ka code har train ke liye naye sire se banta hai, to test cases ke beech kuch reset nahi karna padta.

## Jaancho aur seekho

Chalo Python code ko sample 1 par dekhte hain: `cccoog` 2 alag codes ke saath, phir `abc`.

[[visual:wagon-code-dry-run]]

Pehli train ke liye walk `ccc` ko index 0 se 2 tak paata hai, phir `oo` ko 3 se 4 tak, phir `g` ko index 5 par. Parts `c3`, `o2` aur `g1` hain, aur bana hua code `c3o2g1` clerk ke code ke barabar hai: YES. Doosri train wahi list hai, to wahi parts bante hain, par clerk ne `c3o3g1` likha: NO. `abc` ke liye har run length 1 ka hai, code `a1b1c1` hai, aur clerk ne `abc` likha: NO.

Pehle 3 samples chalao. Phir traps par nishana lagaate kuch haath ke tests:

- `aaaaaaaaaaaa` aur `a12`: YES. 1-character-count bug NO bolta hai.
- `aaa` aur `a1a2`, `a03`, `a3b0`: sab NO. "Expand karo aur compare karo" wala idea teeno 3 ko YES bolta hai.
- `abc` aur `a1b1c99999999999999999999`: NO, aur koi crash nahi.

Phir stress test: letters `a` aur `b` wali bahut saari chhoti trains par brute force vs hamara solution, jahan generator sahi code banata hai aur phir kabhi kabhi use 1 tareeke se todta hai: run todta hai, leading zero jodta hai, 0 group jodta hai, count ya letter badalta hai, count hata deta hai, ya order ulta karta hai.

```
for i in $(seq 1 300); do
  echo "$i 30 small" | python3 gen.py > t.in
  python3 brute.py < t.in > a.out
  ./ref < t.in > b.out
  cmp -s a.out b.out || { echo "differ on seed $i"; cat t.in; break; }
done
```

Dono programs har seed par agree karte hain, aur YES aur NO dono aksar aate hain. Ye zaroori hai: jis stress test me har jawab NO ho, wo kuch saabit nahi karta.

**Contest me apne tests jaldi banana.** Is problem ke traps pakadne ke liye generator ki zaroorat nahi. Submit karne se pehle haath se 4 lines type karo: 12 letters ka run apne sahi code ke saath, `aaa` ke saath `a1a2`, `aaa` ke saath `a03`, aur `aaa` ke saath `a3b0`. Expected jawab YES, NO, NO aur NO hain. Isme 1 minute lagta hai, aur ye is problem ke teeno 3 galat solutions pakad leta hai. Achhi aadat: statement ke har rule ke liye 1 test likho jo sirf wahi rule tode.

Time ke liye, sabse bura case 2 · 10^5 characters ka code hai: jaise 10^5 alternating wagons ki 1 train, jahan har run length 1 ka hai aur code train se dugna lamba hai. Hamara C++ solution isme lagbhag 0.01 seconds leta hai, aur Python solution lagbhag 0.1 seconds.

**Time complexity:** O(|s| + |c|) har train, saari trains par O(sum of `|s|` + sum of `|c|`).

**Space complexity:** O(|s|) bane hue code ke liye.

Dilchasp baatein:

- **Unique roop matlab 1 comparison.** Agar sahi output unique hai, use banao aur compare karo. Format ke saare rules ek saath check ho jaate hain.
- **Input text ko number me mat badlo jab numbers ki zaroorat na ho.** `c` ko numbers ki tarah padhna leading zeros, overflow aur exceptions laata hai. Characters compare karna inme se kuch nahi laata.
- **Chhote counts wale samples digit bug chhupa lete hain.** Jab count 10 tak pahunch sakta hai, 10 khud test karo.

Aam galtiyan:

- Count ko `'0' + len` ki tarah likhna: 9 tak sahi, 10 se galat.
- `c` expand karke wagons compare karna: `a1a2`, `a03` aur `a3b0` accept karta hai.
- Counts ko `stoll` ya `Long.parseLong` se parse karna: leading zeros accept karta hai, aur 25 digits ke count par crash hota hai.
- Java strings ko `==` se compare karna.
- Length 1 ke run ka count bhoolna.

Is set ke related problems: `odd-even-stairs` (problem B1) aur `one-change-distinct` (problem B3), set ka agla problem.

Interview follow-ups:

- **Agar length 1 ka run sirf letter se likha jaaye, jaise `bo2k2e2per`?** Code phir bhi unique hai, to wahi method kaam karta hai: us rule se banao aur compare karo.
- **Agar humein ye bhi print karna ho ki `c` pehli baar kis position par galat hota hai?** `code(s)` aur `c` ko saath saath chalo aur pehla index print karo jahan wo alag hain, ya chhoti length agar 1 doosre ka prefix hai.
- **Agar `s` na diya ho, sirf `c`, aur batana ho ki `c` kisi train ka sahi code hai ya nahi?** Tab banane ko kuch nahi. Humein chaaron 4 rules seedhe check karne padenge, aur upar wala brute force hi solution ban jaata hai.
- **Agar `c` me leading zeros chal sakte hain, aur sirf wagons maayne rakhte hain?** Tab statement dheela sawaal poochhta hai, aur "expand karo aur compare karo" wala idea sahi ban jaata hai, bas wo koi bhi wagon likhne se pehle bahut bada count reject kare.

Live contest me is problem ka penalty trap: 1-character count. Har sample me counts 8 tak hain, to program samples par green hota hai aur pretest 2 par WA leta hai. Submit karne se pehle 10 ya zyaada ke run wala 1 test type karo.

**Jab sahi jawab unique ho, use banao aur compare karo: comparison ko format ka har rule tumhare liye check karne do.**
