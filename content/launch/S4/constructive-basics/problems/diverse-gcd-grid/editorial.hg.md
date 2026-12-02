## Samasya

**Har board size `r x c` ke liye positive integers ka ek grid print karo (har ek zyada se zyada `10^9`) jiske `r` row gcds aur `c` column gcds `r + c` alag numbers hon, aur unme sabse bada jitna ho sake chhota ho. Agar aisa grid nahi hai to 0 print karo.**

```
Input:
3
2 3
3 1
1 1

Output:
3 4 5
6 8 10
2
3
4
0
```

Board 1: rows ke gcds `gcd(3, 4, 5) = 1` aur `gcd(6, 8, 10) = 2` hain, aur columns ke `gcd(3, 6) = 3`, `gcd(4, 8) = 4` aur `gcd(5, 10) = 5`. Ye 5 alag badges hain, sabse bada 5. Board 2 me 1 column hai: rows 2, 3, 4 deti hain aur column `gcd(2, 3, 4) = 1` deta hai. Board 3 me ek hi card hai, jo ek saath apni row aur apne column ka badge hai, to badges kabhi alag nahi ho sakte: 0.

## Samasya samjho

Ye **construction se optimisation** hai. Ek number minimise karna hai, sabse bada badge, aur humein aisa grid print karna hai jo minimum tak pahunche. Isse humein 2 kaam milte hain, aur achhe solutions hamesha dono karte hain:

1. **Ek lower bound:** prove karo ki koi grid kisi value `L` se behtar nahi kar sakta.
2. **Ek match karta construction:** aisa grid banao jiska sabse bada badge theek `L` ho.

Jab 2 mil jaate hain, grid optimal hai, aur kisi ko search nahi karna padta.

Chalo hisson ke naam rakhte hain.

- **Card:** row `i`, column `j` ka number. Positive, zyada se zyada `10^9`.
- **Row badge:** ek row ke `c` cards ka gcd. **Column badge:** ek column ke `r` cards ka gcd.
- **Badges:** saare `r + c` milkar. Ye jode me alag hone chahiye.

gcd ki ek jaldi yaad. `gcd(x, y)` sabse bada number hai jo dono ko divide kare. Ye dono ko divide karta hai, to badge apni line ke kisi bhi card se kabhi bada nahi hota. Kuch baatein jo hum use karenge:

- `gcd(k · x, k · y) = k · gcd(x, y)`: common factor bahar aata hai.
- `gcd(x, x + 1) = 1`: 2 lagaataar numbers ka koi bhi common divisor unke antar, 1, ko bhi divide karta hai.
- Agar numbers me se ek 1 hai, to gcd 1 hai.

> **Note:** Output **ek** best grid hona chahiye, **woh** best grid nahi. Sample 2 x 3 board ke liye `3 4 5 / 6 8 10` print karta hai, par 2 rows adla-badli karne se wahi badges alag order me milte hain, aur doosre grids bhi kaam karte hain. Checker tumhare grid ke badges dobara nikaalta hai; wo kabhi text compare nahi karta.

Hal ka dhaancha:

```
read t -> for each board read r, c -> 1 x 1: print 0 -> else print r rows of c cards
```

### Input ke sawaal

- Kitne boards? **1 se 10^4 tak.**
- Board kitna bada? **`r` aur `c` 1 se 500 tak,** aur **saare boards milakar zyada se zyada 10^5 cards.**
- Kya `r` ya `c` 1 ho sakta hai? **Haan,** aur un boards ko dhyaan chahiye.

### Output ke sawaal

- Kya print karein? **`c` cards ki `r` lines, ya akeli line `0`.**
- Jawab 0 kab hai? Hum prove karenge: **sirf 1 x 1 board ke liye.**
- Cards kitne bade ho sakte hain? Zyada se zyada `10^9` allowed hai. Hamare cards `5 · 10^5` se neeche rahenge.
- Output kitna bada? 6 digits tak ke 10^5 cards tak, 700 KB se kam. Use 1 string me banao.

## Hal tak pahuncho

Chalo sabse chhote boards haath se solve karte hain.

**1 x 1.** 1 card `x`. Row badge `x` hai aur column badge `x`. Wo hamesha barabar hain. **Koi jawab nahi: 0 print karo.**

