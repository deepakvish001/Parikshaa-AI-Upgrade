## Samasya

**Udhaar wali copy ki `n` daily entries di hain. Har din ke baad ka balance print karo, aur phir sabse ooncha balance us pehle din ke saath jab wo pahuncha.**

```
Input:
6
300 -120 450 -630 630 -200

Output:
300
180
630
0
630
430
630 3
```

Balance 0 se shuru hota hai. Day 1 ke baad wo 300 hai, phir 300 - 120 = 180, phir 180 + 450 = 630, phir 630 - 630 = 0, phir 0 + 630 = 630, aur aakhir me 630 - 200 = 430. Sabse ooncha balance 630 hai. Ye day 3 par aata hai aur phir day 5 par, aur unme pehla day 3 hai. Isliye aakhri line `630 3` hai.

## Samasya samjho

Turant code par mat koodo. Pehle statement dheere padhte hain aur har zaroori baat nikaalte hain.

Statement ko tod kar dekho:

- **Balance 0 se shuru hota hai, par 0 koi din nahi hai.** Jawab sirf day 1, day 2, aur aise hi day `n` tak ke baad wale balances ki baat karta hai.
- **Entry positive, negative ya 0 ho sakti hai.** To balance badh sakta hai, ghat sakta hai, ya waisa hi reh sakta hai. Jab Pinky advance me paise de, tab ye 0 se neeche bhi ja sakta hai.
- **Best `n` balances me sabse ooncha hai.** Agar har balance negative hai, to best ek negative number hai.
- **Tie me pehla din jeetta hai.** Wahi sabse ooncha balance kai dinon par aa sakta hai. Hame sabse pehla wala print karna hai.
- **Output theek `n + 1` lines hai.** Pehle `n` balances, har line me 1, phir 2 numbers wali 1 line. Standard output par aur kuch nahi aa sakta.

Hal pata nahi, par dhaancha pata hai:

```
read n and the entries -> walk the days once -> print n balances and 1 answer line
```

> **Note:** Ye chapter us template ke baare me hai jo tum har solution ke upar paste karte ho: fast input, fast output, aur debug lines ke liye ek safe jagah. Yahan ka kaam jaan-boojhkar chhota hai. Iska asli jaal maths nahi hai. Ye wo line hai jo tum apna code check karte waqt print karte ho aur hataana bhool jaate ho.

### Input ke sawaal

- Kitne din? **10^4 tak.** Ye chhota hai. Yahan speed problem nahi hai.
- 1 entry kitni badi? **-10^9 se 10^9 tak.** Ek entry `int` me aati hai, jo 2147483647 tak rakhta hai.
- Balance kitna bada ho sakta hai? 10^9 ke 10^4 din 10^13 banate hain. 10^9 ke 3 din bhi 3 · 10^9 banate hain, jo pehle hi `int` ki limit ke paar hai. To balance ko C++ me `long long` aur Java me `long` chahiye.

### Output ke sawaal

- Kitni lines? **`n + 1`.** `n` nahi, `n + 2` nahi.
- Aakhri line me kya hai? **2 integers**: best balance aur uska pehla din, beech me 1 space.
- Kya judge standard output ke alawa kuch padhta hai? **Nahi.** Wo standard output ko expected jawab se line by line compare karta hai. Jo tum standard error par likhte ho wo compare nahi hota. Ye baat hum bahut use karenge.

Ab kaam pata hai. Chalo hal dhoondhte hain.

## Hal tak pahuncho

Chalo kuch chhote cases haath se hal karte hain, aur dekhte hain hamare haath kya karte hain.

**Example 1:** 6 entries `300 -120 450 -630 630 -200` → balances `300 180 630 0 630 430`, aakhri line `630 3`.

**Kyun ye example?** Best balance 630 do baar aata hai, day 3 par aur day 5 par. Jo program pehle din ki jagah aakhri din rakhta hai wo `630 5` print karta hai. Day 4 par balance theek 0 par bhi lautta hai, jo yaad dilaata hai ki 0 ek normal balance hai, koi special value nahi.

