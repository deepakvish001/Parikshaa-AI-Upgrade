## Samasya

**`q` queries diye hain: `1 x` ek naya din `x` kamaai ke saath band karta hai, aur `2` ab tak ka sabse achha din poochta hai. Har `1 x` ke baad running total print karo, aur har `2` ke baad sabse badi kamaai aur uska din number print karo.**

```
Input:
8
1 300
1 450
2
1 450
1 200
2
1 600
2

Output:
300
750
450 2
1200
1400
450 2
2000
600 5
```

Din 1 me 300 aur din 2 me 450 ki kamaai hai, to totals 300 aur 750 hain. Pehla `2` din 2 ke 450 ko best dekhta hai. Din 3 me bhi 450 aaye, ye tie hai, isliye din 2 hi best rehta hai. Din 4 me 200 aaye. Din 5 me 600 aaye, ye naya best hai, aur total 2000 ho jaata hai.

## Samasya samjho

Turant code par mat koodo. Pehle statement dheere padhte hain aur har zaroori baat nikaalte hain.

Statement ko tod kar dekho:

- **Har query theek 1 line print karti hai.** `1 x` 1 number print karti hai. `2` ek hi line par 2 numbers print karti hai, beech me 1 space. To output me theek `q` lines hain.
- **Din aur queries alag-alag gine jaate hain.** Sirf `1 x` query naya din banati hai. Sample me 600 ki kamaai query 7 me aati hai, par ye sirf 5th din hai, isliye jawab `600 5` hai, `600 7` nahi.
- **Tie me pehle wala din jeet-ta hai.** Agar 2 din ek jaisi sabse badi kamaai karein, to chhote number wala din jeet-ta hai.
- **Pehli query hamesha `1 x` hoti hai.** To koi `2` tab tak nahi aata jab tak kam se kam 1 din na ho, aur best din hamesha maujood hai.
- **Kuch bhi undo nahi hota.** Din sirf judte hain. Total sirf badhta hai, aur best sirf badhta hai ya waisa hi rehta hai.

Hal pata nahi, par dhaancha pata hai:

```
read q -> for each query: update a few numbers -> print 1 line -> make sure every line really leaves the program
```

Wo aakhri step bewakoofi lagta hai. Is problem ka poora sabak wahi hai.

> **Note:** Ye chapter us template ke baare me hai jo tum har solution ke upar paste karte ho: fast input, fast output, aur wo 2 ya 3 lines jo output ko sach me bahar laati hain. Yahan ka logic jaan-boojhkar aasaan hai. Lalchaane wale galat solutions output par fail hote hain, logic par nahi.

### Input ke sawaal

- Kitni queries? **10^5 tak.** Yaani 10^5 lines padhni hain aur 10^5 lines print karni hain.
- 1 din ki kamaai kitni badi? **1 se 10^9 tak.** 1 value `int` me aati hai, jo 2147483647 tak rakhta hai.
- Total kitna bada? 10^9 ke 10^5 din tak, yaani 10^14 tak. Ye `int` me nahi aata. 10^9 ke 3 din bhi 3 · 10^9 banate hain, jo pehle hi limit ke paar hai. Total ko C++ me `long long` aur Java me `long` chahiye.

### Output ke sawaal

- Kitni lines? **Theek `q`.** Judge tumhara output expected output se line by line milaata hai.
- `2` ke jawab ke 2 numbers ke beech kya hai? **1 space.** Jawabon ke beech kya hai? **Line break.** In 2 ko mila dena wrong answer hai, chahe har number sahi ho.

Ab kaam pata hai. Chalo hal dhoondhte hain.

## Hal tak pahuncho

Chalo kuch chhote cases haath se hal karte hain, aur dekhte hain hamare haath kya karte hain.

**Example 1:** sample ki 8 queries → `300`, `750`, `450 2`, `1200`, `1400`, `450 2`, `2000`, `600 5`.

**Kyun ye example?** Isme ek tie hai (din 2 aur 3 dono 450 kamaate hain), aur tie ko din 2 hi rakhna chahiye. Isme ek naya best hai jo der se aata hai (din 5 par 600). Aur dinon ke beech `2` queries hain, isliye din number aur query number alag ho jaate hain.