**1 x 2.** Cards `a b`. Column badges khud `a` aur `b` hain (1 card ka column). Row badge `g = gcd(a, b)` hai. Humein `a`, `b` aur `g` sab alag chahiye. Kyunki `g` dono ko divide karta hai, `g = a` ka matlab hoga `a` `b` ko divide karta hai; to koi card doosre ko divide nahi kar sakta. Badges 3 alag positive integers hain, to sabse bada kam se kam 3 hai. Aur `2 3` wahan pahunchta hai: badges `gcd(2, 3) = 1`, 2, 3. **Best value 3.**

**2 x 1.** Wahi board karvat par: column me neeche cards `2` aur `3`, badges 2, 3 aur 1. **Best value 3.**

**2 x 2.** 4 alag badges, to sabse bada kam se kam 4 hai. Kya theek `{1, 2, 3, 4}` mil sakta hai? Chalo rows ko 1 aur 2 dete hain, aur columns ko 3 aur 4. Card apne row badge aur apne column badge dono ka multiple hona chahiye. `3 4 / 6 8` try karo: row 1 `gcd(3, 4) = 1` hai, row 2 `gcd(6, 8) = 2`, column 1 `gcd(3, 6) = 3`, column 2 `gcd(4, 8) = 4`. **Best value 4.**

Kya 2 x 2 ke liye yahi ekmaatra tareeka hai? Nahi. Rows ko 1 aur 4 do aur columns ko 2 aur 3, aur har jode ka lcm use karo: `2 3 / 4 12`. Row 1 `gcd(2, 3) = 1` hai, row 2 `gcd(4, 12) = 4`, column 1 `gcd(2, 4) = 2`, column 2 `gcd(3, 12) = 3`. Ye bhi optimal hai. Par `{1, 2, 3, 4}` ka har bantwaara kaam nahi karta: rows 1 aur 3 ke saath columns 2 aur 4 cards `2 4 / 6 12` dete hain, aur row 1 ka badge 2 hai, 1 nahi, kyunki uske dono cards even hain. **Kaun sa badge kahan jaata hai, ye maayne rakhta hai**, aur neeche ka brute force isi par search karta hai.

**Example 1:** `2 x 3` → `3 4 5 / 6 8 10`, best value 5.

**Kyun ye example?** Ye general pattern ek aise board par dikhata hai jo square nahi hai: row `i` row `3 4 5` ka `i` guna hai. Common factor `i` row gcd se bahar aata hai, aur `3, 4, 5` lagaataar hain, to unka gcd 1 hai. Columns `1, 2` ke `(2 + j)` guna hain, jinka gcd 1 hai.

**Example 2:** `3 x 1` → `2 / 3 / 4`, best value 4.

**Kyun ye example?** Akela column general pattern tod deta hai. 1 column ke saath har row badge bas uska card hai, to cards hi row badges hain. Column badge saare cards ka gcd hai. `2, 3, 4` use karne se column badge 1 banta hai, aur badges 1, 2, 3, 4 hain.

**Example 3:** `1 x 4` → `2 3 4 5`, best value 5.

**Kyun ye example?** Akeli row akele column jaisi dikhti hai, par general pattern use pehle hi sambhal leta hai: row 1 guna `2, 3, 4, 5`. Ye yaad dilata hai ki sirf `c = 1` (aur `1 x 1`) khaas hai.

**Example 4:** `1 x 1` → `0`.

**Kyun ye example?** Ekmaatra impossible board. Ye wo case hai jo jaldi wala solution bhool jaata hai, aur output me 0 hone ki wajah.

**Lower bound.** Jawab wale har board me `r + c` badges alag positive integers hain. `r + c` alag positive integers ka sabse chhota sambhav set `{1, 2, ..., r + c}` hai, jiska sabse bada `r + c` hai. Kisi bhi doosre set ka maximum bada hai. To **sabse bada badge hamesha kam se kam `r + c` hai.** Aur agar koi grid theek `r + c` tak pahunche, to uske badges **theek `1, 2, ..., r + c`** hain, har ek ek baar. To 1 badge hona hi chahiye, aur `r + c` tak har number aana chahiye.

Observations:

- **Jab bhi bana sakein, jawab `r + c` hai.** Upar ke examples 1 x 1 ke alawa har board par wahan pahunchte hain.
- **Card apne row badge aur apne column badge dono ka multiple hona chahiye.** Row badge apni row ke har card ko divide karta hai.
- **Row ko `i` se guna karne se uska gcd `i` se guna hota hai.** Isi tarah row `i` ko badge `i` dete hain.
- **Lagaataar numbers coprime hain.** Isi tarah ek factor ka gcd theek 1 banate hain.

