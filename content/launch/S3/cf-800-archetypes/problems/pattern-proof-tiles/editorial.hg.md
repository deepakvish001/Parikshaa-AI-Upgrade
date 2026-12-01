## Samasya

**Ek raasta 2 units chauda aur `n` units lamba hai. Use poori tarah, bina overlap, 2 tarah ke slabs se dhakna hai: 1 × 2 slabs (lambaai me ya chaudaai me rakhe) aur 2 × 2 square slabs. `t` widths `n` me se har ek ke liye alag-alag dhakne ke tareekon ki ginti print karo.**

```
Input:
3
1
2
3

Output:
1
3
5
```

Length 1 ke raaste par sirf 1 aadi (crosswise) slab aata hai. Length 2 ka raasta 3 tareekon se dhak sakta hai: 2 aadi slabs, ek ke upar ek 2 lambi (lengthwise) slabs, ya 1 square slab. Length 3 ke raaste ke 5 coverings hain.

## Samasya samjho

Kahani: Mysuru ke ek mandir ke bageeche me ek naya patthar ka raasta ban raha hai, 2 feet chauda aur `n` feet lamba. Mistri ke paas 2 tarah ke slabs hain: patle 1 by 2 feet wale, jo raaste ke saath ya uske aar-paar rakhe ja sakte hain, aur 2 by 2 feet ke square. Wo jaanna chahta hai ki kai lengths ke liye raasta kitne alag tareekon se bichhaya ja sakta hai. 2 coverings alag hain agar raaste ka koi square foot alag slab se dhaka ho.

**Pehla sawaal jo poochna hai.** Ye chapter aasaan problems ko kuch families me baantta hai. Ye **chhote cases se pattern ka andaaza, phir uska proof** family ki hai. Wahan pehla sawaal hai: *kya main chhote inputs ke jawab nikal sakta hoon, dheere hi sahi, aur kya wo kisi rule ko follow karte hain?* Yahan widths 1 se 6 tak ke coverings hum haath se ya ek chhote brute force se bana sakte hain. Jawab ek rule ki taraf ishaara karenge. Family ka doosra hissa utna hi zaroori hai: rule par bharosa karne se pehle use prove karo.

Input aur output, sawaalon ki shakal me:

- **`n` kya hai?** Raaste ki length, 1 se 60 tak.
- **Kitni lengths?** `t`, 60 tak.
- **Print kya karna hai?** Har length ki 1 line: coverings ki ginti.
- **Ye kitna bada ho sakta hai?** Hum dekhenge ki `n = 60` ka jawab 768614336404564651 hai, lagbhag 7.7 · 10^17. Ye 64-bit integer me fit hota hai (lagbhag 9.2 · 10^18 tak), lekin 32-bit me nahi.

> **Note:** Jab jawab arrangements ki ginti ho, to umeed karo ki wo bahut tezi se badhega. `int` chunne se pehle sabse bada jawab check karo; yahan C++ me `long long` aur Java me `long` chahiye.

Solution ki shakal:

```
read t -> for each n: use the rule to compute the count -> print 1 line
```

## Hal tak pahuncho

**Chhote cases haath se.** Jawab ko `ways(n)` kehte hain.

- `n = 1`: raasta 2 × 1 ki patti hai. Sirf aadi slab fit hota hai. `ways(1) = 1`.
- `n = 2`: 2 aadi slabs saath-saath; 2 lambi slabs, 1 doosre ke upar; ya 1 square. `ways(2) = 3`.
- `n = 3`: baayen sire se shuru karo. Wahan aadi slab length 2 ka raasta chhodta hai: 3 tareeke. Wahan 2 lambi slabs ya ek square pehle 2 columns dhakte hain aur length 1 ka raasta chhodte hain: har ek 1 tareeka. Total 3 + 1 + 1 = 5.
- `n = 4`: hamara chhota brute force (jo slabs ko asli grid me, ek khaali cell ek baar me, rakhta hai) 11 kehta hai.
- `n = 5`: 21. `n = 6`: 43.

Table 1, 3, 5, 11, 21, 43 hai.

