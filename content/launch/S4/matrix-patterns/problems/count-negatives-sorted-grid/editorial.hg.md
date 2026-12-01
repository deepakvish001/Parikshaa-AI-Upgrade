## Samasya

**Ek `n × m` table di hai jisme har row left se right girti hai (ya barabar rehti hai) aur har column upar se neeche girta hai (ya barabar rehta hai). 0 se neeche wali values gino.**

```
Input:
4 4
5 3 1 -2
3 2 0 -3
1 0 -1 -4
-1 -2 -3 -6

Output:
8
```

Row 1 me 1 negative value hai, row 2 me 1, row 3 me 2 aur row 4 me 4. Kul 1 + 1 + 2 + 4 = 8. Table ke 2 zeros negative nahi hain, to wo gine nahi jaate.

## Samasya samjho

Turant code par mat koodo. Ginna aasaan hai; dilchasp hissa table ka order hai, to chalo dekhte hain wo hamein kya batata hai.

Input hai chhote integers ki **`n` rows aur `m` columns wali table**. Output hai **1 number**, 0 se neeche wali values ki ginti.

Clerk ne table ek khaas tarah se sajaayi:

- **Har row non-increasing hai:** row ko left se right padho aur values kabhi upar nahi jaati. `5 3 1 -2` theek hai, aur `0 0 -1` bhi.
- **Har column non-increasing hai:** column ko upar se neeche padho aur values kabhi upar nahi jaati.

To sabse garam badlaav top-left me baithte hain, aur sabse thande bottom-right me. Table ko ek pahaadi ki tarah socho: top-left kone me ooncha, right aur neeche ki taraf dhalaan.

Negatives ke liye iska matlab kya hai? Ek row me, jaise hi koi value negative hui, uske right ki har value usse zyada nahi, to wo bhi negative. **Row ke negatives uske right sire par 1 block banaate hain.** Columns ke liye bhi yahi: **column ke negatives uske neeche ke sire par 1 block banaate hain.** Aur jaise jaise neeche jaate hain, har row upar wali row se cell by cell zyada nahi hoti, to **neeche wali row me upar wali row jitne ya usse zyada negatives hote hain.** Negative cells ek seedhi jaise dikhte hain jo bottom-left se top-right ki taraf chadhti hai.

Ab wo details jo output tay karti hain:

- **0 negative nahi hai.** 0 ka badlaav matlab temperature same raha. Hum sirf 0 se neeche wali values ginte hain.
- **Barabar values theek hain.** `-3 -3 -3` ek non-increasing row hai. 3 me se har cell gina jaata hai.
- **Jawab 0 ho sakta hai** (koi negative nahi) **ya `n · m`** (har value negative).

Hal ka dhaancha, hal jaanne se pehle:

```
read the table -> walk it, skipping whole rows or columns when the order allows -> print the count
```

> **Note:** Jab problem batata hai ki input sorted hai, to poochho ki order kya chhodne deta hai. Yahan wo kehta hai: "row me ek negative dikh gaya, to us row ka baaki hissa bina dekhe pata hai".

### Input ke baare me sawaal

- Table kitni badi? **`n` aur `m` 1 se 1000 tak, aur `n · m` zyada se zyada 2 · 10^5.** To ye 1000 ki 1 row ho sakti hai, ya 200 ki 1000 rows.
- Ek value kitni badi? **-100 se 100 tak.** Negative, zero aur positive sab allowed hain.
- Kya order pakka hai? **Haan,** har row aur har column ke liye. Hum is par bharosa kar sakte hain.
- Kya padosi barabar ho sakte hain? **Haan.** "Non-increasing" barabar values allow karta hai.

### Output ke baare me sawaal

- Kya hamesha jawab hai? **Haan.** Ye ek ginti hai, 0 se `n · m` tak.
- Kya ginti overflow ho sakti hai? **Nahi.** Ye zyada se zyada 2 · 10^5 hai, `int` ke bahut andar.
- Kya 0 gina jaata hai? **Nahi.** Sirf 0 se neeche wali values.