**Pehle ek galat mod.** Pehla lubhaane wala grid hai "cards 1, 2, 3, ... row by row bharo", is ummeed me ki alag cards alag badges denge. `2 x 3` ke liye wo `1 2 3 / 4 5 6` hai. Row badges `gcd(1, 2, 3) = 1` aur `gcd(4, 5, 6) = 1` hain. **Par ye galat jawab deta hai!** 2 rows badge 1 share karti hain. Alag cards alag gcds nahi banaate; lagaataar cards gcd ko baar baar 1 bana dete hain. **Seekh: pehle badges decide karo, phir cards aise banao ki theek wahi badges banein.**

**Ek doosra galat mod.** "1 boring gcd hai, isse bachte hain": rows ko `2, 3, ...` do aur columns ko unke baad. Saare badges alag hain, par sabse bada `r + c + 1` hai. **Par ye galat jawab deta hai!** Lower bound kehta hai badges theek `1..r + c` hone chahiye, to 1 optional nahi. **Seekh: lower bound sirf target value nahi batata, ye bhi batata hai ki optimal cheez kaisi dikhni chahiye.**

**Ek teesra galat mod.** Pattern `i · (r + j)` milne ke baad koi use har board ke liye use karta hai. `3 x 1` par ye column `4 / 8 / 12` deta hai: row badges 4, 8, 12 hain aur column badge `4 · gcd(1, 2, 3) = 4`. **Par ye galat jawab deta hai!** Row 1 aur column 4 share karte hain. Pattern ke proof ko kam se kam 2 columns chahiye (hum dekhenge kahan). **Seekh: proof ke har step ki ek shart hoti hai; use dhoondho aur jin cases me wo fail ho unhe alag sambhalo.**

### Brute force

Yahan brute force ko thoda sochna padta hai, kyunki cards `10^9` tak koi bhi number ho sakte hain, try karne ke liye bahut zyada. Lower bound madad karta hai: optimal grid ke badges theek `1..r + c` hain. To brute force **badges baantne ka har tareeka** try karta hai: `1..r + c` ka ek permutation, jahan pehli `r` values rows ko jaati hain (`R[1..r]`) aur baaki columns ko (`C[1..c]`).

Ek fixed chunaav ke liye kaun se cards try karein? `(i, j)` ka card `R[i]` aur `C[j]` dono ka multiple hona chahiye, to `lcm(R[i], C[j])` ka multiple. Theek wahi lcm lo. **Agar in badges ke saath koi bhi grid kaam karta hai, to lcm grid bhi kaam karta hai.** Kyun: kaam karte grid me har card apne lcm ka multiple hai, to lcm grid me row `i` ka gcd kaam karte grid me row `i` ke gcd ko divide karta hai, jo `R[i]` hai; aur ye `R[i]` ka multiple hai, kyunki us row ka har lcm hai. To ye `R[i]` ke barabar hai. Columns bhi aise hi.

```
for each permutation perm of 1..r+c:
    R = perm[0..r-1], C = perm[r..r+c-1]
    card(i, j) = lcm(R[i], C[j])
    if every row gcd is R[i] and every column gcd is C[j]: print the grid, stop
print 0
```

Upar ke 2 arguments se ye sahi hai, aur ye ye bhi prove karta hai ki 1 x 1 ka jawab nahi (`{1, 2}` ka koi permutation kaam nahi karta). Par ye `(r + c)!` tak permutations try karta hai: `r + c = 8` ke liye 40,320, `r + c = 20` ke liye lagbhag `2.4 · 10^18`. Ye sirf chhote boards ka helper hai.

Barbaadi kahan hai? Brute force badge bantwaare search karta hai, par chhote cases pehle hi ek bantwaara sujhaate hain jo hamesha kaam karta hai: rows ko `1..r`, columns ko `r + 1..r + c`.

### Optimal

**Construction.**

- **`r = c = 1`:** 0 print karo.
- **`c = 1` (aur `r ≥ 2`):** column me neeche cards `2, 3, ..., r + 1` hain.
- **`c ≥ 2`:** row `i`, column `j` (dono 1 se) ka card `i · (r + j)` hai.

**`c ≥ 2` ka proof.**