**Example 2:** 1000000000 ke 3 din, phir `2` → `1000000000`, `2000000000`, `3000000000`, `1000000000 1`.

**Kyun ye example?** Har din `int` me aata hai, par 3rd total 3000000000 hai, 2147483647 ke paar. Saare 3 din tie hain, isliye best din, din 1 hi rehna chahiye.

**Example 3:** `1 5`, phir `2`, phir dobara `2` → `5`, `5 1`, `5 1`.

**Kyun ye example?** Type `2` ki 2 queries lagaatar. Unke beech kuch nahi badalta, isliye dono same line print karti hain. Ye sabse chhota output bhi dikhata hai jisme ek line me 2 numbers hain.

Hamare haathon ne kya kiya? Har naye din ke baad humne use running total me joda. Humne use ab tak ke best se bhi milaaya, aur best ko tabhi badla jab naya din strictly bada tha. Humne purane dinon ko kabhi dobara nahi dekha.

Observations:

- Hume sirf 4 numbers chahiye: abhi ka din number, total, sabse badi kamaai aur us best ka din.
- Naya din best ko tabhi badalta hai jab wo strictly bada ho. "Barabar" use nahi hilana chahiye, warna tie baad wala din jeet jaayega.
- Din number ek alag counter hai. Ye sirf `1 x` queries par aage badhta hai.

### Brute force

Chalo pehle kuch aisa likhte hain jiske sahi hone par hume poora bharosa ho. Ye definition ko shabd-ba-shabd follow karta hai.

```
days = empty list
for each query:
    if it is "1 x": append x to days; print the sum of the whole list
    if it is "2":   walk days from day 1; keep the first day with the largest value; print it
```

Ye saaf taur par sahi hai. Par har query poori list par chalti hai. 10^5 queries ke saath ye lagbhag 10^5 · 10^5 / 2 = 5 · 10^9 steps hain. 1 second ki limit ke liye ye bahut slow hai. Ise hum Python me sirf chhote tests ke checker ke roop me rakhte hain.

### Optimal

Observations wale 4 numbers kaafi hain.

```
day = 0, total = 0, best = 0, best_day = 0
query "1 x": day = day + 1; total = total + x
             if x > best: best = x; best_day = day
             print total
query "2":   print best, a space, best_day
```

Ye sahi kyun hai? Har `1 x` ke baad `total` ab tak ke saare dinon ka sum hai, kyunki har din theek ek baar joda jaata hai. Best din ke liye dinon ko order me socho. `best` 0 se shuru hota hai, aur har asli din kam se kam 1 kamaata hai, isliye din 1 hamesha pehla best banta hai. Uske baad `best` sirf strictly badi value se badalta hai. To `best` hamesha maximum hai, aur `best_day` wo pehla din hai jo wahan pahuncha: same value wala baad ka din `x > best` test me fail hota hai aur kuch nahi badalta. Har query O(1) kaam hai.

Ab wo hissa jiske baare me ye chapter sach me hai: printing.

Ye raha lalchaane wala galat mod. Ek Java programmer seekhta hai ki `System.out.println` slow hai, to wo `BufferedWriter` ke upar `PrintWriter` par switch karta hai, bilkul waise jaise senior ne dikhaya tha:

```
PrintWriter out = new PrintWriter(new BufferedWriter(new OutputStreamWriter(System.out)));
```

Wo har `System.out.println(...)` ko `out.println(...)` me badalta hai, sample dimaag me chalata hai, aur submit kar deta hai. **Lekin ye galat jawab deta hai!** Sample 1 par program kuch bhi print nahi karta. Galat number nahi: 0 bytes.

Kyun? `BufferedWriter` memory me ek dabba hai. `out.println(total)` text ko dabbe me daalta hai aur turant laut aata hai. Dabba asli output me tabhi khaali hota hai jab wo bhar jaaye, ya jab koi `flush()` ya `close()` call kare. Hamara sample output 41 characters ka hai, aur dabba default me 8192 characters rakhta hai. To dabba kabhi nahi bharta, `main` return hota hai, JVM band hoti hai, aur dabba apne andar ki har cheez ke saath phenk diya jaata hai. Java exit par tumhare liye `PrintWriter` flush nahi karta.