`n = 3` ke 5 coverings ek baar column by column dekh lena madad karta hai. Aadi slab ko C kaho, lambi slabs ki jodi ko L, aur square ko S; L aur S har ek 2 columns lete hain. 5 coverings hain C C C, C L, C S, L C aur S C. Har ek C, L ya S se shuru hota hai, aur theek yahi bantwaara hum proof me use karenge.

**Pehla andaaza, aur wo kyun fail hota hai.** Sirf samples dekho: 1, 3, 5. Ye odd numbers hain, to andaaza hai `ways(n) = 2n - 1`. Ye har sample par fit hota hai. **Lekin ye galat jawab deta hai!** `n = 4` ke liye ye 7 kehta hai, aur asli ginti 11 hai. Problem me kahin nahi likha ki ginti har baar 2 se badhegi; andaaza sirf 3 numbers se aaya tha. Yahi is chapter ki galatfehmi hai: "pattern fit hua, to sahi hi hoga".

**Behtar andaaza.** Poori table dekho. Har number pichhle ka lagbhag dugna hai: 3 = 2 · 1 + 1, 5 = 2 · 3 - 1, 11 = 2 · 5 + 1, 21 = 2 · 11 - 1, 43 = 2 · 21 + 1. Padhne ka ek aur tareeka: har number pichhla number plus usse pehle wale ka dugna hai: 5 = 3 + 2 · 1, 11 = 5 + 2 · 3, 21 = 11 + 2 · 5, 43 = 21 + 2 · 11. To andaaza hai:

**`ways(n) = ways(n - 1) + 2 · ways(n - 2)`**, `ways(1) = 1` aur `ways(2) = 3` ke saath.

Ye 6 values par fit hota hai. Odd numbers bhi 3 par fit hue the. Humein proof chahiye.

**Proof.** Length `n ≥ 2` ke raaste ke kisi bhi covering ka sabse baayan column dekho. Uska upar wala square foot aur neeche wala square foot kisi tarah dhake hain. Theek 3 sambhaavnaayein hain:

1. **Ek aadi slab** poora pehla column dhakta hai. Jo bachta hai wo length `n - 1` ka raasta hai, aur wo `ways(n - 1)` tareekon se dhak sakta hai.
2. **Ek lambi slab** columns 1 aur 2 ke upar wale cells dhakti hai. Tab column 1 ka neeche wala cell sirf ek aur lambi slab se dhak sakta hai: aadi slab upar wali se overlap karegi, aur square bhi. To pehle 2 columns me 2 lambi slabs hain, aur length `n - 2` ka raasta bachta hai: `ways(n - 2)` tareeke.
3. **Ek square slab** columns 1 aur 2 ko poora dhakta hai. Phir se length `n - 2` ka raasta bachta hai: `ways(n - 2)` tareeke.

3 cases overlap nahi kar sakte: upar-baayen cell par slab har ek me alag hai. Aur ye sab kuch cover karte hain: upar-baayen cell ko aadi slab, lambi slab, ya square se hi dhakna hai, aur kuch nahi. To `ways(n) = ways(n - 1) + ways(n - 2) + ways(n - 2)`, jo andaaza hi hai. Agar hum `ways(0) = 1` maanein (khaali raaste ka 1 covering hai: koi slab nahi), to rule `ways(2) = 1 + 2 · 1 = 3` bhi deta hai, table se match karta hua.

**`ways(0) = 1` kyun?** Ye kehna ajeeb lagta hai ki khaali raaste ka 1 covering hai. Lekin rule ke baare me socho: length 2 ka raasta jo square se shuru hota hai, square ke baad kuch nahi bachta, aur us covering ko phir bhi ek baar ginna hai. `ways(0) = 1` rakhne se rule use ginta hai. Khaali case ko 1 maanna counting me ek aam trick hai, aur ye code ko special cases se bachata hai.

Andaaze aur jawab ka yahi farak hai. Odd numbers ke peeche koi wajah nahi thi. Recurrence ke peeche wajah hai: raasta shuru karne ke 3 tareeke.

**Example 1:** `n = 3` → 5.

**Kyun ye example?** Ye sabse bada sample hai, aur yahin humne baayen sire wala tark pehli baar haath se use kiya: 3 + 1 + 1.

