## Samasya

**`n` pehalwan ek line me khade hain, taakat `s_1, ..., s_n`. Baar-baar do padosi ladte hain; zyada taakatwar rukta hai aur use uski taakat jitna inaam milta hai, doosra chala jaata hai. `n - 1` muqablon ka kram aisa chuno ki kul inaam sabse kam ho, aur wo total print karo.**

```text
Input          Output
6              21
3 1 4 1 5 2
```

5 sabse taakatwar hai, isliye wo kabhi nahi haarta. Baaki har pehalwan ek baar haarta hai. Sabse sasta plan 3 + 4 + 4 + 5 + 5 = 21 deta hai.

## Samasya samjho

Ye revision ki samasya hai. Statement pehalwanon aur inaam ki baat karta hai, stack ya list ki nahi. Pichhle do modules ke do tools isme chhupe hain, aur hamara pehla kaam unhe sunna hai. To seedhe code par mat koodo.

Chalo statement ko uske **key hisson** me todte hain:

- Pehalwan ek **line** me khade hain. Sirf **padosi** lad sakte hain, aur jab koi jaata hai to line **jud jaati** hai. Ye deletions wali list hai.
- Muqable me **zyada taakatwar** jeetta hai. Inaam **jeetne wale** ki taakat hai, haarne wale ki nahi.
- Muqablon ka **kram** hum chunte hain. Alag kram alag total dete hain.
- Hum **ek number** print karte hain: sabse kam mumkin total.

Koi logic likhne se pehle, us function ki shakal likhte hain jise hum bharenge:

```cpp
long long minPrize(const vector<int>& s) {
    // return the smallest total prize money for the n - 1 bouts
}
```

Abhi body nahi pata. Par input, output aur unke types pata hain.

### Input ke baare me sawaal

- Kya do pehalwanon ki taakat barabar ho sakti hai? **Haan.** Tab koi bhi jeet sakta hai, aur inaam wahi rehta hai.
- Kya `n` 1 ho sakta hai? **Haan.** Koi muqabla nahi hota, to jawab 0 hai.
- Kya taakat sorted hai? **Nahi.** Koi bhi kram.
- Kya padosi ke jaane par pehalwan hilta hai? **Nahi.** Line jud jaati hai, par baaki logon ka kram kabhi nahi badalta.

### Numbers ke baare me sawaal

- Ek inaam kitna bada? **Zyada se zyada `10^6`.**
- Kitne muqable? **`n - 1`, zyada se zyada `99999`.**
- To total kitna bada? **Lagbhag `10^11`.** Ye 32-bit `int` me nahi aata, jo `2147483647` par ruk jaata hai.

### Output ke baare me sawaal

- Ek number? **Haan.**
- Kya muqablon ka kram print karna hai? **Nahi**, sirf total.

> **Note:** Yahan 32-bit total ek classic chupchaap bug hai. `10^6` ke paas ki taakat wale `10^5` pehalwanon me jod lagbhag 2150 muqablon ke baad `2^31 - 1` paar kar jaata hai, ghoom jaata hai, aur ek bharose layak par galat number print hota hai. Total ke liye C++ aur C me `long long`, aur Java me `long` lo.

Ab hum input aur output samajh gaye. Chalo hal dhoondhte hain.

## Hal tak pahuncho

Pehle ginte hain ki kya tay hai aur kya hum chun sakte hain.

**Observation 1: poore dangal ka vijeta hamesha ek sabse taakatwar pehalwan hota hai.** Sabse taakatwar pehalwan kabhi muqabla nahi haar sakta (zyada se zyada barabari hoti hai, aur tab hum keh sakte hain ki wo jeeta). To aakhir me sabse badi taakat wala ek pehalwan bachta hai.

**Observation 2: baaki har pehalwan theek ek baar haarta hai.** Har muqabla ek pehalwan hatata hai, `n - 1` muqable hain aur `n - 1` pehalwanon ko jaana hai. To kul inaam haarne walon par ek jod hai: har haarne wale ke liye, use haraane wale ki taakat.

