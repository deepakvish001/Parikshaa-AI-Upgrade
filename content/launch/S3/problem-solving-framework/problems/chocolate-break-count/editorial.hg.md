## Samasya

**Har box me `k` rectangular chocolate pieces hain. 1 break 1 piece uthata hai aur use 1 poori grid line ke saath 2 pieces me tod deta hai. Har box ke liye sabse kam aur sabse zyaada breaks print karo jo har piece ko 1 × 1 squares bana dein.**

```
Input:
2
1
2 3
3
1 1
2 2
1 4

Output:
5 5
6 6
```

2 × 3 piece ko 5 breaks chahiye, chahe jaise todo. Doosre box ko 0 + 3 + 3 = 6 breaks chahiye. Dono boxes me sabse kam aur sabse zyaada number ek hi hai.

## Samasya samjho

Hum phir Polya ke 4 steps use karte hain: **samjho**, **plan**, **chalao**, **peeche mud kar dekho**. Ye problem step 2 ka achcha test hai, kyunki jawab haath se strategies aazma kar aur kuch ajeeb notice karke milta hai. Par pehle, step 1.

Apne shabdon me: Kabir Kochi ke ek school carnival me prize counter chalata hai. Chocolate slabs boxes me aati hain, aur har box me slab pehle se `k` rectangular pieces me tooti hui hai, `j`-th piece me `r_j` rows aur `c_j` columns ke squares. Prize jar ke liye use akele squares chahiye. Ek break ye hai: 1 piece uthao, use 1 seedhi grid line ke saath kinaare se kinaare tak todo, aur 2 chhote rectangles pao. Wo pieces ko ek ke upar ek rakh kar saath me nahi tod sakta. Har box ke liye hum 2 numbers print karte hain: use sabse kam kitne breaks chahiye ho sakte hain, aur sabse zyaada kitne.

Statement ko tod kar dekho:

- **1 break, 1 piece.** Stack karna allowed nahi, to 1 break kabhi 2 pieces nahi todta.
- **Break poori line ke saath jaata hai.** Result hamesha 2 rectangles hai.
- **Box `k` pieces se shuru hota hai.** Kuch todna Kabir tak box pahunchne se pehle hi ho chuka tha.
- **Har box ke 2 jawab.** Todne ke saare tareekon par minimum aur maximum.

Ab limits, jo samajhne ka hissa hain:

- Ek side `r` ya `c` 10^9 tak hai. 1 piece me 10^9 · 10^9 = 10^18 tak squares ho sakte hain. Ye 32-bit `int` ki limit 2147483647 se bahut aage hai, par 64-bit limit, lagbhag 9.22·10^18, se neeche.
- 1 box ke squares milkar zyaada se zyaada 4·10^18 hain, to box ka total bhi 64 bits me aata hai.
- 10000 tak boxes aur kul 40000 pieces. To hum har piece par thoda time de sakte hain, par har square ko kabhi chhoo nahi sakte: akele 1 piece me 10^18 tak squares hain.

Output ke sawaal:

- Kitni lines? **Har box ki 1**, har ek me minimum, ek space, aur maximum.
- Kya kisi box ko 0 breaks chahiye ho sakte hain? Haan, jab uske saare pieces pehle se 1 × 1 hon.

> **Note:** Limits kisi bhi idea se pehle ideas ka poora parivaar khaarij kar deti hain. 1 piece me 10^18 squares ke saath, jo bhi cheez breaks ko 1 ke baad 1 follow kare, chahe kitni bhi tez ho, khatam nahi ho sakti.

Hal pata nahi, par dhaancha pata hai:

```
for each box: for each piece: work out something small -> combine -> print min and max
```

## Hal tak pahuncho

Step 2 hai plan. Yahan Polya ki salaah "chhote cases haath se aazmao" hi poora hal hai, to chalo sach me karte hain.

**Example 1:** akela 2 × 3 piece → `5 5`.

**Kyun ye example?** Ye sabse chhota piece hai jisme asli choices hain: hum ek row line ke saath tod sakte hain ya 2 me se 1 column line ke saath. Chalo 3 strategies aazma kar ginte hain.