- **Row `i`.** Iske cards `i · (r + 1), i · (r + 2), ..., i · (r + c)` hain. Factor `i` bahar aata hai: gcd `i · gcd(r + 1, r + 2, ..., r + c)` hai. List me 2 lagaataar numbers `r + 1` aur `r + 2` hain (yahi jagah hai jahan `c ≥ 2` chahiye), aur wo coprime hain, to poori list ka gcd 1 hai. **Row `i` ka badge `i` hai.**
- **Column `j`.** Iske cards `1 · (r + j), 2 · (r + j), ..., r · (r + j)` hain. Factor `r + j` bahar aata hai: gcd `(r + j) · gcd(1, 2, ..., r) = (r + j) · 1` hai, kyunki list me 1 hai. **Column `j` ka badge `r + j` hai.**
- **Sab alag, sabse bada `r + c`.** Row badges `1..r` hain aur column badges `r + 1..r + c`. Milkar wo `1..r + c` hain, har ek ek baar.

Ye `c ≥ 2` ke saath `r = 1` bhi cover karta hai: akeli row `2, 3, ..., c + 1` hai badge 1 ke saath, aur columns ke badges `2..c + 1` hain.

**`c = 1`, `r ≥ 2` ka proof.** Har row me 1 card hai, to row badges cards `2, 3, ..., r + 1` hain. Column badge `gcd(2, 3, ..., r + 1)` hai, aur list me lagaataar numbers 2 aur 3 hain, to ye 1 hai. Badges `1..r + 1 = 1..r + c` hain.

**1 x 1 ka proof.** Ekmaatra card dono badges hai, to wo barabar hain. 0 print karo.

**Cards fit hote hain.** Sabse bada card `r · (r + c) ≤ 500 · 1000 = 5 · 10^5` hai, `10^9` se bahut neeche, aur ye `int` me aata hai. (`long long` use karne me kuch kharch nahi aur limits badhein to chinta nahi.)

**gcds ka haath se run, card by card.** Sample 1 ke pehle board ke badges waise nikaalna faayde ka hai jaise program karta hai, gcd ko 0 se fold karke (kyunki `gcd(0, x) = x`, 0 neutral shuruaat hai). Row 1 `3 4 5` hai: 0 se shuru, phir `gcd(0, 3) = 3`, phir `gcd(3, 4) = 1`, phir `gcd(1, 5) = 1`. Ek baar fold 1 par pahunche to 1 hi rehta hai. Row 2 `6 8 10` hai: 0, phir 6, phir `gcd(6, 8) = 2`, phir `gcd(2, 10) = 2`. Column 1 `3 6` hai: 0, 3, `gcd(3, 6) = 3`. Column 2 `4 8` hai: 4, phir 4. Column 3 `5 10` hai: 5, phir 5. Badges 1, 2, 3, 4, 5 hain. Dhyaan do ki har column ka fold apne pehle card ke factor `r + j` se kabhi neeche nahi girta: har agla card uska multiple hai, to gcd use kho nahi sakta, aur pehla card `1 · (r + j)` use upar se rokta hai. Ye chhote roop me column proof hai.

Chalo Sample 3, `3 x 3` chalaate hain: cards `i · (3 + j)` hain.

| | j = 1 | j = 2 | j = 3 | row badge |
|---|---|---|---|---|
| i = 1 | 4 | 5 | 6 | 1 |
| i = 2 | 8 | 10 | 12 | 2 |
| i = 3 | 12 | 15 | 18 | 3 |
| column badge | 4 | 5 | 6 | |

Badges 1, 2, 3, 4, 5, 6 hain, aur sabse bada 6 = `r + c` hai. Dhyaan do ki card 12 do baar aata hai; problem alag cards nahi maangti, sirf alag badges.

**Doosre optimal grids.** Bhoomika badalna bhi kaam karta hai: columns ko `1..c` do aur rows ko `c + 1..c + r`, card `j · (c + i)` ke saath, sivaay jab `r = 1` ho. Rows ya columns ka order badalna, ya koi bhi doosra grid jiske badges `1..r + c` hon, barabar accept hota hai.

**Checker kaise likhein.** Checker ko print hue cards se sab kuch dobara nikaalna hai:

1. 1 x 1 ke liye sirf akela token 0 accept karo. Kisi aur size ke liye 0 galat hai, kyunki jawab hai.
2. Theek `r · c` tokens padho. Har ek bina sign aur bina leading zeros ka positive integer hona chahiye, zyada se zyada `10^9`.
3. `r` row gcds aur `c` column gcds nikaalo (0 se shuru karke gcd se fold karo; `gcd(0, x) = x`).
4. Reject karo agar 2 badges barabar hon. Reject karo agar sabse bada badge theek `r + c` na ho. (Lower bound se ye chhota nahi ho sakta, to "sabse bada `r + c` ke barabar" wahi hai jo "optimal".)
5. Aakhri board ke baad koi bhi extra token reject karo.

Kaam har board O(r · c · log) hai. Jo checker sirf "sab alag" test kare wo "1 se bacho" wala grid accept kar lega, jo optimal nahi, isliye step 4 ko dono hisse chahiye.

> **Note:** Lower bound prove karna hi checker ko exact banata hai. Uske bina checker ko khud asli optimum search karna padta. Uske saath checker bas sabse bade badge ko `r + c` se compare karta hai.

**Complexity ke dabbe.** Brute force factorial hai. Kya beech me kuch hai? Hum `r · c` cards print karte hain, to O(r · c) farsh hai, aur construction wahan pahunchta hai: har card 1 multiplication hai.

## Code likho

Pehle sanity checks:

- Kya 1 x 1 ka jawab theek 1 line `0` hai?
- Kya `c = 1` general formula se pehle sambhala gaya hai?
- Kya formula `i · (r + j)` me `i` aur `j` 1 se gine gaye hain?
- Kya product aise type me nikala gaya jo use rakh sake?
- Kya har row newline par khatam hoti hai, aur kya board theek `r` lines print karta hai?
- Kya output 1 string me banta hai aur ek baar print hota hai?

**C++.**

```cpp
if (r == 1 && c == 1) {
    out += "0\n";
} else {
    for (int i = 1; i <= r; i++) {
        for (int j = 1; j <= c; j++) {
            long long val = (c == 1) ? i + 1 : 1LL * i * (r + j);
            out += to_string(val);
            out += (j < c ? ' ' : '\n');
        }
    }
}
```

`1LL` product ko nikalne se pehle 64-bit bana deta hai. In limits par `int` bhi chalega, par aadat sasti hai.

**Java.**

```java
if (r == 1 && c == 1) {
    out.append("0\n");
} else {
    for (int i = 1; i <= r; i++) {
        for (int j = 1; j <= c; j++) {
            long val = (c == 1) ? i + 1 : (long) i * (r + j);
            out.append(val).append(j < c ? ' ' : '\n');
        }
    }
}
```

`(long) i * (r + j)` pehle `i` ko cast karta hai, to multiplication 64 bits me hota hai. `(long) (i * (r + j))` likhne se pehle `int` me multiply hota, jo limits badi hon to classic overflow bug hai.

**Ek checker bug jisse bachna hai.** Jab checker (ya self-check) likho, gcd ko 0 se fold karo, 1 se nahi. 1 se shuru karne par har line 1 deti hai, to har board barabar badges wala lagta hai, aur sahi solution reject ho jaata hai. Pehle card se shuru karna bhi kaam karta hai, par 0 ko pehle element ke liye koi special case nahi chahiye.

**Output ke baare me.** Kul milakar 10^5 cards tak. C++ ek `string` me jodta hai, Java ek `StringBuilder` me, aur har ek ek baar print karta hai.

**Checker se test karo.** Har construction problem ki tarah, properties compare karo, text nahi. Solution ko `r, c ≤ 8` wale har size par chalao, har output checker ko do, aur `r + c ≤ 8` wale sizes par brute force bhi chalao taaki confirm ho ki wo tabhi jawab dhoondhta hai jab hamara deta hai (sirf 1 x 1 0 hai). Isse akeli row, akela column aur squares cover hote hain, jahan bugs rehte hain.

[[code-tabs]]

Saare 5 programs wahi 3 branches follow karte hain: 1 x 1, 1 column, aur general formula. C version `printf` se print karta hai; JavaScript har row ko array ki tarah banata hai aur spaces se join karta hai.

## Jaancho aur seekho

Chalo code Sample 1 par chalaate hain. Hum 2 x 3 board ko card by card bharta dekhte hain, phir akela column, phir 1 x 1 board.

[[visual:gcd-grid-dry-run]]

