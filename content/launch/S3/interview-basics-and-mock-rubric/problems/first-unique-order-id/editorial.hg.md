## Samasya

**Order ids 1 1 karke aate hain. Har order ke baad ab tak ka sabse pehla id print karo jo theek ek baar aaya ho, ya `NONE`.**

```
Input:
7
412 87 412 905 87 33 905

Output:
412
412
87
87
905
905
33
```

412 tab tak screen par hai jab tak wo dobara nahi aata. Phir 87 jagah leta hai, phir 905, aur aakhir me sirf 33 akela bachta hai.

## Samasya samjho

Ye ek classic "live design karo" interview sawaal hai: input ek stream hai, aur har item ke baad jawab taiyaar hona chahiye. Interviewer rubric ke 4 hisse score karta hai: problem solving, coding, communication aur testing. Yahan problem solving kisi bhi data structure se pehle shuru hota hai: statement 3 chhote rules chhodta hai jo dhyaan rakhne wala candidate bol kar check karta hai.

**Pehle ye sawaal poochho.**

1. **Input format: id dikhta kaisa hai?** Pehli line me `n` hai. Doosri line me `n` ids hain, har ek 1 se 8 digits ki string. Ids numbers jaise dikhte hain, isliye agla sawaal zaroori hai.
2. **Id number hai ya string? Kya `0450` aur `450` same hain?** Statement kehta hai ki ye alag orders hain, bilkul jaise likhe hain waise compare hote hain. To hum ids ko strings rakhte hain aur bilkul waise print karte hain jaise diye gaye. Ye sawaal pehla jaal kholta hai: jo code ids ko `int` me padhta hai, wo 0450, 00450 aur 450 ko 1 order bana deta hai, aur sabke liye 450 print karta hai.
3. **Ranges: kitne orders?** `n` 80000 tak hai. Output me `n` lines hain, to use 1 buffer me banakar ek baar print karna hai.
4. **Edge cases: jab dikhaya gaya id dobara aaye, to jagah kaun leta hai?** Sabse pehla id jo **abhi bhi** akela hai, chahe wo bahut pehle aaya ho. Dikhaye gaye id ke baad aaye ids line me intezaar kar rahe hain. Ye sawaal doosra jaal kholta hai: jo code sirf 1 candidate rakhta hai aur line bhool jaata hai.
5. **Edge cases: kya id 3 baar aa sakta hai? Kya tab wo phir akela hai?** Aa sakta hai, aur akela nahi hai: "theek ek baar" matlab ginti 1, aur 3 1 nahi hai. Ye sawaal teesra jaal kholta hai: jo set id ko andar-bahar toggle karta hai, wo teesri copy par use wapas le aata hai.
6. **Output format: agar koi id akela na ho to?** Us line par `NONE` print karo. Har line par kuch na kuch hai.
7. **Expected complexity?** Har order ke baad hum saare pichhle orders dobara nahi chal sakte: 80000 tak steps ke 80000 walks matlab 6.4·10^9. Interviewer kul O(n) chahta hai, ya uske paas.

> **Note:** In 7 me se 3 sawaal un shabdon ke baare me hain jo maasoom dikhte hain: "id", "jagah leta hai" aur "theek ek baar". Har ek ke peeche ek bug chhupa hai jo pehla sample pass kar leta hai.

Interview ki shuruaat aisi sun sakti hai: "To ids strings hain aur main unhe waise hi print karta hoon jaise diye gaye; 0450 aur 450 alag hain. Har order ke baad main pehla id dikhata hoon, pehli baar aane ke order se, jiski ginti abhi 1 hai. Jo id do baar ya zyaada aaya, wo phir kabhi nahi dikhta, aur agar kuch akela nahi to main NONE print karta hoon. Main kul O(n) ka target rakhunga."

Hal pata nahi, par dhaancha pata hai:

```
for each order: update its count -> find the first single id by arrival -> print it or NONE
```

## Hal tak pahuncho

