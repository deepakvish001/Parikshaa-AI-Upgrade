## Samasya

**Pehle aao, pehle pao wali line do stacks (crates) me rakhi jaati hai. Dabbe crate A se crate B tabhi le jaaye jaate hain jab koi chahiye aur B khaali ho. Commands ek saath `10^9` tak dabbe jodte ya hataate hain, ya sabse purana poochhte hain. Har jawab, kul moves, aur ek command ke sabse zyada moves print karo.**

```text
Input              Output
8                  2
+ 3                5
- 1                EMPTY
+ 2                5 3
?
- 3
?
- 1
?
```

`- 1` saare 3 dabbe le jaata hai (3 moves). `- 3` B khaali karta hai aur phir A ke 2 dabbe le jaata hai (2 moves). Sawaal dabbe 2 aur 5 padhte hain, aur phir kuch nahi. Moves: 5; sabse bada akela command: 3.

## Samasya samjho

Seedha code par mat kudo. Ye `dabba-line-two-stacks` wali do-crate queue hai, par rush hour me: ek command ek arab dabbe la ya le ja sakta hai. Unhe ek-ek karke move karna sawaal hi nahi. To asli sawaal hai: **do crates ka sabse chhota varnan kya hai jo phir bhi niyamon ko theek follow karne de?**

> **Note:** Interview me jab kisi data structure ko "thok" operations milein, to poochho ki ek operation ki cost kis par nirbhar hai. Yahan ye sirf is par nirbhar hai ki har stack me **kitne** items hain, kabhi is par nahi ki kaunse items. Wahi ek observation items ke simulation ko counts ke simulation me badal deta hai.

Statement ko uske **key parts** me todte hain:

- Naye dabbe **crate A** ke upar jaate hain.
- Dabbe **crate B** ke upar se jaate hain.
- Jab dabba chahiye aur **B khaali** ho, to A ka **sab kuch** B par le jaaya jaata hai, har dabba ek move. Kabhi pehle nahi, kabhi aadha nahi.
- `+ k` `k` dabbe jodta hai; `- k` `k` sabse purane deta hai; `?` sabse purana padhta hai, B khaali ho to pehle le jaakar.
- Dabbon ke number aane ke kram me `1, 2, 3, ...` hain.
- Ant me: **kul moves**, aur **ek command ke sabse zyada moves**.

Koi bhi logic se pehle, un functions ka shape likhte hain jinhe hum bharenge:

```python
def add_dabbas(k):
    ...                     # k dabbas onto crate A

def remove_dabbas(k):
    ...                     # the k oldest leave; carry A only if B runs out

def peek_oldest():
    ...                     # number of the oldest, or -1; carry first if B is empty
```

### Input ke baare me sawaal

- Kya `- k` intezaar karte dabbon se zyada maang sakta hai? **Nahi**, input iski guarantee deta hai.
- Kya `?` tab aa sakta hai jab kuch intezaar me na ho? **Haan**: tab `EMPTY`, aur kuch move nahi hota.
- Numbers kitne bade hain? **`k ≤ 10^9`**, `5 · 10^4` commands tak, to kul `5 · 10^13` dabbe tak.

### Niyamon ke baare me sawaal

- Kya B ko theek khaali karne wala `- k` A le jaata hai? **Nahi.** Le jaana tabhi hota hai jab dabba **chahiye** aur B khaali ho. Agar aakhri chahiye dabba B ka aakhri dabba tha, to abhi kuch nahi le jaaya jaata.
- Kya ek `- k` do baar le ja sakta hai? **Nahi.** Ek baar le jaane ke baad saare intezaar karte dabbe B me hain, aur `k` kabhi unse zyada nahi.
- Kya `?` dabba hatata hai? **Nahi**, wo sirf number padhta hai. Par uska le jaana asli hai aur ginta hai.

### Output ke baare me sawaal