Chhote sawaal, par har ek code badalta hai: `< 0` aur `<= 0` nahi, ginti ke liye seedha `int`, aur wo order jise hum use kar sakte hain.

Ab task pata hai. Chalo hal dhoondhte hain.

## Hal tak pahuncho

Chalo pehle kuch cases haath se nikaalte hain.

**Example 1:** upar wali 4 × 4 table → `8`.

**Kyun ye example?** Har row me negatives ki ginti alag hai, 1, 1, 2 aur 4, to seedhi ka aakaar aasaani se dikhta hai. Isme negatives ke theek paas zeros bhi hain, jo `< 0` ko `<= 0` ke khilaaf test karte hain.

**Example 2:** `n = 2, m = 3`, rows `4 2 0` aur `0 0 0` → `0`.

**Kyun ye example?** Koi negative hai hi nahi, par 4 zeros hain. Jo program `<= 0` ginta hai wo yahan 4 print karta hai.

**Example 3:** `n = 3, m = 2`, rows `7 2`, `0 -1`, `-5 -8` → `3`.

**Kyun ye example?** Top row me koi negative nahi, par neeche ki rows me hain. Jo program pehli bina negative wali row par ruk jaata hai wo yahan 0 print karta hai, kyunki wo maanta hai ki neeche ki rows "aur garam" hain. Order ulti taraf chalta hai: neeche ki rows zyada thandi hain.

Chalo Example 1 par index 0 se shuru karte hain aur har row gin te hain, left se uska pehla negative dhoondh kar:

- Row 0, `5 3 1 -2`: pehla negative column 3 par hai, to `4 - 3 = 1` negatives hain.
- Row 1, `3 2 0 -3`: pehla negative column 3 par, to 1.
- Row 2, `1 0 -1 -4`: pehla negative column 2 par, to `4 - 2 = 2`.
- Row 3, `-1 -2 -3 -6`: pehla negative column 0 par, to `4 - 0 = 4`.

Total 8 hai. Pehle negative wale columns dekho: 3, 3, 2, 0. Neeche jaate hue wo kabhi badhte nahi. Yahi seedhi hai, aur yahi tez hal ki chaabi hai.

Observations:

- **Row me negatives right sire par ek block hain.** Agar pehla negative column `j` par hai, to row me `m - j` negatives hain.
- **Neeche jaate hue pehla negative column kabhi right nahi khisakta.** Neeche wali row cell by cell zyada thandi hai.
- **Bottom-left cell khaas hai.** Uske right ka sab kuch chhota hai, aur uske upar ka sab kuch bada. To use 1 baar dekhna poori row ya poore column ke baare me bata deta hai.

### Brute force

Sabse seedha tareeka order ko nazarandaaz karta hai aur har cell dekhta hai:

```
count = 0
for each row i:
    for each column j:
        if g[i][j] < 0: count = count + 1
print count
```

Ye saaf sahi hai. Ye `n · m` comparisons karta hai, zyada se zyada 2 · 10^5, jo har language me tez hai. To brute force ye problem pass kar leta. Yahi hamara `brute.py` hai.

Phir aur kyun dhoondhein? Kyunki brute force wo phenk deta hai jo clerk ne hamare liye kiya. Interview me yahi table is sawaal ke saath aati hai "kya tum order use kar sakte ho?", aur asli programs me table aksar pehle se memory me hoti hai aur kai baar poochi jaati hai, to padhne ki keemat ek baar lagti hai jabki har ginti ki keemat baar baar. Chalo dekhte hain order kitna bachaata hai.

### Better

Har row sorted hai, to hum uska pehla negative scan ki jagah **binary search** se dhoondh sakte hain: har row ke liye lagbhag `log m` kadam. Saari rows par ye O(n log m) hai, 200 ki 1000 rows ke liye lagbhag 1000 · 8 = 8000 kadam. Ye row ka order use karta hai, par column ka nahi.

