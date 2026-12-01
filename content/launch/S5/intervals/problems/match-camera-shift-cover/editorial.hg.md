## Samasya

**Ek match minute `0` se minute `T` tak chalta hai. `n` students me se har ek ek camera shift `[l, r)` deta hai. Sabse kam shifts chuno taaki `0` se `T` tak ka har pal kam se kam ek chuni hui shift ke andar ho, ya `-1` print karo agar koi chunaav kaam nahi karta. Jo shift theek wahan shuru hoti hai jahan doosri khatam hoti hai, wo smooth handover hai. Kul milakar `5 · 10^4` tak shifts hain.**

```text
Input            Output
2                3
5 10             -1
0 3
2 6
1 4
5 10
6 8
3 5
4 6
0 2
3 5
```

Pehle match me `[0, 3)` coverage shuru karti hai, `[2, 6)` minute 3 se pehle kaam sambhaal leti hai aur minute 6 tak pahunchti hai, aur `[5, 10)` minute 6 se pehle sambhaal kar end tak pahunchti hai. Ye 3 cameras hain. Do kaafi nahi: minute 0 par shuru hone wali akeli shift minute 3 par khatam hoti hai, aur minute 3 tak shuru hone wali koi shift minute 6 se aage nahi jaati. Doosre match me minute 2 se minute 3 tak koi film nahi karta, isliye jawab `-1` hai.

## Samasya samjho

Seedhe code par mat koodo. Cover karne wali samasyaayein aasaan dikhti hain, aur zyada tar galat jawab us niyam se aate hain jo jaldi me padha gaya: gap kise kehte hain, coverage kahan se shuru honi chahiye, aur "sabse kam" asal me kya maangta hai.

> **Note:** Interview me "ek range ko intervals se cover karo" wali kisi bhi samasya me code se pehle teen cheezen poochho: "kya interval ka end shaamil hai?", "kya chhoone wali jodi gap chhodti hai?" aur "agar range cover nahi ho sakti to kya print karun?". Yahan jawab hain: nahi, nahi, aur `-1`.

Statement ko uske **key parts** me todte hain:

- Cover karne wali range **`[0, T)`** hai: minute `0` se minute `T` tak.
- Har shift **half-open** hai, `[l, r)`: wo minute `l` par film karti hai aur us pal ruk jaati hai jab minute `r` shuru hota hai.
- **Chhoone wali shifts jud jaati hain**: `[0, 5)` aur `[5, 9)` milkar `[0, 9)` ko bina gap ke cover karti hain.
- Koi shift `T` ke **aage nikal** sakti hai. `T` ke baad wala hissa koi nuksaan nahi karta.
- Hume **sabse kam** shifts ki ginti chahiye, kaunsi ye nahi. Kai groups barabar ho sakte hain; hum sirf ginti print karte hain.
- Agar koi bhi pal aisa hai jahan koi camera ho hi nahi sakta, to jawab **`-1`** hai.

Koi bhi logic likhne se pehle, us function ka shape likhte hain jise hum bharenge:

```python
def fewest_cameras(shifts, T):
    # shifts: list of (l, r) pairs, one per student; a shift films [l, r)
    # T: the match runs from minute 0 to minute T
    # return: the fewest shifts whose union covers [0, T), or -1
    ...
```

Andar kya hoga ye abhi nahi pata. Par input, output aur size pata hai.

### Input ke baare me sawaal

- Ek match me kitni shifts? **1 se `5 · 10^4` tak**, aur saare matches milkar bhi yahi seema.
- Match kitna lamba? **1 se `10^6` minutes.** Minute-minute mark karne ke liye bahut lamba.
- Kya koi shift khaali ho sakti hai? **Nahi.** Hamesha `l < r`.
- Kya shifts dohra sakti hain ya ek doosre ke andar baith sakti hain? **Haan.** Order ya overlap ke baare me koi vaada nahi.
- Kya shifts sorted aati hain? **Nahi.**

### Tareeke ke baare me sawaal