- Moves kitne bade ho sakte hain? Zyada se zyada jode gaye dabbon ki ginti, `5 · 10^13`: **64-bit**. `?` ke print kiye dabba numbers bhi utne hi bade ho sakte hain, kyunki wo kabhi bhi aaye har dabbe ko ginte hain.
- `?` kaunsa number print karta hai? Sabse purana intezaar karta dabba. Kyunki dabbe aane ke kram me jaate hain, ye seedha **(ab tak diye gaye dabbe) + 1** hai.
- "Ek command ke sabse zyada moves" kya hai? Ek akele `+`, `-` ya `?` command ke andar hue moves; sirf `-` aur `?` kabhi kuch move karte hain.

### Tareeke ke baare me sawaal

- Kya har dabba store kar sakte hain? **Nahi**: `5 · 10^13` tak ho sakte hain.
- Kya dabbon ke numbers chahiye? Sirf `?` ke liye, aur sabse purana number is se tay hota hai ki kitne dabbe ja chuke.
- Kya carries par loop chalega? **Haan**, agar le jaana ek arithmetic step ho. Ek arab dabbe le jaana `moves += a` hai, ek arab steps nahi.

Tareeke ke sawaal plan pehle hi dikha dete hain: counts rakho, ek jod se le jaao, aur sawaalon ke jawab counts se do. Bacha kaam har le jaane ko theek sahi pal par rakhna hai.

Kaam ko apne shabdon me dobara kehte hain: **do-crate queue ko counts par simulate karo, theek tab le jaao jab niyam kahe, aur record karo ki har command kitne dabbe le jaata hai.**

Ab hum input aur output samajh gaye. Chalo hal dhoondhte hain.

## Hal tak pahuncho

Pehle kuch examples dekhte hain. Hum sirf teen numbers follow karte hain: `a` (A me dabbe), `b` (B me dabbe) aur moves.

```text
+ 3     a 3  b 0
- 1     B is empty, a dabba is needed: carry 3 -> a 0 b 3, moves 3; take 1 -> b 2
+ 2     a 2  b 2
?       b > 0: no carry; the oldest is dabba 2
```

**Kyun ye example?** Ye pehle sample ki shuruaat hai. Le jaana `- 1` ke andar hota hai, aur uski cost poora crate A, 3, hai, maanga gaya 1 dabba nahi.

```text
+ 4     a 4  b 0
- 2     carry 4 -> b 4, moves 4; take 2 -> b 2
+ 3     a 3  b 2
- 2     b >= 2: take 2 -> b 0. Nobody needs another dabba: no carry.
end     moves 4, biggest command 4
```

**Kyun ye example?** Ye doosra sample hai. Crate B khaali hota hai, par A ke 3 dabbe kabhi maange nahi jaate, to kabhi le jaaye nahi jaate. "Jaldi" le jaana 3 aise moves jodta jo niyam kabhi nahi karta.

```text
- 3 with a 2, b 2:   the 2 in B leave (no move), then B is empty and 1 more is needed:
                     carry 2 -> b 2, moves +2; take 1 -> b 1
```

**Kyun ye example?** Ek akela `- k` B khatam karke beech me le jaana maang sakta hai. Wo A ka **sab kuch** (2) le jaata hai, sirf abhi chahiye 1 dabba nahi, kyunki chahiye wala crate A ke neeche hai.

Kuch observations:

- Haalat poori tarah `a`, `b`, gaye dabbon ki ginti, aur moves se batayi jaati hai. Kaunsa dabba kahan hai, ye counts se nikalta hai: B intezaar karte sabse purane `b` dabbe rakhta hai, A sabse naye `a`.
- Le jaana theek `a` dabbe move karta hai, aur har dabba **zyada se zyada ek baar** le jaaya jaata hai: B se A kabhi kuch wapas nahi jaata.
- To kul moves zyada se zyada kul jode gaye dabbe hain.

### Brute force

Brute force dabba numbers ke asli stacks rakhta hai aur unhe ek-ek karke move karta hai:

```python
for _ in range(k):          # "- k"
    if not B:
        while A:
            B.append(A.pop())
            cost += 1
    B.pop()
```