### Optimal

Ab dono orders use karte hain. **Bottom-left cell** par khade ho, row `n - 1`, column 0. Uski value dekho:

- **Agar wo negative hai:** is row me uske right ka sab kuch is value se zyada nahi, to wo bhi negative. Row ka poora baaki hissa, column `j` se `m - 1` tak, negative hai: ye **`m - j` cells** hain, 1 kadam me gine gaye. Ye row ho gayi, to upar wali row par **upar jao**.
- **Agar wo 0 ya zyada hai:** is column me uske upar ka sab kuch is value se kam nahi, to wo bhi 0 ya zyada. Jin rows par abhi jaana hai unme is column me **koi negative nahi bacha**. Ye column ho gaya, to **right jao**.

Har kadam 1 row ya 1 column khatam karta hai. `n` rows aur `m` columns hain, to walk **zyada se zyada `n + m` kadam** ke baad khatam hota hai, jab hum top row ke upar ya right column ke paar nikal jaate hain.

```
i = n - 1, j = 0, count = 0
while i >= 0 and j < m:
    if g[i][j] < 0: count = count + (m - j), i = i - 1
    else:           j = j + 1
print count
```

Upar jaate hue `j` wahin kyun rehta hai? Upar wali row cell by cell zyada garam hai, to uska pehla negative column `j` par ya aur right me hai, kabhi left me nahi. Upar ki rows me `j` ke left wale cells pehle hi hat chuke hain, kyunki un me se har column ek "right jao" kadam se khatam hua tha. To hamein kabhi peeche dekhne ki zaroorat nahi.

Chalo Example 1 chalaate hain. Table hai:

```
row 0:  5  3  1 -2
row 1:  3  2  0 -3
row 2:  1  0 -1 -4
row 3: -1 -2 -3 -6
```

- `(3, 0)` -1 hai, negative. Row 3 me `4 - 0 = 4` negatives. count = 4. Upar jao.
- `(2, 0)` 1 hai, negative nahi. Column 0 ho gaya. Right jao.
- `(2, 1)` 0 hai, negative nahi. Column 1 ho gaya. Right jao.
- `(2, 2)` -1 hai, negative. Row 2 me `4 - 2 = 2` negatives. count = 6. Upar jao.
- `(1, 2)` 0 hai, negative nahi. Right jao.
- `(1, 3)` -3 hai, negative. Row 1 me `4 - 3 = 1`. count = 7. Upar jao.
- `(0, 3)` -2 hai, negative. Row 0 me 1. count = 8. Upar jao, aur hum table se bahar.

16 cell checks ki jagah 7 kadam, aur ginti 8 hai, haath wali jaisi. Raasta upar, right, right, upar, right, upar, upar gaya: ek seedhi.

**Ye sahi kyun hai?** Har pal, row `i` ke neeche ke cells poore gine ja chuke hain, aur rows `0` se `i` me column `j` ke left wale cells 0 ya zyada maane ja chuke hain. Negative `g[i][j]` hamein row `i` ko `j` se aakhir tak ginne aur khatam karne deta hai. Non-negative `g[i][j]` saabit karta hai ki column `j` me rows `0` se `i` tak koi negative nahi, to wo column khatam. Jab `i` 0 se neeche jaata hai, har row gini ja chuki hai; jab `j`, `m` tak pahunchta hai, har bacha cell 0 ya zyada hai. Dono tarah, `count` jawab hai.

Ab lalchaane wale galat mod.

Pehla hai **`< 0` ki jagah `<= 0`.** Roz ki baat me "positive nahi" aur "negative" mix ho jaate hain. Example 1 par program row 3 ka -1 phir bhi paata hai, par row 2 me wo column 1 ke 0 par ruk kar 3 cells ginta hai, aur row 1 me column 2 ka 0 2 jodta hai. **Par ye galat jawab deta hai!** Example 2 par ye 4 print karta hai, jabki koi value negative nahi. Seekh: statement ka comparison shabd by shabd padho. "0 se neeche" `< 0` hai.