- Kya shifts ka har group try kar sakte hain? **Nahi.** `2^n` groups hain.
- Kya shifts ko sort kar sakte hain? **Haan.** Shift bas numbers ki ek jodi hai; input me unka order kuch matlab nahi rakhta.
- Kya "agla faisla" wala dhaancha hai? **Haan.** Jab minute `0` se `x` tak cover ho jaaye, to bas ye sawaal bachta hai ki `x` se aage kaise cover karein.
- Kya ye maayne rakhta hai ki pichhla hissa kin shifts ne cover kiya? **Nahi.** Sirf pehla abhi tak uncovered pal maayne rakhta hai. Do alag itihaas jo dono `[0, x)` cover karte hain, peeche bilkul ek jaisi samasya chhodte hain.

### Output ke baare me sawaal

- Jawab kitna bada ho sakta hai? **Zyada se zyada `n`.** Ye `int` me aa jaata hai.
- Kab `-1` hai? **Jab `[0, T)` ka koi pal kisi bhi shift me nahi hai.** Agar har pal kisi na kisi shift me hai, to saari shifts lena kaam karta hai, to jawab maujood hai.
- Kya kabhi `0` print hota hai? **Nahi.** `T ≥ 1`, to minute 0 ko camera chahiye.

### Kahani ko numbers me badlo

Pehle match ko number line par banate hain. Har row ek shift hai, aur dashes wo minutes hain jo wo film karti hai:

```text
minute      0 1 2 3 4 5 6 7 8 9 10
[0, 3)      - - -
[1, 4)        - - -
[2, 6)          - - - -
[3, 5)            - -
[5, 10)                 - - - - -
[6, 8)                    - -
```

Minute 0 ko film kar sakne wala sirf ek camera hai: `[0, 3)`. To wo shift zaroori hai. Uske baad minute 0, 1 aur 2 cover hain, aur pehla uncovered pal minute 3 hai. Minute 3 par kaun sambhaal sakta hai? Wo jo tab tak shuru ho chuki hain: `[1, 4)`, `[2, 6)` aur `[3, 5)`. Sabse door jaane wali `[2, 6)` hai. Uske baad pehla uncovered pal minute 6 hai, aur tab tak shuru ho chuki shifts `[5, 10)` aur `[6, 8)` hain. `[5, 10)` end tak jaati hai. Teen picks.

Tasveer me hi poora tareeka dikh raha hai. Humne kabhi nahi poochha "kaunsa group best hai?"; humne bas baar-baar poochha "abhi kaun sambhaal sakta hai, aur sabse door kaun jaata hai?".

## Hal tak pahuncho

Pehle kuch chhote examples dekhte hain. Har ek kisi galat idea ko todne ke liye chuna gaya hai.

```text
T = 10, shifts [0, 5) [5, 10)        ->  2
```

**Kyun ye example?** Minute 5 par handover bilkul theek samay par hai. Pehli shift us pal rukti hai jab minute 5 shuru hota hai, aur doosri usi pal shuru hoti hai. Koi pal nahi chhoot-ta. Jo solution asli overlap maangta hai (`l <= cur` ki jagah `l < cur`), wo yahan `-1` print karta hai.

```text
T = 8, shifts [0, 3) [4, 8)          -> -1
```

**Kyun ye example?** Minute 3 kisi shift me nahi: `[0, 3)` ruk chuki hai aur `[4, 8)` shuru nahi hui. Jo solution sochta hai ki shift apna end minute bhi cover karti hai, jaise wo `[0, 3]` ho, wo dono ko jod kar `2` print karta hai.

```text
T = 5, shifts [1, 10)                -> -1
```

**Kyun ye example?** Ek badi shift, par wo minute 1 par shuru hoti hai. Minute 0 par koi camera nahi. Jo solution minute 0 ki jagah sabse pehle start se ginna shuru karta hai, wo `1` print karta hai.

```text
T = 10, shifts [0, 3) [1, 5) [2, 10) ->  2
```