2 x 3 board `3 4 5 / 6 8 10` banta hai, 3 x 1 board `2 / 3 / 4` banta hai, aur 1 x 1 board 0 print karta hai.

**Time complexity:** har board O(r · c), har card 1 multiplication. Saare boards par ye O(r · c ka total) hai, zyada se zyada 10^5 steps, brute force ke `(r + c)!` ke saamne.

**Space complexity:** output string ke alawa O(1); koi grid store karne ki zaroorat nahi.

Dilchasp observations:

- **Pehle bound, phir banao.** Lower bound `r + c` ne badges ka exact set bataya, `1..r + c`, jisse construction ka andaaza lagaana aasaan hua.
- **Scaled list ka gcd.** `gcd(k · x, k · y) = k · gcd(x, y)` "is line ko badge `k` do" ko "ise `k` se guna karo aur baaki ko coprime banao" me badal deta hai.
- **Lagaataar numbers coprime hain.** gcd ko theek 1 banane ka sabse sasta tareeka, aur ye bahut se constructions me aata hai.
- **lcm trick brute force ko finite banati hai.** Cards ki jagah badges search karna anant search ko finite bana deta hai.
- **Special cases proof ki sharton se aate hain.** Row proof ka `c ≥ 2` hi wajah hai ki akela column khaas hai.

Humne kaise test kiya:

- Brute force ne, har badge bantwaara try karke, `r + c ≤ 8` wala har size check kiya.
- Akela 1 x 1 aur kai ek ke baad ek, 1 x 2, 2 x 1, 1 x 7, 7 x 1.
- Squares 2 x 2, 3 x 3, 4 x 4, 316 x 316, aur 200 x 500 aur 500 x 200 jaise chaude aur lambe boards.
- Bahut se single-column boards, jo `c = 1` ke liye general formula use karna pakadte hain.
- Bahut se single-row boards, jo har akeli line par 0 print karna pakadte hain.
- Bade boards, jo O((r · c)^2) recheck pakadte hain.

Aam galtiyan:

- Bhoolna ki 1 x 1 ka jawab nahi.
- Akele column ke liye `i · (r + j)` use karna.
- 1 row ya 1 column wale har board par 0 print karna.
- Badge 1 se bachna, jo sabse bada `r + c + 1` bana deta hai.
- Cards 1, 2, 3, ... bharna aur ummeed karna ki gcds alag honge.

Is chapter ki related problems: `odd-sum-blocks-split` (ek invariant impossible case deta hai, ek seedha construction baaki), `k-distinct-gaps-order` (checker wala construction, jahan 2 hisson ka jod check karna padta hai) aur `array-with-mex-k` (size par lower bound, phir seedha construction).

Interview follow-ups:

- **Agar saare `r · c` cards bhi alag hone chahiye?** Hamara 3 x 3 board 12 dohraata hai. Ek idea hai single cards ko alag primes se guna karna: jo prime ek row ke sirf 1 card me aaye (jisme kam se kam 2 cards hon) wo us row ke gcd ko divide nahi kar sakta, aur columns ke liye bhi yahi. Ise `10^9` ke neeche fit karna achhi exercise hai.
- **Agar sirf row badges alag hone chahiye?** Tab sabse bade badge ki best value `r` hai: row `i` ko har column me card `i` do, to row `i` ka badge `i` hai, aur lower bound `r` tak pahunch jaate hain.
- **Kya best value kabhi `r + c` se zyada ho sakti hai?** 1 x 1 ke alawa kisi size ke liye nahi: construction hamesha bound tak pahunchta hai. Isi liye checker ko apna koi search nahi chahiye.
- **Brute force ko lcm use karne ki ijaazat kyun hai?** Kyunki lcm wo sabse chhota card hai jo dono badges me fit ho, aur cards ko chhota karna (divisors ki tarah) gcds ko sirf theek badges tak gira sakta hai. Ye "sabse chhota gawah" idea tab aata hai jab search space anant lage.

**Revision card:** lower bound `r + c`; badges `1..r + c` hone chahiye; 1 x 1 → 0; `c = 1` → `2..r + 1`; warna card `i · (r + j)`; row gcd `i`, column gcd `r + j`; O(r · c).

**Jab problem best cheez maange, pehle lower bound prove karo; wo aam taur par batata hai ki best cheez kaisi dikhni chahiye, aur phir use banana chhota kadam hai.**