Hum bol kar sochte hain, sabse slow sahi idea se tez wale tak. Pehle 3 examples haath se.

**Example 1:** `412 87 412 905 87 33 905`.

**Kyun ye example?** Dikhaya gaya id 3 baar badalta hai, aur har baar agla pehle se intezaar kar raha hota hai. Chalo kaagaz par 2 cheezein rakhte hain: har id ki ginti, aur pehli baar aane ke order me ids.

```
order  id    counts after                 first arrivals      screen
1      412   412:1                        412                 412
2      87    412:1 87:1                   412 87              412
3      412   412:2 87:1                   412 87              87
4      905   412:2 87:1 905:1             412 87 905          87
5      87    412:2 87:2 905:1             412 87 905          905
6      33    ... 905:1 33:1               412 87 905 33       905
7      905   ... 905:2 33:1               412 87 905 33       33
```

Screen hamesha "first arrivals" ki wo pehli entry hai jiski ginti 1 hai.

**Example 2:** `7 7 7 31 31`.

**Kyun ye example?** Isme teesri copy hai aur ek `NONE`. Order 2 ke baad 7 ki ginti 2 hai, to kuch akela nahi: `NONE`. Order 3 ke baad 7 ki ginti 3 hai: ab bhi akela nahi, ab bhi `NONE`. Order 4 31 laata hai, to screen 31 dikhati hai, aur order 5 use phir le jaata hai: `NONE`.

**Example 3:** `0450 450 0450 00450 450`.

**Kyun ye example?** Ye sawaal 2 ke liye bana hai. Strings ki tarah ye 3 alag ids hain. Pehle 0450 dikhta hai, order 3 par repeat hota hai, aur phir 450 dikhta hai. 450 order 5 par repeat hota hai, aur 00450 dikhta hai, apne 2 zeros ke saath. Agar tum ids ko numbers ki tarah padho, to saare 5 orders "450" hain: screen ek baar 450 dikhayegi aur phir `NONE`.

Sawaalon se nikle edge cases, code se pehle likhe hue:

- 1 order: screen use dikhati hai.
- 1 id jo 5 baar aata hai: wo id, phir 4 baar `NONE`.
- Ids jo usi order me repeat hote hain jisme aaye (`1 2 3 1 2 3`): screen `NONE` par khatam hoti hai.
- Teesri copy jab doosre ids intezaar kar rahe hon.
- Ids jo sirf leading zeros me alag hain.

### Brute force

Bol kar kaho: "Seedha tareeka hai har id ki ginti rakhna aur pehli baar aane ke order me ids ki list. Har order ke baad us list ko shuru se chalo aur ginti 1 wale pehle id par ruk jao."

```
for each order x:
    if x is new: append x to history
    count[x] = count[x] + 1
    answer = NONE
    for y in history:
        if count[y] == 1: answer = y; stop
    print answer
```

Ye sahi hai: ye theek definition check karta hai, pehli baar aane ke order me. Ye teesri copy aur leading zeros bhi bina mehnat ke sambhaal leta hai, agar ginti string se rakhi jaaye.

Ab iski keemat. Best case me walk turant ruk jaata hai. Par worst case socho, jiske baare me interviewer poochega: pehle 40000 orders 20000 ids hain, har ek lagaataar do baar, aur agle 40000 orders saare naye ids hain. Har naye order ke baad walk akela id milne se pehle 20000 repeat hue ids se guzarta hai. Har id 1 dictionary lookup leta hai, to kam se kam lagbhag 40000 · 20000 = 8·10^8 lookups, plus loop ki apni keemat. Python me ye lagbhag ek minute hai, 3 seconds ki limit ke saamne.

Chalo Example 1 par hi barbaadi dekhte hain. Order 5 ke baad walk 412 (ginti 2) check karta hai, phir 87 (ginti 2), phir 905 paata hai. Order 6 ke baad wo 412 aur 87 phir check karta hai, aur 905 phir paata hai. Order 7 ke baad wo 412, 87 aur 905 check karta hai, aur 33 paata hai. Id 412 repeat hone ke baad 5 baar check hua, aur uski ginti kabhi wapas 1 nahi ho sakti thi. 7 orders par ye nuksaan nahi karta. 80000 orders par yahi poora running time hai.