**Kyun ye example?** Ye classic jaal hai. Shifts ko start ke order me chalne par har ek covered end ko aage dhakelti hai: 3, phir 5, phir 10. End aage dhakelne wali har shift ko ginne se `3` aata hai. Par `[1, 5)` ki kabhi zaroorat nahi thi: `[2, 10)` minute 3 tak shuru ho chuki thi aur bahut aage jaati hai. Sahi chunaav sabse door wali shift tak dekhta hai, sirf agli tak nahi.

```text
T = 10, shifts [0, 100)              ->  1
```

**Kyun ye example?** Shift match ke end ke baad tak chal sakti hai. Minute 10 ke baad wala hissa bas chahiye nahi.

Jo dikha, use likh lete hain:

- Kisi shift ko minute `0` cover karna hi hai, to use `0` par shuru hona hi hai.
- Jab `[0, cur)` cover ho jaaye, to agli chuni hui shift me pal `cur` hona chahiye. To use `cur` par ya usse pehle shuru hona chahiye aur `cur` ke baad khatam.
- Un candidates me **sabse bade `r`** wali kabhi bhi kisi aur se buri choice nahi hai.

Aakhri point tareeke ka dil hai, to ise dhyaan se ek **exchange argument** se saabit karte hain. Maano kisi best group me pal `cur` ko cover karne ke liye `[a, b)` li gayi hai, jabki sabse bade end wali candidate `[a', b')` hai, jahan `b' ≥ b`. Us group me `[a, b)` ki jagah `[a', b')` rakh do. Kya sab kuch ab bhi cover hai? `cur` se pehle ke pal group ki doosri shifts (ya pehle ke picks) cover karte the, to ab bhi karte hain. `cur` se `b` tak ke pal `[a', b')` cover karti hai, kyunki `a' ≤ cur` aur `b' ≥ b`. `b` ke baad ke pal group ki doosri shifts cover karti thi, aur wo abhi bhi wahan hain. To naya group sab cover karta hai aur uska size wahi hai. Har kadam par ye adla-badli karne se koi bhi best group greedy wala ban jaata hai, isliye greedy ki ginti hi best ginti hai.

Saboot ka doosra hissa bhi hai: `-1` wala jawab. Greedy `-1` tabhi kehta hai jab `l ≤ cur` wali koi shift `cur` ke baad khatam nahi hoti. Tab pal `cur` kisi bhi shift me nahi hai: `cur` ke baad shuru hone wali shifts abhi shuru nahi hui, aur `cur` tak shuru hone wali sab tab tak ruk chuki hain. Koi bhi group, chahe kitna bada ho, us pal ko cover nahi kar sakta jise koi shift cover nahi karti. To `-1` galti se kabhi print nahi hota.

To **end** se sort kyun nahi, jaise us classic greedy me jo sabse zyada na-takraane wali meetings chunta hai? Kyunki sawaal alag hai. Wahan hum baad ki meetings ke liye **jagah chhodna** chahte the, to sabse pehle khatam hone wali meeting surakshit choice thi. Yahan hum **door pahunchna** chahte hain, to sambhaal sakne wali shifts me sabse baad me khatam hone wali surakshit choice hai. End se sort karne par `[0, 3)` aur `[1, 4)` `[0, 100)` se pehle aa jaati, aur ye dekhne ke liye ki `[0, 100)` sab cover karti hai, hume poori list dekhni hi padti. Start se sort hi hume candidates ka badhta hua prefix deta hai.

### Brute force

Pehla sahi idea upar wala niyam order ki kisi chaalaaki ke bina lagaata hai. `cur` rakho, pehla pal jo abhi cover nahi hua. Har round me **saari** shifts scan karo, aur `l ≤ cur` wali shifts me sabse bada `r` lo. Agar koi shift `cur` se aage nahi jaati, to `-1` print karo.

```python
def fewest_cameras(shifts, T):
    cur, count = 0, 0
    while cur < T:
        reach = cur
        for l, r in shifts:          # scan everything, every round
            if l <= cur and r > reach:
                reach = r
        if reach == cur:
            return -1                # nobody can take over at cur
        cur = reach
        count += 1
    return count
```

