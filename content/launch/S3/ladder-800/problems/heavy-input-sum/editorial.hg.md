## Samasya

**`t` trucks aate hain, aur truck `i` me `n` crates hain jinka weight 1 se 100 kg tak hai. Har truck ka total weight print karo, aane ke order me, sab 1 line par, single spaces se alag.**

```
Input:
1
6
12 40 7 25 60 3

Output:
147
```

6 crates wala 1 truck hai: 12 + 40 + 7 + 25 + 60 + 3 = 147. Zyaada trucks ke saath jawab wali line me zyaada numbers hote, jaise `147 299 51`.

## Samasya samjho

Apne shabdon me: Azadpur mandi ka weighbridge har crate ko truck se utarte hi tolta hai. Subah ke end me gate ke upar wala LED ticker text ki 1 line dikhata hai: har truck ka load, us order me jisme trucks aaye. Hum ye sums nikaalte hain aur unhe wahi 1 line ban kar print karte hain.

Jo phrases maayne rakhte hain:

- **"har truck ka total weight".** Har truck ke liye hum uske `n` weights jodte hain. Bas yahi poora hisaab hai. Maths me koi trick nahi.
- **"sab 1 line par, single spaces se alag".** Verdict yahi hissa tay karta hai. Totals 147, 299 aur 51 wale 3 trucks ko theek `147 299 51` dena hai, 3 alag lines nahi. Checker lines ko exact compare karta hai; wo sirf line ke bilkul end ke spaces aur aakhri newline maaf karta hai.
- **"aane ke order me".** Totals input ke order me print hote hain, sort karke nahi.
- **Limits.** `t` 10^4 tak hai, `n` 2 · 10^5 tak, aur saare trucks par `n` ka sum zyaada se zyaada 2 · 10^5 hai. Ek weight zyaada se zyaada 100 hai, to total zyaada se zyaada 2 · 10^7 hai, jo `int` me aaram se aata hai. Input file lagbhag 0.8 MB tak pahunch sakti hai: padhne ke liye ye bahut saare numbers hain.

Ye layout utna ajeeb nahi jitna lagta hai. Bahut problems ek array ko spaces se alag numbers ki 1 line ki tarah print karti hain, jaise "sorted array print karo". Yahan "array" totals ki list hai, har truck ka 1. Ajeeb sirf itna hai ki us line ke items alag test cases se aate hain, isliye har test case ki 1 line wali aadat galat hai.

**Statement me clue.** 2 baatein nazar aati hain. Pehli, input ka size: 2 · 10^5 numbers tak, lagbhag 1 MB text. Ye kehta hai: tez padho, aur 1 pass karo. Doosri, output format aam "har test case ki 1 line" nahi hai. Zyaadatar multi-test problems har jawab ki 1 line chahti hain, to tumhari ungliyan bina soche `"\n"` type kar deti hain. Yahan statement ulta kehta hai, 1 chhote sentence me. Algorithm ek sum wala loop hai; problem asal me input tez padhne aur output sentence dhyaan se padhne ke baare me hai.

> **Note:** Output format ko input format jitna hi dhyaan se padho. "Har test ki 1 line" aur "sab 1 line par" checker ke liye alag jawab hain, tab bhi jab har number sahi ho.

## Hal tak pahuncho

**Pehla sawaal:** 2 ya 3 trucks ke liye output theek kaisa dikhna chahiye, jab samples sirf 1 dikhate hain?

Dono samples me `t = 1` hai. 1 truck ke saath "har truck ki 1 line" aur "sab 1 line par" same text dete hain. To samples 2 layouts me fark nahi bata sakte, aur hume output format se khud ek bada example banana hoga.

**Example 1:** sample, `12 40 7 25 60 3` wala 1 truck.

**Kyun ye example?** Ye sum check karta hai. 12 + 40 = 52, + 7 = 59, + 25 = 84, + 60 = 144, + 3 = 147. Output akeli line `147` hai.

**Example 2:** 3 trucks: `12 40 7 25 60 3`, phir `100 100 99`, phir `51`.

**Kyun ye example?** Ye wo example hai jo samples nahi dete. Totals 147, 299 aur 51 hain. Output 1 line `147 299 51` honi chahiye. Jo program har total apni line par print karta hai wo 3 lines, `147`, `299` aur `51`, print karta hai, aur ye galat jawab hai halaanki har number sahi hai.

**Example 3:** 2 trucks, har ek me 5 kg ka 1 crate.