**Example 2:** `n = 4` → 11.

**Kyun ye example?** Ye pehli width hai jahan odd-number andaaza toot-ta hai: 2 · 4 - 1 = 7.

**Example 3:** `n = 32` → 2863311531.

**Kyun ye example?** Ye 2147483647, sabse bade `int`, se upar ka pehla jawab hai. Sahi rule lekin 32-bit numbers wala program yahan negative number print karta hai.

**Example 4:** `n = 60` → 768614336404564651.

**Kyun ye example?** Ye sabse bada jawab hai. Ise 64 bits chahiye, aur ye dikhata hai ki floating-point formula kyun fail hota hai: `double` saare 18 digits nahi rakh sakta.

### Brute force

Coverings ko sach me banao. Dhake hue cells ka 2 × `n` grid rakho. Pehla khaali cell dhoondho, column by column aur upar pehle neeche baad me. Har wo slab try karo jo use dhak sake: aadi slab, lambi slab, ya square. Recurse karo, aur bhare hue grids gino.

```
count(grid):
    find the first empty cell (col, row); if none: return 1
    total = 0
    for each slab that covers (col, row) and fits: place it, total += count(grid), remove it
    return total
```

Ye seedha sahi hai: har covering theek ek baar milta hai, kyunki pehle khaali cell par slab har covering me theek 1 tareeke se chuna jaata hai. Lekin ye har covering par jaata hai, aur `n = 60` ke liye aise lagbhag 7.7 · 10^17 hain. Ye sirf chhoti widths check karne ke liye hai, lagbhag 16 tak. Andaaza test karne ke liye itna kaafi hai.

### Optimal

Prove kiya hua rule use karo. Aakhri 2 values rakho aur aage badho:

```
prev2 = 1        (ways(0))
prev1 = 1        (ways(1))
for k = 2 .. n:
    cur = prev1 + 2 * prev2
    prev2 = prev1
    prev1 = cur
print prev1
```

`n = 1` ke liye loop nahi chalta, aur `prev1 = 1` print hota hai. `n = 2` ke liye: `cur = 1 + 2 · 1 = 3`. `n = 3` ke liye: phir `cur = 3 + 2 · 1 = 5`. Har step 1 jod aur 1 guna hai, to ek width O(`n`) leti hai, zyaada se zyaada 60 steps.

**Ek closed form, wo bhi proved.** Table 1, 3, 5, 11, 21, 43, 2 ki power ke tihaai se 1 zyaada ya 1 kam hai: `ways(n) = (2^(n+1) + (-1)^n) / 3`. Check: `n = 1`: (4 - 1) / 3 = 1. `n = 2`: (8 + 1) / 3 = 3. `n = 3`: (16 - 1) / 3 = 5. Proof induction se hai. Ye `n = 0` aur `n = 1` ke liye sach hai. Agar ye `n - 1` aur `n - 2` ke liye sach hai, to `ways(n - 1) + 2 · ways(n - 2) = (2^n + (-1)^(n-1) + 2^n + 2 · (-1)^(n-2)) / 3`. Kyunki `(-1)^(n-2) = (-1)^n` aur `(-1)^(n-1) = -(-1)^n`, upar ka hissa `2^(n+1) - (-1)^n + 2 · (-1)^n = 2^(n+1) + (-1)^n` hai. To ye `n` ke liye bhi sach hai.

To `ways(60) = (2^61 + 1) / 3 = 768614336404564651`. Contest me loop formula se zyaada safe hai: wo sirf poore numbers use karta hai, aur `n ≤ 60` ke liye utna hi tez hai.

**Galat mod 1: odd numbers.** `2n - 1` print karna dono samples paas karta hai aur `n = 4` se fail hota hai. 1 se 60 tak har width wale hamare test par ye unme se 57 par galat hai.

**Galat mod 2: sahi rule `int` me.** `ways(31) = 1431655765` ab bhi `int` me fit hota hai, lekin `ways(32) = 1431655765 + 2 · 715827883 = 2863311531` nahi. Java aur C++ use ghuma kar negative number bana dete hain, aur uske baad ki har width bhi kachra hai. Samples chhote hain, to paas ho jaate hain. C++ me `long long` aur Java me `long` use karo.