**Observation 3: pehalwan aise padosi se haarta hai jo kam se kam utna taakatwar ho.** Ye bas muqable ka niyam hai.

To poora sawaal ye ban jaata hai: **har pehalwan kisse haare, taaki haraane wale jitne sasta ho sake utne saste hon?** Chalo pehle sample, `3 1 4 1 5 2`, ke saath khelte hain.

Pehla 1, 3 aur 4 ke beech khada hai. Agar wo pehle 3 se lade, to inaam 3 hai. Agar wo 3 ke jaane tak ruke, to use 4 ya usse bada milega. To use **jaldi** haarna chahiye, apne do padosiyon me se **kamzor** wale se.

Ab 3. Uske padosi (1 ke jaane ke baad) hain: baayen koi nahi aur daayen 4. Use 4 se haarna hi padega: inaam 4.

Doosra 1, 4 aur 5 ke beech khada hai. Kamzor padosi 4 hai: inaam 4. Phir 4, 5 se haarta hai: inaam 5. Aakhri 2 ka sirf ek padosi hai, 5: inaam 5.

Total: 3 + 4 + 4 + 5 + 5 = 21. Yahi sample ka jawab hai.

Ek pattern abhi se dikhta hai: **kamzor log pehle ladein, aur har ek us waqt ke apne do padosiyon me se kamzor wale se haare.** Chalo ise pakka karte hain, aur phir tez banate hain.

Speed dhoondhne se pehle teen aur examples dekhte hain.

```text
n = 5, s = 2 8 8 1 6   ->  30
```

**Kyun ye example?** Ye hamara doosra sample hai, aur isme do jaal hain. 1 ek 8 aur ek 6 ke beech baitha hai. Laparwah plan use 8 se haarne deta hai (inaam 8); sahi plan use 6 se haarne deta hai (inaam 6). Aur dono 8 barabar hain, to aakhri muqabla barabari ka hai jo phir bhi 8 ka padta hai. Total hai 8 (2 ke liye) + 6 (1 ke liye) + 8 (6 ke liye) + 8 (ek 8 ke liye) = 30.

```text
n = 5, s = 1 2 3 4 5   ->  14
```

**Kyun ye example?** Taakat sirf badhti hai. Har pehalwan ka baayan padosi kamzor hai, to akela mumkin haraane wala daayen ka agla pehalwan hai. Kharcha tay hai: 2 + 3 + 4 + 5 = 14. Ye dikhata hai ki "kamzor padosi" ka matlab hai un padosiyon me kamzor **jo kam se kam utne taakatwar hon**: 2 ka baayan padosi 1 use nahi hara sakta.

```text
n = 4, s = 5 3 3 9   ->  17
```

**Kyun ye example?** Isme barabar kamzor pehalwan ek doosre ke bagal me hain. Ek 3 doosre 3 ko harata hai (inaam 3). Bacha hua 3 ab 5 aur 9 ke beech hai aur 5 se haarta hai (inaam 5). Phir 5, 9 se haarta hai (inaam 9). Total 17. Dekho barabari kaise gini gayi: dono 3 me se ek ko barabar padosi harata hai, doosre ko nahi. Ye baat hume aage chahiye.

### Brute force

Pehla idea jo pakka sahi hai, wo hai har plan try karna. Muqablon ke kram bahut zyada hain, par hum unhe saja sakte hain. Line ke `i` se `j` tak ke hisse ka bilkul aakhri muqabla dekho. Usse pehle baayen hissa `i..k` lad kar ek pehalwan tak aa chuka hai, aur daayen hissa `k+1..j` bhi. Kisi hisse ka bacha hua pehalwan hamesha uska sabse taakatwar hota hai, to aakhri muqabla `i..j` ki sabse badi taakat ka padta hai, pehle kuch bhi kiya ho. Isse ek recurrence milti hai:

```text
best(i, i) = 0
best(i, j) = max(s[i..j]) + min over k in [i, j) of ( best(i, k) + best(k+1, j) )
```

Ye interval dynamic programming hai. Ye hamara `brute.py` hai. Ye har split check karta hai, to sahi hai, par `O(n^3)` hai: `n = 10^5` ke liye lagbhag `10^15` steps. Ye sirf chhote tests ke liye hai.

Ek doosra, kaafi behtar dheema idea bhi hai, aur learners aam taur par yahi likhte hain: **greedy plan ka simulation**. Line ko **doubly linked list** ki tarah rakho (lists module se), taaki pehalwan `O(1)` me ja sake:

```text
repeat n - 1 times:
    scan the row and find the weakest wrestler w (the leftmost one if there are several)
    pay min(strength of left neighbour, strength of right neighbour)   (only one, at an end)
    unlink w: next[prev[w]] = next[w], prev[next[w]] = prev[w]
```

Unlink `O(1)` hai, par scan nahi. Har round poori line par chalta hai, to total lagbhag `n + (n - 1) + ... = n^2 / 2` steps hai. `n = 10^5` ke liye ye `5 · 10^9` hai, jo ek second se bahut aage hai. Hamare anti tests me `10^5` pehalwan hain, aur is solution ko unpar TLE milta hai.

**Seekh: linked list ne har deletion sasta kar diya, par kise delete karna hai ye dhoondhna asli kharcha hai. Hume aisa tareeka chahiye jo har pehalwan ke do mumkin haraane wale bina dhoondhe bata de.**

### Optimal

Pehle hum greedy saabit karte hain, phir stack se use tez banate hain.

#### Sabse kamzor pehle kyun lade

Koi bhi best plan lo. Maan lo `m` sabse kamzor pehalwan hai (barabar kamzor kai hon to sabse baayen wala), aur shuruaati line me uske padosi `a` aur `b` hain. Us plan me `m` kisi pal ek padosi `v` se haarta hai aur sarpanch `s_v` deta hai.

Plan badlo: `m` ko **sabse pehle** ladne do, aur `a` aur `b` me se kamzor wale se haarne do. Phir purane plan ke baaki saare muqable usi kram me khelo.

- Baaki muqable ab bhi jaayaz hain. `m` ko jaldi hatane se bas `a` aur `b` jaldi padosi ban jaate hain. Jo do pehalwan purane plan me padosi the wo ab bhi padosi hain, siwaye un jodon ke jinme `m` ho, aur `m` sirf ek baar lada.
- Baaki muqablon ka kharcha wahi hai, kyunki wahi do pehalwan milte hain aur wahi jeetta hai.
- `m` ka muqabla mehenga nahi hua. Jab purane plan me `m` haara, uska baayan padosi un pehalwanon ke block ka bacha hua tha jisme `a` tha, to wo kam se kam `a` jitna taakatwar tha. Daayen `b` ke saath bhi yahi. To `s_v ≥ min(s_a, s_b)`.

To naya plan best plan se zyada nahi padta: ye bhi best plan hai. Ab `m` ja chuka hai, aur bachi line par wahi tark chalta hai. Ise dohraane se **greedy niyam** milta hai: **sabse kamzor pehalwan pehle ladta hai aur apne do maujooda padosiyon me se kamzor wale se haarta hai.**

#### Greedy kya deta hai, bina simulate kiye

Jab greedy pehalwan `w` ko hatata hai, tab uske maujooda padosi kaun hain? `w` se kamzor sab pehle hi ja chuke hain (unhe pehle hataya gaya). `w` ke barabar walon me se jo uske baayen hain wo bhi ja chuke hain, kyunki hum sabse baayen wala pehle lete hain. To:

- uska baayan padosi hai **baayen sabse paas wala pehalwan jo strictly zyada taakatwar ho**;
- uska daayan padosi hai **daayen sabse paas wala pehalwan jo kam se kam utna taakatwar ho**.

