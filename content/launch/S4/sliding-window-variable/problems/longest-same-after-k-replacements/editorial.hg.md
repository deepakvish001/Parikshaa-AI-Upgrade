## Samasya

**`n` uppercase letters (beads ke rang) ki ek string `s` aur ek number `k` diya hai. Lagaatar letters ke us sabse lambe block ki length dhoondho jise zyada se zyada `k` letters badal kar poora ek letter banaya ja sake.**

```
Input:
9 1
BRRGRRBRR

Output:
5
```

Beads 2 se 6 (1 se ginte hue) `RRGRR` hain. `G` ko laal rango, 1 repaint, aur wo `RRRRR` ban jaate hain, length 5 ka block. 6 beads ke har block me ek rang ke zyada se zyada 4 beads hain, to use kam se kam 2 repaints chahiye, aur `k = 1`. To jawab 5 hai.

## Samasya samjho

Turant code par mat koodo. Pehle pata karte hain ki ek block ki "keemat" kya hai.

Koi bhi block `s[l..r]` lo. Hum uske saare beads ek rang me chahte hain, aur kuch ko dobara rang sakte hain. Kis rang ka nishaana lein? **Wo rang jo block me pehle se sabse zyada baar hai**, kyunki tab sabse kam beads ko rang chahiye. Agar block ki length `L` hai aur uska sabse aam rang `top` baar aata hai, to keemat hai:

```
repaints needed = L - top
```

`RRGRR` ke liye: `L = 5`, `top = 4` (R wale), to 1 repaint. `BRRG` ke liye: `L = 4`, `top = 2`, to 2 repaints.

To sawaal ban jaata hai: **`L - top ≤ k` wala sabse lamba block**. Ye ek window ka niyam hai, aur baaki problem ye hai ki window chalte waqt `L` aur `top` ko sasta kaise rakhein.

Niyam ke baare me kuch baatein:

- **Block badhane se uski keemat kabhi kam nahi hoti.** Ek bead jodne se `L` me 1 judta hai aur `top` me zyada se zyada 1, to `L - top` 0 ya 1 badhta hai. Sikodne se keemat kabhi nahi badhti.
- **To niyam monotone hai,** aur lesson wali variable-size window lagti hai: right par badhao, jab tak keemat `k` se upar hai left se sikodo.
- **`k` 0 ho sakta hai.** Tab sirf wo blocks ginte hain jo pehle se ek rang ke hain, aur jawab sabse lambi line hai.
- **`k`, `n` jitna bada ho sakta hai.** Tab poora toran dobara ranga ja sakta hai, aur jawab `n` hai.

Hal ka dhaancha, hal jaanne se pehle:

```
read n, k, s -> slide a window whose cost (length - top count) stays <= k -> remember the longest -> print it
```

> **Note:** Kai window problems me ek "keemat" ka formula chhupa hota hai. Code se pehle use dhoondho: yahan keemat = length minus sabse aam letter ki ginti. Jab keemat ek aisa number ho jo window badhne par sirf badhe, to window method taiyaar hai.

### Input ke baare me sawaal

- String kitni lambi? **1 se 2 · 10^5 tak.**
- Kaunse characters? **Sirf `A` se `Z`,** to 26 ka count array kaafi hai.
- `k` kitna bada? **0 se `n` tak.**
- Kya saare `k` repaints use karne zaroori hain? **Nahi,** zyada se zyada `k`.

### Output ke baare me sawaal

- Kya hamesha jawab hai? **Haan,** kam se kam 1, kyunki ek akela bead ek rang ka hai.
- Kya jawab `n` ho sakta hai? **Haan,** jab `n - top(whole string) ≤ k`.
- Kya rang ya block print karte hain? **Nahi,** sirf length.

Chhote sawaal, par har ek code badalta hai: keemat ka formula, count array, aur `k = 0` ya `k = n` ke liye koi special case nahi.

Ab kaam pata hai. Chalo hal dhoondhte hain.

## Hal tak pahuncho

Kuch cases haath se karte hain.

**Example 1:** `k = 1`, `s = BRRGRRBRR` → `5`.

**Kyun ye example?** Best block ke beech me dobara ranga gaya bead hai. Window ko shuru me ek baar sikudna padta hai (`BRRG` ki keemat 2) aur phir khisakna padta hai. Do alag blocks ki keemat theek 1 hai, to ye check karta hai ki "zyada se zyada" me "barabar" shaamil hai.

**Example 2:** `k = 0`, `s = GGBBBGR` → `3`.

**Kyun ye example?** Bina rang ke jawab sabse lambi line hai, `BBB`. Ye check karta hai ki line ke liye keemat ka formula 0 deta hai aur `k = 0` ko special case nahi chahiye.