Bade test par bug alag dikhta hai, aur isi se confusion hota hai. Hamare 60000 queries wale test par sahi output 886824 bytes ka hai. Wahi program 876544 bytes print kar paaya. Har baar jab dabba bhara, wo khaali hua, isliye zyaadatar lines bahar aa gayin. Sirf aakhri hissa, jo end me dabbe me pada tha, kho gaya. Judge dono cases me "wrong answer" kehta hai, par pehle case me tumhara output khaali hai aur doosre me line ke beech me kata hua.

Fix `main` ke end me 1 line hai: `out.flush();` (ya `out.close()`, jo flush karke band karta hai). Ek aur safe pattern try-with-resources hai, `try (PrintWriter out = new PrintWriter(...)) { ... }`, jo block khatam hone par writer band kar deta hai.

> **Note:** Agar tumhara Java program judge par kuch print nahi karta, ya line ke beech me ruk jaata hai, to sabse pehle missing `flush()` dhoondho. Yahi tab bhi hota hai jab tum flush se pehle `System.exit(0)` call karo: `System.exit` JVM ko khatam karta hai, aur jo `PrintWriter` kabhi flush nahi hua uska dabba kho jaata hai. Humne check kiya: `out.println(5); System.exit(0);` 0 bytes print karta hai.

Doosra jaal separator hai. Koi output `cout << total << ' ';` se banata hai kyunki terminal me numbers "1 line par achhe lagte hain". Har number sahi hai. Par judge `q` lines expect karta hai aur use 1 lambi line milti hai, to ye wrong answer hai. `2` ke jawab ke andar space sahi hai; jawabon ke beech `'\n'` hi hona chahiye. Yahan ka judge line ke end ke spaces maaf karta hai, par missing line break kabhi nahi.

Teesra jaal type hai. Har din `int` me aata hai, isliye `int total` natural lagta hai. Example 2 par 3rd total, 3000000000, 2147483647 ke paar hai. Ye 2^32 = 4294967296 se wrap hota hai aur 3000000000 - 4294967296 = -1294967296 print hota hai. C++ me signed overflow undefined behaviour hai, isliye wrap par bhi bharosa mat karo; Java me ye hamesha wrap hota hai. `best` khud kabhi 10^9 ke paar nahi jaata, isliye sirf total ko 64 bits chahiye, par dono ko `long long` banane me kuch kharcha nahi.

**C++.** Template `main` ke upar 2 lines hai:

```
ios::sync_with_stdio(false);
cin.tie(nullptr);
```

Pehli line `cin` aur `cout` ko C ke `scanf` aur `printf` ke saath kadam milaane ki jagah apne fast buffers use karne deti hai. Iske baad ek hi program me `printf` ko `cout` ke saath (ya `scanf` ko `cin` ke saath) kabhi mat milao: unke buffers alag hain, aur output galat order me aa sakta hai. Doosri line `cin` ko har read se pehle `cout` flush karne se rokti hai. Phir `'\n'` se print karo, `endl` se nahi. `endl` matlab `'\n'` plus ek flush. Flush operating system ko ek `write` system call hai. Humne 10^5 queries wale test par `strace` se inhe gina: `endl` version ne 100000 `write` calls kiye, `'\n'` version ne 1. Hamari machine par ye lagbhag 3 guna slow tha (lagbhag 45 ms banaam 15 ms). Ye ab bhi 1 second ke kaafi andar hai, isliye yahan `endl` galat nahi, bas faltu kharcha hai. Jab `main` return hota hai, `cout` tumhare liye flush ho jaata hai, isliye C++ reference ko alag flush nahi chahiye.

> **Note:** `cin.tie(nullptr)` hamare jaise judge par safe hai, kyunki poora input shuru se maujood hai. Interactive program me, jahan judge tumhara sawaal dekhne ke baad hi jawab deta hai, tie rehne do ya khud flush karo, taaki jawab ka intezaar karne se pehle tumhara sawaal sach me bhej diya jaaye.