To har pehalwan in do taakaton me se chhoti deta hai, aur jawab ek jod hai. Example `5 3 3 9` me: pehle 3 ke baayen 5 aur daayen barabar 3 hai, to wo 3 deta hai. Doosre 3 ke baayen 5 (strictly zyada) aur daayen 9 hai, to wo 5 deta hai. 5 ke baayen koi zyada taakatwar nahi aur daayen 9 hai: 9. 9 ke paas dono nahi, to wo champion hai. Total 17, jaisa haath se mila tha.

#### Stack dono padosi ek saath dhoondhta hai

"Baayen sabse paas zyada taakatwar" aur "daayen sabse paas jo kam se kam utna bada ho" theek monotonic stack chapter ke sawaal hain. Aur ek pass dono ka jawab de sakta hai:

- Line par baayen se daayen chalo. Un pehalwanon ka ek **stack** rakho jo abhi bhi daayen taraf haraane wale ka intezaar kar rahe hain. Neeche se upar unki taakat **strictly ghatti** hai.
- Jab pehalwan `x` aata hai, har top jo `x` se **zyada taakatwar nahi** (`top ≤ x`) use abhi daayan haraane wala mil gaya: wo `x` hai. Use pop karo. Pop ke baad naya top usse strictly zyada taakatwar hai aur baayen aisa sabse paas wala hai. To wo `min(new top, x)` deta hai, ya stack ab khaali ho to sirf `x`.
- Phir `x` push karo. Stack ab bhi strictly ghatta hai.
- Aakhir me, stack par bache pehalwanon ko daayen kabhi haraane wala nahi mila. Har top apne theek neeche wale ki taakat deta hai. Sabse neeche wala champion hai aur kuch nahi deta.

```python
for x in s:
    while stack and stack[-1] <= x:
        mid = stack.pop()
        cost = min(stack[-1], x) if stack else x
        total += cost
    stack.append(x)
while len(stack) > 1:
    mid = stack.pop()
    total += stack[-1]
```

Pop `<=` use karta hai, `<` nahi. Isi se barabar pehalwan sirf daayen taraf gine jaate hain. `<` ke saath barabar pehalwan stack par saath rukte, aur har ek ko uske neeche wala barabar pehalwan charge karta; total wahi aata. Zaroori ye hai ki har barabari sirf ek taraf se gini jaaye, dono se kabhi nahi.

#### Index 0 se haath se chalao

Pehla sample chalate hain, `s = [3, 1, 4, 1, 5, 2]`. Stack neeche se upar likha hai.

```text
i = 0, x = 3: stack empty, push            stack [3]
i = 1, x = 1: 3 > 1, no pop, push          stack [3, 1]
i = 2, x = 4: 1 <= 4, pop 1: new top 3, cost min(3, 4) = 3, total 3
              3 <= 4, pop 3: stack empty, cost 4,           total 7
              push 4                       stack [4]
i = 3, x = 1: 4 > 1, push                  stack [4, 1]
i = 4, x = 5: 1 <= 5, pop 1: new top 4, cost min(4, 5) = 4, total 11
              4 <= 5, pop 4: stack empty, cost 5,           total 16
              push 5                       stack [5]
i = 5, x = 2: 5 > 2, push                  stack [5, 2]
end:          pop 2: below it 5, cost 5,                    total 21
              stack [5]: the champion
```

Output 21 hai, jaisa expected tha. Kharchon ko hamare haath wale plan se milao: 3, 4, 4, 5, 5. Wahi muqable hain, bas alag kram me mile.

#### Doosre sample par haath se

`s = [2, 8, 8, 1, 6]`:

```text
x = 2: push                                  stack [2]
x = 8: pop 2 (empty below), cost 8, total 8; push   stack [8]
x = 8: pop 8 (8 <= 8, empty below), cost 8, total 16; push   stack [8]
x = 1: push                                  stack [8, 1]
x = 6: pop 1: new top 8, cost min(8, 6) = 6, total 22; push   stack [8, 6]
end:   pop 6: below it 8, cost 8, total 30
```

