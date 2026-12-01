## Samasya

**Ek savings passbook ko `q` commands se chalao: `DEPOSIT x`, `WITHDRAW x` (pehle 3 successful withdrawals ke baad fee ke saath, aur balance kam ho to rejected), `INTEREST r` (neeche round karke poore paise tak) aur `PRINT`. Har command 1 line print karta hai, paisa rupees aur paise ke 2 digits me dikhta hai.**

```
Input:
7
DEPOSIT 5000
WITHDRAW 9000
WITHDRAW 1000
WITHDRAW 1000
WITHDRAW 1000
WITHDRAW 1000
PRINT

Output:
50.00
REJECTED
40.00
30.00
20.00
REJECTED
20.00 0.00 0.00
```

Pehla withdrawal balance se zyaada maangta hai aur rejected hota hai. Agle 3 free hain. 4th ki keemat 1000 paise plus 1500 ki fee hoti, par balance sirf 2000 hai, to wo bhi rejected hai.

## Samasya samjho

Passbook ek perfect simulation problem hai: koi clever idea nahi, sirf rules. Har command kuch numbers badalta hai aur 1 line print karta hai. Poori skill hai rules ko checklist me badalna, sahi state rakhna, aur paise ka hisaab bilkul sahi rakhna.

Apne shabdon me: Meena ka Nagpur ke post office me savings account hai. Clerk har action uski passbook me likhta hai. Input ki saari amounts **paise** me hain (100 paise = 1 rupee). Balance 0 se shuru hota hai.

**Statement se checklist.**

1. `DEPOSIT x`: balance me `x` jodo. Naya balance print karo.
2. `WITHDRAW x`: agar ab tak 3 se kam withdrawals **successful** hue hain to fee 0 hai, warna 1500 paise.
3. Agar balance kam se kam `x + fee` hai, to balance se `x + fee` lo, 1 aur successful withdrawal gino, fee ko fee total me jodo, aur naya balance print karo.
4. Warna `REJECTED` print karo. Kuch nahi badalta: na fee, na ginti, balance wahi.
5. `INTEREST r`: interest `balance · r / 10000` hai, poore paise tak **neeche round** kiya hua. Use balance me aur interest total me jodo, aur interest print karo.
6. `PRINT`: balance, interest total aur fee total print karo.
7. Har amount rupees, ek dot, aur theek 2 digits paise ke roop me print hoti hai: 5 paise `0.05` hai, 1050 paise `10.50` hai.

Rules 2, 3 aur 4 milkar fee rule hain, aur unme 2 jaal chhupe hain. Fee check ka hissa hai (`x + fee`, sirf `x` nahi). Aur rejected withdrawal nahi ginta: wo ek free withdrawal khatam nahi karta.

Rule 5 me shabd "neeche round" hai, aur wahi tay karta hai ki hum kaunsa type use karein. Iske baare me neeche aur. Pehle dekho ek chhote case par iska matlab kya hai: 99 paise `r = 1000` par `99 · 1000 / 10000 = 9.9` paise hai. Neeche round karke 9 paise. Nearest tak round karte to 10 hota. Statement ne neeche chuna, to nearest tak round karne wala program is chhote case par galat hai.

Ab limits.

- `q` 2·10^4 commands tak hai.
- Har amount `x` 1 se 10^9 paise tak hai (1 crore rupees tak), aur har rate `r` 1 se 1000 tak (yaani 10% tak).
- Balance aur interest total zyaada se zyaada 10^15 paise rehte hain. Ye 2147483647 se bahut aage hai, to unhe 64-bit integer chahiye.
- `balance · r` `10^15 · 1000 = 10^18` tak ja sakta hai. Ye signed 64-bit integer me phir bhi aata hai (lagbhag 9.2·10^18 tak), par 2^53 se aage hai, to `double` ise exact nahi rakh sakta.

> **Note:** Program me paisa lagbhag hamesha sabse chhoti unit ka poora number hona chahiye: paise, cents. Tab jodna aur ghatana exact hai, aur sirf wahi rounding hoti hai jo statement maangta hai.

## Hal tak pahuncho

Chalo har sample ko haath se chalate hain, checklist khol kar.

**Example 1:** upar wala sample.