Ye sahi hai, aur hamara `brute.py` bhi yahi karta hai. Par kitna tez hai? Har round `n` steps leta hai, aur har chuni hui shift ke liye ek round hai. Agar jawab bada hai, maano `5 · 10^4` chhoti shifts jo sab ek chain me zaroori hain, to `5 · 10^4 · 5 · 10^4 = 2.5 · 10^9` steps. Kisi bhi language me bahut dheema.

Kya barbaad ho raha hai? Round 5 me hum phir se wahi shifts dekhte hain jo round 4 me, round 3 me aur round 1 me dekh chuke the. Jis shift ka round 4 me `l ≤ cur` tha, uska round 5 me bhi `l ≤ cur` hai, kyunki `cur` sirf badhta hai. Uska `r` pehle hi kisi purane `reach` me gina ja chuka hai. Hum wahi sawaal poochhte rehte hain jinke jawab pehle se pata hain.

### Optimal

Ilaaj hai **shifts ko start se sort karna**. Tab `l ≤ cur` wali shifts hamesha sorted list ka ek **prefix** hoti hain, aur wo prefix `cur` badhne ke saath sirf badhta hai. Ek pointer `i` poore run me list par ek hi baar chalta hai:

```text
sort shifts by l
cur = 0, count = 0, i = 0
while cur < T:
    reach = cur
    while i < n and shifts[i].l <= cur:      # every new shift that can take over now
        reach = max(reach, shifts[i].r)
        i += 1
    if reach == cur: return -1               # a gap at moment cur
    cur = reach
    count += 1
return count
```

Yahan har padhne wale ko kuch sawaal poochhne chahiye.

Pehla, **kya ye theek hai ki pichhle round me padhi gayi shift dobara kabhi nahi padhi jaati?** Haan. Maano shift `s` round 3 me padhi gayi par chuni nahi gayi. Uska end `r` round 3 ke `reach` se zyada nahi tha, jo `cur` ban gaya. To har agle round me `r ≤ cur`: shift us pal se pehle khatam hoti hai jise hume cover karna hai, aur wo kabhi madad nahi kar sakti.

Doosra, **`reach` `cur` se shuru kyun ho sakta hai?** Kyunki hume sirf ye fikr hai ki koi shift `cur` se **aage** jaati hai ya nahi. Jo shift theek `cur` par khatam hoti hai wo pal `cur` cover nahi karti. Agar har candidate padhne ke baad bhi `reach` `cur` hi hai, to pal `cur` par koi camera nahi, to match cover nahi ho sakta.

Teesra, **sort ke baad poora loop linear kyun hai, jab isme loop ke andar loop hai?** Kaam ko is hisaab se gino ki wo kya chhoota hai. Andar wala loop har padhi hui shift ke liye ek step karta hai, aur har shift zyada se zyada ek baar padhi jaati hai, kyunki `i` sirf aage badhta hai aur ek match ke andar kabhi reset nahi hota. Bahar wala loop har round me constant kaam karta hai, aur har round ek shift chunta hai, to zyada se zyada `n` rounds hain. Milakar zyada se zyada `2n` steps. Ginne ke is tareeke ko, "har step ko us item ke khaate me daalo jise wo khatam karta hai", **amortized** counting kehte hain, aur lesson ka merge bhi isi wajah se ek pass hai.

Ise pehle match par haath se chalate hain, index 0 se. Sort ke baad shifts ye hain:

```text
index    0       1       2       3       4        5
shift    [0, 3)  [1, 4)  [2, 6)  [3, 5)  [5, 10)  [6, 8)
```

```text
round   cur   read shifts (l <= cur)         reach   pick?   count
1       0     [0, 3)                         3       yes     1
2       3     [1, 4) [2, 6) [3, 5)           6       yes     2
3       6     [5, 10) [6, 8)                 10      yes     3
stop: cur = 10 >= T = 10                                     answer 3
```

Har shift theek ek baar padhi gayi, aur jawab 3 hai, jaisa umeed thi.

Ab doosra match, `T = 5`, sort hokar `[0, 2)`, `[3, 5)`, `[4, 6)`:

```text
round   cur   read shifts (l <= cur)         reach   pick?   count
1       0     [0, 2)                         2       yes     1
2       2     none: [3, 5) starts at 3 > 2   2       gap     -> -1
```