Jawab 30 hai. 1 se 6 liya gaya, 8 nahi, kyunki `min` ne daayan padosi chuna.

#### Kisi bhi pal stack ka matlab

Ek line me kehna ki stack me kya hai, madad karta hai, kyunki tab code khud ko check karta hai. **Pehalwan `i` sambhalne ke baad, stack me theek pehle `i + 1` me se wo pehalwan hain jinhe abhi tak daayen koi kam se kam utna taakatwar nahi mila.** Aise pehalwan ek girti seedhi banate hain: agar unme se koi kisi baad wale se zyada taakatwar na hota, to wo baad wala use hara chuka hota. To seedhi strictly girti hai, aur top hamesha sabse naya pehalwan hai.

Jab naya pehalwan `x` aata hai, seedhi ke jo step `x` se zyada taakatwar nahi hain, theek unhi ka jawab wo deta hai. Wo top par hain, kyunki seedhi girti hai. Pehla step jo `x` se zyada taakatwar hai popping rokta hai, aur wahi step har popped pehalwan ke theek neeche tha: uska baayen sabse paas zyada taakatwar pehalwan. Ek vaakya, aur loop ki har line usi se nikalti hai.

#### Dekhne layak galat mod

**Galat mod 1: haarne wale ko inaam.** "Taakat jitna inaam" ko haarne wale ki taakat padhna aasaan hai. Tab jawab saari taakaton ka jod minus sabse badi hai, aur kram ka koi matlab nahi. Pehle sample ke liye ye 16 - 5 = 11 deta hai, 21 nahi. **Seekh: jab samasya me koi choice na dikhe, statement phir padho; choice hi aksar poori samasya hoti hai.**

**Galat mod 2: taakatwar padosi.** `min` ki jagah `max(new top, x)` likhne se har pehalwan apne do mumkin haraane walon me se taakatwar se haarta hai. Pehle sample me pehla 1 tab 3 ki jagah 4 ka padta hai. **Seekh: greedy sasta haraane wala chunta hai; stack sirf ye batata hai ki do ummeedwar kaun hain.**

**Galat mod 3: total ke liye `int`.** Code sahi hai, par bade tests par jod `2^31 - 1` paar karta hai. Java me `int` chupchaap ghoom jaata hai. **Seekh: likhne se pehle terms ki ginti ko sabse bade term se guna karo.**

**Galat mod 4: dheema scan.** Greedy ka doubly linked simulation sahi hai, aur chhoti lines par idea check karne ka achha tareeka hai. Par har round sabse kamzor pehalwan ke liye poori line dhoondhta hai, aur `n - 1` rounds ki khoj `O(n^2)` padti hai. **Seekh: jab har step poochhe "abhi sabse chhota kaun hai?", to uski jagah poochho "har item kisse milega?". Yahan monotonic stack sabke liye ek pass me iska jawab deta hai.**

#### Stack loop `O(n)` kyun hai?

`while` loop `for` loop ke andar hai, to pehli nazar me ye `O(n^2)` lagta hai. Revision lesson ka **cost check** lagao: har pehalwan theek ek baar push hota hai, aur zyada se zyada ek baar pop. `while` loop ka har chakkar ek pop hai. To poore run me chakkaron ki kul ginti zyada se zyada `n` hai, aur poora algorithm `O(n)` hai. Aakhri phase har bache pehalwan ko ek baar aur pop karta hai, jo phir zyada se zyada `n` hai.

#### Signals sunna

Ye revision ki samasya hai, to lesson ki table se un signals ka naam lete hain jinhone tools ki taraf ishaara kiya.