**Kyun ye example?** Ye fee rule ko dono taraf se test karta hai. Pehle ek rejected withdrawal aata hai jo free wala khatam nahi karna chahiye. Phir 3 free withdrawals successful hote hain. Phir 4th sirf fee ki wajah se fail hota hai: akela 1000 2000 me aa jaata, par `1000 + 1500 = 2500` nahi aata.

```
DEPOSIT 5000    bal 5000                       -> 50.00
WITHDRAW 9000   fee 0, need 9000 > 5000        -> REJECTED (done stays 0)
WITHDRAW 1000   fee 0, need 1000, bal 4000      -> 40.00 (done 1)
WITHDRAW 1000   fee 0, bal 3000                 -> 30.00 (done 2)
WITHDRAW 1000   fee 0, bal 2000                 -> 20.00 (done 3)
WITHDRAW 1000   fee 1500, need 2500 > 2000      -> REJECTED
PRINT                                           -> 20.00 0.00 0.00
```

Jo program pehle, rejected withdrawal ko "use hua" ginta hai, wo fee 1 withdrawal pehle lagata hai. Wo line 5 par `20.00` ki jagah `5.00` print karta hai.

**Example 2:**

```
DEPOSIT 100000   -> 1000.00
INTEREST 45      -> 4.50     (100000 · 45 / 10000 = 450 paise)
WITHDRAW 30000   -> 704.50
WITHDRAW 50000   -> 204.50
WITHDRAW 100     -> 203.50
WITHDRAW 20000   -> REJECTED (fee 1500: needs 21500, has 20350)
WITHDRAW 18850   -> 0.00     (needs exactly 20350)
DEPOSIT 5        -> 0.05
PRINT            -> 0.05 4.50 15.00
```

**Kyun ye example?** Isme interest theek poore paise me hai, ek withdrawal account ko theek 0 tak khaali karta hai (check `≥` hai, `>` nahi), aur ek chhota deposit jise paise me leading zero chahiye: `0.05`, `0.5` nahi.

**Example 3:** 10^9 paise ke 3 deposits, phir `INTEREST 1000`, phir `WITHDRAW 7` aur `PRINT`.

**Kyun ye example?** 3 deposits ke baad balance 3·10^9 paise hai, jo 32-bit `int` me nahi aata. 10% par interest 3·10^8 paise hai. Aakhri line `32999999.93 3000000.00 0.00` hai.

Chalo ye numbers check karte hain. Interest ke baad balance `3·10^9 + 3·10^8 = 3300000000` paise hai. `WITHDRAW 7` 1st withdrawal hai, to free hai: balance 3299999993 paise ho jaata hai. Rupees me ye 32999999 rupees aur 93 paise hai, yaani `32999999.93`. Interest total 300000000 paise hai, `3000000.00`, aur koi fee nahi di gayi. Balance 2147483647 se bahut aage hai, to `int` use nahi rakh sakta.

**State.** 4 numbers kaafi hain:

- `bal`: balance, paise me.
- `done`: kitne withdrawals successful hue.
- `fees`: kul di gayi fees, paise me.
- `earned`: kul jama hua interest, paise me.

### Brute force

Sabse "insaani" tareeka paisa rupees me rakhna hai, decimal numbers ki tarah, jaise passbook dikhati hai: 1000.00, 4.50, 15.00. Ise sahi banane ke liye numbers exact decimals hone chahiye, `double` nahi. Python ka `Decimal` type ye kar sakta hai: `Decimal("1000.00") * Decimal("0.0045")` bilkul `4.5000` hai, aur `quantize(Decimal("0.01"), rounding=ROUND_FLOOR)` use poore paise tak neeche round karta hai.

```
balance = Decimal(0)
DEPOSIT x:  balance += x / 100
INTEREST r: gain = floor_to_paise(balance * r / 10000)
...
```

Ye saaf taur par sahi hai aur statement se milana aasaan hai. Yahi hamara stress-test checker bhi hai. Par zyaadatar languages me exact decimal type built in nahi hai (C++ me koi nahi), ye slow hai, aur har line me galti se `Decimal` ko normal `double` ke saath milane ka mauka hai.

### Optimal

Har amount ko 64-bit integer me paise ke poore number ki tarah rakho. Tab:

- Deposits, withdrawals aur fees saade integer jod aur ghataav hain: hamesha exact.
- Interest integer division ke saath `bal * r / 10000` hai. Jo balance negative nahi, uske liye integer division **hi** neeche round karna hai. Ye bilkul rule 5 hai, kahin bhi floating point ke bina.
- Printing hi ek jagah hai jahan rupees dikhte hain: `bal / 100`, ek dot, aur 2 digits ke saath `bal % 100`.

Printing ko saaf naam wale chhote helper me likho, kyunki wo 4 jagah use hota hai:

```
rupees(p) = str(p / 100) + "." + 2-digit str(p % 100)
```

Aur fee rule checklist jaisa padhta hai:

```
fee = 0 if done < 3 else 1500
if bal >= x + fee:
    bal -= x + fee; done += 1; fees += fee; print rupees(bal)
else:
    print "REJECTED"
```

Dhyaan do ki `done += 1` aur `fees += fee` success wali branch ke **andar** hain. Ye code ki shakal me rule 4 hai: rejected withdrawal kuch nahi chhoota.

Yahan integer division neeche round karne jaisa kyun hai? Poore numbers `a ≥ 0` aur `b > 0` ke liye C++ aur Java me `a / b` fraction gira kar poora hissa rakhta hai, aur jo number negative nahi, uske liye fraction girana bilkul neeche round karna hai. Balance aur rate kabhi negative nahi, to `bal * r` bhi negative nahi. Aur product fit hota hai: zyaada se zyaada `10^15 · 1000 = 10^18`, lagbhag 9.2·10^18 ki 64-bit limit se neeche. To integer arithmetic ki 1 line har allowed input ke liye rule 5 bilkul sahi karti hai.

**Commands padhna.** Har line ek shabd se shuru hoti hai, aur 4 me se 3 shabdon ke baad ek number hai. `PRINT` ke baad koi number nahi. C++ me shabd `cin >> cmd` se padho, aur number sirf un branches ke andar padho jinhe chahiye. Java me line ko `StringTokenizer` se todo aur doosra token tabhi lo jab command me ho. Jo program shabd ke baad hamesha number padhta hai, wo `PRINT` ke baad agla command shabd nigal leta hai aur wahan se galat chalta hai.

Har command O(1) hai, to poori passbook O(q) hai.

**Galat mod 1: interest `double` se nikaalna.** Ye natural lagta hai: `interest = floor(balance * (r / 10000.0))`. **Lekin ye galat jawab deta hai!** Example 2 me `45 / 10000.0` binary me bilkul 0.0045 nahi hai. Ye 0.00449999999999999966... hai, thoda sa kam. To `100000 · 0.0045` 449.99999999999994 aata hai, aur neeche round karne par 449 paise. Program `4.50` ki jagah `4.49` print karta hai, aur baad ka har balance 1 paisa kam hai. Ye galti theek tab hoti hai jab asli interest poore paise me ho, jo round balances ke saath aam hai. Integers ke saath `100000 · 45 / 10000 = 450` bilkul exact.

`double` ke saath ek doosri problem bhi hai. 10^15 ke paas balance aur `r = 1000` ke liye product 10^18 ke paas hai, aur `double` me sirf lagbhag 16 exact digits hote hain. Division wali baat ke bina bhi aakhri paise gaayab hain.

**Galat mod 2: rejected withdrawals ginna.** Agar `done++` balance check se pehle likha hai, to rejected withdrawal ek free wala khatam kar deta hai. Example 1 me pehla withdrawal rejected hai, to ye program 3rd successful withdrawal se fee lagata hai aur jahan jawab `20.00` hai wahan `5.00` print karta hai. Statement kehta hai pehle 3 **successful** withdrawals free hain. Padho ki har counter kahan badhta hai.

**Galat mod 3: balance `int` me rakhna.** Har amount `int` me aati hai, to `int bal` safe lagta hai. Example 3 me 3rd deposit 3·10^9 banata hai, jo negative number par wrap hota hai: Java version `-12949672.96` print karta hai. Balance aur dono totals ke liye C++ me `long long` aur Java me `long` use karo.

**Galat mod 4: sirf `bal >= x` check karna.** Tab Example 1 ka 4th withdrawal account me 2000 paise ke saath successful ho jaata hai aur balance -500 par chhodta hai. Passbook kabhi 0 se neeche nahi jaati. Fee bhi us cheez ka hissa hai jo fit honi chahiye.

