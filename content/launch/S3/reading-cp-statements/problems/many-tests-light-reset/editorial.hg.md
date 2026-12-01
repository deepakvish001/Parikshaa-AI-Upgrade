## Samasya

**`t` buses hain. Har bus ke paas `n` tickets ka log hai, jin par 1 se 10^6 tak ke stop codes hain. Har bus ke liye wo stop code print karo jo sabse zyaada tickets par hai (tie par sabse chhota code), aur wo kitne tickets par hai. Saari buses milkar zyaada se zyaada 2 · 10^5 tickets rakhti hain.**

```
Input:
3
5
4 7 4 9 7
1
1000000
6
2 2 3 3 3 2

Output:
4 2
1000000 1
2 3
```

Bus 1 me stop 4 ke 2 tickets hain aur stop 7 ke 2, to chhota code 4 jeet-ta hai. Bus 2 me 1 ticket hai. Bus 3 me stop 2 ke 3 tickets aur stop 3 ke 3, to 2 jeet-ta hai.

## Samasya samjho

**Statement padhna.** Yahan ginti aasaan hai. Ye problem input format aur limits ko waise padhne ke baare me hai jaise contest statement unka matlab rakhta hai. 4 chhote phrases poora solution tay karte hain, aur neeche ka har galat solution unme se 1 ko jaldi me padhne se aata hai.

Apne shabdon me: Farhan ke paas `t` alag ticket logs hain, har bus ka 1. Har log ke liye use sabse common number chahiye aur wo kitni baar aata hai. Agar 2 numbers barabar common hain, to chhota number jeet-ta hai.

Ab phrases, 1 ke baad 1:

- **"`t` buses (test cases)".** Input me kai chhoti problems hain, 1 ke baad doosri. Contest input ki yahi aam shakal hai: pehle `t`, phir har test case apne block me. Hamara program wahi kaam `t` baar karta hai, aur har jawab apni line par jaata hai.
- **"saari buses par `n` ka sum zyaada se zyaada 2 · 10^5 hai".** Ye statement ki sabse zaroori line hai. Ye sirf "har bus me zyaada se zyaada 2 · 10^5 tickets" kehkar ruk nahi jaati. Ye kehti hai ki **saari** buses ke tickets milkar zyaada se zyaada 2 · 10^5 hain. To agar 10^5 buses hain, to unme se zyaadatar chhoti hain, aksar 1 ya 2 tickets wali.
- **"1 se 10^6 tak ka number".** Stop codes values hain, positions nahi. Sirf 2 tickets wali bus par bhi code 999999 ho sakta hai.
- **"Har bus ek alag log hai".** Bus 1 ka ticket bus 2 ke liye kabhi nahi ginta. 1 bus ke baare me jo bhi yaad rakha, wo agli bus se pehle bhoolna hoga.

Phir tie ka rule: **"un codes me sabse chhota"**. To har line ka theek 1 sahi jawab hai.

Ab limits ko budget me badlo. Ek achha program 1 second me lagbhag 10^8 simple steps karta hai.

- `t` 10^5 tak hai.
- Code 10^6 tak hai, to code se indexed count table me 10^6 + 1 cells hain.
- `t · 10^6 = 10^11`. Jo plan har bus par poori table ko ek baar chhoota hai, wo lagbhag 1000 guna slow hai.
- `n` ka sum 2 · 10^5 tak hai. Jo plan har ticket par kuch steps karta hai, wo kul milakar lagbhag 10^6 steps karta hai: bahut tez.

To is problem ka rule seedha hai: **1 bus ka kaam us bus ke `n` par depend kare, 10^6 par nahi aur `t` par nahi.**

Output ke sawaal:

- Kya print karna hai? `t` lines, input ke order me, har line me 2 numbers: code aur uski ginti.
- Kya kisi bus ka jawab nahi hota? Nahi. Har bus me `n ≥ 1` tickets hain.

> **Note:** Jab statement kehta hai "saare test cases par `n` ka sum X se zyaada nahi", to wo ek saath ek waada aur ek chetavni de raha hai. Waada: kul input chhota hai. Chetavni: `t` bada ho sakta hai, to har test case ka koi bhi fixed kharcha `t` se guna hota hai.

## Hal tak pahuncho

Pehle chhote examples haath se karte hain. Neeche ka har example 1 khaas galat padhai ko todne ke liye chuna gaya hai.