**Example 2:** 3 entries `-50 -20 30` → balances `-50 -70 -40`, aakhri line `-40 3`.

**Kyun ye example?** Har balance 0 se neeche hai. Jo program apna best 0 se, yaani opening balance se, shuru karta hai, use kabhi bada balance nahi milta aur wo `0 0` print karta hai. Par 0 in 3 balances me se ek nahi hai, aur day 0 hota hi nahi. Sahi best -40 hai, day 3 par.

**Example 3:** 4 entries `1000000000 1000000000 1000000000 -1000000000` → balances `1000000000 2000000000 3000000000 2000000000`, aakhri line `3000000000 3`.

**Kyun ye example?** Har entry `int` me aati hai, par day 3 ke baad ka balance nahi aata. Jo program balance `int` me rakhta hai wo day 3 par ek negative number print karta hai.

Haath se humne kya kiya? Humne 1 number rakha, balance, aur use har din ek baar badla. Har din ke baad use likh diya. Saath me humne ab tak ka best balance aur uska din yaad rakha. Jab naya balance bada tha, humne purana best kaat diya. Jab wo sirf barabar tha, humne purana hi rakha, kyunki purana din pehle aaya tha.

Observations:

- Dinon par 1 pass kaafi hai. Har din ko O(1) kaam chahiye.
- Best ko ek asli balance se shuru hona chahiye, day 1 ke baad wale se, opening 0 se kabhi nahi.
- Sirf strictly bada balance best ko badal sakta hai. Barabar wala nahi.

### Brute force

Pehle kuch aisa likhte hain jiske sahi hone par hame poora bharosa ho. Ye definition ko shabd-dar-shabd follow karta hai.

```
balances = []
bal = 0
for each entry x: bal += x, append bal to balances
best = max(balances)
day = (position of the first best in balances) + 1
print every balance, then best and day
```

Ye saaf taur par sahi hai. `max` har balance dekhta hai, aur left se search best ki pehli position dhoondh leta hai, to ties apne aap sambhal jaate hain. Isme 2 passes aur `n` numbers ki ek list lagti hai. 10^4 dinon ke liye ye kuch bhi nahi. Hum ise Python me chhote tests ke checker ki tarah rakhte hain.

> **Note:** Is problem me brute force submit karne laayak fast hai. Ye theek hai. Chapter ka point kahin aur hai: tum print kaise karte ho. Ek fast, sahi idea bhi fail ho jaata hai agar printing galat hai.

### Optimal

Ye raha 1-pass plan.

```
bal = 0, best = 0, bestDay = 0
for i = 1 to n:
    read x
    bal += x
    append bal to the output
    if bestDay == 0 or bal > best: best = bal, bestDay = i
append "best bestDay" to the output
print the output once
```

Ye sahi kyun hai? Day `i` ke baad, `best` days 1 se `i` tak ka sabse ooncha balance hai, aur `bestDay` us balance wala pehla din hai. Day 1 par `bestDay == 0` true hai, isliye day 1 best ban jaata hai, uska balance jo bhi ho. Baad ke din par, strictly bada balance naye din ke saath naya best banta hai. Barabar balance kuch nahi badalta, isliye pehle wala din rehta hai. Chhota balance bhi kuch nahi badalta. To aakhri din ke baad `best` aur `bestDay` theek jawab hain.

Ab lalchaane wala galat mod. Bahut log `long long best = 0;` likhte hain aur phir `if (bal > best)`. Ye natural lagta hai: balance 0 se shuru hota hai, to best bhi 0 se. Wo Example 1 se test karte hain, jahan best 630 hai, aur chal jaata hai. **Lekin ye galat jawab deta hai!** Example 2 me koi balance 0 se upar nahi hai, isliye `if` kabhi chalta hi nahi. Program `0 0` print karta hai. Wo line ek aise balance ka daawa karti hai jo kabhi hua hi nahi, aise din par jo hai hi nahi. Fix hai `bestDay == 0` wala check, ya `best` ko day 1 ke baad wale balance se shuru karna.