**Galat mod 5: paise bina leading zero ke print karna.** `0.5` aur `0.05` alag amounts hain. Paise ko theek 2 digits me format karo: C me `%02lld`, C++ aur Java me padded string, Python me `:02d`.

> **Note:** Apni state ke har counter aur total ke liye poochho: "ye kis branch me badalta hai?" Agar jawab hai "check se pehle", to aksar wo bug hai.

**C++.** `long long bal, fees, earned` aur `int done`. Command shabd `cin >> cmd` se padho aur `==` se compare karo. `rupees` helper string banata hai: `to_string(p / 100) + "." + (p % 100 < 10 ? "0" : "") + to_string(p % 100)`. Saari lines 1 `string` me jama karo aur ek baar print karo.

**Java.** Paise ke liye `long`, `cmd.equals("DEPOSIT")` (`==` nahi, jo references compare karta hai), aur ek static helper `static String rupees(long p)`. Lines `BufferedReader` se padho aur `StringBuilder` se ek baar print karo.

**Python aur JavaScript.** Python integers kabhi overflow nahi hote, aur `//` neeche round karta hai. JavaScript me `balance · r` 10^18 tak jaata hai, 2^53 se aage, to `number` paise kho deta: saare paise ke liye `BigInt` use karo, aur paise ke liye `padStart(2, "0")`.

## Code likho

Type karne se pehle plan ko checklist se milao:

- Kya har amount paise ka 64-bit poora number hai?
- Kya fee `done` se tay hoti hai, **successful** withdrawals ki ginti se?
- Kya check `bal >= x + fee` hai?
- Kya `done` aur `fees` sirf success par badalte hain?
- Kya interest integers me `bal * r / 10000` hai, `bal` aur `earned` dono me joda hua?
- Kya `INTEREST` interest print karta hai, balance nahi?
- Kya har amount theek 2 digits paise ke saath print hoti hai?

[[code-tabs]]

Saare 3 versions commands par 1 loop hain jisme 4 branches hain, har command shabd ki 1. C++ aur Java versions me upar `rupees` helper hai, aur har branch output me 1 line jod kar khatam hoti hai. Python version wahi hai, `rupees` ke andar `f"{p // 100}.{p % 100:02d}"` ke saath.

## Jaancho aur seekho

Chalo code ko doosra sample chalate dekhte hain, jisme interest hai.

[[visual:passbook-dry-run]]

Deposit balance ko 100000 paise banata hai. `r = 45` par interest theek 450 paise hai. 3 free withdrawals balance ko 20350 par laate hain. Agle withdrawal ko 20000 plus fee 1500 chahiye, jo 20350 se zyaada hai, to wo rejected hai. Uske baad wale ko theek 20350 chahiye aur wo account khaali kar deta hai. 5 paise ka deposit aur ek `PRINT` passbook khatam karte hain.

**Corner cases**, har ek ke saath code kya karta hai:

- 0 balance par `INTEREST`: interest `0.00` hai.
- Chhota balance: 99 paise `r = 1000` par `99 · 1000 / 10000 = 9.9` deta hai, neeche round karke 9 paise, print `0.09`.
- Withdrawal jo theek 0 chhodta hai: allowed, kyunki check `≥` hai.
- Withdrawal jo fee ke baad -1 paisa chhodta: rejected.
- Bilkul pehla command `WITHDRAW`: rejected, aur wo free withdrawal khatam nahi karta.
- Kuch kiye bina `PRINT`: `0.00 0.00 0.00`.
- Lagaataar kai `INTEREST` commands: har ek pichhle ke baad wala balance use karta hai, to interest par interest milta hai.
- 2147483647 paise se aage ke balances: 64-bit integers.

Phir `Decimal` brute force ke against stress test:

```
for i in $(seq 1 300); do
  echo "$i 40 small" | python3 gen.py > t.in
  python3 brute.py < t.in > a.out
  python3 reference.py < t.in > b.out
  cmp -s a.out b.out || { echo "differ on seed $i"; cat t.in; break; }
done
```

