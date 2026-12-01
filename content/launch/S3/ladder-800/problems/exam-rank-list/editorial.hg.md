## Samasya

**Students ki `t` lists me se har ek ke liye, har student ke paas roll number aur 2 papers ke marks hain, roll numbers rank order me print karo: bada total pehle; barabar totals ke liye bada kamzor paper pehle; dono barabar hon to chhota roll number pehle.**

```
Input:
1
5
4 75 75
19 40 95
12 70 80
31 85 85
7 90 60

Output:
31 4 12 7 19
```

Roll 31 ka total sabse bada hai, `85 + 85 = 170`, to wo pehla hai. Rolls 4, 12 aur 7 sabka total 150 hai. Unke kamzor papers 75, 70 aur 60 hain, to rule 2 unhe order 4, 12, 7 me rakhta hai. Roll 19 ka `40 + 95 = 135` hai aur wo aakhri aata hai.

## Samasya samjho

Apne shabdon me: hume students ki ek list kisi order me milti hai. Hume unhe ek tay rule se dobara order karna hai aur sirf unke roll numbers print karne hain. Rule ke 3 levels hain. Pehla level zyaadatar jagah tay karta hai. Doosra aur teesra level tabhi maayne rakhte hain jab unke upar wale levels tie karein.

Jo phrases maayne rakhte hain:

- **"2 papers ka bada total pehle aata hai"**. Pehli key input me nahi di gayi. Hum use nikaalte hain: `x + y`.
- **"jis student ke kamzor paper me zyaada marks hain wo pehle aata hai"**. Doosri key bhi nikaali jaati hai: `min(x, y)`. Aur disha "zyaada marks pehle" hai, total jaisi hi. 75 aur 75 wala student 90 aur 60 wale ko harata hai, jabki 90 sabse achha akela paper hai.
- **"chhota roll number pehle aata hai"**. Teesri key ulti chalti hai: chhota pehle. Aur roll numbers numbers hain, to 9, 100 se pehle aata hai.
- **"Records kis order me aate hain isse farak nahi padta."** Ye 1 sentence kehta hai: input order kabhi tie rule nahi. Bahut sorting problems ties todne ke liye input order use karte hain. Ye nahi karta.
- **"ek list me koi 2 students ek roll number share nahi karte"**. To saare 3 rules ke baad koi 2 students poori tarah tie nahi, aur rank list unique hai. Theek 1 sahi output hai.

Keys ke baare me ek kaam ki baat: agar 2 students ka total aur kamzor paper same hai, to unka mazboot paper bhi same hai, kyunki mazboot = total - kamzor. To rule 2 ke baad jo students ab bhi tie hain unke marks ki jodi bilkul same hai, aur sirf roll number unhe alag kar sakta hai.

### Statement me clue

Shabd **"pehle aata hai"**, 3 numbered rules me dohraaye hue, aur maang **"roll numbers rank list ke order me print karo"** 1 tool ki taraf ishaara karte hain: custom comparator ke saath sort. Koi topic tag nahi, par rules ki priority wali ranked list comparator problem ki classic shakal hai.

Doosra clue dheema hai: **"Records kis order me aate hain isse farak nahi padta."** Jo statement ye saaf likhta hai wo chetavni de raha hai ki samples sanyog se dostana order me aa sakte hain, aur tumhara program us par nirbhar nahi hona chahiye. Is problem ka trap usi sentence me rehta hai.

> **Note:** Jab statement "pehle A se, phir B se, phir C se" jaise rules de, to comparator me theek utne `if` levels likho, theek usi order me, aur har level ke saath uski disha likho.

## Hal tak pahuncho

Chalo chhoti lists haath se rank karte hain. Har ek 1 rule test karne ke liye chuni gayi hai.

**Example 1:** sample 1 ke 150 wale 3 students: `4 75 75`, `12 70 80`, `7 90 60`.

**Kyun ye example?** Ye rule 2 ko kaam karte dikhata hai. Totals tie hain, to hum kamzor papers dekhte hain: 75, 70 aur 60. Zyaada marks pehle, to order 4, 12, 7 hai. Dhyaan do ki mazboot paper se order ulta hota: 90, 80, 75 se 7, 12, 4. Mr Bansal balanced students chahte hain, to kamzor paper hi ginta hai.

**Example 2:** wahi 3 students, par `7 90 60`, `12 70 80`, `4 75 75` order me aate hue.

**Kyun ye example?** Students ke baare me kuch nahi badla; sirf input order. Jawab ab bhi 4, 12, 7 hona chahiye. Jis program ka output input lines shuffle karne par badal jaaye wo statement follow nahi kar raha. Ye wo test hai jo samples me nahi.

**Example 3:** `15 80 90` aur `23 90 80`.