Ye niyamon ki sachchi nakal hai, aur chhote tests par achha checker. Par `10^9` tak ke `k` ke saath stacks arabon numbers rakhte aur loops ghanton lete. Sirf counts rakhkar bhi har dabbe par ek baar loop chalana `5 · 10^13` steps hai.

### Optimal

Dabbon par har loop ko counts par arithmetic se badlo.

```python
def remove_dabbas(k):
    global b, gone
    gone += k
    if b < k:
        k -= b          # the b dabbas in B leave without any move
        b = 0
        carry_all()     # the next dabba is needed and B is empty: carry all of A once
    b -= k

def carry_all():
    global a, b, moves
    moves += a
    b += a
    a = 0
```

Jodna ek line hai, `a += k`. Sawaal `EMPTY` ke liye `a + b == 0` jaanchta hai, `b == 0` ho to le jaata hai, aur `gone + 1` jawab deta hai.

Ek chhote case par brute force bhi chalao, ye dekhne ke liye ki counts kis cheez ki jagah lete hain. Asli numbers ke saath `+ 3`, `- 1` lo:

```text
A = [1, 2, 3]   B = []
- 1: B empty -> carry 3 (B = [3]), carry 2 (B = [3, 2]), carry 1 (B = [3, 2, 1]); pop 1
A = []          B = [3, 2]     moves 3
```

Counts wala version yahi do lines me karta hai: `moves += 3; b = 3; a = 0`, phir `b -= 1`. B ke andar ka kram, sabse purana upar, le jaane ke ulatne se pakka hota hai; use dekhne ki zaroorat kabhi nahi, kyunki `gone + 1` pehle se upar wale dabbe ka naam batata hai.

Ek `- k` ke andar ek le jaana kaafi kyun hai? Le jaane ke baad `b` saare intezaar karte dabbon ke barabar hai, aur `k` (jo abhi chahiye) zyada se zyada utna hai, to `b - k ≥ 0` aur is command me B phir khatam nahi hota.

Counts theek kaise batate hain ki kaunse dabbe kahan hain? Ek **invariant** ki wajah se jo har command ke baad sach hai: crate B intezaar karte sabse purane `b` dabbe rakhta hai, sabse purana upar, aur crate A sabse naye `a`, sabse naya upar. `+ k` naye dabbe A par rakhta hai, jo ise bachaata hai. Hataav B ke upar se sabse purana leta hai, jo ise bachaata hai. Le jaana A ko khaali B par ulat deta hai, to A ka sabse purana B ke upar pahunchta hai, jo ise bhi bachaata hai. To jodi `(a, b)` plus `gone` crates ko poori tarah batati hai.

`?` ka jawab `gone + 1` kyun hai? Queue dabbe aane ke kram me deti hai, aur unke number aane ke kram me hain. `gone` dabbe jaane ke baad sabse purana intezaar karta dabba number `gone + 1` hai. Hume ye jaanne ki zaroorat nahi ki wo kahan hai, bas ki wo intezaar me hai, aur le jaane ka niyam pakka karta hai ki "padhte" waqt wo B ke upar ho.

Aakhri line ke doosre number ke liye har command se pehle `moves` yaad rakho aur baad wale `moves` se milao:

```python
before = moves
# ... run the command ...
best = max(best, moves - before)
```

Pehle sample par ise haath se chalate hain, pehle command se:

```text
cmd    a   b   gone   moves   printed   moves of this command
+ 3    3   0   0      0                 0
- 1    0   2   1      3                 3      (b 0 < 1: carry 3, take 1)
+ 2    2   2   1      3                 0
?      2   2   1      3       2         0      (b > 0: no carry)
- 3    0   1   4      5                 2      (b 2 < 3: 2 leave, carry 2, take 1)
?      0   1   4      5       5         0
- 1    0   0   5      5                 0      (b 1 >= 1)
?      0   0   5      5       EMPTY     0
end                   5 3
```