Pal 2 par koi nayi shift shuru nahi ho sakti, aur `reach` abhi bhi 2 hai. Jawab `-1` hai.

Ek aur run, doosre sample par: `T = 12`, shifts sort hokar `[0, 4)`, `[2, 7)`, `[4, 9)`, `[9, 15)`.

```text
round   cur   read shifts (l <= cur)         reach   pick?   count
1       0     [0, 4)                         4       yes     1
2       4     [2, 7) [4, 9)                  9       yes     2
3       9     [9, 15)                        15      yes     3
stop: cur = 15 >= T = 12                                     answer 3
```

Yahan do baarikiyaan dikhti hain. Round 2 me `[4, 9)` theek `cur = 4` par shuru hoti hai aur padhi jaati hai, kyunki test `<=` hai. Aur round 3 me `cur` 15 par koodta hai, `T = 12` ke aage, to loop ko `cur >= T` par rukna chahiye, `cur == T` par nahi. Shift `[2, 7)` round 2 me candidate thi par `[4, 9)` se haar gayi; use dobara kabhi nahi dekha jaata, aur zaroorat bhi nahi.

Ek **galat mod** dekhne laayak hai: sort ke baad loop ko aasaan karne ka mann karta hai, "har shift ko order me lo, agar wo `cur` tak shuru hoti hai aur `cur` ke baad khatam hoti hai, to use le lo". Ye chauthe example ka jaal hai: ye end ko sudhaarne wali har shift ek-ek karke leta hai, un sab me se best lene ki jagah jo sambhaal sakti thi. Andar wala `while` loop hi tareeke ko kisi ek par tikne se pehle **saare** candidates dikhata hai. Seekh: greedy step me pehle poora candidate set ikattha karo, phir chuno.

Ye galat mod kitna chook sakta hai? Aisi shifts lo jo ek-ek minute ke fark se shuru hoti hain aur har ek 50 minute lambi hai: `[0, 50)`, `[1, 51)`, `[2, 52)`, aur aage, `T = 100` ke saath. Har shift pichhli se ek minute baad khatam hoti hai, to galat loop sab le leta hai, lagbhag 51 shifts. Asli jawab 2 hai: `[0, 50)` aur phir `[50, 100)`, wo shift jo minute 50 tak shuru ho chuki sab shifts me sabse baad me khatam hoti hai. Galat loop ek se nahi, 25 guna se chookta hai. Hamare tests me theek aisi seedhi hai.

## Code likho

Agar examples aur pseudocode taiyaar hain, to code chhota hai. Likhne se pehle kuch sanity checks:

- Kya `cur` **0** se shuru hota hai, pehli shift ke start se nahi? Haan. Minute 0 bhi cover hona chahiye.
- Kya "sambhaal sakti hai" ka test **`l <= cur`** hai? Haan. Chhoona smooth handover hai.
- Kya gap ka test saare candidates padhne ke baad **`reach == cur`** hai? Haan. Tab koi shift pal `cur` cover nahi karti.
- Kya loop **`cur >= T`** par rukta hai, `cur == T` par nahi? Haan. Aakhri shift `T` ke aage nikal sakti hai, to `cur` uske upar se kood sakta hai.
- Kya pointer `i` rounds ke beech **kabhi reset nahi** hota? Haan. Isi se pass linear banta hai.
- Kya pointer **har match ke liye reset** hota hai? Haan. Function ki har call apni list sort karti hai aur apna `i` shuru karti hai.

Saari values zyada se zyada `10^6` hain, to har jagah 32-bit `int` kaafi hai. `main` hissa `t` matches ek ke baad ek padhta hai; har match ke liye `n` aur `T`, phir `n` jodiyan padhta hai, function call karta hai aur output me ek line jodta hai. Saara output ikattha karke end me ek baar print hota hai, jo Python aur Java me tab maayne rakhta hai jab `10^4` matches hon. Java me hum `int[][]` ko start par comparator se sort karte hain; C me ek chhote struct par `qsort`; JavaScript me jodiyon ke array ko `(x, y) => x[0] - y[0]` se sort karte hain, jo surakshit hai kyunki numbers itne chhote hain ki fark kabhi overflow nahi hota.