**Example 1:** sample 1, 3 buses `4 7 4 9 7`, `1000000` aur `2 2 3 3 3 2`.

**Kyun ye example?** Ye tie rule ko do baar aur sabse bade code ko ek baar check karta hai. Bus 1 me ginti hai 4 → 2, 7 → 2, 9 → 1. 2 codes top ginti share karte hain, aur statement kehta hai chhota code jeete, to hum `4 2` print karte hain. Bus 3 me 2 aur 3 dono ke 3 tickets hain, aur hum `2 3` print karte hain. Bus 2 me code 1000000 hai, to table me index 10^6 wala cell chahiye: theek 10^6 size ki table 1 cell chhoti padegi.

**Example 2:** sample 2, buses `5 5 8 8` aur `8 6 6`.

**Kyun ye example?** Ye "har bus ek alag log hai" ko test karta hai. Bus 1 `5 2` deti hai: 5 aur 8 me tie, chhota code. Akeli bus 2 me stop 8 ek baar aur stop 6 do baar hai, to jawab `6 2` hai. Ab socho ek program jo bus 1 ke baad apni ginti saaf karna bhool gaya. Tab bus 2 shuru hote hi stop 8 ke 2 tickets pehle se hain, aur uska teesra ticket 3 bana deta hai. Wo program `8 3` print karta hai. Ye galti akeli bus par dikhti nahi aur doosri par turant dikh jaati hai.

**Example 3:** buses `1 2 3` aur `3 2 1`.

**Kyun ye example?** Ye ek chupi galti test karta hai: galat cells saaf karna. Bus 1 ke baad cells `cnt[1]`, `cnt[2]` aur `cnt[3]` me se har ek me 1 hai. Maan lo program "pehle `n` cells" saaf karta hai, yaani `cnt[0]`, `cnt[1]` aur `cnt[2]`. Tab `cnt[3]` me abhi bhi 1 hai. Bus 2 me pehla ticket stop 3 ka hai, aur uski ginti 2 ho jaati hai. Baaki har code 1 par khatam hota hai. Program `1 1` ki jagah `3 2` print karta hai.

Edge cases, code se pehle likh lo:

- 1 bus, 1 ticket: jawab wahi code, ginti 1.
- Har code barabar tickets par: sabse chhota code jeet-ta hai.
- Wahi bus kai baar: har jawab same hona chahiye.
- Codes 1 aur 10^6: table ke 2 sire.
- 10^5 buses, har ek me 1 ticket: wo case jo har bus ke fixed kharche ki saza deta hai.
- 1 bus, 2 · 10^5 tickets, sab 1 code ke: ginti 2 · 10^5 tak pahunchti hai.

### Brute force

Sabse seedha plan: har bus ke liye 10^6 + 1 zeros ki saaf table se shuru karo, codes gino, aur best chuno.

```
for each bus:
    cnt = 10^6 + 1 zeros          # or memset(cnt, 0, sizeof cnt)
    for each code x of the bus: cnt[x] += 1
    best = the code with the largest cnt, smallest code on a tie
    print best, cnt[best]
```

Ye saaf taur par sahi hai. Har bus khaali se shuru hoti hai, to 1 bus se agli me kuch nahi rista. Par iska kharcha dekho. Table banana ya saaf karna 10^6 steps leta hai, aur ye `t` baar hota hai. `t = 10^5` par ye 10^11 steps hain, ek bhi ticket padhne se pehle. Hamara `memset` wala C++ version 10^5 buses, har ek me 1 ticket wale test par 17.9 seconds laga. Tez solution usi test par 0.02 seconds leta hai.

Ek aur brute force hai jo saaf taur par sahi hai aur bilkul slow nahi: har bus ke liye nayi dictionary (`map`, `HashMap`, `dict`). Nayi khaali dictionary banana lagbhag muft hai, aur wo sirf un codes se badhti hai jo sach me aate hain. Hamara checker program, `brute.py`, theek yahi karta hai. To dikkat "har bus ki table" nahi hai. Dikkat har bus par **10^6 size** ki table hai.

### Optimal

Bus ginne ke theek baad table dekho. Kaunse cells 0 nahi hain? Sirf un codes ke cells jo is bus me aaye. `n` tickets wali bus zyaada se zyaada `n` cells chhoti hai. Baaki 10^6 cells abhi bhi 0 hain. Unhe dobara saaf karna seedha barbaadi hai.

To hum poore program ke liye 1 table rakhte hain, ek baar banayi hui, aur har bus ke baad sirf wahi saaf karte hain jo is bus ne chhua:

```
cnt = 10^6 + 1 zeros               # once, before the first bus
for each bus:
    best_v = 0, best_c = 0
    for each code x of the bus:
        cnt[x] += 1
        c = cnt[x]
        if c > best_c or (c == best_c and x < best_v):
            best_v = x, best_c = c
    print best_v, best_c
    for each code x of the bus:
        cnt[x] = 0
```

Ye sahi kyun hai? Hum 1 waada nibhaate hain: **har bus ki shuruaat me poori table 0 hai**. Pehli bus se pehle ye sach hai, kyunki table zeros se bani. Agar kisi bus ki shuruaat me ye sach hai, to bus ke dauraan sirf is bus ke codes ke cells badalte hain. Doosra loop un sab cells ko wapas 0 karta hai. Jo code 3 baar aata hai, wo teen baar 0 hota hai, jisse koi nuksaan nahi. To agli bus ki shuruaat me table phir poori 0 hai. Is waade ke saath har bus aise gini jaati hai jaise uske paas nayi table ho, jo brute force hai.

Chalta best sahi jawab kyun deta hai? Bus ke dauraan ginti sirf badhti hai. Maan lo aakhri top ginti `C` hai. `C` ginti wala har code kisi ticket par `C` tak pahunchta hai, aur us pal wo current best se compare hota hai. Current best ki ginti kabhi `C` se upar nahi hoti. To code tab jagah le leta hai jab uska code chhota ho, ya best ki ginti abhi `C` se neeche ho. Jo code kabhi `C` tak nahi pahunchta, wo tabhi tak best reh sakta hai jab tak koi code `C` tak na pahunche. To aakhir me `best_c = C`, aur `best_v` wo sabse chhota code hai jo `C` tak pahuncha.

Example 2 par: bus 1 gin-ti hai 5 → 1, 5 → 2, 8 → 1, 8 → 2. Best pehle 5 with 1 banta hai, phir 5 with 2. Jab 8 2 par pahunchta hai to tie hota hai, par 8 5 se chhota nahi, to 5 rehta hai. Hum `5 2` print karte hain aur `cnt[5]` do baar aur `cnt[8]` do baar saaf karte hain. Bus 2 saaf shuru hoti hai: 8 → 1 (best 8 with 1), 6 → 1 (tie, 6 chhota hai, best 6 with 1), 6 → 2 (best 6 with 2). Hum `6 2` print karte hain.

Kharcha: har ticket do baar dekha jaata hai, ek baar ginne ke liye aur ek baar saaf karne ke liye. Saari buses par ye 2 · (`n` ka sum) ≤ 4 · 10^5 steps hai. Table ek baar banti hai: 10^6 steps. Kuch bhi akele `t` par depend nahi karta.

**Galat mod 1: pehle `n` cells saaf karo.** "Sirf `n` reset karo" sunne me "`n` cells reset karo" jaisa lagta hai, aur pehle `n` cells likhna sabse aasaan hai: `for i in 0..n-1: cnt[i] = 0`. **Lekin ye galat jawab deta hai!** Bus ne jo cells use kiye wo uske **codes** se indexed hain, list ki positions 0, 1, 2 se nahi. Example 3 par ye `cnt[0]`, `cnt[1]` aur `cnt[2]` saaf karta hai, jabki `cnt[3]` me 1 bacha rehta hai, aur bus 2 `1 1` ki jagah `3 2` print karti hai. Sample 2 par ye bus 1 ke baad `cnt[0..3]` saaf karta hai aur stop 8 ke 2 tickets rakh leta hai, to `8 3` print karta hai. Ye har us test ko pass karta hai jisme har code sanyog se `n` se neeche ho, isliye ye kuch chhote tests me bach jaata hai.

**Galat mod 2: bilkul saaf na karna.** Program input format padhta hai, `t` dekhta hai, purane ek-bus code ko loop me lapet deta hai, aur bhool jaata hai ki ab table buses ke beech zinda hai. Sample 2 par ye bus 2 ke liye `8 3` print karta hai. Multi-test problems par ye sabse aam galti hai, aur samples ise aksar pakad lete hain, agar tum unhe chalao.