Print hui lines `2`, `5`, `EMPTY` aur `5 3` hain, jaisa chahiye. `- 3` wali line dekho: ye akela command hai jahan teeno cheezein ek saath hoti hain, B ka khatam hona, le jaana, aur le jaane ke baad aur dabbe lena. Jab tumhara code brute force se asahmat ho to sabse pehle yahi line jaancho.

Aur doosra sample:

```text
cmd    a   b   gone   moves   moves of this command
+ 4    4   0   0      0       0
- 2    0   2   2      4       4      (b 0 < 2: carry 4, take 2)
+ 3    3   2   2      4       0
- 2    3   0   4      4       0      (b 2 >= 2: no carry)
end                   4 4
```

Aakhri aaye 3 dabbe din khatam hone par bhi A me hain. Wo kabhi chahiye nahi the, to unhone kabhi safar nahi kiya. Jo program yahan 7 print kare wo ek alag, jaldbaaz structure simulate kar raha hai; jo values wo deta hai wo sahi hongi, par uski cost Ganpat kaka ke kone ki cost nahi hogi.

Ab, kya ye tez hai? Har command constant kaam karta hai: ek comparison, kuch jod, zyada se zyada ek le jaana, aur le jaana sirf teen assignments hai, `a` chahe kitna bada ho. To poora input `O(q)` hai. Arab dabbe kabhi ek-ek karke nahi aate.

Aur kya moves seemit hain? Haan, lesson ki classic daleel se: har dabba apni zindagi me zyada se zyada ek baar le jaaya jaata hai, to kul moves zyada se zyada jode gaye dabbe hain. **Sabse bada akela command** phir bhi bahut bada ho sakta hai, boundary test me `10^9`, par wo sirf `10^9` dabbe saste me jodne ke baad ho sakta hai. Aakhri line ke dono numbers ka yahi farak hai: pehla **har dabbe par** chhota hai, doosra dikhata hai ki akela ek command mehenga ho sakta hai.

### Items se counts tak: ek nuskha

Ye samasya ek kaam ke nuskhe ka example hai. Jab structure **bahut se ek jaise dikhne wale items** rakhe aur har niyam sirf is par nirbhar ho ki har hisse me **kitne** items hain, to items ko counts se badlo:

1. Structure ke hisse list karo: yahan crate A aur crate B.
2. Har niyam ke liye likho ki counts kaise badalte hain: `+ k` `a` me jodta hai; le jaana `a` ko `b` me daalta hai; hataav `b` se ghatata hai.
3. Jaancho ki har sawaal ka jawab counts se diya ja sakta hai: sabse purana number `gone + 1` hai.
4. Jaancho ki har count-step kuch aisa hai jo asli structure kar sakta: le jaana A ka **sab kuch** move karta hai, kyunki crate sirf upar se khulta hai.

Step 4 par hi neeche ka doosra galat mod fail hota hai. Nuskha thok operations ko muft banata hai, par tabhi jab har arithmetic step asli ek-ek steps ka sachcha saar ho.

Ek galat mod dekhne laayak hai: "B khaali hote hi le jaao, taaki agli maang tez ho".

```python
b -= k
if b == 0:
    carry_all()     # too early: maybe nobody will ever ask
```

Doosre sample par aakhri `- 2` B khaali karta hai, aur ye code A ke 3 dabbe turant le jaata hai: 4 ki jagah 7 moves. Niyam kehta hai "jab dabba chahiye", aur koi dabba chahiye nahi tha. **Seekh: data structure ke aalsi aur jaldbaaz versions wahi values lauta sakte hain par alag kaam karte hain. Jab task kaam ginta hai, to niyam ka diya theek pal follow karo.**

> **Note:** Doosra galat mod hai "sirf utne dabbe le jaao jitne command ko abhi chahiye". Sirf counts ke saath ye bekhatra lagta hai: `a -= need`, `moves += need`. Par crate sirf upar se khulta hai, aur hume chahiye dabbe A ke **sabse purane** hain, **neeche**. Unhe paane ke liye unke upar ka har dabba pehle le jaana padta hai. Ginti wala code namumkin kaam bhi bata sakta hai; hamesha jaancho ki har step asli structure ke saath mumkin hai. Pehle sample par ye version sanyog se wahi total, 5, deta hai, kyunki har dabba der-saber le jaaya jaata hai, par uska sabse bada command 3 ki jagah 2 hai: wo crate A ke le jaane ko kai commands me baant deta hai, jo crates nahi kar sakte. Doosre tests par totals bhi alag hote hain.

