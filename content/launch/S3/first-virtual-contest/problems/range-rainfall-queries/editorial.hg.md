## Samasya

**Tumhe `n` din ki baarish ki readings `a_1 .. a_n` aur `q` sawaal `l r` milte hain. Har sawaal ke liye din `l` se `r` tak ki kul baarish print karo, aur us range ke geele dinon (0 se upar wali readings) ki ginti se total ko divide karke, neeche round kiya hua average; agar range ka har din sookha hai to average 0 print karo.**

```
Input:
7 4
12 0 30 0 0 45 8
1 7
2 5
4 5
3 6

Output:
95 23
30 30
0 0
75 37
```

Sawaal 1 saare 7 din leta hai. Total 12 + 30 + 45 + 8 = 95 hai, aur 4 din geele hain, to average 95 / 4 = 23.75 hai, neeche round karke 23. Sawaal 2 din 2 se 5 tak hai: sirf din 3 geela hai, to total 30 aur average 30. Sawaal 3 din 4 aur 5 leta hai, dono sookhe: total 0, average 0. Sawaal 4 din 3 se 6 tak hai: 30 + 45 = 75, 2 geele dinon par, 37.5, neeche round karke 37.

## Samasya samjho

Kahaani: Mawsynram ka weather station har din likhta hai ki uske collecting tank me kitni baarish aayi. Kisaan dinon ke hisson ke baare me poochte hain. Unhe har hisse ke 2 number chahiye: kul kitni baarish hui, aur ek aam geele din par kitni hui. Sookha din seedhe average ko neeche kheench deta, isliye use average se bahar rakha gaya hai.

Kahaani ke bina: ek array, bahut saare range sawaal, aur har range ke 2 facts: sum, aur non-zero values ki ginti. Average bas pehla fact divide by doosra hai.

Chalo statement waise padhte hain jaise contest me padhna chahiye, phrase dar phrase.

- **"Both included".** Din `l` aur din `r` dono range ka hissa hain. Range `l = r` ek akela din hai. Range me dinon ki ginti `r - l + 1` hai, `r - l` nahi.
- **"Average over the wet days".** Divisor un dinon ki ginti hai jinki reading 0 se upar hai. Ye `r - l + 1` nahi hai. Sample ke sawaal 1 par 2 divisors 23 aur 13 dete hain: bahut alag jawab.
- **"Rounded down".** 2 non-negative numbers ka integer division pehle se neeche round karta hai, C++, Java aur Python teeno me. Floating point ki zaroorat nahi.
- **"If every day was dry, the average is 0".** Ye wo case hai jahan divisor 0 hai. Agar phir bhi divide karoge, to C++ aur Java integer division by zero par crash ho jaate hain.
- **`a_i ≤ 10^9`, `n ≤ 10^5`.** Ek akeli reading 32-bit `int` me aa jaati hai. Ek range ka total 10^5 · 10^9 = 10^14 tak pahunch sakta hai, jo nahi aata.
- **`n, q ≤ 10^5`.** Har sawaal ke liye range par chalna 10^5 · 10^5 = 10^10 steps tak leta hai. Ye bahut zyaada dheema hai.

To plan aisa hona chahiye jo har sawaal ka jawab uske dinon par chale bina de. Output har line me 2 numbers hai, ek space se alag.

Hal ka dhaancha:

```
read n, q and a -> build 2 running-total arrays -> for each question: 2 subtractions, 1 division -> print
```

## Hal tak pahuncho

> **Note:** Set A, problem A5. Suggested time: 25 minutes. Agar wo time khatam hone par bhi atke ho, to aage badho aur set ke baad lauto; hints sirf upsolve karte waqt padho.

Pehle pakka karo ki tum 1 sawaal haath se hal kar sakte ho. Phir poocho ki sawaalon me kya baar-baar ho raha hai. Wahi doharaaya hua kaam hum hataayenge.

**Example 1:** sample 1, sawaal `1 7` → `95 23`.

**Kyun ye example?** Ye 2 averages ka fark dikhata hai. 7 dinon par chalte hue total badhta hai 12, 12, 42, 42, 42, 87, 95. Geele din hain din 1, 3, 6 aur 7: 4 din. Geele dinon ka average 95 / 4 hai, neeche round karke 23. Agar tum saare 7 dinon se divide karte to 13 milta. "Wet days" laparwaahi se padhna yahin galat jawab de deta hai.