**Galat mod 3: har baar poori table saaf karo.** Ye `memset` wala brute force hai. Output sahi, par 10^11 steps. Yahi jaal har language me hai: Java me `Arrays.fill(cnt, 0)`, Python me loop ke andar `cnt = [0] * (10**6 + 1)`, C++ me loop ke andar `vector<int> cnt(1000001)`. Har 1 ek line jaisa dikhta hai, aur har 1 har bus par 10^6 steps leta hai.

> **Note:** Jo line sasti dikhti hai wo hamesha sasti nahi hoti. `memset`, `fill`, `assign` aur `M` size ki nayi list banana, sab `M` steps lete hain. `t` baar chalne wale loop ke andar, guna karo.

**Har bus ki dictionary theek hai.** Har bus ke liye naya `unordered_map<int,int>` (C++), `HashMap<Integer,Integer>` (Java) ya `dict` (Python) sirf `O(n)` kaam karta hai, to pass hota hai. Ye array se ek constant factor slow hai, par yahan limit ke andar aaraam se. C++ me 1 saavdhaani: usi `unordered_map` par baar baar `clear()` hamesha sasta nahi. Aam GCC library me `clear()` poore bucket array ko bhi poncchta hai, aur wo array ek badi bus ke baad chhota nahi hota. Ek badi bus ke baad 10^5 chhoti buses tab bahut mehngi pad sakti hain. Loop ke andar naya map banana isse bachata hai.

**C++ details.** Table ko global `static int cnt[1000001];` banao. Globals 0 se shuru hote hain, aur `main` ke andar 4 MB array stack par baithta hai, jo kuch systems par default 1 MB hota hai. `ios::sync_with_stdio(false)` aur `cin.tie(nullptr)` use karo, aur output 1 string me banao.

**Java details.** `static int[] cnt = new int[1000001];` ek baar banta hai aur 0 se shuru hota hai. Tez reader se padho: input me 3 · 10^5 lines ho sakti hain, aur `Scanner` uske liye bahut slow hai. Output `StringBuilder` me jama karo aur ek baar print karo.

**Python details.** `cnt = [0] * (10**6 + 1)` ek baar, upar banao. Saara input `sys.stdin.buffer.read().split()` se padho aur tokens par ek index chalao; `input()` se 3 · 10^5 baar line-line padhna slow hai.

## Code likho

Type karne se pehle, statement se ek chhoti checklist:

- Kya table ek baar bani hai, buses wale loop ke bahar?
- Kya table me 10^6 + 1 cells hain, taaki index 10^6 maujood ho?
- Har bus ke baad kya theek is bus ke codes ke cells saaf hote hain?
- Kya tie rule `c == best_c and x < best_v` hai, taaki chhota code jeete?
- Kya har bus theek 1 line print karti hai, input ke order me?

Current bus ke codes hum ek chhoti list me rakhte hain, kyunki unki zaroorat do baar hai: ek baar ginne ke liye aur ek baar saaf karne ke liye. C++ me hum 1 `vector<int>` ko `resize(n)` ke saath dobara use karte hain, to vector ke paas jo memory pehle se hai uske alawa har bus par kuch allocate nahi hota.

[[code-tabs]]

C++ code `cnt` ko global array aur `vals` ko dobara use hone wala vector rakhta hai. Java code apne chhote reader se bytes padhta hai aur `cnt` ko static array rakhta hai. Python code ek index `pos` ke saath tokens par chalta hai; `vals` 1 bus ke tokens ka slice hai, jo do baar padha jaata hai. Ye 3 aakhir me 1 buffer se print karte hain.

## Jaancho aur seekho

Chalo code ko 2 chhoti buses par dekhte hain: `5 8 5` aur `8 6`.

[[visual:light-reset-dry-run]]

Bus 1: stop 5 ko ginti 1 milti hai aur wo best banta hai. Stop 8 ko ginti 1 milti hai, tie, par 8 chhota nahi, to 5 rehta hai. Stop 5 ko ginti 2 milti hai: naya best 5 with 2. Line `5 2` print hoti hai. Phir saaf karne wala loop 5, 8 aur 5 par dobara jaata hai aur unke cells 0 karta hai. Bus 2: stop 8 ko ginti 1 milti hai, 2 nahi, kyunki uska cell saaf ho chuka tha. Stop 6 ko ginti 1 milti hai, tie hota hai, aur wo jeet-ta hai kyunki 6 8 se chhota hai. Line `6 1` print hoti hai, aur 8 aur 6 ke cells saaf hote hain. Table phir poori 0 hai, agli bus ke liye taiyaar.