**Example 3:** `k = 3`, `s = PQRS` → `4`.

**Kyun ye example?** Har rang ek baar aata hai, to `top = 1` aur poori string ki keemat `4 - 1 = 3 = k` hai. Jawab poori string hai. Jo hal beads ki jagah rang ginta hai wo `k + 1 = 4` rang allow karta hai aur yahan bhi 4 print karta hai, kismat se. `AABBB` dikhayega ki wo kahan fail hota hai.

Example 1 par index 0 se shuru karte hain (0-based) aur window badhaate hain, uski length, top ginti aur keemat likhte hue:

- `right = 0`: `B`. `L = 1`, `top = 1`, keemat 0. Best 1.
- `right = 1`: `BR`. `L = 2`, `top = 1`, keemat 1. Best 2.
- `right = 2`: `BRR`. `L = 3`, `top = 2`, keemat 1. Best 3.
- `right = 3`: `BRRG`. `L = 4`, `top = 2`, keemat 2 > 1. `B` chhodo → `RRG`, keemat 1. `left = 1`.
- `right = 4`: `RRGR`. `L = 4`, `top = 3`, keemat 1. Best 4.
- `right = 5`: `RRGRR`. `L = 5`, `top = 4`, keemat 1. Best 5.
- `right = 6`: `RRGRRB`. `L = 6`, `top = 4`, keemat 2. `R` chhodo → `RGRRB`, `L = 5`, `top = 3`, keemat 2. `R` chhodo → `GRRB`, keemat 2. `G` chhodo → `RRB`, keemat 1. `left = 4`.
- `right = 7`, `right = 8`: `RRBR` keemat 1, `RRBRR` keemat 1, length 5. Best 5 hi rehta hai.

Best 5 hai. Sahi.

Observations:

- **Block ki keemat `L - top` hai.** Rangne ka rang hamesha block ka sabse aam rang hai.
- **Har right end ke liye best start sabse chhota `left` hai jiski keemat zyada se zyada `k` ho,** aur `left` kabhi peeche nahi jaata.
- **Shrink ke baad `top` nikaalna mushkil hissa hai.** Jab bead jaata hai, sabse aam rang badal sakta hai, aur naya maximum dhoondhne ke liye saari 26 ginti dekhni padti hain.
- **Hume sirf sabse lambi window chahiye.** Isse hum `top` ko aalas se rakh paayenge, jaise dekhenge.

### Brute force

Seedha tareeka har start aazmata hai aur right badhta hai.

```
best = 0
for l = 0 to n - 1:
    count = 26 zeros, top = 0
    for r = l to n - 1:
        count[s[r]]++, top = max(top, count[s[r]])
        if (r - l + 1) - top > k: break    // longer blocks from l cost even more
        best = max(best, r - l + 1)
print best
```

Ye sahi hai: har start se ye zyada se zyada `k` keemat wala sabse lamba block dhoondhta hai, aur `break` safe hai kyunki block badhne par keemat kabhi nahi girti.

Ye kitna dheema hai? Jab `k` bada ho, ya string ek rang ki ho, kuch bhi `k` se zyada nahi padta, aur har start end tak chalta hai: `n · (n + 1) / 2` kadam, `n = 2 · 10^5` par lagbhag **`2 · 10^10`**. Ye kisi bhi language me kai second hai, jabki C++ me limit 1 second hai. Hamare tests me `n` ke paas `k` aur ek rang ki strings hain. Jo version har block ke liye saare 26 rang phir se ginta hai wo aur bhi bura hai, `26` guna. Chhote tests par brute force hamara checker hai, `brute.py`.

> **Note:** "Fail hone par ruko" wala brute force utna hi tez hai jitna uska sabse bura input. Wo input dhoondho jahan kuch fail nahi hota. Yahan: bada `k`, jo bilkul normal input hai.

### Optimal

Window `s[left..right]` ke andar ke beads ke liye `count[26]` rakhti hai. Har `right` ke liye:

1. **`s[right]` jodo:** `count[s[right]]++`.
2. **`top` update karo:** sirf naye bead ke rang ki ginti badhi, to `top = max(top, count[s[right]])`.
3. **Jab tak keemat `k` se upar hai sikodo:** jab tak `(right - left + 1) - top > k`, `count[s[left]]--` aur `left++` karo.
4. **Record karo** `best = max(best, right - left + 1)`.