Doosra hai **galat sire se ginna.** Row by row wala program pehla negative column `j` sahi dhoondhta hai, phir `j` jodta hai. Par `j` pehle negative se **pehle** wale cells ginta hai, non-negative wale. Negatives baaki `m - j` hain. Example 1 par ye 3 + 3 + 2 + 0 = 8 jodta hai, jo kismat se sahi hai, aur Example 2 par 6 print karta hai. Formula ko us row par check karo jahan sab negative hai: pehla negative `j = 0` par hai, aur row me `m - 0 = m` negatives hain, 0 nahi.

Teesra hai **pehli bina negative wali row par break karna.** Agar sirf yaad hai ki "rows sorted hain", to upar se chalna aur us row par rukna lalchaata hai jisme negative nahi, jaise baaki table aur garam ho. Par columns neeche girte hain: neeche ki rows zyada thandi hain. Example 3 par top row `7 2` me negative nahi, loop turant rukta hai aur 3 ki jagah 0 print karta hai. Seekh: jab table 2 tarah se sorted ho, to use karne se pehle bolo ki har order kis taraf chalta hai.

> **Note:** Seedhi sirf us kone se kaam karti hai jahan 2 orders ulti dishaon me jaate hain. Bottom-left se right matlab chhota aur upar matlab bada. Top-left se right aur neeche dono matlab chhota, to 1 baar dekhna kuch tay nahi karta. Top-right kona bhi kaam karta hai: wahan negative matlab neeche column ka baaki hissa negative hai, to `n - i` gino aur left jao.

**C++: bottom-left kone se seedhi.**

```cpp
int i = n - 1, j = 0;
int count = 0;
while (i >= 0 && j < m) {
    if (g[i][j] < 0) {
        count += m - j;
        i--;
    } else {
        j++;
    }
}
cout << count << "\n";
```

Loop ki condition dono kinaare check karti hai: `i >= 0` top row ke upar rokta hai, `j < m` right column ke paar rokta hai. Ye 2 checks `g[i][j]` ko table ke bahar padhne se bhi bachaate hain.

**Java: wahi `int[][]` ke saath.**

```java
int i = n - 1, j = 0;
int count = 0;
while (i >= 0 && j < m) {
    if (g[i][j] < 0) {
        count += m - j;
        i--;
    } else {
        j++;
    }
}
System.out.println(count);
```

Table `In` reader se padho, kyunki `Scanner` se 2 · 10^5 numbers dheeme hain. Ginti ke liye `int` kaafi hai, kyunki wo zyada se zyada 2 · 10^5 hai.

## Code likho

Agar walk saaf hai, to ye hissa chhota hai. Pehle sanity checks:

- Kya walk bottom-left cell `(n - 1, 0)` se shuru hota hai?
- Kya test `< 0` hai, taaki zeros na gine jaayein?
- Kya negative cell `m - j` jodta hai, yaani `j` se row ke aakhir tak ke cells?
- Kya negative cell upar jaata hai, aur non-negative right?
- Kya loop `i < 0` ya `j == m` par rukta hai?
- Kya 2 · 10^5 numbers ke liye table kaafi tez padhi jaati hai?

[[code-tabs]]

Saare 5 programs table padhte hain aur bottom-left kone se seedhi chalte hain. C aur JavaScript table ko 1 flat list me rakhte hain, jahan cell `(i, j)` position `i · m + j` par hai, jo rows banane se bachaata hai. Walk zyada se zyada `n + m` kadam leta hai; input padhna sabse dheema hissa hai.

## Jaancho aur seekho

Chalo code ko Example 1 par chalaate hain aur walk ko seedhi chadhte dekhte hain.

[[visual:staircase-dry-run]]