**Java.** `BufferedReader` se padho aur lines ko `StringTokenizer` se tokens me todo. Reference me ek chhota `next()` helper hai jo current line ke tokens khatam hone par nayi line padhta hai. `BufferedWriter` ke upar `PrintWriter` se print karo, aur `main` ko `out.flush()` se khatam karo. Har line ke liye `System.out.println` bhi sahi hai, kyunki `System.out` exit par flush hota hai; hamari machine par ye slow tha (10^5 lines par lagbhag 380 ms banaam `PrintWriter` version ke 270 ms), par limit ke andar. Total `long` me rehta hai.

**Python.** Sab kuch `sys.stdin.buffer.read().split()` se padho, lines ek list me jamaa karo, aur unhe ek baar `sys.stdout.write("\n".join(out) + "\n")` se likho. Python normal exit par `sys.stdout` flush karta hai. Integers kabhi overflow nahi hote.

**JavaScript.** Poora stdin `fs.readFileSync(0, "utf8")` se padho, lines ek array me daalo, aur ek baar likho. Total zyaada se zyaada 10^14 hai, 2^53 se neeche, isliye plain `number` exact rehta hai aur `BigInt` nahi chahiye.

**C.** `scanf` aur `printf`, total ke liye `%lld` ke saath. Jab output pipe ya file me jaata hai, `printf` poori tarah buffered hota hai, aur `main` se return use flush kar deta hai.

## Code likho

Plan saaf ho to code chhota hai. Pehle sanity checks:

- Kya din counter sirf `1 x` queries par aage badhta hai?
- Kya test `x > best` hai, strictly bada, taaki tie pehle wala din rakhe?
- Kya total `long long` (C++) ya `long` (Java) hai?
- Kya har jawab `'\n'` par khatam hota hai, aur kya `2` ke jawab ke 2 numbers ke beech theek 1 space hai?
- Java: kya `out.flush()` `main` ki aakhri line hai? C++: kya `'\n'` hai, `endl` nahi, aur koi `printf` mila hua nahi?

[[code-tabs]]

C++ code 2 template lines se shuru hota hai, 4 numbers local variables me rakhta hai, aur har jawab `cout << ... << '\n'` se print karta hai. Buffer ek baar flush hota hai, jab `main` return hota hai. Java code `BufferedReader` aur `StringTokenizer` se tokens padhta hai, `out.println` se print karta hai, aur end me flush karta hai. Python version lines jamaa karta hai aur unhe 1 call me likhta hai.

## Jaancho aur seekho

Chalo code ko sample 1 par chalaate hain aur 4 numbers ko badalte dekhte hain.

[[visual:tiffin-dry-run]]

Query 1 din 1 ko 300 ke saath band karti hai: total 300 hai aur best din 1 par 300 hai. Query 2 din 2 ko 450 ke saath band karti hai, strictly badi value, isliye best din 2 par chala jaata hai aur total 750 hai. Query 3 ek `2` hai aur `450 2` print karti hai. Query 4 din 3 ko dobara 450 ke saath band karti hai. Test `450 > 450` false hai, isliye best din 2 par rehta hai; total 1200 hai. Query 5 din 4 ko 200 ke saath band karti hai: total 1400. Query 6 phir se `450 2` print karti hai. Query 7 din 5 ko 600 ke saath band karti hai, naya best, aur total 2000 hai. Query 8 `600 5` print karti hai: din 5 hai, bhale hi query 7 thi.

### Apni machine par ise kaise pakdein

Missing flush judge se pehle dekhna aasaan hai, agar tum use dhoondho. Sample 1 ko `in1.txt` me save karo aur gino ki tumhara program kitne bytes print karta hai:

```
javac Main.java
java Main < in1.txt | wc -c
```

Sahi program `41` print karta hai. Bina `flush()` wala program `0` print karta hai. Phir ise ek bade generated input par chalao aur `wc -l` se lines ki ginti `q` se milao. Thodi kam line count, ya aakhri line jo number ke beech me ruk jaaye, usi bug ka kata hua roop hai. Ye 1 command har us Java solution ki aadat banao jo `PrintWriter` use karta hai.