**Kyun ye example?** Dono totals 170 hain, aur dono kamzor papers 80. Rules 1 aur 2 unhe alag nahi kar sakte, to rule 3 tay karta hai: roll 15 pehle. Ye sample 2 ki pehli list hai.

**Example 4:** `100 80 70`, `9 70 80`, `99 75 75`.

**Kyun ye example?** Saare 3 ka total 150 hai. Roll 99 ka kamzor paper 75 hai, to wo pehla hai. Rolls 100 aur 9 dono ka kamzor paper 70 hai: poora tie. Numbers ki tarah 9, 100 se chhota hai, to jawab `99 9 100` hai. Text ki tarah `"100"`, `"9"` se chhota hai, kyunki pehle letters `'1'` aur `'9'` pehle compare hote hain. Jo program roll numbers ko strings rakhta hai wo `99 100 9` print karta hai.

**Example 5:** 1 student wali list, `5 0 0`.

**Kyun ye example?** Ye sabse chhoti list hai. Compare karne ko kuch nahi, aur line bas `5` hai. Ye output ki shakal bhi check karta hai: har list ki 1 line, tab bhi jab list me 1 roll number ho, aur uske baad koi extra space nahi.

### Brute force

Brute force sort nahi karta. Wo pehla student seedha rules se chunta hai: wo student jo baaki har bache student ko harata hai. Wo uska roll number print karta hai, student hatata hai, aur dohraata hai.

```
better(s, u):          # does s come before u?
    if total(s) != total(u): return total(s) > total(u)
    if low(s) != low(u):     return low(s) > low(u)
    return roll(s) < roll(u)

while students remain:
    best = the remaining student s with better(s, u) for every other u
    print roll(best), remove best
```

Ye statement jaisa padhta hai, aur kabhi input ke order par nirbhar nahi karta. Iski keemat har list `O(n^2)` comparisons hai, jo `2 · 10^5` students ke liye bahut slow hai, lagbhag `4 · 10^10` steps, par chhoti lists check karne ke liye theek.

### Optimal

Hum ek baar sort karte hain, comparator ki jagah wahi `better` function ke saath:

```
sort students with:
    total larger first,
    then low larger first,
    then roll smaller first
print the rolls in that order
```

Sorted order hi rank list kyun hai? Comparator har 2 students ke liye tay karta hai ki kaun pehle aata hai. Hamara comparator theek wahi kehta hai jo 3 rules kehte hain, aur kyunki roll numbers saare alag hain, wo 2 alag students ke liye kabhi "barabar" nahi kehta. To theek 1 order hai jisme har student un sab students se pehle aata hai jinhe wo harata hai, aur koi bhi sahi sort wahi banata hai. Sort ki keemat `O(n log n)` hai, worst case me lagbhag `2 · 10^5 · 18 ≈ 3.6 · 10^6` comparisons.

Chalo samples ke 3 pairs par comparator chalate hain, har level ko kaam karte dekhne ke liye:

| pehla | doosra | tay karne wala level | result |
|---|---|---|---|
| 31 (170, 85) | 4 (150, 75) | total: 170 > 150 | 31 pehle |
| 4 (150, 75) | 12 (150, 70) | kamzor paper: 75 > 70 | 4 pehle |
| 15 (170, 80) | 23 (170, 80) | roll: 15 < 23 | 15 pehle |

Koi level tabhi aata hai jab uske upar ka har level tie ho. Isiliye `if` lines ka order maayne rakhta hai. Agar hum kamzor paper pehle check karte, to sample 2 ki list 1 roll 42 (kamzor paper 60, total 120) ko roll 8 (kamzor paper 50, total 150) se pehle rakhti, aur `15 23 42 8` print karti. Levels ek priority list hain, vote nahi.

Python me hum comparator likhna chhod sakte hain: tuples `(-total, -low, roll)` sort karo. Tuples key-dar-key compare hote hain, baayein se daayein, ascending. Minus signs "bada pehle" ko "chhota pehle" me badal dete hain, to saari 3 keys ek saath ascending sort ho sakti hain.

Yahan ek Python trap bhi chhupa hai. `sort(key=lambda s: (s.total, s.low, s.roll), reverse=True)` likhna lalchata hai, kyunki 3 me se 2 keys "bada pehle" chalti hain. Par `reverse=True` **har** key ulat deta hai, to roll numbers bhi bade pehle aate hain. Tab sample 2 `23 15 8 42` print karta hai. Sirf "bada pehle" wali keys ko minus sign milta hai; roll number jaisa hai waisa rehta hai.