- "Padosi", "haarne wala chala jaata hai", "line jud jaati hai": beech se items hatte hain aur baaki apna kram rakhte hain. Ye **linked list** hai, aur dheema simulation doubly linked list use karta hai.
- "Sabse kamzor pehle", "apne do padosiyon me kamzor wala": ek greedy kram. Greedy ko saboot chahiye, aur upar wala exchange argument aam saboot hai.
- "Baayen sabse paas zyada taakatwar", "daayen sabse paas jo kam se kam utna taakatwar ho": ye **monotonic stack** ke shabd hain. Har pehalwan stack par tab tak rukta hai jab tak uska jawab dene wala na aa jaaye.
- "`for` ke andar `while`": **cost check** chalao. Har item ek baar push aur ek baar pop hota hai, to ye linear hai.

Kya stack ki jagah queue chal sakti thi? Nahi. Jab `x` aata hai, usse haarne wale **sabse naye** intezaar karne wale hain, jo top par hain. Sabse purana intezaar karne wala sabse taakatwar hai aur sabse aakhir me haarta hai. Sabse naya pehle, ye stack ka kram hai.

#### Chhoti line par interval DP

Greedy par bharosa karne ke liye use brute force se milao. Ye `s = [1, 2, 3]` ki DP table hai. Har cell `best(i, j)` hai:

```text
best(0, 0) = 0, best(1, 1) = 0, best(2, 2) = 0
best(0, 1) = max(1, 2) + best(0, 0) + best(1, 1) = 2
best(1, 2) = max(2, 3) + best(1, 1) + best(2, 2) = 3
best(0, 2) = 3 + min( best(0, 0) + best(1, 2), best(0, 1) + best(2, 2) )
           = 3 + min(0 + 3, 2 + 0) = 5
```

Greedy kehta hai: 1, 2 se haarta hai (inaam 2), phir 2, 3 se haarta hai (inaam 3), total 5. Stack bhi yahi kehta hai: jab 2 aata hai, 1 khaali stack ke upar pop hota hai, kharcha 2; jab 3 aata hai, 2 pop hota hai, kharcha 3. Dono 5 dete hain. Humne ye milaan 7 tak pehalwanon aur 1 se 5 tak ki taakat wali hazaron random lines par chalaya, jahan barabari aam hai, aur dono hamesha mile. Chhote values jaan-boojh kar: greedy ka saboot aksar barabari par hi tootta hai.

> **Note:** Heap bhi greedy ko tez bana deta: saare pehalwan (strength, position) ke hisaab se ek min-heap me rakho, sabse kamzor nikaalo, uske maujooda list padosiyon me kamzor wale ki taakat do, aur use unlink karo. Ye `O(n log n)` hai aur pass bhi hota hai. Stack chhota aur linear hai, par heap wala version ye dekhne ka achha tareeka hai ki linked list aur greedy hi asli ideas the.

## Code likho

Agar examples aur plan ho gaye, to ye hissa aasaan hai. Likhne se pehle kuch sanity checks:

- Kya stack neeche se upar strictly gir raha hai? Haan: `x` push karne se pehle hum har `top ≤ x` pop karte hain.
- Kya pop ki shart `<=` hai, taaki barabar pehalwan sirf ek baar aur sahi tareeke se charge hon? Haan.
- Kya popped pehalwan `min(new top, x)` deta hai, aur khaali stack par `x`? Haan.
- Kya aakhri phase har bache top ko uske neeche wale se charge karta hai, aur sabse neeche wale ko kuch nahi? Haan.
- Kya total 64-bit number hai? Haan.
- `n = 1` ke liye, loop ek pehalwan push karta hai, aakhri phase kuch nahi karta, aur hum 0 print karte hain? Haan.

[[code-tabs]]

C++ aur Java versions stack ko ek saadi array aur `top` index ki tarah rakhte hain. Java me isse `Integer` boxes nahi bante, jo `10^5` pushes me maayne rakhta hai. JavaScript version total ko normal `Number` me rakh sakta hai, kyunki `10^11` `2^53` se bahut neeche hai.

## Jaancho aur seekho

Chalo pehle sample par code ko chalte dekhte hain. Har pehalwan intezaar karne stack par jaata hai. Jab koi taakatwar aata hai, intezaar karne wale haarte hain, har ek apne do haraane walon me se saste wale se, aur aakhir me bacha hua 2 apne neeche wale 5 se haarta hai.