**Example 2:** sample 1, sawaal `4 5` → `0 0`.

**Kyun ye example?** Dono din sookhe hain. Total 0 hai aur geele dinon ki ginti 0 hai. Statement kehta hai average 0 print karo. Jo code pehle divide kare aur baad me check kare, wo is sawaal par crash ho jaayega.

**Example 3:** 3 din, har ek 10^9, sawaal `1 3` → `3000000000 1000000000`.

**Kyun ye example?** Har akeli reading `int` me aa jaati hai. Total 3 · 10^9 nahi aata: sabse bada `int` 2147483647 hai, lagbhag 2.1 · 10^9. Jo program apna running total `int` me rakhe, wo yahan negative number print karta hai. Samples ye case nahi dikhate, par hidden tests dikhate hain.

**Example 4:** sample 2, 4 din `5 5 0 6`, sawaal `2 4` → `11 5`.

**Kyun ye example?** Total 5 + 0 + 6 = 11 hai, 2 geele dinon par, to 5.5, neeche round karke 5. Sawaal din 2 se shuru hota hai. Jo program din `l` ko shaamil karna bhool jaaye, use 0 + 6 = 6 milta hai 1 geele din par, aur wo `6 6` print karta hai.

Kisi bhi code se pehle ye edge cases yaad rakho:

- `l = r`: 1 din. Total `a_l` hai, aur average bhi `a_l` (ya 0 agar wo din sookha hai).
- `l = 1`: range bilkul pehle din se shuru hoti hai. Jo formula "`l` se pehle wala din" dekhta hai, use tab bhi chalna chahiye.
- `r = n`: range aakhri din par khatm hoti hai.
- Sirf sookhe dinon wali range: total 0, average 0.
- Bahut saare sookhe dinon me 1 geela din: average us din ki reading ke barabar hai.

### Brute force

Har sawaal ke liye din `l` se din `r` tak chalo, baarish jodo aur geele din gino. Phir divide karo, jab tak ginti 0 na ho.

```
for each question (l, r):
    total = 0, days = 0
    for d = l .. r:
        total = total + a[d]
        if a[d] > 0: days = days + 1
    avg = total / days if days > 0 else 0
    print total, avg
```

Ye sahi hai, aur agar tumhe apne fast solution ke liye checker chahiye to sabse pehle yahi likhna chahiye. Par har sawaal saare `n` din le sakta hai. `n = q = 10^5` ke saath ye 10^10 additions hain. C++ me ye kai seconds hain; Python me minutes. Hamara Python version jo har sawaal ke liye list slice karta hai, 30000 lambe sawaalon wale test par 20 seconds se zyaada chala aur khatm nahi hua.

**Ye dheema kyun hai?** Kyunki overlap karne wale 2 sawaal wahi din phir se jodte hain. Sawaal `1 7` aur sawaal `3 6` dono din 3, 4, 5 aur 6 jodte hain. 10^5 sawaalon ke saath zyaadatar din hazaaron baar jode jaate hain.

### Optimal

Idea ye hai ki har din theek ek baar jodo, kisi bhi sawaal ko padhne se pehle, aur running totals rakh lo.

`pre[i]` define karo = din 1 se `i` tak ki baarish, `pre[0] = 0` ke saath. Ye 1 pass me banta hai:

```
pre[0] = 0
for i = 1 .. n: pre[i] = pre[i - 1] + a[i]
```

Ab din `l` se `r` tak ki baarish = din 1 se `r` tak ki baarish minus din 1 se `l - 1` tak ki baarish:

```
total(l, r) = pre[r] - pre[l - 1]
```

Ye sateek kyun hai? `pre[r]` hai `a_1 + ... + a_(l-1) + a_l + ... + a_r`. `pre[l - 1]` hai `a_1 + ... + a_(l-1)`. Ghatao, aur pehla hissa cancel ho jaata hai. Jo bachta hai wo `a_l + ... + a_r` hai: theek wahi din jo hume chahiye, din `l` milakar.

Wahi trick geele din ginti hai. `wet[i]` define karo = din 1 se `i` tak kitne din geele hain, `wet[0] = 0` ke saath:

```
for i = 1 .. n: wet[i] = wet[i - 1] + (1 if a[i] > 0 else 0)
```

Phir `l..r` me geele dinon ki ginti `wet[r] - wet[l - 1]` hai. Ye wahi cancellation hai, jahan har geela din 1 aur har sookha din 0 gina jaata hai.

To har sawaal 2 subtractions aur zyaada se zyaada 1 division leta hai:

```
total = pre[r] - pre[l - 1]
days  = wet[r] - wet[l - 1]
avg   = total / days if days > 0 else 0
```

Sample 1 par, `a = 12 0 30 0 0 45 8` ke saath:

```
i     : 0   1   2   3   4   5   6   7
pre   : 0  12  12  42  42  42  87  95
wet   : 0   1   1   2   2   2   3   4
```

Sawaal `3 6`: total = `pre[6] - pre[2]` = 87 - 12 = 75, days = `wet[6] - wet[2]` = 3 - 1 = 2, average 75 / 2 = 37. Sawaal `2 5`: total = 42 - 12 = 30, days = 2 - 1 = 1, average 30. Sawaal `4 5`: total = 42 - 42 = 0, days = 2 - 2 = 0, to average 0 bina divide kiye. Saari 4 lines expected output se milti hain.

**`pre[0] = 0` kyun zaroori hai.** Formula `pre[l - 1]` use karta hai. `l = 1` ke liye wo `pre[0]` hai. Arrays ko `n` se 1 lamba banana, aage ek 0 ke saath, matlab formula har `l` ke liye bina kisi special case ke chalta hai. Agar tum din 0 se index karte ho, to formula 0-based me `pre[r + 1] - pre[l]` ban jaata hai. 1 convention chuno aur usi par tike raho.

**Galat mod 1: `pre[l]` ghatana.** `pre[r] - pre[l]` likhne ka mann karta hai, kyunki "`l` se `r` tak" sunne me "`r` minus `l`" jaisa lagta hai. **Lekin ye galat jawab deta hai!** `pre[r] - pre[l]` hai `a_(l+1) + ... + a_r`: ye din `l` ko chhod deta hai. Sample 2 par sawaal `2 4` ban jaata hai `pre[4] - pre[2]` = 16 - 10 = 6, 11 ki jagah, aur geele dinon ki ginti 2 ki jagah 1. Is bug wala hamara Java version `6 6` print karta hai, aur ek din ke sawaal `l = r` ke liye hamesha `0 0` print karta hai. Fix hai `l - 1`: hum din `l` se **pehle** ka sab hataate hain, din `l` khud nahi.

**Galat mod 2: `int` prefix array.** C++ me `vector<int> pre(n + 1)` likhna natural lagta hai kyunki har `a_i` `int` me aa jaata hai. Par `pre[i]` 10^9 tak ki 10^5 readings ka sum hai, to ye 10^14 tak pahunch sakta hai. Jaise hi ye 2147483647 paar karta hai, ghoom kar negative number ban jaata hai. C++ me signed overflow undefined behaviour hai; practice me ye ghoom jaata hai. Java me language ke rules se ghoomta hai.

Ab ajeeb hissa, aur contest me ye bug itna khatarnaak kyun hai. Ghoomne ke saath bhi `pre[r] - pre[l - 1]` tab tak sahi rehta hai jab tak range ka asli total `int` me aata hai, kyunki 2 wrap-arounds cancel ho jaate hain. To bug sirf un sawaalon par dikhta hai jinka apna total lagbhag 2.1 · 10^9 paar karta hai. Samples ke totals chhote hain, badi readings par chhote sawaal bhi sahi aate hain, aur program un sab ko pass karta hai. Phir badi readings ki lambi range wala 1 hidden test negative total print karta hai. `pre` ke liye C++ me `long long` aur Java me `long` use karo, aur `total` aur `avg` ke liye bhi. `wet` `int` reh sakta hai, kyunki wo zyaada se zyaada 10^5 hai.

**Galat mod 3: saare dinon se divide karna.** `total / (r - l + 1)` likhna seedha average hai. Statement ye nahi maangta. Sample 1 ke sawaal `1 7` par ye 23 ki jagah 13 print karta hai. Ye samples pakad lete hain, aur isiliye submit se pehle unhe chalana chahiye.