**Lalchane wala galat mod.** Pehli natural koshish hai "rank list total ke baare me hai, aur ties kam hote hain", to tum sirf total se sort karte ho. C++ me tum `stable_sort` bhi chunte ho, taaki tied students "fair order rakhein". Tum sample 1 chalate ho. 150 wale 3 students 4, 12, 7 order me aate hain, jo kamzor paper se pehle se unka sahi order hai, to stable sort unhe sahi rakhta hai. Sample 2 ka tie, 15 phir 23, bhi sahi order me aata hai. Dono samples pass. **Lekin ye galat jawab deta hai!** Example 2 chalao: wahi students 7, 12, 4 order me. Stable sort 7, 12, 4 rakhta hai. Sahi jawab 4, 12, 7 hai. Statement ne kaha tha ki input order se farak nahi padta, aur ye program ties ke liye aur kisi cheez par nirbhar hi nahi.

`stable_sort` ki jagah saade `std::sort` ke saath ye aur bura hai: `std::sort` stable nahi, to tied students kisi bhi order me nikal sakte hain, jo compilers ke beech alag bhi ho sakta hai. Dono tarah, ties aisi cheez se tay hote hain jiska statement zikr nahi karta.

> **Note:** Stable sort ties ke liye input order rakhta hai. Ye tabhi sahi hai jab statement kahe ki ties input order rakhte hain. Yahan wo ulta kehta hai, to har tie rule comparator ke andar hona chahiye.

## Code likho

Typing se pehle statement se ek checklist:

- Kya comparator pehle total check karta hai, bada pehle?
- Barabar totals ke liye kya wo `min(x, y)` check karta hai, bada pehle, aur `max(x, y)` nahi?
- Barabar totals aur barabar kamzor papers ke liye kya wo roll numbers ko numbers ki tarah compare karta hai, chhota pehle?
- Kya comparator sakht jawab deta hai: "true" sirf tab jab pehle student ko doosre se pehle aana hi ho, 2 barabar students ke liye kabhi nahi?
- Kya har list 1 line par print hoti hai, roll numbers ke beech single spaces aur end me koi space nahi?

**C++ details.** `std::sort` ka comparator `<` jaisa behave karna chahiye: 2 students barabar hon to use `false` lautana chahiye. `<=` ya `>=` likhna ye rule todta hai, aur tab `std::sort` array ke bahar padhkar crash ho sakta hai. Hamara comparator 2 barabar students ke liye kabhi `true` nahi lautata, kyunki wo `p.roll < q.roll` par khatam hota hai.

**Java details.** Objects par `Arrays.sort`, jaise hamare `int[]` records, stable merge sort aur `Comparator` use karta hai. Ek aam shortcut `return q[0] - p[0];` hai. Yahan ye safe hai, kyunki totals zyaada se zyaada 200 hain, par `2 · 10^9` ke paas ki values ke saath subtraction overflow hota hai aur order toot jaata hai. `Integer.compare` kabhi overflow nahi hota, to hum ise saari 3 keys ke liye use karte hain.

**JavaScript details.** Bina comparator ka `array.sort()` elements ko **strings ki tarah** compare karta hai, to `[100, 9].sort()` `[100, 9]` deta hai. Records ke saath ye poore arrays ka text compare karega. Hamesha comparator do; hamara 3 differences ko `||` se jodta hai, jo agli key par tabhi jaata hai jab pichhla difference 0 ho.

[[code-tabs]]

C version `qsort` ko aise comparator ke saath use karta hai jo -1, 0 ya 1 lautata hai. Wo roll numbers ghatane ki jagah compare karta hai: comparator ke roop me `p - q` aisi aadat hai jo values ke lagbhag `10^9` se bade hote hi overflow karti hai.

## Jaancho aur seekho

Chalo code ko sample 1 par chalta dekhte hain.

[[visual:exam-rank-dry-run]]

Code 5 records padhta hai aur keys banata hai: roll 4 ke liye 150 aur 75, roll 19 ke liye 135 aur 40, roll 12 ke liye 150 aur 70, roll 31 ke liye 170 aur 85, aur roll 7 ke liye 150 aur 60. Sort ke baad line `31 4 12 7 19` hai.

Dono samples total-only program ke liye pass hote hain, to wo tie rules ke baare me kuch prove nahi karte. Hum aise tests jodte hain jahan input order dostana nahi:

- Sample 1 ke 3 tied students, ulte order me. Expected `4 12 7`; total-only program `7 12 4` print karta hai.
- `2 50 50` phir `1 50 50`: poora tie, bade roll number ke saath pehle aata hua. Expected `1 2`.
- `100 80 70`, `9 70 80`, `99 75 75`. Expected `99 9 100`; roll numbers ko text ki tarah compare karne se `99 100 9` milta hai.
- `5 100 0`, `6 0 100`, `7 50 50`, `8 60 40`: total 100 wale 4 students. Expected `7 8 5 6`.
- Bilkul same marks aur roll numbers 4, 3, 2, 1 wale 4 students. Expected `1 2 3 4`.
- Hazaaron students ki lists jahan marks ki sirf 6 alag jodiyan aati hain, to lagbhag har jagah tie rule se tay hoti hai.