**Galat mod 3: `pow` ke saath closed form.** `double` me `(pow(2, n + 1) + (-1)^n) / 3` saaf dikhta hai. Lekin `double` sirf 53 bits ki precision rakhta hai. `n = 52` se aage `2^(n+1) ± 1` exact store nahi ho sakta, aur division aakhri digits ko round kar deta hai. `n = 60` ke liye ye 768614336404564651 ki jagah 768614336404564608 print karta hai. Formula sahi hai; number type galat hai. Agar formula chahiye, to integer shifts use karo: C++ me `((1LL << (n + 1)) + sign) / 3`.

**Galat mod 4: square bhool jaana.** Square slabs ke bina rule `ways(n - 1) + ways(n - 2)` hota, Fibonacci numbers 1, 2, 3, 5, 8. Ye sample 1 me `n = 2` par hi fail hota hai (3 ki jagah 2), to pakadna aasaan hai, lekin ye dikhata hai ki proof ko har wo slab list karna chahiye jo baayen sire par baith sakta hai.

> **Note:** Chhote cases se nikla pattern tab tak sirf andaaza hai jab tak tum ye na bata sako ki har step pichhle steps se *kyun* nikalta hai. "Kyun" dhoondhne ka achcha tareeka hai poochhna ki cheez ke 1 sire par kya ho sakta hai: yahan, raaste ka pehla column.

**C++.** `prev2`, `prev1` aur `cur` ke liye `long long`. Sabse badi value lagbhag 7.7 · 10^17 hai, lagbhag 9.2 · 10^18 ki limit se neeche, to `2 * prev2` bhi kabhi overflow nahi hota. `cout` se print karo ya ek `string` banao.

**Java.** Har jagah `long`, aur literal `2` theek hai kyunki `prev2` pehle se `long` hai. Agar closed form likho, to `1L << (n + 1)` use karo, `1 << (n + 1)` nahi: `int` shift `n + 1 ≥ 31` par toot-ta hai.

**JavaScript.** Jawab 2^53 paar karta hai, to normal `Number` aakhri digits kho deta hai. `BigInt` use karo: `1n`, `2n * prev2`.

**Python.** Integers kabhi overflow nahi hote; loop bilkul pseudocode jaisa hai.

## Code likho

Type karne se pehle check karo:

- Kya shuruaati values `ways(0) = 1` aur `ways(1) = 1` hain?
- Kya step `prev1 + 2 * prev2` hai, 2 × 2 block bharne ke 2 tareekon ke liye factor 2 ke saath?
- Kya C++ aur Java me values 64-bit hain, aur JavaScript me `BigInt`?
- Kya `n = 1` loop me ghuse bina 1 print karta hai?

[[code-tabs]]

Saare 5 versions `ways(0) = 1` aur `ways(1) = 1` se shuru karte hain aur width `n` tak rule lagaate hain. Har width alag hai, to har test ke liye loop phir se shuru hota hai. Har test output me 1 line jodta hai, aur output ek baar print hota hai.

## Jaancho aur seekho

Chalo Python version ko sample 1 par dekhte hain: widths 1, 2 aur 3.

[[visual:tiles-dry-run]]

Width 1 ke liye loop nahi chalta, aur 1 print hota hai. Width 2 ke liye ek step 1 + 2 · 1 = 3 deta hai. Width 3 ke liye loop phir shuru se chalta hai: 3, aur phir 3 + 2 · 1 = 5. Output 1, 3, 5 hai.

Edge cases haath se:

- `n = 1`: 1, koi loop step nahi.
- `n = 2`: 3, 2 × 2 block bharne ke 3 tareeke.
- `n = 4`: 11, pehli width jo odd-number andaaza todti hai.
- `n = 31` aur `n = 32`: 1431655765 aur 2863311531, `int` me fit hone wala aakhri jawab aur na fit hone wala pehla.
- `n = 60`: 768614336404564651, sabse bada jawab.

Phir ek stress test: 1 se 16 tak har width ke liye brute force ke against reference:

```
python3 -c "print(16); print('\n'.join(map(str, range(1, 17))))" > t.in
python3 brute.py < t.in > a.out
python3 reference.py < t.in > b.out
cmp a.out b.out && echo same
```