**Time complexity:** O(q). Har query constant kaam karti hai: 1 read, zyaada se zyaada 3 updates, output ki 1 line.

**Space complexity:** 4 numbers ke liye O(1). Output khud O(q) characters ka hai; C++ aur Java uska fixed-size buffer rakhte hain, aur Python aur JavaScript lines ki poori list rakhte hain.

Dilchasp observations:

- **Buffer ek vaada hai, delivery nahi.** Jo text tumne buffer me "print" kiya wo abhi output nahi hai. Wo output tabhi banta hai jab buffer flush ho.
- **Bug size ke saath shakal badalta hai.** Chhota output: kuch bhi nahi. Bada output: lagbhag sab kuch, end ke paas kata hua. Dono wahi missing `flush()` hain.
- **`endl` slow hai par sahi; missing flush fast hai par galat.** Seekho ki har language ko kya chahiye: C++ `main` se return par `cout` flush karta hai, Java tumhara `PrintWriter` flush nahi karta.
- **Judge lines padhta hai.** Sahi numbers galat separators ke saath wrong answer hain.

Humne kaise test kiya:

- Brute force ne, jo har din ek list me rakhta hai, har chhota test check kiya.
- Bahut chhote outputs wale samples aur edge tests missing flush pakadte hain, kyunki poora output buffer me hi reh jaata hai.
- 10^9 ke paas ki kamaai wale tests total ko 3 din me 2147483647 ke paar le jaate hain, jo `int` total pakadta hai. 1 edge test limit ko theek 1 se paar karta hai: 2147483647, phir 2147483648.
- Sirf 3 alag values wale tests bahut saare ties banate hain, jo `x >= best` pakadte hain.
- Har din ke liye type `2` ki 9 queries wale tests me zyaadatar lines 2 numbers rakhti hain.
- Sabse bade tests me 10^5 queries hain aur input aur output dono 1 MiB ke neeche rehte hain.

Aam galtiyan:

- `PrintWriter` use karne wale Java program ke end me `out.flush()` ya `out.close()` nahi.
- Flush se pehle `System.exit(0)` call karna.
- Jawab line breaks ki jagah spaces se alag karna.
- Din number ke liye din ki jagah queries ginna.
- `>=` use karna, jisse tie best ko baad wale din par le jaata hai.
- Total `int` me rakhna.

Is chapter ke related problems: `names-after-count` (ek number ke baad poori lines padhna) aur `big-table-output` (kahin bada output, jahan separators aur 64-bit cells verdict tay karte hain).

Interview follow-ups:

- **Agar program ko har query ka jawab agli query milne se pehle dena ho (interactive judge)?** Tab end tak rukne wala buffer naye tarah ka bug hai: judge tumhare jawab ka intezaar karta hai, aur tumhara jawab buffer me intezaar karta hai. Har jawab ke baad flush karo: C++ me `cout << ans << endl;` ya `cout.flush()`, Java me har `println` ke baad `out.flush()`, Python me `print(ans, flush=True)`. Yahan `endl` bilkul sahi hai.
- **Agar query `3 k` aakhri `k` dinon ka total pooche?** Running totals ki list rakho, `pre[d]` = din 1 se `d` tak ka total. Jawab `pre[day] - pre[day - k]` hai, ab bhi har query O(1), aur list O(q) memory leti hai.
- **Agar tie baad wale din ko jaana chahiye?** Test ko `x >= best` kar do. Wahi ek character poora farak hai, isiliye hamare tests me itne ties hain.

**Revision card:** "har query ki 1 line" ke liye state kuch variables me rakho, totals ke liye `long long` / `long` lo, aur template se print karo: C++ `sync_with_stdio(false)`, `cin.tie(nullptr)` aur `'\n'`; Java `PrintWriter` aur aakhri line `out.flush()`; Python 1 `sys.stdout.write`. Jo Java program kuch print nahi karta, wo lagbhag hamesha flush karna bhool gaya hai.

**Jo bhi line tum print karte ho use program se bahar nikalna chahiye: Java me iska matlab hai `main` khatam hone se pehle `out.flush()`.**