Phir stress test: bahut saari chhoti lists par brute force vs sort, marks 0 se 6 tak, taaki har tarah ke ties aam hon.

```
for i in $(seq 1 300); do
  echo "$i 50 small" | python3 gen.py > t.in
  python3 brute.py < t.in > a.out
  ./sol < t.in > b.out
  cmp -s a.out b.out || { echo "differ on seed $i"; break; }
done
```

Saare 300 rounds match hue. Total-only program ko `./sol` banane par loop pehle hi seed par ruk gaya.

**Time complexity:** har list O(n log n), kul O(N log N), jahan N `n` ka sum hai.

**Space complexity:** 1 list ke records ke liye O(n).

Dilchasp baatein:

- **Nikaali gayi keys bhi keys hain.** Na total na kamzor paper input me hai. Hum unhe har student ke liye ek baar, padhte waqt, nikaalte hain, har comparison me dobara nahi.
- **Aakhri rule jawab ko unique banata hai.** Rule 3 ke bina same marks wale 2 students kisi bhi order me aa sakte the, aur problem ko special checker chahiye hota. Alag roll numbers wo kami poori karte hain.
- **Har key ki disha uske order jitni hi zaroori hai.** Bada total, bada kamzor paper, chhota roll number: 2 keys neeche jaati hain, 1 upar.
- **Poore comparator ke saath stability maayne nahi rakhti.** Hamara comparator 2 alag students ko kabhi barabar nahi kehta, to `std::sort`, `stable_sort`, Java ka merge sort aur Python ka sort sab wahi line dete hain. Stability tabhi maayne rakhti hai jab comparator ties khule chhode, aur yahan use nahi chhodne chahiye.

Aam galtiyan:

- Sirf total se sort karna aur ties ke liye input order par bharosa karna.
- Kamzor ki jagah mazboot paper, `max(x, y)`, use karna.
- Roll numbers ko strings ki tarah compare karna.
- C++ comparator me `<=` likhna.
- Line ke end me space print karna, ya har line par 1 roll number.

Ye problem jo trap sikhata hai: **tie rule ko nazarandaaz karne wala comparator.** Sirf main key se sort tab tak sahi dikhta hai jab tak tied records sanyog se sahi order me aate hain, aur chhote samples aksar yahi karte hain. Hidden tests input shuffle karte hain, aur program WA ke saath fail hota hai. Har submit se pehle statement ke ordering rules phir padho, unhe gino, aur check karo ki tumhare comparator me har rule ka 1 level hai, sahi disha ke saath. Phir sample ki lines haath se shuffle karo aur pakka karo ki output nahi badalta.

> **Note:** Kisi bhi sorting problem ke liye ek jaldi ka self-test: input records ka order ulta karo aur phir chalao. Agar output badal jaaye aur statement input order ka zikr na kare, to koi tie rule chhoot gaya hai.

Related problems: is chapter me `first-seen-order` (jahan input ka order maayne rakhta hai, to ulta rule) aur containers wale chapter me `three-key-ranking` (3 levels wala comparator jiski aakhri key naam hai).

Interview follow-ups:

- **Agar Mr Bansal rank number bhi chahein, jahan total aur kamzor paper dono par tied students ek rank share karein?** Sorted list par chalo. Jagah `i` (1 se ginte hue) wale student ki rank `i` hai, jab tak uska total aur kamzor paper pichhle wale jaisa na ho; tab rank pichhle wale jaisi hai.
- **Agar 5 papers hon, aur rule 2 2 sabse kamzor papers ka sum use kare?** Har student ke 5 marks sort karke wo key ek baar nikaalo, phir wahi 3-level comparator use karo.
- **Agar `n` `10^7` ho aur marks ab bhi 0 se 100?** Pehli 2 keys ki sirf 201 aur 101 sambhav values hain. Hum students ko (total, kamzor paper) se buckets me daal sakte hain, buckets ko best se worst tak dekh sakte hain, aur har bucket ke andar sirf roll numbers sort kar sakte hain.
- **Agar har list ke sirf top 10 students chahiye?** Hum ab bhi sort kar sakte hain, par C++ me `std::partial_sort`, ya size 10 ka heap, top 10 lagbhag `O(n log 10)` time me dhoondhta hai. Comparator bilkul wahi rehta hai; sirf sorting ki maatra badalti hai.

**Statement ka har ordering rule comparator me likho, order me aur apni disha ke saath; ties ke liye input order par tika sort tabhi tak chalta hai jab tak input shuffle na ho.**