Walk row 3 ek baar me ginta hai (4 cells), 1 aur 0 par se 2 baar right jaata hai, row 2 ko column 2 se ginta hai (2 cells), ek baar aur right jaata hai, aur rows 1 aur 0 ko har ek 1 cell se ginta hai. Ginti 8 hai.

**Time complexity:** walk ke liye O(n + m), zyada se zyada 1000 + 1000 = 2000 kadam. Table padhna O(n · m) hai, to poora program O(n · m) hai, par ginna ab table ke size par nahi, sirf uski bhujaaon par nirbhar hai.

**Space complexity:** table rakhne ke liye O(n · m). Walk ko khud sirf 3 integers chahiye.

Dilchasp observations:

- **Negatives ek seedhi banaate hain.** Neeche jaate hue pehla negative column kabhi right nahi khisakta.
- **Ulte orders wala kona har kadam par faisla deta hai.** Bottom-left aur top-right kaam karte hain; top-left aur bottom-right nahi.
- **Har kadam 1 row ya 1 column khatam karta hai.** Isiliye `n + m` kadam kaafi hain.
- **Yahi walk doosre sawaalon ke jawab deta hai.** Kisi bhi `x` se neeche wali values gino, ya 1 value dhoondho, usi `n + m` kadam me.
- **1 row ke liye walk left se scan hai, 1 column ke liye neeche se scan.** 2 chhor haath se check karna aasaan hai.

Humne kaise test kiya:

- Brute force, jo har cell check karta hai, ne har chhota test verify kiya.
- Negatives ke paas zeros se bhari tables `<= 0` pakadti hain.
- Har row me alag ginti ke negatives wali tables `m - j` ki jagah `j` jodna pakadti hain.
- Jin tables ki upar ki rows garam aur neeche ki thandi hain wo early break pakadti hain.
- 1 row, 1 column, saare negative aur koi negative nahi wali tables walk ke kinaare dhakti hain.
- 2 · 10^5 cells ki tables, 1000 × 200 aur 200 × 1000, padhne ki speed check karti hain.

Aam galtiyan:

- `<= 0` ginna.
- `m - j` ki jagah `j` jodna.
- Pehli bina negative wali row par rukna.
- Top-left kone se shuru karna, jahan 1 baar dekhna kuch tay nahi karta.
- 2 loop conditions me se ek bhoolna aur table ke bahar padhna.
- Java me 2 · 10^5 numbers ke liye `Scanner` use karna.

Is chapter ke related problems: `sorted-grid-search-steps` (wahi kone wala walk, 1 value dhoondhne ke liye), `count-sorted-grid-at-most` (doosri tarah sorted grid me `x` tak ki values gino) aur `rotation-match-check` (ek aur grid task jahan 1 kona disha batata hai).

Interview follow-ups:

- **Agar 0 ki jagah `x` se neeche wali values ginni hon?** Wahi walk `< x` ke saath. Aur kuch nahi badalta.
- **Agar rows sorted hon par columns nahi?** Tab sirf row ka order madad karta hai: har row me pehle negative ke liye binary search, O(n log m).
- **Agar alag `x` ke saath bahut saare queries hon?** Har query `n + m` kadam ka naya walk hai, bina extra memory ke.
- **Agar table increasing order me sorted ho?** Walk ko ulta karo: phir us kone se shuru karo jahan 2 orders ulti dishaon me jaate hain, jaise top-right.
- **Kya aisi table me k-th sabse chhoti value dhoondh sakte ho?** Haan: value par binary search karo, aur is walk se "kitni `mid` tak hain" gino. Ye course me aage aata hai.

**Revision card:** `(n - 1, 0)` se shuru karo; negative: `count += m - j`, upar jao; warna right jao; `i < 0` ya `j = m` par ruko; `< 0` use karo; O(n + m) kadam.

**2 tarah se sorted table ek seedhi hai: us kone par khade ho jahan 2 orders asahmat hain, aur har nazar poori row ya poora column khatam karti hai.**