- **Pehle rows.** 2 rows ke beech todo: 1 break, 1 × 3 ke 2 pieces. Har 1 × 3 ko 2 breaks chahiye. Total 1 + 2 + 2 = 5.
- **Pehle columns.** 1 column alag karo: 1 break, 2 × 1 aur 2 × 2 milte hain. 2 × 1 ko 1 break chahiye. 2 × 2 ko 2 × 1 ke 2 pieces me 1 break chahiye, aur unme se har ek ko 1 aur. Total 1 + 1 + 3 = 5.
- **Har baar 1 square.** Kinaare se 1 × 1 squares 1 ke baad 1 todo. Gino: phir bhi 5.

3 bilkul alag plans, aur sab 5 dete hain. Ye shak paida karta hai, aur shak achcha hai.

**Example 2:** 1 × 1, 2 × 2 aur 1 × 4 pieces wala box → `6 6`.

**Kyun ye example?** Isme ek piece hai jise kuch nahi chahiye (1 × 1), ek square, aur ek patti. 1 × 1 ko 0 breaks chahiye. 2 × 2 ko 3 (1 break se 2 aadhe, phir har aadhe ke liye 1 break). 1 × 4 ko 3 (3 lines kisi bhi order me). Total 6. Phir se, kisi choice ne kuch nahi badla.

**Example 3:** akela 3 × 3 piece → `8 8`.

**Kyun ye example?** Example 1 ke baad hum fark dhoondhne ki poori koshish karna chahte hain. Plan A: 3 rows alag karo (2 breaks), phir har 1 × 3 row ko squares me (har ek me 2 breaks, kul 6): 8. Plan B: 1 column alag karo (1 break, bachte hain 3 × 1 aur 3 × 2), 3 × 1 khatam karo (2 breaks), 3 × 2 ko 2 columns me todo (1 break) aur unhe khatam karo (2 + 2): 1 + 2 + 1 + 4 = 8. Ek greedy plan jo hamesha sabse bade piece ko beech se todta hai, wo bhi 8 par khatam hota hai. 3 plans, 1 jawab.

**Example 4:** 1000000000 × 1000000000 ka 1 piece → `999999999999999999 999999999999999999`.

**Kyun ye example?** Ise hum haath se nahi khel sakte, aur koi program ise break by break nahi khel sakta. Rule jo bhi ho, use breaks follow kiye bina kaam karna hoga. Aur jawab ko 64 bits chahiye.

Step 2 ke edge cases:

- 1 × 1 piece: 0 breaks.
- Patti 1 × `c`: `c - 1` breaks, squares ke beech ki har line ka 1.
- Box jisme har piece 1 × 1 hai: jawab `0 0`.
- 46341 ya 65536 jaisi sides: unka product `int` range ke theek paar jaata hai, aur 65536 · 65536 = 2^32 to 32 bits me theek 0 par wrap ho jaata hai.
- Bade pieces, ek box me 4, lagbhag 4·10^18 squares ke saath.

### Brute force

Chalo ek checker banate hain jo humare shak par bharosa nahi karta. `r × c` piece ke liye har mumkin pehla break aazmao: `r - 1` row lines me se har ek aur `c - 1` column lines me se har ek. Har pehla break 2 chhote pieces deta hai; unhe isi tarah hal karo. `r × c` ka minimum `1 +` saare pehle breaks par sabse achcha sum hai, aur maximum `1 +` sabse buraa sum.

```
best(r, c):
    if r == 1 and c == 1: return (0, 0)
    for every first break into pieces P and Q:
        candidate = 1 + best(P) + best(Q)
    return (smallest candidate, largest candidate)
box answer = sum of best(r_j, c_j) over its pieces
```

Results ki yaad ke saath (Python me `lru_cache`), ye kuch darjan tak ki sides ke liye kaafi tez hai. Ye saaf taur par sahi hai: ye shuru karne ka har tareeka aazmata hai, aur usi rule se aage badhne ka har tareeka. Aur ye minimum aur maximum alag alag nikaalta hai, to agar wo kabhi alag hue, to ye dikha dega.