## Code likho

Agar examples aur plan ho gaye, to ye hissa aasaan hai. Likhne se pehle kuch sanity checks:

- Kya `- k` sirf `b < k` par le jaata hai, aur tab poora `a`? Haan.
- Kya `?` sirf tab le jaata hai jab `b == 0` aur kuch intezaar me ho? Haan: `a + b == 0` bina le jaaye `EMPTY` deta hai.
- Kya hataav ka poora `k` `gone` me juda? Haan, le jaane ke logic se pehle, to `gone + 1` hamesha sabse purana intezaar karta number hai.
- Kya `a`, `b`, `gone`, `moves` aur har command ka farak 64-bit hain? Haan. JavaScript me ye `2^53` se neeche rehte hain, to `Number` exact hai.
- Kya aakhri line tab bhi print hoti hai jab koi `?` na tha? Haan.

Input padhne me ek chhoti saavdhaani chahiye: `?` wali line ke baad koi number nahi. Har command ka pehla token padho, aur `k` sirf `+` aur `-` ke liye padho. C me `scanf("%3s", op)` aur phir `scanf("%lld", &k)` sirf tab jab `op[0]` `+` ya `-` ho; Java aur Python me tokens ek-ek karke padho, jaise references karte hain.

[[code-tabs]]

Dekho ye hissa kitna chhota hai. Asli kaam ye dekhne me tha ki counts kaafi hain, aur le jaane ko theek sahi pal par rakhne me. Teeno functions milkar lagbhag das lines hain; program ka zyadatar hissa input padhna aur jawab print karna hai.

## Jaancho aur seekho

Pehle sample par code ko chalte dekho: har frame `a`, `b`, `gone` aur `moves` dikhata hai. Sirf do frames le jaate hain; baaki commands shuddh arithmetic hain.

[[visual:dabba-bulk-dry-run]]

Tasveer me `moves` dekho: wo sirf do baar uchhalta hai, 3 aur 2 se, do le jaane wale frames par. Har doosra frame `moves` ko chhue bina `a`, `b` ya `gone` badalta hai. Ye chhoti si amortized kahani hai: lambe saste hisse, aur kuch mehenge steps jo crate A khaali karte hain.

### Time complexity kya hai?

Har command `O(1)`, kul `O(q)`, `k` se swatantra. Brute force `O(sum of k)` hai, `5 · 10^13` tak.

### Space complexity kya hai?

`O(1)`: paanch numbers. Dabbe khud kabhi store nahi hote.

### Coins ke saath amortized nazariya

Lesson ki bank daleel samjhaati hai ki kul moves chhote kyun rehte hain, jabki yahan queue ko speed ke liye iski zaroorat nahi thi (counts ne har command ko waise hi `O(1)` bana diya). Har dabba aate waqt 2 coins de: ek A par apne push ke liye, aur ek apne bhavishya ke le jaane ke liye bachaaya. `a` dabbon ka le jaana `a` bache coins kharch karta hai. Dabba zyada se zyada ek baar le jaaya jaata hai, to bank kabhi 0 se neeche nahi jaata, aur moves zyada se zyada jode gaye dabbe hain. Aakhri line ka doosra number, sabse bada akela command, theek wahi "mehenga step" hai jiska bhugtaan bank pehle se karta hai.

### Potential nazariya

`Φ = a` lo, crate A me dabbon ki ginti. `+ k` `Φ` ko `k` se badhata hai. Le jaana `a` moves ka hai aur `Φ` ko `a` ghatakar 0 karta hai: asli cost plus `Φ` ka badlaav 0 hai. B se hataav aur bina le jaane wale sawaal `Φ` nahi badalte. To kul moves zyada se zyada `Φ` ki kul badhat hain, yaani jode gaye dabbe. Potential bas "apne le jaane ka intezaar karte dabbe" hai.