**Kyun ye example?** Ye check karta hai ki har truck ke liye sum phir se shuru hota hai. Jawab `5 5` hai. Jo program ek hi variable me jodta rehta hai wo `5 10` print karta hai: 2nd truck pehle truck ka crate bhi uthaata lagta hai. Dono samples me `t = 1` ke saath ye bug bhi chhupa rehta hai.

**Example 4:** 100 kg ke 2 · 10^5 crates wala 1 truck.

**Kyun ye example?** Ye sabse bada input aur sabse bada total hai: 2 · 10^7. Ye padhne ki speed aur total ke fit hone ko test karta hai. 2 · 10^7 `int` ki lagbhag 2.1 · 10^9 wali limit se bahut neeche hai, to yahan overflow khatra nahi; sirf speed ka sawaal hai.

**Example 5:** 3 trucks, `147 299 51 ` ki tarah end me 1 extra space ke saath, ya ` 147 299 51` ki tarah shuru me 1 space ke saath, ya `147  299 51` ki tarah beech me 2 spaces ke saath print kiye gaye.

**Kyun ye example?** Ye dikhata hai ki checker kya maaf karta hai. Line ke bilkul end ka space maaf hai, to 1st form accept hota hai. Shuru ka space, ya numbers ke beech 2 spaces, line badal dete hain, to 2nd aur 3rd forms galat jawab hain. "Single spaces se alag" matlab 2 padosiyon ke beech theek 1 space aur aage kuch nahi.

**Lalchaane wala galat raasta.** Tumne jo lagbhag har multi-test problem solve kiya hai wo har jawab ki 1 line print karta hai, to natural code hai "har truck ke liye: total nikaalo, print karo, newline". Ise dono samples par chalao: har ek me 1 truck hai, to ye 1 line print karta hai, `147` ya `299`, aur dono samples pass. **Lekin ye galat jawab deta hai!** Example 2 par ye 1 line `147 299 51` ki jagah 3 lines print karta hai. Hidden tests me 10^4 tak trucks hain, aur un me se har ek 1st line par hi WA paata hai, kyunki output ki 1st line sirf `147` hai jahan checker `147 299 51` expect karta hai.

### Brute force

Input layout ko line by line follow karo: `n` wali line padho, weights wali line padho, unhe library sum se jodo, aur totals jama karo. End me unhe spaces se jodo.

```
lines = all lines of the input
t = int(lines[0])
for k in 0..t-1:
    weights = numbers on line 2 + 2k
    totals.append(sum(weights))
print " ".join(totals)
```

Ye saaf sahi hai, aur kaafi tez bhi. Ise hum stress test me 2nd raay ki tarah use karte hain, kyunki ye input ko solution se alag tareeke se padhta hai: lines se, tokens se nahi.

### Optimal

Wahi idea, har language me tez chalne ke liye likha hua:

```
read t
for each truck:
    read n
    total = 0
    repeat n times: read w; total += w
    append total to the output, with 1 space before it if it is not the first
print the output line, then 1 newline
```

Ye sahi kyun hai? Har total apne truck ke theek `n` weights ka sum hai, kyunki `total` trucks wale loop ke andar 0 se shuru hota hai aur hum theek `n` numbers padhte hain. Totals input ke order me jodte hain. Separator rule, "pehle ke siwa har total se pehle ek space", 2 padosi totals ke beech theek 1 space rakhta hai aur shuru me koi nahi, aur end ki akeli newline line band karti hai.

Kharcha har crate par 1 read aur 1 addition: `O(n ka sum)`, zyaada se zyaada 2 · 10^5 steps.

**Checker 2 layouts ko kaise dekhta hai.** Example 2 ke liye expected output aur har-truck-ki-1-line wala output ye 2 texts hain:

```
expected:          printed:
147 299 51         147
                   299
                   51
```

Checker dono texts ko lines me kaatta hai aur line 1 ko line 1 se, line 2 ko line 2 se compare karta hai, aur aage aise hi. Line 1 hi alag hai: `147 299 51` aur `147`. Verdict pehli hi line par WA hai, halaanki teeno 3 numbers output me hain. Checker numbers ko text me kahin bhi nahi dhoondhta; wo exact layout compare karta hai.

**Har language me separator ke saath print karna.** 2 safe patterns hain, aur har language me unhe likhne ka chhota tareeka hai:

- C++: ek `string out` rakho; total jodne se pehle `if (!out.empty()) out += ' ';`, ya hamare code ki tarah counter use karo.
- Java: `StringBuilder` ke saath wahi, ya totals ko strings ki tarah jama karke `String.join(" ", list)` call karo.
- Python: strings list me jama karo aur `" ".join(list)` print karo. `print(*totals)` bhi unhe single spaces ke saath print karta hai.
- JavaScript: strings array me jama karo aur `arr.join(" ")` print karo.