Chalo chhote pieces ke liye iski table print karte hain, `(min, max)` ki tarah:

```
r\c    1       2       3       4        5
1    (0,0)   (1,1)   (2,2)   (3,3)    (4,4)
2    (1,1)   (3,3)   (5,5)   (7,7)    (9,9)
3    (2,2)   (5,5)   (8,8)   (11,11)  (14,14)
4    (3,3)   (7,7)   (11,11) (15,15)  (19,19)
```

Har minimum apne maximum ke barabar hai, aur har value `r · c - 1` hai. Experiment shak ki pushti karta hai. Ab humein ek wajah chahiye.

### Optimal

Observation pieces ki ginti ke baare me hai, unke shape ke baare me nahi. Dekho 1 break **pieces ki ginti** ke saath kya karta hai: wo 1 piece hata kar 2 wapas rakhta hai. To har break theek 1 piece jodta hai. Koi break 0 ya 2 nahi jodta; stack karna allowed nahi, to koi aur tarah ka break hai hi nahi.

Ab gino. Box `k` pieces se shuru hota hai. Jab Kabir khatam karta hai, har square apna piece hai, to box me `S = r_1 · c_1 + ... + r_k · c_k` pieces hain. Ginti `k` se `S` tak theek 1 ke kadmon me gayi. To breaks ki ginti `S - k` hai. Hamesha. Na "kam se kam", na "zyaada se zyaada": theek itni. Isiliye minimum aur maximum barabar hain.

Ye raha ek doosra proof, induction se, 1 piece ke liye. Daava: `r × c` piece ko hamesha `r · c - 1` breaks chahiye. 1 × 1 ko 0 chahiye, jo `1 - 1` hai. Bade piece ke liye, pehla break, jahan bhi ho, `A` aur `B` squares wale 2 pieces banata hai, jahan `A + B = r · c`. Dono chhote hain, to daave se unhe `A - 1` aur `B - 1` breaks chahiye. Kul `1 + (A - 1) + (B - 1) = A + B - 1 = r · c - 1`. Pehle break se fark nahi pada, to kisi choice se fark nahi padta.

Jo quantity har move par, move jo bhi ho, ek tay tareeke se badle, use **invariant** kehte hain (yahan, "pieces minus breaks" kabhi nahi badalta). Ek mil jaaye, to sawaal "kaunsa order sabse achcha?" gayab ho jaata hai.

To box ka jawab `S - k` hai, do baar print kiya hua. Har piece ke liye ye `r · c - 1` hai, aur box ka jawab sum hai.

```
for each box:
    need = 0
    for each piece (r, c): need = need + r * c - 1
    print need, need
```

Example 1 par: 6 squares, 1 piece, 6 - 1 = 5. Example 2 par: 1 + 4 + 4 = 9 squares, 3 pieces, 9 - 3 = 6. Dono milte hain.

> **Note:** Jab alag alag strategies ek hi jawab deti rahein, to sabse achchi strategy dhoondhna band karo aur dekho kya kabhi nahi badalta. 1 move se pehle aur baad kuch saada gino (pieces, log, sikke).

**Galat mod 1: "aadha karna sabse tez hai".** Ek swabhaavik maanyata hai ki sabse tez tareeka har piece ko aadha todna hai, phir aadhon ko aadha, aur aise hi, tournament ki tarah. Phir koi rounds ginta hai: har piece par lagbhag `log2 r + log2 c`. **Lekin ye galat jawab deta hai!** Sample 1 par ye `3 5` aur `4 6` print karta hai. 2 × 3 piece 3 columns ke liye halving ke 2 rounds aur 2 rows ke liye 1 leta hai, to program 3 breaks ka daava karta hai. Par 2 pieces par ek round 2 breaks hai, kyunki 1 break sirf 1 piece todta hai. Tournament wali tasveer rounds ginti hai, breaks nahi. Humara invariant dikhata hai ki koi strategy `r · c - 1` ko nahi harati.