**Galat mod 4: check se pehle divide karna.** `days = 0` ke saath `total / days` Java me `ArithmeticException` phenkta hai aur C++ program ko signal se maar deta hai. Python `ZeroDivisionError` deta hai. Check `days > 0` pehle aana chahiye. Sample 1 ka sawaal 3 ise pakadta hai.

> **Note:** "Range sum, bahut saare sawaal" prefix array ka signal hai. "Range me kisi cheez ki ginti" bhi wahi signal hai: 0s aur 1s ka doosra prefix array banao. Tum jitne chaho utne aise arrays usi loop me bana sakte ho.

**C++.** `n` aur `q` padho, phir readings `long long` me. `pre` ko `vector<long long>` aur `wet` ko `vector<int>` rakho. Har sawaal ka jawab do aur `to_string` se 1 output string me jodo. `ios::sync_with_stdio(false)` aur `cin.tie(nullptr)` ke saath 3 · 10^5 numbers padhna kaafi fast hai.

**Java.** `StringTokenizer` ke saath `BufferedReader` use karo, `Scanner` nahi: `Scanner` 3 · 10^5 tokens par dheema hai. Har reading `Long.parseLong` se parse karo. Lines 1 `StringBuilder` me jodo aur aakhir me ek baar print karo.

**Python.** Saare tokens ek saath `sys.stdin.buffer.read().split()` se padho. Python integers overflow nahi hote, to galat mod 2 ka jaal yahan hai hi nahi. Par har sawaal ke liye `a[l - 1:r]` slice karna brute force wala jaal hai: chhota dikhta hai, aur har baar `n` tak values copy karta hai.

## Code likho

Type karne se pehle check karo:

- Kya dono arrays `n + 1` length ke hain, index 0 par 0 ke saath?
- Kya har sawaal `pre[l - 1]` ghatata hai, `pre[l]` nahi?
- Kya C++ aur Java me `pre` (aur `total`) 64-bit hai?
- Kya division se pehle `days > 0` check hota hai?
- Kya output 1 string me banta hai aur ek baar print hota hai?

[[code-tabs]]

Saare 5 versions wahi 2 steps follow karte hain. Pehla loop `pre` aur `wet` saath me banata hai, 1 din ek baar me. Doosra loop har sawaal padhta hai, 2 subtractions karta hai, divide sirf tab karta hai jab koi geela din ho, aur 1 line jodta hai. JavaScript version totals ko normal numbers me rakhta hai, jo safe hai kyunki 10^14 2^53 se bahut neeche hai, aur apne neeche round kiye average ko exact products se check karta hai.

## Jaancho aur seekho

Chalo Python version ko sample 2 par dekhte hain: 4 din `5 5 0 6` aur 4 sawaal.

[[visual:rain-dry-run]]

Pehla loop 2 arrays bharta hai. Din 1 ke baad `pre[1] = 5` aur `wet[1] = 1`. Din 2 ke baad `pre[2] = 10` aur `wet[2] = 2`. Din 3 sookha hai: `pre[3]` 10 hi rehta hai, aur `wet[3]` 2 hi rehta hai. Din 4 ke baad `pre[4] = 16` aur `wet[4] = 3`. Phir sawaal. Sawaal `1 1` deta hai `pre[1] - pre[0]` = 5, 1 geele din par: `5 5`. Sawaal `3 3` deta hai 0, 0 geele dinon par: `0 0`, bina division ke. Sawaal `1 4` deta hai 16, 3 geele dinon par: 5.33, neeche round karke 5. Sawaal `2 4` deta hai `pre[4] - pre[1]` = 11, `wet[4] - wet[1]` = 2 geele dinon par: 5.5, neeche round karke 5.

Edge cases haath se:

- `n = 1`, reading 0, sawaal `1 1`: `0 0`.
- `n = 1`, reading 7, sawaal `1 1`: `7 7`.
- 10^9 ki 3 readings, sawaal `1 3`: `3000000000 1000000000`. Ye sabse chhota test hai jo `int` prefix array ko tod deta hai.
- Sookhe dinon me 1 geela din: average us din ki reading hai.