[[visual:dangal-dry-run]]

### Time complexity kya hai?

Har pehalwan ek baar push aur zyada se zyada ek baar pop hota hai, to Time complexity `O(n)` hai. Doubly linked simulation `O(n^2)` hai, heap version `O(n log n)`, aur interval DP `O(n^3)`.

### Space complexity kya hai?

Sabse bure case me stack ke liye `O(n)`, jab taakat sirf ghatti hai aur aakhir tak koi pop nahi hota.

### Dilchasp observations

- Muqablon ka **kram** jawab se gayab ho gaya. Greedy saabit hone ke baad, har pehalwan ka kharcha shuruaati line ke sirf do paas ke pehalwanon par tikta hai.
- Monotonic stack ek hi pass me ek **pichhla** sawaal aur ek **agla** sawaal hal karta hai: naya top pichhla zyada taakatwar hai, aur `x` agla kam se kam utna taakatwar.
- Barabari ko niyam chahiye. Barabar walon ko sirf ek taraf (yahan daayen) ginna wahi trick hai jo monotonic stack chapter ki "saare hisson ka jod" wali samasyaon me thi.
- Jab greedy ke sahi hone par shak ho, interval DP surakshit tool hai. Ise hazaron chhoti random lines par tez solution ke khilaaf chalana hi humne is greedy ko check karne ke liye kiya.

### Aam galtiyan

- Jeetne wale ki jagah haarne wale ki taakat dena.
- Do haraane walon me se kamzor ki jagah taakatwar lena.
- Ek barabari ko dono taraf se ginna, jaise kisi pehalwan ko baayen ke barabar padosi se charge karna **aur** daayen ke barabar walon ko bhi haraane wala maanna.
- Total ko 32-bit `int` me rakhna.
- Har round sabse kamzor pehalwan dhoondhna.

### Hamare tests kaunse edge cases check karte hain

Ek pehalwan; do pehalwan, barabar ya nahi; saare pehalwan barabar; sirf badhti ya sirf ghatti taakat; do taakatwar ke beech barabar kamzor pehalwanon ki ghaati; aise kamzor pehalwan jinka sasta haraane wala baayen hai, aur aise jinka daayen; `10^6` ke paas ke `10^5` pehalwanon ki lines, jahan total `2^31 - 1` paar karta hai; aur badi girti lines, jahan dheema scan ka samay khatam ho jaata hai.

### Interview follow-ups

- "Muqablon ka ek best kram print karo." Har pop ke liye joda (loser, beater) record karo. Haarne walon ko unki taakat ke kram me khelana (sabse kamzor pehle, baayen wala pehle) ek sahi kram hai.
- "Agar inaam haarne wale ki taakat ho to?" Tab har kram ka kharcha barabar hai: jod minus maximum.
- "Agar pehalwan ek gol ghere me khade hon to?" Ghere ko aise ghumao ki ek sabse taakatwar pehalwan pehle aaye, aakhir me uski ek copy jodo, aur us line par wahi pass chalao. Dono copies aakhir me ek extra muqabla ladti hain, to uski taakat ek baar ghata do.
- "Agar muqabla dono taakaton ke jod jitna pade to?" Tab haarne wale ki taakat bhi judti hai, aur wo hissa tay hai: hamare jawab me saari taakaton ka jod minus maximum jodo.
- "Agar muqabla dono taakaton ke guna jitna pade to?" Greedy ab bhi kehta hai "sabse kamzor pehle ladta hai", to wahi stack `mid * min(new top, x)` ko kharcha maan kar chalta hai.

**Reflection: is samasya ne revision ke do ideas jode. Linked line par exchange argument se saabit greedy ne bataya ki har pehalwan kisse haare; monotonic stack ne ek pass me sabke liye wo do haraane wale dhoondh diye, to `O(n^2)` khoj ki kabhi zaroorat nahi padi.**