Kadam 2 aasan hai kyunki ek bead jodne se sirf ek ginti badh sakti hai. Mushkil kadam 3 hai: jab bead jaata hai, uske rang ki ginti girti hai, aur shayad wo top rang tha. Imaandaar fix hai har removal ke baad 26 ginti ka maximum nikaal kar `top` phir se banana. Ye har kadam O(26) hai, lagbhag `26 · 2n ≈ 10^7` operations, aur bilkul kaafi tez hai. Tum aise likh sakte ho.

Par ek saaf idea hai, aur samajhne layak hai: **`top` ko kabhi neeche laane ki zaroorat hi nahi.** `top` ko ab tak ki **kisi bhi** window me dekhi sabse badi ginti rakho.

"Purana" (stale) `top` safe kyun hai? Socho hume kya chahiye: sirf **sabse lambi** valid window. Jab `top` purana hai, wo window ki asli top ginti se **bada** hai, to check `length - top ≤ k` zyada narm hai. Ye narmi kya karti hai?

- **Window kabhi chhoti nahi hoti.** Har kadam ke baad `length - top ≤ k`. Agla bead length me 1 jodta hai aur `top` me zyada se zyada 1, to keemat zyada se zyada `k + 1` hai, aur 1 bead hatane se wo wapas `k` ho jaati hai. To `while` loop har kadam zyada se zyada 1 bead hatata hai, aur length kabhi nahi girti.
- **Pehle removal se pehle `top` exact hai,** kyunki abhi tak koi ginti neeche nahi gayi. To tab tak ki har window sach me valid hai.
- **Removal ke baad purani keemat theek `k` par baithti hai.** Uske baad `top` badhaaye bina bead jodne se keemat `k + 1` hoti hai, aur ek bead jaata hai: window usi length par **khisakti** hai. Window tabhi **badh** sakti hai jab us kadam me `top` khud badhe, aur wo naya `top` abhi jode gaye rang ki asli ginti hai, current window ke andar. Tab asli keemat `length - top = k` hai, to wo lambi window sach me valid hai.

To har baar jab `best` badhta hai, window ki asli keemat zyada se zyada `k` hai. Jab window purane `top` ke saath khisakti hai, wo aisa block rakh sakti hai jo valid nahi, par uski length wo hai jo hum pehle hi ek valid window me dekh chuke, to use record karne se kuch nahi badalta.

Chhote me: purane `top` ke saath window ab tak mili best length par khisakti hai, aur tabhi badhti hai jab asli, badi ginti aaye. Fixed length par khisakna nuksaan nahi karta, kyunki hum kabhi aisi length record nahi karte jo sach me dekhi gayi length se badi ho.

Example 1 me ise `right = 6` aur uske baad dekhte hain. Usse pehle `top = 4`, `left = 1`, length 5. Purane `top` ke saath:

- `right = 6`: length 6, `6 - 4 = 2 > 1`. `s[1] = R` hatao, `left = 2`. Length 5, `5 - 4 = 1`. Ruko. (`RGRRB` ka asli top 3 hai, aur asli keemat 2, par hume parwaah nahi: length 5 nayi nahi.)
- `right = 7`: length 6, purane top se keemat 2. `s[2] = R` hatao, `left = 3`. Length 5.
- `right = 8`: length 6, `s[3] = G` hatao, `left = 4`. Length 5: `RRBRR`, jiski asli keemat 1 hai.

Window length 5 par khisakti hai, kabhi 5 se zyada record nahi karti, aur jawab 5 hai. Is version me `while` loop har `right` par zyada se zyada ek baar chalta hai, to `if` bhi yahi kaam karta; hum `while` rakhte hain, kyunki wo lesson ka template hai aur agar baad me imaandaar `top` par jaao to bhi sahi rehta hai.

**Poora tareeka sahi kyun hai?** Pehla, har record ki gayi length asli hai: ya to wo length jo pehle se thi, ya ek sach me valid window me pahunchi nayi length, jaise upar dikha. Doosra, best block kabhi nahi chhootta. Maan lo `X = s[a..b]` ek sabse lamba valid block hai. `right = a` par window `a` par khatam hoti hai, to `left ≤ a`. Jab `right` `a` se `b` tak chalta hai, `left` har kadam zyada se zyada 1 bead chalta hai. Agar `right = b` par `left` ab bhi zyada se zyada `a` hai, to window `X` ko rakhti hai aur kam se kam utni lambi hai. Warna kisi kadam par `left` theek `a` ban jaata hai. Uske baad har window `X` ka hissa hai, to uski asli keemat `X` ki keemat se zyada nahi, jo zyada se zyada `k` hai; aur purana `top` asli top se kam nahi, to check paas hota hai aur kuch aur nahi jaata. `right = b` par window theek `X` hai. Dono tarah `best` `X` ki length tak pahunchta hai. Brute force har test par sahmat hai.