Doosra galat mod hai `>` ki jagah `>=`. `>=` ke saath, Example 1 me day 5 par 630 hai, jo best ke barabar hai, isliye din 5 par khisak jaata hai. Output `630 5` ban jaata hai. Statement pehla din maangta hai, isliye `>` sahi comparison hai.

Teesra galat mod hai ek loop jo 1 baar kam chalta hai. Koi `for (int i = 1; i < n; i++)` likhta hai, 1-based start ko 0-based end ke saath mila kar. Example 1 par ye sirf 5 entries padhta hai aur 5 balances aur `630 3` print karta hai. Jawab me 7 ki jagah 6 lines hain, isliye galat. `n = 1` par loop chalta hi nahi.

Ab wo jaal jiske baare me chapter sach me hai. Ye code likhte waqt tum dekhna chahte ho ki har din kya hota hai. To tum loop ke andar aisi line jod dete ho:

```
cout << "day " << i << ": x=" << x << " bal=" << bal << " best=" << best << "\n";
```

Apni machine par ye bahut kaam ki hai. Tum har step dekhte ho aur `>=` wala bug ek minute me pakad lete ho. Phir tum submit karte ho, aur program Example 1 par ye print karta hai:

```
day 1: x=300 bal=300 best=300
day 2: x=-120 bal=180 best=300
day 3: x=450 bal=630 best=630
day 4: x=-630 bal=0 best=630
day 5: x=630 bal=630 best=630
day 6: x=-200 bal=430 best=630
300
180
630
0
630
430
630 3
```

Aakhri 7 lines ekdum sahi hain. Par judge ko nahi pata kaunsi lines "asli" hain. Wo poore standard output ko expected 7 lines se compare karta hai. Use pehli line `day 1: x=300 bal=300 best=300` dikhti hai, aur expected pehli line `300` hai. Wrong answer, har test par, samples par bhi. Yahan debug lines pehle aati hain kyunki wo turant print hoti hain, jabki jawab ek string me aakhir tak intezaar karte hain.

Fix "debug line delete karna yaad rakho" nahi hai. Log bhool jaate hain. Fix hai debug ko doosre output stream par print karna, **standard error**. Har program ke 2 output streams hote hain. Standard output C++ me `cout`, Java me `System.out` aur Python me `print` hai. Standard error C++ me `cerr` (ya uska buffered jodidaar `clog`), Java me `System.err` aur Python me `print(..., file=sys.stderr)` hai. Terminal me dono tumhari screen par dikhte hain, isliye develop karte waqt kuch nahi badalta. Par judge sirf standard output padhta hai.

Humne ye apne judge par check kiya, sirf theory me nahi. Hamare C++ aur Java references har din 1 debug line standard error par print karte hain, theek upar wali line, aur phir bhi har test pass karte hain. Sabse bade test par ye lagbhag 600 KB debug text hai, aur verdict phir bhi accepted hai.

> **Note:** Standard error compare nahi hota, par ye free nahi hai. Ise likhne me phir bhi time lagta hai, aur hamare judge par standard output aur standard error milkar 1 MiB se zyada nahi ho sakte. Humne ise naapa: wahi reference apni debug line har din 4 baar print kare to standard error par lagbhag 2.4 MB likhta hai aur sabse bade test par "output limit exceeded" milta hai. To debug chhota rakho, ya band kar do.

Bina delete kiye band kaise karo? Template ki aam line ek macro hai jo sirf tumhari machine par exist karta hai:

```
#ifdef LOCAL
#define dbg(x) cerr << #x << " = " << (x) << '\n'
#else
#define dbg(x)
#endif
```

Ghar par tum `g++ -DLOCAL main.cpp` se compile karte ho, aur `dbg(bal);` standard error par `bal = 630` print karta hai. Judge `-DLOCAL` ke bina compile karta hai, isliye `dbg(bal);` bilkul kuch nahi ban jaata. Hamare C++ starter me theek yahi lines hain.