Phir bahut saare chhote random inputs par brute force ke against stress test:

```
for i in $(seq 1 300); do
  echo "$i 0 0 small" | python3 gen.py > t.in
  python3 brute.py < t.in > a.out
  ./ref < t.in > b.out
  cmp -s a.out b.out || { echo "differ on seed $i"; cat t.in; break; }
done
```

Hamara solution saare 300 par match hua. Chhota generator lagbhag 40% din sookhe banata hai, to sirf-sookhi ranges aksar aati hain, aur kabhi-kabhi 10^9 ke paas ki reading bhi daalta hai.

> **Note:** Chhote random numbers wala stress test kabhi overflow bug nahi pakadta. Limits ki sabse badi values wala 1 haath se bana test jodo, aur output dekho: negative total turant khatre ka nishaan hai.

**Time complexity:** O(`n + q`). 2 arrays banana dinon par 1 pass hai, aur har sawaal ka jawab O(1) me aata hai.

**Space complexity:** O(`n`), 2 prefix arrays ke liye.

Dilchasp baatein:

- **Ek baar banao, kai baar jawab do.** Brute force kaam har sawaal par karta hai; prefix arrays har din par. Jab `q` bada ho, poora fark yahi hai.
- **Ginti 0s aur 1s ka sum hai.** Kisi fixed property ke baare me koi bhi "is range me kitne" sawaal ek indicator ka prefix sum ban jaata hai.
- **Overflow subtraction ke peeche chhup sakta hai.** Ghoomne wale arithmetic me galat `int` prefix array chhoti ranges ke liye sahi jawab deta hai, to bug har sample se bach nikalta hai.

Humne kaise test kiya:

- Brute force ne 300 chhote random inputs check kiye.
- Haath se likhe tests `l = r`, `l = 1`, `r = n`, sirf-sookhi ranges aur rounding cover karte hain.
- Lambi ranges par 10^9 ke paas ki readings `int` prefix array pakadti hain.
- 30000 sawaal jo har ek lagbhag saare 10^5 din lete hain, har sawaal wala loop pakadte hain.

Aam galtiyaan:

- `pre[l - 1]` ki jagah `pre[l]` ghatana.
- Running total 32-bit `int` me rakhna.
- Geele dinon ki ginti ki jagah `r - l + 1` se divide karna.
- Koi geela din hai ye check karne se pehle divide karna.
- Har sawaal ke liye range par slice ya loop karna.

**Live contest me penalty dilane wali sabse sambhav galti: `int` prefix array.** Ye dono samples aur haath se try kiya har chhota test pass karta hai, to tum bharose se submit karte ho, aur verdict hidden test par wrong answer aata hai. Submit se pehle sabse badi value ko sabse badi ginti se guna karo: 10^9 · 10^5 = 10^14 ko 64 bits chahiye.

Is set ki related problems: `pair-total-count` (problem A4, isse theek pehle wali) aur `budget-basket-queries` (problem A6: phir se prefix sums, sorted prices par search ke saath).

Interview follow-ups:

- **Agar sawaalon ke beech koi reading badal sake to?** Har badlaav ke baad prefix array dobara banana padega, har update O(`n`). Fenwick tree updates aur range sums dono O(`log n`) me rakhta hai.
- **Agar average nearest whole number tak round karna ho to?** Integers me `(2 · total + days) / (2 · days)` nikalo, jo aadhe ko upar round karta hai. Phir bhi floating point nahi.
- **Agar sawaal theek `k` dinon ka sabse geela hissa maange to?** Saare starts par chalo: din `s..s+k-1` ki baarish `pre[s + k - 1] - pre[s - 1]` hai, to saare `n - k + 1` hisse O(`n`) lete hain.

**Revision card:** aage 0 wale 2 prefix arrays: baarish ke liye `pre` (64-bit) aur geele dinon ki ginti ke liye `wet`. Har sawaal `pre[r] - pre[l - 1]` aur `wet[r] - wet[l - 1]` hai, phir 1 division sirf tab jab ginti 0 se upar ho. O(`n + q`).

**Har din ek baar jodo, `l - 1` ghatao `l` nahi, totals 64 bits me rakho, aur divide karne se pehle zero geele din check karo.**