Saari 16 widths par dono match karte hain. Humne 1 se 60 tak har width ke liye reference ko closed form se bhi check kiya. `int` version pehli baar `n = 32` par alag hota hai, `double` version `n = 52` par, aur odd numbers `n = 4` par.

> **Note:** Jo brute force cheezein sach me banata hai, wo andaaze wale pattern ka sabse achcha saathi hai. Wo `n = 60` check nahi kar sakta, lekin agar pattern aur brute force 16 tak match karein aur tumhare paas proof ho, to tum har `n` ke liye pattern par bharosa kar sakte ho.

**Time complexity:** har width O(`n`), kul O(`t · n`): zyaada se zyaada 60 · 60 = 3600 steps.

**Space complexity:** O(1): sirf 2 pichhli values.

Dilchasp baatein:

- **1 sire ko dekho.** Proof ne sirf poocha ki pehla column kaise dhakta hai. Zyaadatar tiling gintiyan, aur bahut si doosri gintiyan, aise hi shuru hoti hain.
- **Zyaada data jaldi ke andaaze se behtar.** 3 values odd numbers par fit hui; 6 values ne asli shakal dikhayi.
- **Sahi formula bhi galat number print kar sakta hai.** Closed form sach hai, lekin is size par `double` aur `int` dono use tod dete hain.

Humne kaise test kiya:

- Brute force ne widths 1 se 16 ke har covering ko banaya.
- 1 se 60 tak har width closed form se check hui.
- Width 4 odd-number andaaza pakadti hai.
- 32 se aage ki widths `int` pakadti hain.
- 52 se aage ki widths `double` me `pow` pakadti hain.

Aam galtiyan:

- Sirf samples se pattern par bharosa.
- Square slab bhool jaana, ya 2 lambi slabs aur square ko 1 tareeka ginna.
- Gintiyan 32-bit `int` me rakhna.
- Closed form `pow` aur `double` se nikalna.
- `1LL` ya `1L` ki jagah `int` me `1 << (n + 1)` use karna.

Is chapter ke related problems: `triple-under-limit` (jahan andaaze wale formulas fail hote hain aur exact ginti jeetti hai) aur `digit-sum-steps-small` (chhote cases se ek aur andaaza jo bharose se pehle prove hota hai).

Interview follow-ups:

- **Agar `n` 10^18 tak ho aur jawab mod 10^9 + 7 chahiye to?** `2^(n+1)` ke liye fast modular exponentiation ke saath closed form use karo, aur divide karne ki jagah 3 ke modular inverse se guna karo.
- **Agar sirf 1 × 2 slabs hon to?** Tab baayen sire ke sirf 2 cases hain, aur `ways(n) = ways(n - 1) + ways(n - 2)`: Fibonacci numbers.
- **Agar raasta 3 units chauda ho to?** Baayen sire wala tark ab bhi chalta hai, lekin ab pehle columns aadhe bhare reh sakte hain, to humein 1 se zyaada sequence chahiye: 1 "column seedha hai" ke liye aur 1 "1 cell bahar nikla hai" ke liye. Method wahi hai: baayen sire par kya ho sakta hai list karo, aur har case prove karo.
- **Agar ginti nahi, 1 covering print karna ho to?** Cases follow karo: jaise, har jagah aadi slabs rakh do. Ginna aur banana alag sawaal hain.

**Revision card:** chhote cases 1, 3, 5, 11, 21, 43. "Odd numbers" par mat ruko. Baayan column 1 aadi slab (baaki `n - 1`), 2 lambi slabs (baaki `n - 2`) ya 1 square (baaki `n - 2`) se dhakta hai, to `ways(n) = ways(n - 1) + 2 · ways(n - 2)`, `ways(0) = ways(1) = 1`. Closed form `(2^(n+1) + (-1)^n) / 3`. 64-bit; jaal: `2n - 1`, 32 par `int`, 52 par `double` me `pow`.

**Chhote cases brute force se table karo, rule ka andaaza lagao, aur phir use cheez ke 1 sire par kya ho sakta hai usse prove karo.**