**Galat mod 2: sach me todo, recursively.** Ek aur program breaks follow karta hai: piece ko aadha todo, dono aadhon ke breaks isi tarah gino, 1 jodo. Ye chhote pieces par sahi numbers print karta hai. Par ye har break par 1 call karta hai, aur 10^9 × 10^9 piece me lagbhag 10^18 breaks hain. 10^8 calls per second par bhi, ye sadiyon ka kaam hai. Ye pehle bade test par time se bahar ho jaata hai.

**Galat mod 3: area `int` me.** C++ me `int r, c; long long area = r * c;` safe dikhta hai. Hai nahi: `r * c` pehle 32 bits me banta hai, aur sirf wrap hui value copy hoti hai. Sample 3 par us program ne ek aise box ke liye `-1486618625` print kiya jiska jawab 999999999999999999 hai. `r` aur `c` ko `long long` me padho, ya `1LL * r * c` likho.

**C++.** `long long r, c, need`. Tab `r * c` 64-bit multiply hai; 10^18 fit hota hai. Output 1 string me banao.

**Java.** `long r = Long.parseLong(...)`, aur `c` ke liye bhi wahi. 2 `int` ke saath `r * c` bilkul C++ ki tarah wrap hota. `BufferedReader` aur `StringTokenizer` se padho, aur lines `StringBuilder` me jodo.

**Python.** Integers kisi bhi size par exact hain; bas tez padho.

**JavaScript.** 10^18 2^53 se bahut aage hai, to `number` product round ho jaata. `r`, `c` aur `need` ke liye `BigInt` lo.

## Code likho

Step 3 hai plan chalana. Pseudocode likho, phir anuvaad karo. Ise sochne ka saaf tareeka 1 chhota helper hai: `breaks_for_piece(r, c) = r · c - 1`. Box ka jawab uske pieces par helper ka sum hai. Humare references wo 1 line inline rakhte hain, par dhaancha wahi hai.

Type karne se pehle sanity checks:

- Kya `r`, `c` aur `need` multiplication se pehle 64-bit hain?
- Kya har box ki shuruaat me `need` 0 par reset hota hai?
- Kya hum har box ke theek `k` pieces padhte hain, taaki agla box sahi jagah se shuru ho?
- Kya hum wahi number do baar print karte hain, 1 space ke saath?

1 aur dhyaan dene ki baat input hai. Saare boxes ke pieces 1 lambi dhaara me aate hain, aur sirf har box se pehle ka `k` batata hai ki wo kahan khatam hota hai. Agar koi program 1 jodi kam ya zyaada padhe, to har agla box galat jagah se padha jaata hai, aur baaki saare jawab galat ho jaate hain, chahe formula sahi ho. Saare tokens padh kar 1 position counter ke saath chalna, jaise humara Python code karta hai, ise saada rakhta hai.

[[code-tabs]]

C++ code `q` padhta hai, phir har box ke liye `k` aur `k` jodiyaan `long long` me padhta hai, har ek ke liye `r * c - 1` jodta hai, aur 1 line jodta hai. Java `long` aur `StringBuilder` ke saath wahi karta hai. Python saare tokens ek saath padhta hai aur position `pos` ke saath unme chalta hai.

## Jaancho aur seekho

Step 4 hai peeche mud kar dekhna. Pehle code ko sample 1 par chalta dekhte hain.

[[visual:breaks-dry-run]]

Box 1 me 1 piece hai, 2 × 3: 6 squares, to 5 breaks, aur box `5 5` print karta hai. Box 2 phir 0 se shuru hota hai. 1 × 1 piece 0 jodta hai. 2 × 2 piece 3 jodta hai, to total 3. 1 × 4 piece 3 aur jodta hai: 6. Box `6 6` print karta hai.

Step 2 ke edge cases, haath se:

- `1 × 1`: `1 · 1 - 1 = 0`. Sirf aise pieces wala box `0 0` print karta hai.
- `1 × 7`: `7 - 1 = 6`, squares ke beech ki har line ka 1.
- 10^9 × 10^9 ke 4 pieces: `4 · 10^18 - 4 = 3999999999999999996`. Ye 64 bits me aata hai.
- `65536 × 65536`: `4294967295` breaks. `int` sides ke saath area 0 par wrap hota hai aur program -1 print karta.