### Optimal

Dekho brute force kya dohraata hai. Walk wahi repeat hue ids baar baar paar karta hai: 412 har order ke baad check hota hai, repeat hone ke kaafi baad bhi. Par jab ek id ki ginti 2 ho gayi, wo **kabhi** phir akela nahi ho sakta: ginti sirf badhti hai. To jab walk aise id ko paar kare, hum use hamesha ke liye phenk sakte hain.

Isse history list ek **queue** ban jaati hai:

```
q = empty queue of ids; count = empty map
for each order x:
    count[x] = count[x] + 1
    if count[x] == 1: push x to the back of q
    while q is not empty and count[front of q] > 1:
        pop the front of q
    print front of q, or NONE if q is empty
```

Ye sahi kyun hai? Queue ids ko pehli baar aane ke order me rakhti hai, to uska order wahi hai jisme jawab chuna jaata hai. Hum id tabhi hataate hain jab uski ginti 1 se zyaada ho, aur aisa id phir kabhi jawab nahi ho sakta. To pops ke baad jawab ke aage ka har id sahi wajah se gaya hai, aur front, agar hai, ki ginti 1 hai: wo pehli baar aane ke order se pehla akela id hai. Agar queue khaali hai, koi id akela nahi: `NONE`.

Ye tez kyun hai? `while` loop aisa dikhta hai jaise door tak chal sakta hai. Par har id ek baar push hota hai (pehli baar aane par) aur zyaada se zyaada ek baar pop. To poore run me saare pops milkar zyaada se zyaada alag ids ki ginti hain, zyaada se zyaada `n`. Har order average me O(1) leta hai plus pops me apna hissa: kul O(n). Is "har item ek baar jaata hai" wale tark ko **amortised** cost kehte hain, aur ise bol kar kehna hi interviewer ke "par loop ke andar loop hai" ka jawab hai.

Ise us shabd ka pehla akela letter dhoondhne se compare karo jo tumhare paas poora hai. Wahan tum pehle sab gin sakte ho aur phir ek baar chal sakte ho: 2 passes, koi queue nahi. Stream me tumhe baaki aane se pehle jawab dena hai, aur baad wala order jawab chheen sakta hai. Queue hi wo cheez hai jo pichhla dobara dekhe bina sahi jawab taiyaar rakhti hai. Interviewer ko ye batana ki "ye stream version hai, isliye 2 passes allowed nahi" dikhata hai ki tum samajhte ho ki problem aisi kyun bani hai.

Example 1 par: 412 push hota hai, phir 87. Order 3 412 ki ginti 2 karta hai, aur `while` use pop karta hai. Order 5 87 ki ginti 2 karta hai, aur `while` use pop karta hai. Order 7 905 ko pop karta hai. 33 front par hai. 7 orders ke liye kul 3 pops.

**Galat mod 1: sirf 1 candidate rakho.** Sirf "screen wala id" rakhne ka mann karta hai. Jab naya id aaye aur screen khaali ho, use dikhao; jab dikhaya gaya id repeat ho, screen saaf karo. **Lekin ye galat jawab deta hai!** Example 1 par `412 87 412` ke baad screen saaf ho jaati hai aur `NONE` dikhati hai, jabki 87 akela hai aur intezaar kar raha hai. Intezaar wali line hi poori baat hai, aur sawaal 4 se hi ye pata chalta hai.

**Galat mod 2: toggle karne wala set.** Kuch log "akele ids" ka set rakhte hain: id set me na ho to daalo, ho to nikaalo. Pehli 2 copies ke liye ye sahi hai. Teesri copy par id set me nahi hai, to wo wapas daal diya jaata hai, aur queue me phir push hota hai. Example 2 par teesra 7 7 ko screen par wapas le aata hai, jahan jawab `NONE` hai. Sawaal 5 is bug ko khatam karta hai: ginti, haan ya naa nahi.