Dono patterns spaces sirf items ke beech rakhte hain. Jo loop har truck ke liye `total + " "` print karta hai wo bhi yahan chalta hai, kyunki end ka 1 extra space maaf hai, par ye aadat zyaada sakht checkers par toot jaati hai.

**Kya yahan slow I/O khatra hai?** Ye problem slow input aur output ke aas-paas plan hua tha, isliye humne apne sabse bade tests par ise imaandari se naapa, lagbhag 0.8 MB input:

- `Scanner` wala Java: lagbhag 0.4 se 0.8 seconds. Java ki limit 2 seconds hai, to ye pass hota hai, par sirf padhne me ek-tihaai time kha jaata hai.
- `ios::sync_with_stdio(false)` ke bina `cin` wala C++, har truck ke baad flush ke saath: lagbhag 0.07 seconds. Limit 1 second hai.
- line by line `input()` wala Python: lagbhag 0.1 seconds.

To is input size par koi bhi slow version TLE nahi paata, aur hum aisa hone ka dikhawa nahi karte. Output sirf 1 line hai, to `endl` waise bhi kuch hi baar flush karta hai. Par numbers disha dikhate hain: `Scanner` byte reader se kai guna dheema hai, aur 10 guna bade input par use lagbhag 5 seconds lagenge. Hamare solutions phir bhi fast I/O use karte hain, kyunki is aadat ka koi kharcha nahi.

Ye readers dheeme kyun hain? `Scanner` har token ko patterns se check karta hai, to har number digits ko number me badalne ke kuch steps se kahin zyaada mehenga padta hai. `ios::sync_with_stdio(false)` ke bina C++ `cin` har read ke baad khud ko C ke `scanf` ke saath milaata rehta hai, jo har number par time leta hai. Byte reader dono se bachta hai: wo bytes ka bada block ek saath padhta hai aur har number digit by digit banata hai.

> **Note:** Fast I/O har problem ki aadat hai: C++ me `ios::sync_with_stdio(false)` aur `cin.tie(nullptr)`, Java me byte reader ya `StreamTokenizer`, Python me `sys.stdin.buffer.read()`. Output 1 string me banao aur ek baar print karo.

**C++ details.** 2 fast-I/O lines ke baad `cin` se padho. Output ek `string` me rakho: pehle ke siwa har total se pehle `' '` jodo, end me ek baar `'\n'` jodo, aur string ko 1 `cout` se print karo. In limits ke liye `long long` total zaroori nahi, par nuksaan bhi nahi.

**Java details.** Byte reader ya `StreamTokenizer` use karo, `Scanner` nahi. Line ko `StringBuilder` me banao, pehle ke siwa har total se pehle `' '` jodte hue, aur `PrintWriter` se ek baar print karo. `total` ko trucks wale loop ke andar declare karo, taaki wo har truck ke liye 0 se shuru ho.

## Code likho

Type karne se pehle statement se ek checklist:

- Kya `total` har truck ke liye 0 se shuru hota hai?
- Kya hum har truck ke theek `n` weights padhte hain?
- Kya output theek 1 line hai, 2 totals ke beech 1 space aur end me newline ke saath?
- Kya hum tez padhte aur likhte hain?

[[code-tabs]]

Python aur JavaScript versions totals ko list me jama karte hain aur `" ".join(...)` print karte hain, jo spaces sirf totals ke beech rakhta hai. C++, Java aur C versions pehle ke siwa har total se pehle space jodte hain. Saare 5 versions 1 line print karte hain.

## Jaancho aur seekho

Chalo sample 1 par code ko chalte hue dekhte hain.

[[visual:heavy-input-dry-run]]

Loop 6 weights ko 1 by 1 jodta hai: 12, 52, 59, 84, 144 aur 147. Phir total 147 output me jaata hai, aur line `147` print hoti hai.

Pehle 2 samples chalao. Dono galat layout ke liye bhi pass hote hain, to wo kam saabit karte hain. Phir kai trucks wale tests chalao:

- Example 2: 1 line par `147 299 51` expected. Har-truck-ki-1-line wala version 3 lines print karta hai.
- Example 3: `5 5` expected. `total` kabhi reset na karne wala version `5 10` print karta hai.
- 1 crate wale 10^4 trucks: jawab wali line me 10^4 numbers hain. Ye lambi line par separator check karta hai.
- 2 · 10^5 crates wala 1 truck: padhne ki speed check karta hai.

Apne output ka layout dekhne ke liye, sirf numbers nahi, use Linux par `cat -A` se print karo: har line ka end `$` ki tarah dikhta hai. har ek me 1 number wali 3 lines 3 `$` dikhati hain; sahi jawab 1. Apni output file ko expected file se `diff` se compare karna bhi turant dikha deta hai ki kaunsi line alag hai.