**C++.** Reference `bal` aur `best` ko `long long` me aur `bestDay` ko `int` me rakhta hai. Ye `ios::sync_with_stdio(false); cin.tie(nullptr);` ke baad `cin` se padhta hai, har jawab line `'\n'` ke saath 1 `string` me banata hai, aur use `cout` se ek baar print karta hai. Debug function har din `clog` par 1 poori line likhta hai. `clog` bhi standard error hai, `cerr` wala hi stream, par buffer ke saath. `cerr` unbuffered hai: har `<<` turant likha jaata hai, jo crash se theek pehle tum chahte ho, par 10^4 lines ke liye hamare busy judge par ye saaf taur par dheema tha. `clog` text jama karta hai aur use bade blocks me likhta hai.

**Java.** Wahi plan `long bal` aur `long best` ke saath. Input 2 lines ka hai, isliye `BufferedReader.readLine()` `n` padhta hai, aur ek `StringTokenizer` doosri line ko todta hai. Jawab ek `StringBuilder` me jaate hain, jo aakhir me `flush()` ke saath ek `PrintWriter` se ek baar print hota hai. Debug lines `System.err` ke around ek doosre `PrintWriter` par jaati hain, jo `clog` ka Java jodidaar hai, aur wo bhi aakhir me flush hota hai. Seedha `System.err.println(...)` bhi sahi hai, bas dheema, kyunki wo har line turant likhta hai. Java ki lalchaane wali galti hai debug ke liye `System.out.println(...)`: wo lines `StringBuilder` se pehle standard output par jaati hain, aur har test fail hota hai.

**Python.** Integers kabhi overflow nahi hote. Reference saare tokens `sys.stdin.buffer.read().split()` se padhta hai, lines ek list me rakhta hai aur unhe `"\n".join` se ek baar likhta hai. Debug chahiye to `print(..., file=sys.stderr)` hai.

**JavaScript.** Sabse bada balance size me 10^13 hai, 2^53 se neeche, isliye plain numbers exact hain aur `BigInt` ki zaroorat nahi. Debug `console.error` par jaata hai, `console.log` par kabhi nahi.

**C.** Wahi plan `long long`, `scanf`, ek `sprintf` buffer aur 1 `fwrite` ke saath. Debug `fprintf(stderr, ...)` par jaata hai.

## Code likho

Agar plan saaf hai, to code chhota hai. Pehle sanity checks:

- Kya balance `long long` (C++) ya `long` (Java) hai?
- Kya best day 1 se shuru hota hai (`bestDay == 0`), opening 0 se nahi?
- Kya comparison `>` hai, taaki tie me pehla din rahe?
- Kya loop `i = 1` se `n` tak chalta hai, dono shaamil?
- Kya har debug line `cerr`, `clog` ya `System.err` par jaati hai, aur `cout` ya `System.out` par jawab ke alawa kuch nahi?

[[code-tabs]]

C++ code har entry padhta hai, balance update karta hai, use output string me jodta hai aur strict comparison se best update karta hai. Uski debug line `clog` par jaati hai, jo standard error hai, aur jaan-boojhkar code me rehti hai. Java code wahi `StringBuilder` aur `System.err` ke saath karta hai. Python version list ke saath wahi plan hai.

## Jaancho aur seekho

Chalo code ko sample 1 par chalaate hain aur balance, best aur print hui lines dekhte hain.

[[visual:notebook-dry-run]]

Day 1 ki entry 300 hai, to balance 300 hai aur wo best ban jaata hai, kyunki abhi koi din nahi dekha. Day 2 use 180 par le aata hai. Day 3 use 630 tak uthaata hai, day 3 par naya best. Day 4 use 0 par gira deta hai. Day 5 use wapas 630 par laata hai, par 630 630 se bada nahi hai, isliye best day 3 par hi rehta hai. Day 6 430 par khatam hota hai. Aakhri line `630 3` hai, aur standard output me theek 7 lines hain. Debug lines standard error par gayin, isliye wo is list me bilkul nahi hain.

### Ghar par check karo

Tum apni machine par 2 streams ko alag dekh sakte ho, waise hi jaise judge dekhta hai. Sample 1 ko `in1.txt` me aur uska expected output `exp1.txt` me save karo, phir chalao:

```
g++ -std=c++17 -O2 main.cpp -o main
./main < in1.txt > out1.txt
diff out1.txt exp1.txt
```