**Galat mod 3: ids ko numbers ki tarah padho.** C++ me `long long x` ke saath `cin >> x`, ya Java me `Integer.parseInt`, dono 0450 ko 450 bana dete hain. Phir har ginti mil jaati hai, aur sahi jawab bhi bina zeros ke print hota hai. Example 3 par line 1 0450 ki jagah 450 hai. Sawaal 2.

**Galat mod 4: shuru se dobara scan karo.** Ye brute force hai. Ye saare chhote tests pass karta hai aur bahut saare shuruaati repeats wale test par time khatam ho jaata hai.

> **Note:** Queue 1 tathya ki wajah se chalti hai jo tum 1 sentence me keh sakte ho: "ginti kabhi kam nahi hoti, to repeat hua id hamesha ke liye bahar hai". Jab koi tathya kisi cheez ko final bana de, to structure use phenk sakta hai, aur keemat gir jaati hai.

**C++.** Ginti ke liye `unordered_map<string, int>` aur queue ke liye `deque<string>` lo. `cnt.reserve(...)` ek baar call karo, taaki map baar baar rehash na kare. `cin >> x` se `string` me padho. Har jawab aur `'\n'` ko 1 output string me jodo. `cnt[q.front()]` aise mat likho ki un ids ki entries ban jaayein jo tumne kabhi dekhe hi nahi; yahan queue ka har id pehle se map me hai, to ye safe hai.

**Java.** Ginne ke liye `merge(x, 1, Integer::sum)` ke saath `HashMap<String, Integer>` lo, aur queue ke liye `ArrayDeque<String>`. `BufferedReader` aur `StringTokenizer` se padho; id ko kabhi parse mat karo. Ids ko `equals` se compare karo, kabhi `==` se nahi: input se padhi 2 barabar strings 2 alag objects hain. Output `StringBuilder` me banao.

**Python aur JavaScript.** Ids ko `split()` se mili strings hi rakho. Python me `collections.deque` lo; `list.pop(0)` har baar poori list khiskaata. JavaScript me chalte `head` index wala array queue ki tarah kaam karta hai.

## Code likho

Plan 2 sentences me bolo, phir type karo: "String se ginti, pehli baar aaye ids ki queue. Har order ke baad main front se repeat hue ids pop karta hoon, aur front ya NONE print karta hoon." Chalaane se pehle sanity checks:

- Kya ids strings ki tarah rakhe aur print hote hain?
- Kya id tabhi push hota hai jab uski ginti theek 1 bane?
- Kya `while` ginti `> 1` par pop karta hai, taaki teesri copy bahar rahe?
- Kya output ek baar banta hai, `n` baar flush nahi hota?

[[code-tabs]]

C++ code `unordered_map<string, int>` me ginta hai, pehli baar aaye ids `deque<string>` me rakhta hai, aur har order ke liye `out` me 1 line jodta hai. Java code `HashMap` aur `ArrayDeque` ke saath wahi hai. Python code dictionary aur `deque` use karta hai, aur har jawab list `out` me jodta hai.

## Jaancho aur seekho

Pehle code ko sample 1 par chalte dekho.

[[visual:order-dry-run]]

Orders 1 aur 2 412 aur 87 push karte hain; screen 412 dikhati hai. Order 3 doosra 412 hai: uski ginti 2 hai, `while` use pop karta hai, aur 87 screen par hai. Order 4 905 push karta hai. Order 5 doosra 87 hai: wo pop hota hai, aur 905 dikhta hai. Order 6 33 push karta hai. Order 7 doosra 905 hai: wo pop hota hai, aur 33 jawab hai.

**Ise kaise test karein.** Har clarify jawab 1 test banta hai:

- Leading zeros: `0450 450 0450 00450 450` ko 3 ids rakhne chahiye aur zeros print karne chahiye.
- Teesri copy: `7 7 7 31 31` ko teesre 7 ke baad `NONE` dena chahiye.
- Intezaar wali line: `3 4 5 6 3` ko doosre 3 ke baad 4 par wapas aana chahiye.
- Sab repeat: `1 2 3 1 2 3` ko `NONE` par khatam hona chahiye.
- 1 order: `0` `0` print karta hai.

Partial scores wale OA ko socho. 1-candidate bug har us test ko pass karta hai jahan repeats kam hain, aur shaayad ab bhi ek tihaai points rakh le. Number bug har us test ko pass karta hai jisme leading zeros nahi. Rescan saare chhote tests pass karta hai. Har ek "zyaadatar tests pass" jaisa dikhta hai, aur koi nahi batata ki baaki kyun fail hue. Sawaalon se bane 5 haath ke tests ka dhyaan se chuna set saare 3 ko 2 minute me pakad leta hai.

Phir brute force ke khilaaf stress test, chhote ids par taaki repeats aur teesri copies common hon:

```
for i in $(seq 1 500); do
  echo "$i 10 small" | python3 gen.py > t.in
  python3 brute.py < t.in > a.out
  python3 reference.py < t.in > b.out
  cmp -s a.out b.out || { echo "differ on seed $i"; cat t.in; break; }
done
```

Hamari queue saare 500 tests par brute force se mili. Toggle version pehle kuch seeds me hi fail hua, jaise hi koi id teesri baar aaya.

> **Note:** Random tests speed ka worst case kam hi banate hain. Rescan ko shuru me bahut saare repeat hue ids aur unke baad bahut saare naye ids chahiye. Wo test haath se banao (hamara generator use `pairs` kehta hai), aur time karo.

Humne kiya. 80000 orders wale `pairs` test par Python me rescan ne hamari machine par lagbhag 48 seconds liye. Queue ne usi input par lagbhag 0.05 seconds liye, lagbhag 1000 guna tez. Dono wahi 80000 lines print karte hain. Ye fark ek sahi idea aur sahi keemat wale sahi idea ka fark hai, aur shuru me "expected complexity" wala sawaal theek yahi pooch raha tha.

**Time complexity:** average me O(n): har order constant number ke map operations karta hai, aur har id zyaada se zyaada ek baar push aur pop hota hai.

**Space complexity:** ginti aur queue ke liye O(n).

Interview follow-ups:

- **Agar screen sabse pehla nahi, sabse naya akela id dikhaye?** Tab repeat hone par ids ko beech se hataana padega: akele ids ki doubly linked list rakho, id se uske node tak ke map ke saath, aur ginti 2 hone par node O(1) me hatao.
- **Agar order cancel ho sakta hai, to ginti kam ho sakti hai?** Tab repeat hua id phir akela ho sakta hai, aur hamara "hamesha ke liye bahar" wala tathya toot jaata hai. Akele ids ke liye (pehli baar aana, id) ka ordered set har badlaav ko O(log n) me sambhaalta hai.
- **Agar jawab sirf aakhir me chahiye?** Sab gino, phir pehli baar aaye ids par 1 pass: queue ki zaroorat nahi.
- **Agar ids lambe hon, jaise har ek 100 characters?** Tareeka nahi badalta, par ab har hash aur har comparison poora id padhta hai. Length L wale ids ke liye keemat O(n · L) batao, aur har id ek baar store karo, queue me copies ki jagah references ya indexes rakh kar.
- **Agar 10^9 orders hon aur memory kam ho?** Ginti ko har alag id ke liye memory chahiye; kuch bhi vaada karne se pehle poochho ki kitne alag ids ho sakte hain.

**Revision card:** string se ginti plus pehli baar aaye ids ki queue; har order ke baad front ko pop karo jab tak uski ginti 1 se zyaada ho; front ya `NONE` print karo. Har id ek baar pop hota hai: O(n).

**Ginti kabhi kam nahi hoti, to repeat hua id hamesha ke liye bahar hai: jab koi cheez final ho, use har baar paar karne ki jagah ek baar phenk do.**