Phir stress test: brute force ko solution ke against bahut saare chhote random inputs par chalao, 100 tak trucks ke saath, taaki separator aur reset baar-baar test hon.

```
for i in $(seq 1 300); do
  echo "$i 100 small" | python3 gen.py > t.in
  python3 brute.py < t.in > a.out
  python3 solution.py < t.in > b.out
  cmp -s a.out b.out || { echo "differ on seed $i"; break; }
done
```

Saare 300 rounds match hue. Solution ki jagah har-truck-ki-1-line wala version rakhne par loop round 1 me ruk gaya, kyunki 2 ya zyaada trucks wala har random input fark dikhata hai.

Time ke liye: sabse bada input Python me lagbhag 0.05 seconds aur fast I/O wale C++ me lagbhag 0.01 seconds leta hai.

**Time complexity:** har truck par O(n), kul O(`n` ka sum).

**Space complexity:** output line ke liye O(t); C++, Java aur C versions weights kabhi store nahi karte. Python aur JavaScript versions input tokens rakhte hain, jo is size par theek hai.

Dilchasp baatein:

- **Samples me sirf 1 truck hai.** Isiliye 2 alag bugs, layout aur bhoola hua reset, unhe pass kar lete hain. `t = 1` wala sample 2 tests ke beech hone wali kisi cheez ko test nahi kar sakta.
- **Humne slow I/O ko naapa, andaaza nahi lagaya.** Is size par `Scanner` aur `endl` bach jaate hain. 10 guna bade input par nahi bachenge, isiliye fast I/O default rehta hai.
- **Weights store karne ki zaroorat nahi.** C++ aur Java me har weight joda aur bhula diya jaata hai, to memory input ke saath nahi badhti. Sirf totals ki list rakhi jaati hai, kyunki use end me print karna hai.
- **Jodne ka rule.** "Pehle ke siwa har item se pehle separator" aur `" ".join(list)` same line dete hain. 1 chuno aur har jagah use karo.

Aam galtiyan:

- Har truck ke liye `total` reset na karna.
- Weights ko aise slice se lena jo 1 chhota hai, jaise Python me `data[pos + 1:pos + n]`, jo aakhri crate chhod deta hai.
- Java me aadat se `Scanner` use karna. Yahan ye phir bhi pass hota hai, par time limit ka ek-tihaai kha jaata hai.
- **Is problem ka trap: galat output format.** Statement saare totals 1 line par single spaces ke saath maangta hai. Har line par 1 total print karna doosre problems ki aadat hai, aur ye har number sahi hone par bhi WA deta hai, kyunki checker text ko line by line compare karta hai. Yahan samples me sirf 1 truck hai, to dono layouts same text print karte hain aur bug hidden tests tak chhupa rehta hai. Har submit se pehle output format wala sentence ek baar aur padho, phir 2 ya 3 test cases wala 1 test banao aur apne output ko format se character by character compare karo: kitni lines, kaunsa separator, YES ya Yes, space hai ya nahi.

Related problems: is chapter me `early-exit-reader` (multi-test input jahan padhna exact rehna chahiye) aur statements padhne wale chapter me `yes-in-any-case` (ek output sentence jo verdict tay karta hai).

Interview follow-ups:

- **Agar ticker ko totals commas se alag chahiye, jaise `147,299,51`?** Separator `' '` se `','` karo. Rule "pehle ke siwa har item se pehle separator" nahi badalta.
- **Agar line ke end me saare trucks ka grand total bhi chahiye?** Saare trucks par ek 2nd sum rakho, aur use kabhi reset mat karo. Ab wo bhi 2 · 10^7 tak pahunch sakta hai; 10^9 tak ke weights ke saath use 64 bits chahiye hote.
- **Agar statement 10^5 trucks ke saath har line par 1 total maange?** Tab har total ke baad `'\n'` sahi hai, aur har total ke baad `endl` 10^5 baar flush karega. Hamari machine par wo bhi 1 second se kaafi neeche rehta hai, par `'\n'` aur end me 1 print hi safe aadat hai.
- **Agar input 50 MB ka ho?** Tab fast input optional nahi: C++ me buffer me `fread` se padho, Java me `DataInputStream` byte reader se, Python me `sys.stdin.buffer.read()` se. `Scanner` ko kai seconds lagenge.

**Output format ko input jitna dhyaan se padho: 1 test wale samples nahi dikha sakte ki jawab 1 line par jaate hain ya kai lines par.**