**Ye O(n) kyun hai?** `right` `n` baar chalta hai; `left` kul milake zyada se zyada `n` baar. Har kadam O(1) hai: 26 ginti par koi scan nahi.

Ab lalchaane wale galat raaste.

Pehla hai **beads ki jagah rang ginna**. "Main `k` baar rang sakta hoon, to `k` rang hata sakta hoon: window me zyada se zyada `k + 1` rang rakho." Ye `longest-k-distinct-letters` problem bhes badal kar hai, aur Example 3 par ye sahi 4 bhi print karta hai. **Lekin ye galat jawab deta hai!** `AABBB` ko `k = 1` ke saath lo: 2 rang, zyada se zyada `k + 1 = 2`, to ye poori string kehta hai, 5. Par `AABBB` ko ek rang banane ke liye 2 repaints chahiye (dono `A`). Sahi jawab 4 hai (`ABBB`). Seekh: ek repaint ek bead theek karta hai, ek rang nahi, to keemat ko beads ginne chahiye.

Doosra hai **naye bead ki ginti ko `top` maanna**: `length - count[s[right]] ≤ k`. Ye lalchaata hai kyunki `count[s[right]]` saamne hi hai. Example 1 me `right = 3` par naya bead `G` hai ginti 1 ke saath, to window `BRRG` ki keemat 3 lagti hai, aur code akele `G` tak sikud jaata hai. Left wale `R` phenk diye jaate hain, aur baad ki windows bahut right se shuru hoti hain. Ye 5 ki jagah 4 print karta hai. Seekh: keemat window ke sabse aam rang se banti hai, jo aksar abhi aaya rang nahi hota.

Teesra hai **check se pehle record karna**: shrink se pehle `best = max(best, right - left + 1)`, ek `if` ke saath. `k = 0` ke saath `AB` par window `AB` (keemat 1) sikudne se pehle 2 record ho jaati hai. Jawab 1 zyada aata hai. Window valid hone ke baad record karo.

> **Note:** "Purana maximum" wali trick isliye chalti hai kyunki sawaal sabse lambi window ka hai. Agar sawaal "saari valid windows gino" ya "har valid window print karo" hota, to purana `top` galat ginti deta, aur tumhe imaandaar maximum chahiye hota.

**C++: count array aur kabhi neeche na jaane wale top ke saath window.**

```cpp
int count[26] = {0};
int top = 0, left = 0, best = 0;
for (int right = 0; right < n; right++) {
    int c = s[right] - 'A';
    count[c]++;
    top = max(top, count[c]);
    while ((right - left + 1) - top > k) {
        count[s[left] - 'A']--;
        left++;
    }
    best = max(best, right - left + 1);
}
cout << best << "\n";
```

**Java: wahi `int[26]` ke saath.**

```java
int[] count = new int[26];
int top = 0, left = 0, best = 0;
for (int right = 0; right < n; right++) {
    int c = s.charAt(right) - 'A';
    count[c]++;
    top = Math.max(top, count[c]);
    while ((right - left + 1) - top > k) {
        count[s.charAt(left) - 'A']--;
        left++;
    }
    best = Math.max(best, right - left + 1);
}
System.out.println(best);
```

Dhyaan do ki yahan `count` ka index `- 'A'` se hai, kyunki beads uppercase hain. `- 'a'` use karne se negative indices milte hain: Java me exception aur C++ me undefined behaviour.

## Code likho

Agar purane-`top` wala tark saaf hai, to code chhota hai. Pehle sanity checks:

- Kya keemat `length - top` hai, jahan `top` beads ki ginti hai, rangon ki sankhya nahi?
- Kya `top` sirf abhi jode gaye bead se badhta hai?
- Kya shrink condition `cost > k` (keemat) hai, taaki theek `k` keemat rahe?
- Kya length shrink ke baad record hoti hai?
- Kya indices `s[i] - 'A'` hain, uppercase letters ke liye?

[[code-tabs]]

Saare 5 programs 26 rangon ki ginti aur `top`, ab tak dekhi sabse badi ginti, rakhte hain, window ko ek bead se badhaate hain, jab tak us `top` ke hisaab se window ko `k` se zyada repaints chahiye left se beads chhodte hain, aur sabse lambi length rakhte hain. Saari values zyada se zyada `2 · 10^5` hain, to saada `int` kaafi hai. Java string ko `In` reader se ek token ki tarah padhta hai.

## Jaancho aur seekho

Code ko Example 1 par chalao aur dekho window 5 tak badhti hai aur phir khisakti hai.