[[code-tabs]]

> **Note:** C++ me hum `std::max` ko `std::` likh kar call karte hain. `using namespace std` ke saath apne helper ka naam `max` rakhna library wale se takraata hai, aur kuch judges tab galat function chun lete hain. Contest code me library names poore likhna achhi aadat hai.

## Jaancho aur seekho

Pehla sample dekhte hain: har shift jaise wo padhi jaati hai, har pick, aur doosre match ka gap.

[[visual:camera-cover-dry-run]]

### Time complexity kya hai?

Sort `O(n log n)` leta hai. Uske baad pointer `i` sirf aage jaata hai, to andar wala loop saare rounds me milakar zyada se zyada `n` baar chalta hai, aur zyada se zyada `n` rounds hain. Time complexity ek match ke liye **`O(n log n)`** hai, aur poore input ke liye `O(N log N)`, jahan `N ≤ 2 · 10^5` shifts.

```text
method                         5 * 10^4 shifts, all needed
scan all shifts every round    about 2.5 * 10^9 steps
sort + one pointer             about 8 * 10^5 steps
```

### Space complexity kya hai?

Shifts ki list ke liye `O(n)`. Greedy ko khud sirf `cur`, `reach`, `count` aur `i` chahiye.

### Jawab haath se kaise jaanchein

Jab koi test aisa number print kare jis par bharosa na ho, to do jaldi wale checks madad karte hain. Ye dekhne ke liye ki jawab **bahut chhota nahi** hai, pal `0` ko dekho: use cover karne wali shifts ki list banao aur sabse door wala end lo, `e1`. Phir pal `e1` ko dekho: use cover karne wali shifts ki list banao aur sabse door wala end lo, `e2`. Har kadam par ek aur shift zaroori hai, to `T` paar karne tak ke kadmon ki ginti ek lower bound hai, aur greedy theek yahi nikaalta hai. Ye dekhne ke liye ki jawab **bahut bada nahi** hai, chuni hui shifts likho aur check karo ki har ek pichhli ke end par ya usse pehle shuru hoti hai, pehli `0` par shuru hoti hai, aur aakhri `T` par ya uske baad khatam hoti hai. Agar dono checks maan jaayein, to number sahi hai.

### Dilchasp baatein

- Jawab ko minute 0 par shuru hone wali ek se zyada shift ki kabhi zaroorat nahi: greedy unme sabse lambi leta hai, aur baaki sab jaldi khatam hoti hain.
- Chuni hui shifts ke start bhi sakhti se badhte hain aur end bhi. Naya pick hamesha sabse taaze round me padhi gayi shifts se aata hai, aur wo us pal ke baad shuru hoti hain jahan pichhle round ne dekha tha, jo pichhle pick ke start ke baad hai.
- Dohraayi gayi shifts kuch nahi badalti. Greedy dono padhta hai aur zyada se zyada ek chunta hai, kyunki pehli chunne ke baad `cur` uske end par chala jaata hai aur copy ab usse aage nahi ja sakti.
- Agar chuni hui shifts bhi print karo, to ek best group milta hai. Doosre best groups bhi ho sakte hain: pehle match me `[3, 5)` `[2, 6)` ki jagah nahi le sakti, par doosre inputs me aksar do candidates barabar door pahunchte hain.
- Tareeka poore minutes ki jagah real numbers par bhi waisa hi kaam karta hai. Isme kuch bhi is baat par nahi tika ki samay integers hain, sivaay kahani me "1-minute" gap ke matlab ke.
- Ye samasya lesson ke merge ki ulti tasveer hai. Merge poochhta hai "union kaunse blocks banata hai?"; ye poochhti hai "`0` se `T` tak ek block kitne kam tukdon se banta hai?". Dono start se sort karke shuru hote hain, aur dono list par ek baar chalte hain.

### Aam galtiyan