### Sabse bada akela command kyun record karein?

Akele kul moves is structure ki sabse dilchasp baat chhupa dete: kuch commands **bahut** mehenge hain. Boundary test me akela `- 1000000000` `10^9` moves karta hai, jabki poora din bhi sirf `10^9` moves karta hai. `5 · 10^4` commands wale hamare lambe random tests par total lagbhag `10^13` hai, aur sabse bada akela command lagbhag `10^10` se `10^11` ke beech: kisi bhi akele `k` se bahut zyada, kyunki bahut se saste `+` commands ne pehle crate A bhara. Amortized analysis vaada nahi karta ki har command sasta hai; wo vaada karta hai ki mehenge kam hain aur unka bhugtaan ho chuka hai. Dono numbers print karna ise dikhata hai.

### Chhote version se tulna

`dabba-line-two-stacks` me har command zyada se zyada ek dabba move karta tha, aur asli stacks ke saath imaandaar simulation pehle se `O(q)` tha, kyunki har dabba ek baar push, ek baar le jaaya aur ek baar pop hota tha. Yahan wahi imaandaar simulation `O(sum of k)` hota, kyunki ek command ek arab dabbe le ja sakta hai. Moves ke liye amortized seema ab bhi sach hai, par wo ab **program** ko tez nahi banati. Program ko tez doosra idea banata hai, items ki jagah counts. Thok input aksar aisa hi hota hai: analysis wahi rehta hai, representation badalna padta hai.

### Kaunsa test kaunsi galti pakadta hai

- **Ek-ek karke**: sirf bade tests, `10^9` ke paas `k` ke saath; chhote tests har tareeke ke liye tez hain.
- **Jaldi le jaana**: aise tests jo A me bahut dabbe aur khaali B ke saath khatam hon, aur doosra sample.
- **Sirf zaroori le jaana**: koi bhi hataav jo B khatam kare jabki A me zaroorat se zyada dabbe hon, jaise pehla sample.
- **32-bit counters**: wo boundary test jahan teen arab dabbe aate hain; moves aur aakhri dabba number dono `2^31` paar karte hain.
- **`?` me le jaana bhoolna**: B khatam hone ke turant baad sawaal, jaise edge test `+ 2, - 1, + 5, - 1, ?`, jahan sawaal 5 dabbe le jaata hai.

### Dilchasp observations

- Kul moves kabhi bhi le jaaye gaye dabbe hain: har diya gaya dabba, plus jo le jaaye gaye par abhi B me intezaar kar rahe hain, par kabhi wo nahi jo ant me A me pade hain.
- Ek dabba A me lambe samay tak intezaar kar sakta hai jab B purane dabbe deta hai; doosra sample teen aise dabbe dikhata hai jo kabhi safar nahi karte.
- Sabse bada akela command ab tak jode saare dabbon jitna bada ho sakta hai, par wo har "khep" me sirf ek baar ho sakta hai: uske baad A khaali hai.
- `?` ke jawab le jaane ke niyam par bilkul nirbhar nahi; koi bhi sahi queue wahi numbers deti hai. Sirf moves ki ginti do-crate queue ko, maan lo, ring buffer se alag karti hai.
- Din me le jaane ki ginti chhoti hai: har ek ko B khaali chahiye, to do le jaane ke beech B me jo bhi dabba tha use jaana padta hai. Hamare anti tests par 50000 commands ke liye lagbhag 1300 se 12000 ke beech le jaana hota hai. Har ek arithmetic ki ek line hai, chahe wo kitne bhi dabbe le jaaye.
- Do le jaane ke beech crate B sirf ghatta hai aur crate A sirf badhta hai. Le jaane ka pal poori tarah is se tay hota hai ki dabba chahiye hote hue B kab khatam hota hai.

### Aam galtiyan