Dhyaan do ki samples 1 aur 2 `int` area ko nahi pakadte: unki sides tiny hain aur har product fit hota hai. Sirf sample 3 pakadta hai. Isiliye step 2 ke edge cases maayne rakhte hain: har ek 1 khaas galat idea todne ke liye chuna gaya tha.

Ab stress test. Hum tez program ko brute force se milaate hain, jo har pehla break aazmata hai aur minimum aur maximum khud nikaalta hai:

```
for i in $(seq 1 300); do
  echo "$i 4 small" | python3 gen.py > t.in
  python3 brute.py < t.in > a.out
  ./ref < t.in > b.out
  cmp -s a.out b.out || { echo "differ on seed $i"; cat t.in; break; }
done
```

Har test me 1 se 4 pieces ke 4 boxes hain, sides 7 tak. Saare 300 mile. Halving wala program pehle seed par fail hua.

> **Note:** Yahan brute force ne code check karne se zyaada kiya. Uski `(min, max)` table ne proof se pehle hi invariant dikha diya. Chhote inputs par ek slow, imaandaar program chalana idea khojne ka asli tareeka hai, sirf test karne ka nahi.

**Time complexity:** O(pieces ki kul ginti). Har piece 1 multiplication hai.

**Space complexity:** Output ke alawa O(1).

Dilchasp baatein:

- **Har move ginti ko theek 1 se badalta hai.** Tab moves ki ginti tay hai: aakhri ginti minus shuruaati ginti.
- **"Minimum aur maximum" ek chaalaak sawaal ho sakta hai.** Agar dono barabar hain, to problem bhes badli hui ginti ki problem hai.
- **Pehle se alag pieces muft ki badhat hain.** Har ek usi squares wale poore slab ke mukaable theek 1 break bachata hai.

Humne ise kaise test kiya:

- Brute force, jo kabhi nahi maanta ki jawab tay hai, ne har chhota test check kiya.
- 10^9 ke paas sides wale tests `int` area pakadte hain aur break-by-break program ko rok dete hain.
- 46341 aur 65536 sides wale tests `int` range ke theek paar baithte hain.
- Patli pattiyaan, 1 × 1 boxes aur bahut pieces wale boxes ginti check karte hain.

Aam galtiyan:

- Breaks ki jagah halving ke rounds ginna.
- Breaks ko ek ek karke follow karna.
- `long long` area ke saath `int` sides.
- Har box ke liye `need` reset karna bhoolna.

Is chapter ki related problems: `handshake-count` (jodiyaan list karne ki jagah formula se gino) aur `equalise-by-increments` (dekho 1 move kya badalta hai, poori sthiti nahi).

Interview follow-ups:

- **Agar Kabir pieces stack karke ek stack ko 1 break me tod sake to?** Ab halving wala idea sahi ban jaata hai: stack ek saath toot-ta hai, to 1 break pieces ki ginti double kar sakta hai, aur jawab lagbhag `log2(r · c)` breaks tak gir jaata hai. Stacking invariant tod deti hai, kyunki ab 1 break bahut pieces jod sakta hai.
- **Agar use single squares ki jagah 1 × 2 ke pieces chahiye hon to?** Agar har piece ki ek side even ho, taaki wo 1 × 2 pieces me kat sake, to wahi ginti har piece ke liye `r · c / 2 - 1` breaks deti hai: shuru me 1 piece, aakhir me `r · c / 2` pieces.
- **Agar ek break ek piece ko 2 parallel lines ke saath ek saath 3 me bhi tod sake to?** Tab ek move 1 ya 2 pieces jodta hai, ginti tay nahi rehti, aur minimum aur maximum sach me alag hote hain.

**Revision card:** 1 break 1 piece ko 2 banata hai, to theek 1 piece jodta hai. `k` pieces aur `S` squares wale box ko hamesha `S − k` breaks chahiye: minimum = maximum. Har piece `r · c − 1`, area 64 bits me, breaks kabhi follow mat karo.

**Jab har move ek ginti ko theek 1 se badle, to moves ki ginti tay hai: shuruaat gino, ant gino, aur ghata do.**