[[visual:repaint-window-dry-run]]

Window `BRR` tak badhti hai, jab `BRRG` ko 2 repaints chahiye to `B` chhodti hai, `top = 4` ke saath `RRGRR` tak badhti hai, aur phir length 5 par 3 baar khisakti hai. Jawab 5 hai.

**Time complexity:** O(n). `right` `n` baar aur `left` zyada se zyada `n` baar chalta hai, har ek O(1) kaam ke saath. Imaandaar `top` ke saath (har removal ke baad 26 ginti ka scan) ye O(26 · n) hai, phir bhi tez. `n = 2 · 10^5` par brute force lagbhag `2 · 10^10` kadam hai.

**Space complexity:** Ginti ke liye O(26) = O(1), plus string.

Dilchasp observations:

- **Block ki keemat `length - top` hai.** Baaki sab usi formula se nikalta hai.
- **"Sabse lamba" ke liye purana maximum safe hai.** Window best length par khisakti hai aur sirf asli, badi ginti par badhti hai.
- **Purane `top` ke saath window kabhi nahi sikudti,** to `while` har kadam zyada se zyada ek baar chalta hai.
- **`k = 0` sabse lambi line deta hai, aur `k = n` `n` deta hai,** bina special case ke.
- **Is problem ka binary version** `longest-ones-after-k-flips` hai: do rang, aur keemat bas window me zeros ki ginti.

Humne kaise test kiya:

- Brute force, har start se count array ke saath badhte hue, ne har chhota test check kiya.
- `k = 1` ke saath `AABBB`, aur aisi strings, beads ki jagah rang ginna pakadti hain.
- Strings jahan best block ek dobara range jaane wale bead par khatam hota hai (`AABC`, `k = 1`) naye bead ki ginti use karna pakadti hain.
- `k = 0` ke saath `AB` jaise chhote cases check se pehle record karna pakadte hain.
- Lines par `k = 0`, `k = n`, ek rang ki strings aur `ABAB...` jaise baari-baari wale rang hadein dhakte hain.
- 2 · 10^5 beads par `n` ke paas `k`, aur ek rang ki string, brute force se lagbhag `2 · 10^10` kadam karwaate hain.

Aam galtiyan:

- `length - top` ki jagah alag rang ginna.
- `count[s[right]]` ko `top` maanna.
- Shrink se pehle length record karna.
- Uppercase letters par `s[i] - 'a'`.
- Har block ke liye 26 rang shuru se ginna, jo O(26 · n^2) hai.
- Ginti wale problem me purana `top` use karna, jahan wo galat ginti deta hai.

Is chapter ke related problems: `longest-k-distinct-letters` (ek window jiska niyam alag letters ki sankhya hai, repaints nahi), `longest-ones-after-k-flips` (do rang wala version), aur `longest-at-most-two-kinds` (window me zyada se zyada 2 alag kinds).

Interview follow-ups:

- **Agar rang aur kahan rangna hai wo bhi print karna ho?** Jab `best` sudhre tab `left`, `right` yaad rakho, phir ek scan se us block ka sabse aam rang dhoondho, aur baaki beads ki list banao.
- **Agar har rang ki apni rangne ki keemat ho?** Target rang `c` ke liye block ki keemat uske non-`c` beads ki kul keemat hai. Har rang ke liye ek window chalao, 26 windows, har ek O(n).
- **Agar sirf ek fixed rang me rangna allowed ho, jaise laal?** Tab keemat window me non-red beads ki ginti hai, bilkul `longest-ones-after-k-flips` wali window.
- **Agar alphabet bada ho, jaise koi bhi Unicode?** Ginti ke liye hash map use karo. Purane-`top` ki trick phir bhi chalti hai, kyunki `top` sirf abhi jode gaye bead se update hota hai.
- **Agar har query par `k` badle?** Jawab `k` ke saath badhta hai. Bahut saari queries ke liye jawab ki length par binary search kar sakte ho aur fixed-size window se check karo "kya length `L` ki koi window hai jiski keemat `≤ k` hai".

**Revision card:** keemat = `length - top`; `count[26]`, `top` = ab tak ki sabse badi ginti; `s[right]` jodo, `top = max(top, count)`; `while length - top > k`: `count[s[left]]--`, `left++`; length record karo; O(n). Purana `top` safe hai kyunki hume sirf sabse lambi window chahiye.

**Pehle window ki keemat dhoondho, phir poochho ki state ke kaunse hisse sach me chahiye: sabse lambi window ke liye kabhi neeche na jaane wala maximum kaafi hai, aur ye har kadam ek scan bachata hai.**