- Dabbon par loop: sahi, par bade tests ke liye bahut slow.
- Dabba chahiye hone ki jagah B khaali hote hi le jaana.
- A ka sirf zaroori hissa le jaana.
- Bhoolna ki `?` le ja sakta hai, ya kuch intezaar me na ho tab bhi `?` par le jaana.
- Le jaane ke baad aadhe badle `k` se `gone` update karna: poori ginti se `gone + 1` print karo.
- 32-bit counters: teen `+ 10^9` hi `2^31` paar kar jaate hain.

### Apna code kaise test karo

Do asli number lists wala brute force likho aur chhote `k` (1 se 70) wali hazaaron random chhoti command lists par milao: `+`, `-` aur `?` milao, aisi lists rakho jo bhare A ke saath khatam hon, aur khaali line par sawaal wali. Phir `k = 10^9` ke saath `5 · 10^4` commands time karo: turant hona chahiye. Har test ke liye apne code ke le jaane ki ginti bhi print karo: wo kabhi `-` aur `?` commands ki ginti se zyada nahi ho sakti, aur bahut bada number matlab loop ke andar le jaana. Ant me boundary jaancho: teen `+ 10^9`, phir `- 10^9`, `- 10^9` aur `- 999999999` sawaal ke liye `3000000000` aur ant me `3000000000 3000000000` print karein.

### Hamare tests kaunse edge cases jaanchte hain

Bina dabbe ka sawaal, ek dabba andar aur bahar, le jaane wala sawaal, sabse bada command, `2^31` se upar ke totals, hataav ke theek ant me B ka khatam hona, sawaal jo do baar nahi le jaane chahiye, hamesha A me pade dabbe, ek le jaana jo kai hataavon ka bhugtaan kare, akele dabbe ek-ek karke le jaana, aur lehron, bahut sawaalon, aur ant me bhare crate A wale lambe tests.

### Interview follow-ups

- "Dono siron se dabbe do" (do stacks se deque). Jab ek stack khatam ho, doosre ka **aadha** le jaao, poora nahi, taaki dono sire saste rahein; amortized cost ab bhi `O(1)` hai.
- "Saare intezaar karte dabbon par `min` sawaal jodo, jahan har dabbe ka wazan hai." Har crate me har position ke neeche ke dabbon ka minimum rakho (min-stack); thok barabar wazan ke saath barabar wazan ke runs ko `(weight, count)` jodon ki tarah rakh sakte ho.
- "Kya ek command sasta hone ki guarantee ho sakti hai, sirf average me nahi?" Har command par pehle se kuch dabbe le jaao (incremental technique); counts wala version dikhata hai ki kitne chahiye, par asli structure ko dhyaan chahiye.
- "Har le jaane me crates kholne ke fixed 10 units bhi lagte hain." Le jaana bhi gino: le jaana tabhi hota hai jab B khaali ho aur dabba chahiye, to le jaane ki ginti zyada se zyada `-` aur `?` commands ki ginti hai.
- "`n` dabbe jodne ke baad sabse mehenga mumkin command kya hai?" `n` moves, agar sab A me hon aur B khatam ho; ye A ke phir bharne tak sirf ek baar ho sakta hai.
- "Kai delivery boys ek hi pal me poochhte hain; har `?` ka jawab zaroorat se zyada le jaaye bina dena hai." Sabka jawab ek le jaane se do: pehle le jaane ke baad sabse purana dabba hataav tak B ke upar rehta hai.
- "**Sabse naye** intezaar karte dabbe ka number lautao." Ye kabhi bhi jode gaye dabbon ki ginti hai, ek aur counter me rakhi; le jaana nahi chahiye, kyunki sawaal crates ko nahi chhoota.

**Reflection: niyam ek-ek dabbe ki baat karte hain, par har niyam ki cost sirf is par nirbhar hai ki har crate me kitne dabbe hain. Haalat counts me likhte hi har command kuch jod ban jaata hai; aur classic "har item zyada se zyada ek baar le jaaya jaata hai" wali daleel ek line me batati hai ki total chhota kyun rehta hai jabki ek akela command phir bhi bahut bada ho sakta hai.**