`small` mode amounts ko 5000 paise se neeche rakhta hai aur kai withdrawals ko "balance minus fee", thoda plus ya minus, par nishana banata hai, to rejections aur fee rule baar-baar aate hain. Hamara reference saare 300 par match hua. Rejected withdrawals ginne wala version pehle hi seed par fail hua. `double` version lekin saare 300 me pass hua: wo sirf tab fail hota hai jab asli interest poore paise me ho, aur random balances aisa lagbhag kabhi nahi dete. Isliye generator me ek mode `exact` hai jo har `INTEREST` se pehle balance ko 10000 paise ke multiple tak round karta hai. 40 commands ke saath wahan `double` version pehle 20 seeds me se 14 par fail hua.

> **Note:** Floating point galtiyan random data par chhupti hain aur "achhe" numbers par dikhti hain. Paise wala code test karte waqt round amounts aur aise rates daalo jinka exact jawab poora number ho.

**Time complexity:** O(q). Har command kuch integer operations aur 1 output line hai.

**Space complexity:** output text ke liye O(q), state ke liye O(1).

Dilchasp baatein:

- **State khud ko check karti hai.** Kisi bhi pal, balance barabar hai saare deposits, minus saare successful withdrawals, minus fees, plus interest. Agar test par ye 4 totals print karo aur wo match na hon, to kisi branch ne aisa number badla jise use chhoona nahi tha.
- **Integer division neeche round karna hai**, un amounts ke liye jo negative nahi. Statement ka rounding rule integers me muft hai.
- **Rejected commands bhi print hote hain.** "Har command output deta hai" ka matlab output me theek `q` lines hain, ek aasaan ginti check karne ke liye.
- **Fee rule ek chhoti state machine hai.** `done` 0 se 3 tak jaata hai aur phir fee hamesha ke liye chalu ho jaati hai. Ise `fee = 0 if done < 3 else 1500` likhna switch ko dikhata hai.

Humne kaise test kiya:

- `Decimal` brute force ne saare chhote tests check kiye.
- "Balance minus fee" plus ya minus 1 par nishane wale tests galat fee check pakadte hain.
- Pehle 3 withdrawals me rejections wale tests rejected ginna pakadte hain.
- Round balances wale tests `double` interest pakadte hain.
- 10^9 ke paas deposits aur 10% interest wale tests `int` balances pakadte hain.

Aam galtiyan:

- Paise ya interest ke liye `double`.
- Balance ke liye `int`.
- Rejected withdrawals ko ginna ya unpar fee lagana.
- Fee ke bina `bal >= x` check karna.
- `0.05` ki jagah `0.5` print karna.
- Java me command shabdon ko `==` se compare karna.

Is chapter ke related problems: `parking-gate-log` (events ka log, har event ke rules ke saath) aur `cursor-editor-commands` (commands jo har ek chhoti state badalte hain).

Interview follow-ups:

- **Agar interest neeche ki jagah nearest paise tak round karna ho to?** Integers me: `(bal * r + 5000) / 10000`. Divide se pehle divisor ka aadha jodna half ko upar round karta hai.
- **Agar free withdrawals har mahine reset hon, `MONTH` commands ke saath, to?** Ek `MONTH` branch jodo jo `done = 0` kare. Fee rule nahi badalta.
- **Agar input amounts rupees me deta, jaise `12.50`, to?** Unhe `double` ki tarah mat padho. Text padho, dot par todo, aur paise `rupees · 100 + paise` ki tarah banao, dot ke baad ek digit ho to pad karke (`12.5` matlab 1250 paise). Baaki program nahi badalta.
- **Agar balance negative ho sake (overdraft) to?** Tab C++ aur Java me integer division negative product ke liye 0 ki taraf round karta hai, neeche nahi. Tumhe floor division helper chahiye hoga, wahi issue jo doosre problems me negative `%` ke saath hai.

**Revision card:** paisa 64-bit poore paise me; `fee = 0 if done < 3 else 1500`; withdraw sirf tab jab `bal >= x + fee`, aur `done` aur `fees` sirf tabhi badlo; interest integers me `bal * r / 10000`; `p / 100`, ek dot, aur `p % 100` ke 2 digits print karo.

**Paise ko 64-bit integers me poore paise ki tarah rakho, taaki sirf wahi rounding ho jo statement maangta hai.**