Pehle teeno 3 samples chalao aur character by character compare karo. Akela sample 2 hamare 3 galat solutions me se 2 ko pakad leta hai. Phir edge cases haath se check karo:

- `1 2 3` phir `3 2 1`: dono jawab `1 1`. Jo program cells 0..n-1 saaf karta hai wo doosri bus ke liye `3 2` print karta hai.
- `7 7` 3 baar: har jawab `7 2`. Bina saaf kiye jawab badhte jaate hain: `7 2`, `7 4`, `7 6`.
- `6 5 4 6 5 4`: ginti 2 par 3-tarfa tie, aur jawab `4 2`.

Phir stress test: nayi dictionary wala brute force hamare tez solution ke khilaaf, bahut saare chhote random inputs par, codes 1 se 6 tak, taaki ties aur repeats har jagah hon.

```
for i in $(seq 1 300); do
  echo "$i 6 small" | python3 gen.py > t.in
  python3 brute.py < t.in > a.out
  ./ref < t.in > b.out
  cmp -s a.out b.out || { echo "differ on seed $i"; cat t.in; break; }
done
```

Hamara solution saare 300 par match hua. Time limit ke liye jo test maayne rakhta hai wo sabse badi bus nahi, sabse zyaada buses hai: 10^5 buses, har ek me 1 ticket. Wahan hamara solution 0.02 seconds laga, aur `memset` version 17.9 seconds.

> **Note:** Multi-test problem par hamesha 2 tarah ke bade test banao: 1 bahut bada test case, aur chhote test cases ki sabse badi mumkin ginti. Ye alag galtiyan pakadte hain. Pehla har element ke slow kaam ko pakadta hai; doosra har test case ke fixed kaam ko.

**Time complexity:** O(10^6 + `n` ka sum). Table ek baar banti hai, aur har ticket do baar dekha jaata hai.

**Space complexity:** table ke liye O(10^6), plus current bus ke codes ke liye O(`n`).

Dilchasp baatein:

- **Sirf wahi saaf karo jo tumne ganda kiya.** Jo cells ek test case ne badle, wo theek wahi hain jo tum uske input se dobara dhoondh sakte ho. Ye idea kisi bhi dobara use hone wale array par chalta hai: counts, "visited" marks, distances.
- **Positions values nahi hain.** `cnt` code se indexed hai, to saaf karne wale cells `cnt[a_i]` hain, `cnt[i]` nahi.
- **Sum limit saare tests ka milkar budget hai.** Ye har test par `O(n)` ki ijaazat deta hai, aur bade fixed `M` ke liye har test par `O(M)` mana karta hai.

Aam galtiyan:

- Har test case par poori table saaf karna (TLE).
- Bilkul saaf na karna (doosre test case par WA).
- Use hui values ki jagah cells 0..n-1 saaf karna (WA).
- 10^6 size ki table, code 10^6 ke liye 1 cell chhoti.
- Tie par codes compare karte waqt `<` ki jagah `<=`: tab bada code jeet jaata hai.

Is chapter ke related problems: `is-it-a-permutation` (ek aur har-test table jise dhyaan se saaf karna hota hai) aur `yes-in-any-case` (kai test cases, har ek ka 1 chhota jawab).

Interview follow-ups:

- **Agar codes 10^9 tak jaayein?** 10^9 cells ki table memory me nahi aati. Har test ki dictionary use karo, ya 1 bus ke codes sort karke barabar values ke runs gino: har bus par `O(n log n)`, jo phir bhi chhote total tak judta hai.
- **Kya saaf karne wala loop hata sakte hain?** Haan, stamp se. Ek doosra array `seen[x]` rakho jisme us aakhri bus ka number ho jisne `x` chhua. Jab `x` ka ticket aaye aur `seen[x]` current bus na ho, to `cnt[x]` ko 0 maano aur `seen[x]` ko current bus set karo. Tab table kabhi saaf hi nahi hoti.
- **Agar top ginti wale har code ko print karna ho?** Pehle jaisa gino, phir bus ke codes par ek baar aur chalo aur `cnt[x] == best_c` wale codes jama karo, har 1 ek baar, sorted.
- **Agar ek hi bus me 10^6 tickets hon par bus sirf 1 ho?** Tab poori table ek baar saaf karna theek hai. Khatra hamesha fixed kharche aur `t` ka guna hai.

**Test cases ke beech array saaf karne se pehle poochho ki is test case ne asal me kaunse cells badle, aur sirf unhe saaf karo.**