`>` sirf standard output ko `out1.txt` me bhejta hai. Standard error phir bhi tumhari screen par aata hai, isliye tum wahan 6 debug lines dekhte ho jabki file me sirf jawab jaata hai. Agar `diff` kuch print nahi karta, to files barabar hain, aur judge bhi yahi dekhega. Agar koi debug line `cout` par chali gayi, to `diff` use turant upar ek extra line ki tarah dikhata hai.

Debug text bhi rakhna ho to `2> err1.txt` jodo. `2` standard error stream ka number hai, aur standard output stream `1` hai. Java me wahi commands `java Main < in1.txt > out1.txt` ke saath chalti hain. Ye chhoti aadat, har submit se pehle sample ke against ek `diff`, debug lines, gaayab lines aur line ke beech ke extra spaces pakad leti hai.

**Time complexity:** O(n). Har din 1 addition, 1 comparison aur 1 append hai.

**Space complexity:** Output string ke liye O(n). Algorithm ko khud sirf 3 numbers chahiye.

Dilchasp observations:

- **Standard output jawab hai, standard error tumhari copy hai.** Judge sirf pehla padhta hai.
- **Standard error par debug reh sakta hai, agar chhota ho.** Hamare references har din 1 line rakhte hain aur pass hote hain. Debug text ki baadh phir bhi time leti hai aur output limit chhoo sakti hai.
- **"0 se shuru" wala best ek chhupi hui maanyata hai.** Ye tabhi sach hai jab koi balance positive ho.
- **Ties `>` aur `>=` ka faisla karte hain.** "Pehla din" matlab `>`, "aakhri din" matlab `>=`.

Humne kaise test kiya:

- Brute force ne, `max` aur left se search ke saath, har chhota test check kiya.
- Bahut saare ties wale tests, jisme aakhri din par lautne wala peak bhi hai, `>=` ko pakadte hain.
- Sirf payments wale mahine 0 se shuru hone wale best ko pakadte hain. 0 ke 5 dinon wala test bhi use pakadta hai: jawab `0 1` hai, `0 0` nahi.
- 10^9 ke kareeb entries balance ko 2^31 ke paar aur 10^13 tak le jaati hain.
- Har test exact line count check karta hai, jo 1 baar kam chalne wale loop aur standard output par kisi bhi debug line ko pakadta hai.

Aam galtiyan:

- Debug `cout`, `System.out`, `print` ya `console.log` se print karna.
- Loop se pehle `best = 0`.
- `>` ki jagah `>=`.
- `for (int i = 1; i < n; i++)`, jo aakhri din chhod deta hai.
- Balance ke liye `int`.
- Opening balance 0 ko extra pehli line ki tarah print karna.

Is chapter ke related problems: `flush-before-exit` (output jo judge tak kabhi nahi pahunchta kyunki flush nahi hua) aur `many-cases-template` (wahi template 1 input me kai test cases ke liye).

Interview follow-ups:

- **Agar Gupta ji ko sabse neecha balance aur uska pehla din bhi chahiye?** Ek doosri jodi rakho, `worst` aur `worstDay`, `>` ki jagah `<` ke saath. Phir bhi 1 pass.
- **Agar unhe best ka pehla din nahi, aakhri din chahiye?** `>` ko `>=` kar do. Bas yahi badlaav hai, isiliye ties wale tests itne zaroori hain.
- **Agar tumhare debug ko breakpoint par poora array dikhana ho?** Apne template me vectors ke liye ek chhota `dbg` likho, `#ifdef LOCAL` ke andar, taaki wo kabhi judge tak na pahunche.

**Revision card:** jawab standard output par jaata hai, ek baar banta hai aur ek baar print hota hai. Debug `cerr`, `System.err` ya `sys.stderr` par jaata hai, ya `#ifdef LOCAL` ke peeche. Best ko day 1 se shuru karo, pehla din rakhne ke liye `>` se compare karo, aur balance 64 bits me rakho.

**Jawab standard output par print karo aur kuch nahi; har debug line standard error par jaane do, aur use chhota rakho.**