- `l <= cur` ki jagah `l < cur` test karna, jisse theek samay ka handover gap gina jaata hai.
- `l <= cur + 1` test karna, jaise shift `[l, r)` minute `r` bhi cover karti ho. Tab asli 1-minute gap chhoot jaata hai.
- `cur` ko 0 ki jagah sabse chhote start se shuru karna. Agar koi minute 0 par shuru nahi hota, to jawab `-1` hona chahiye.
- Covered end aage dhakelne wali har shift ginna, sambhaal sakne wali sab shifts me sabse door wali chunne ki jagah.
- `cur == T` par rukna. Jab aakhri shift aage nikalti hai, `cur` `T` ke paar koodta hai aur loop barabari par kabhi nahi rukta; `>=` use karo.
- Har round me saari shifts dobara scan karna: sahi, par `O(n · answer)`.

Kitna pakka ho sakte hain? Ek **stress test**: hazaaron random matches jahan `T` 15 tak aur shifts 8 tak, greedy ko shifts ke har group ki jaanch se milaao (`2^8 = 256` groups, har ek minute-minute jaancha). Strict `<` wala bug aur "end badhaane wali har shift lo" wala bug dono kuch darjan matches me pakde jaate hain.

### Hamare tests kaunse edge cases check karte hain

Ek shift jo poora match cover karti hai; ek shift jo minute 0 chhod deti hai; ek shift jo `T` se bahut aage jaati hai; har kadam par theek samay ke handovers; do lambi shifts ke beech 1-minute ka gap; minute 1 se shuru hone wali coverage; ek lambi shift jo kai chhoti shifts se thoda baad shuru hoti hai ("end badhaane wali har shift" wala jaal); ek file me kai matches; `5 · 10^4` shifts jo ek chain me sab zaroori hain, jisse har round scan karne wala tareeka time out hota hai; sabse bada `T`, `10^6`.

### Interview follow-ups

- "Kin students ko chunna hai ye bhi print karo." Har round me us shift ka index yaad rakho jisne `reach` diya, aur wo indices print karo.
- "Har student ki fees hai; ginti ki jagah kul fees kam karo." Greedy ab sahi nahi: sasti chhoti shift mehengi lambi shift ko hara sakti hai. End se sort karo aur end points par dynamic programming lagao, ek aisi structure ke saath jo har point tak cover karne ka sabse sasta tareeka de.
- "Sirf ek hissa `[A, B)` cover karo, `[0, T)` nahi." `cur` ko `A` se shuru karo aur `B` par roko. Jo shifts `A` par ya usse pehle khatam hoti hain wo bekaar hain; pointer unke aage padh leta hai.
- "Har pal ko **do** cameras chahiye." Tab saada greedy toot jaata hai. Coverage ki do parten ek sweep se banti hain jo ginta hai ki kitni chuni hui shifts chal rahi hain, ya chhote inputs ke liye flow model se.
- "Shifts ek-ek karke aati hain aur har ek ke baad abhi ka jawab batana hai." Har nayi shift kai choices badal sakti hai; chhote inputs ke liye greedy dobara chalao, aur bade inputs ke liye shifts ko sorted structure me rakho aur sirf us pehle round se dobara nikaalo jise nayi shift chhoo sakti hai.
- "Range golaakaar hai, jaise 24 ghante ka din." Gole ko kisi point par kaato, kaat ko cover karne wali har shift ko pehla pick maan kar try karo, aur baaki ke liye seedha greedy chalao. Chaal ye hai ki sirf ek tay pal ke candidates try karo.
- "Kuch students tabhi film kar sakte hain jab unka dost bhi chuna jaaye." Aisi shartein greedy ko poori tarah tod deti hain; ye saaf kaho, aur chhote inputs ke liye search ya integer program sujhaao. Greedy kab kaam karna band karta hai, ye jaanna bhi jawab ka hissa hai.

**Reflection naye idea ko purane se jodta hai: merge ki tarah, cover karna bhi start se sort karke shuru hota hai; naya hissa greedy choice hai "jo abhi sambhaal sakte hain un sab me se, jo sabse door jaaye use chuno", aur kabhi peeche na jaane wala pointer hi us choice ko `O(n · answer)` se ek pass bana deta hai.**
