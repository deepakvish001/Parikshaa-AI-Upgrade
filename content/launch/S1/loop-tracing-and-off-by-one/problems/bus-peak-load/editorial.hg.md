## Samasya

**Ek bus khaali shuru hoti hai aur `n` stops par rukti hai. Stop `i` par pehle `a_i` log utarte hain, phir `b_i` log chadhte hain. Kisi bhi pal bus me logon ki sabse badi ginti chhapo.**

```text
Input:  4
        0 6
        3 5
        2 1
        4 0
Output: 8
```

Is sawaal me ek loop me 2 chalti values hain: abhi bus me kitne log hain, aur ab tak dekhi sabse badi ginti. Akele dono aasaan hain. Skill loop ke andar lines ke kram me hai. Log doosron ke chadhne se pehle utarte hain, isliye code ko pehle ghatana aur phir jodna chahiye. Aur sabse badi value har stop ke sirf ek pal par aa sakti hai, isliye check bilkul wahin hona chahiye. Koi line ek step pehle ya baad me rakho, aur jawab badal jaata hai. Trace table wo tool hai jo dikhata hai ki har line kahan baithti hai.

## Samasya samjho

**Input.** Line 1 me `n` hai. Phir `n` lines aati hain, har stop ki ek, har ek me `a_i` aur `b_i`. Starter `n` padhta hai, aur apne loop ke andar har stop ke liye `a` aur `b` padhta hai.

- Kya bus khaali shuru hoti hai? **Haan.** Stop 1 se pehle 0 log hain, isliye stop 1 par koi nahi utar sakta: `a_1` hamesha 0 hai.
- Kya bus me jitne hain usse zyada log utar sakte hain? **Nahi.** Input kabhi aisa nahi kehta. Ginti kabhi 0 se neeche nahi jaati.
- Kya safar ke beech me bus khaali ho sakti hai? **Haan.** Kisi stop par sab utar sakte hain, aur phir naye log chadhte hain.
- Kya aisa ho sakta hai ki koi kabhi na chadhe? **Haan.** Tab bus poore samay khaali hai, aur jawab 0 hai.
- Kitne pal hote hain? Har stop par ginti do baar badalti hai: ek baar jab log utarte hain, aur ek baar jab log chadhte hain. Khaali shuruaat ke saath ye `2n + 1` pal hain.
- Ginti kitni badi ho sakti hai? 10^5 tak stops aur har ek par 10^9 tak chadhne wale log, yaani lagbhag 10^14 tak. Ye 2^31 - 1 se bahut zyada hai, jo lagbhag 2.1 × 10^9 hai.

**Dimaag me rakhne wali ek tasveer.** Ginti ko graph paper par ek line ki tarah banao, har pal ke liye daayein ek chhota step. Har stop par line pehle neeche step leti hai (ya waisi rehti hai), phir upar step leti hai (ya waisi rehti hai). Jawab line ka sabse ooncha point hai. Ooncha point sirf kisi "upar" step ka sira ho sakta hai, kabhi kisi "neeche" step ka tala nahi.

**Output.** 1 poora number: saare palon me sabse badi ginti.

**Process.** `onBoard`, yaani abhi ki ginti, aur `best`, yaani ab tak ki sabse badi ginti, rakho. Har stop par `a_i` ghatao, `b_i` jodo, aur compare karo.

> **Note:** "Kisi bhi pal" me stop ke beech wala pal bhi shaamil hai, logon ke utarne ke baad aur doosron ke chadhne se pehle. Uske liye alag check nahi chahiye, lekin kyun, ye pata hona chahiye: us pal ginti abhi abhi ghati hai, isliye wo kabhi nayi sabse badi value nahi ho sakti.

## Hal tak pahuncho

Chalo pehle sample ko haath se trace karte hain. Har stop ke liye hum likhte hain ki bus kitni ginti ke saath pahunchti hai, logon ke utarne ke baad kitni, aur logon ke chadhne ke baad kitni.

| Stop | Pahunchte waqt | Utre | Utarne ke baad | Chadhe | Chadhne ke baad | best |
|---|---|---|---|---|---|---|
| 1 | 0 | 0 | 0 | 6 | 6 | 6 |
| 2 | 6 | 3 | 3 | 5 | 8 | 8 |
| 3 | 8 | 2 | 6 | 1 | 7 | 8 |
| 4 | 7 | 4 | 3 | 0 | 3 | 8 |

**Udaharan 1:** pehla sample → `8`

Kyun ye example? Ye ek poora safar dikhata hai jiska peak beech me hai. Ginti stop 2 par 8 tak jaati hai aur phir girti hai. Jab `onBoard` 7 aur phir 3 tak girta hai, tab bhi `best` 8 rakhta hai. Ye ye bhi dikhata hai ki bus har stop par wahi ginti lekar pahunchti hai jo pichhla stop chhodta hai: "Pahunchte waqt" column, "Chadhne ke baad" column ko 1 row neeche khiskane jaisa hai.

**Udaharan 2:** `3` / `0 2` / `2 4` / `1 0` → `4`

| Stop | Pahunchte waqt | Utarne ke baad | Chadhne ke baad | best |
|---|---|---|---|---|
| 1 | 0 | 0 | 2 | 2 |
| 2 | 2 | 0 | 4 | 4 |
| 3 | 4 | 3 | 3 | 4 |

Kyun ye example? Ye doosra sample hai, aur dikhata hai ki kram kyun zaroori hai. Stop 2 par dono log utarte hain, bus ek pal ke liye khaali hai, aur phir 4 chadhte hain. Asli peak 4 hai. Agar 2 ko ghatane se pehle 4 jod do, to ek pal ke liye 2 + 4 = 6 log gine jaate hain. Lekin wo 6 kabhi saath me bus me the hi nahi: jab 4 andar chadhe, tab tak 2 platform par utar chuke the.

**Udaharan 3:** `1` / `0 7` → `7`

Kyun ye example? Ye logon wala sabse chhota safar hai. Akela peak aakhri stop ki boarding ke baad hai. Jo loop boarding se pehle `best` check karta hai, wo 7 kabhi nahi dekhta, kyunki koi agla stop nahi jahan check pakad le. Wo 0 chhapta hai.

**Udaharan 4:** `3` / `0 1000000000` / `0 1000000000` / `0 1000000000` → `3000000000`

Kyun ye example? Ye 32-bit `int` ko tod deta hai. Stop 2 ke baad ginti 2000000000 hai, jo abhi bhi fit hoti hai. Stop 3 ke baad ye 3000000000 hai, jo fit nahi hoti. Java me `int` ghoom kar negative number ban jaata hai, isliye `int` wala program 2000000000 ko apna best rakhta hai aur galat jawab chhapta hai. `long long` ya `long` ke saath ginti exact hai.

**Observations.**

- Ginti sirf 2 jagah badalti hai: `a_i` se ghatti hai, phir `b_i` se badhti hai.
- Ghatne se kabhi naya peak nahi banta. Sirf badhne se banta hai. Isliye check karne layak akela pal boarding ke turant baad hai.
- Bus khaali shuru hoti hai, aur ginti kabhi negative nahi hoti. Isliye `best = 0` sahi shuruaat hai: 0 safar ka ek asli pal hai, stop 1 se pehle wala pal.
- Stop `i` ke check ke baad `best` stop `i` tak (usse milakar) ke saare palon ki sabse badi ginti hai. Ye loop ka invariant hai. Ye stop 1 ke baad sach hai, aur har round use sach rakhta hai. Loop khatam hone par ye poore safar ke liye sach hai.
- `onBoard` ko loop se pehle ek baar 0 karna hai. Agar loop ke andar 0 kiya, to bus har stop par apne yatriyon ko "bhool" jaati hai.

**Sirf aakhir me kyun na dekhein?** Safar khatam hone par ginti nikalna aasaan hai, lekin wo jawab nahi hai. Pehle sample me bus 3 logon ke saath khatam hoti hai, jabki peak 8 tha. Peak loop ke beech ki baat hai, isliye loop ko khud use yaad rakhna hai. Yahi `best` ka kaam hai: wo pehle ke round ki ek baat ko aakhir tak le jaata hai.

> **Note:** Running maximum ke liye 2 sawaal poochho. Value kab badh sakti hai? Us line ke turant baad check karo. Maximum kabhi sabse chhota kitna ho sakta hai? `best` wahan se shuru karo. Yahan jawab hain "boarding ke baad" aur "0, khaali bus".

### Brute force

Ek dheema lekin bilkul seedha tareeka chalti ginti rakhta hi nahi. Har stop `k` ke liye wo ginti shuru se nikalta hai: stops 1 se `k - 1` tak chadhe sab log, minus stops 1 se `k` tak utre sab log, stop `k` par utarne ke baad ki ginti hai. Boarding ke baad ki ginti ke liye `b_k` jodo.

```text
READ n and all pairs (a, b)
best ← 0
FOR k FROM 1 TO n:
    gotOn ← b_1 + ... + b_(k-1)
    gotOff ← a_1 + ... + a_k
    afterOff ← gotOn - gotOff
    afterOn ← afterOff + b_k
    best ← max(best, afterOff, afterOn)
PRINT best
```

Ye `2n + 1` me se har pal check karta hai, isliye achhi second opinion hai. Lekin har stop ke liye ye `n` tak numbers dobara jodta hai, to lagbhag `n^2` additions karta hai. `n` = 10^5 ke liye ye 10^10 additions hain, jo bahut dheema hai. Ye sirf chhote tests par tez program check karne ke kaam ka hai.

### Optimal

Ginti chalti rakho, taaki har stop par sirf 2 updates aur 1 comparison lage.

```text
READ n
onBoard ← 0
best ← 0
FOR i FROM 1 TO n:
    READ a, b
    onBoard ← onBoard - a          (people get off)
    onBoard ← onBoard + b          (people get on)
    IF onBoard > best: best ← onBoard
PRINT best
```

**Ek galat mod: pehle chadhana.** Pehle `onBoard = onBoard + b` likhne ka mann karta hai, kyunki jodna hi asli kaam "lagta" hai. Tab check ek aisa pal dekhta hai jo kabhi hua hi nahi, jisme utarne wale aur naye yatri saath me bus me hain. `2` / `0 4` / `4 4` ke liye asli ginti 4 aur phir dobara 4 hai, lekin pehle chadhane se stop 2 par 4 + 4 = 8 gine jaate hain. Jab bhi peak wale stop par log utarte bhi hain, jawab bahut bada aata hai.

**Ek aur galat mod: bahut jaldi check karna.** Kuch log 3 lines ko "`a` ghatao, check karo, `b` jodo" likhte hain. Ye bekaar sa nahi dikhta, kyunki check ab bhi har stop par ek baar chalta hai. Lekin ye utarne ke baad ki ginti check karta hai, jo kabhi naya peak nahi hoti. Stop `i` par boarding ke baad ki ginti sirf stop `i + 1` par check hoti hai, jab kuch log pehle hi utar chuke hote hain. Aur aakhri boarding ke baad ki ginti kabhi check hi nahi hoti. `1` / `0 7` ke liye ye 0 chhapta hai. Trace table galti ko saaf dikhati hai: check "Utarne ke baad" column me hai, lekin peaks "Chadhne ke baad" column me rehte hain.

**Teesra galat mod: `int` ginti.** `b_i` ki values `int` me aa jaati hain, isliye ye safe lagta hai. Lekin ginti ek sum hai, aur sums badhte hain. 10^9 logon wale teen stops hi 2^31 - 1 paar kar dete hain. `onBoard` aur `best` dono ke liye C aur C++ me `long long` aur Java me `long` lo.

> **Note:** Jab loop me kai lines ek hi variable badalti hain, to code likhne se pehle unhe kahaani ke kram me number do. Yahan kahaani hai "utro, chadho, dekho". Code bhi usi kram me padhna chahiye.

## Code likho

Submit karne se pehle ye check karo:

- Kya `onBoard` aur `best` loop se pehle ek baar 0 kiye gaye hain?
- Loop ke andar, kya `b` jodne se pehle `a` ghataya jaata hai?
- Kya check `onBoard > best` boarding ke turant baad, loop ke andar hai?
- Kya `onBoard` aur `best` 64-bit (`long long`, `long`) hain?
- Kya `best` loop ke baad ek baar chhapta hai?
- C me, kya `long long` ke liye format `%lld` hai?

[[code-tabs]]

**Yahan debug print madad karta hai.** Agar tumhara jawab nahi milta, to loop body ke aakhir me ek line jodo jo `i`, `onBoard` aur `best` ko error stream par chhape (C++ me `cerr`, Java me `System.err`). Pehla sample chalao aur lines ko upar wali haath ki table se milao. Jo pehli row alag ho, wo batati hai ki kaunsi line galat jagah hai. Submit se pehle debug line hata do.

JavaScript tab normal `Number` use karta hai. Ginti lagbhag 10^14 se neeche rehti hai, aur `Number` poore numbers ko 2^53 - 1 tak, lagbhag 9 × 10^15 tak, exact rakhta hai, isliye yahan `BigInt` ki zaroorat nahi. Python ke poore numbers kabhi overflow nahi hote. Java tab har value `nextLong` se padhta hai, kyunki `a_i` bus me baithi ginti jitna bada ho sakta hai.

## Jaancho aur seekho

Chalo pehle sample par code ka dry run karte hain.

[[visual:bus-peak-dry-run]]

| i | a | b | utarne ke baad onBoard | chadhne ke baad onBoard | best |
|---|---|---|---|---|---|
| 1 | 0 | 6 | 0 | 6 | 6 |
| 2 | 3 | 5 | 3 | 8 | 8 |
| 3 | 2 | 1 | 6 | 7 | 8 |
| 4 | 4 | 0 | 3 | 3 | 8 |

`best` sirf do baar badalta hai, stops 1 aur 2 par. Uske baad ginti kabhi 8 paar nahi karti, isliye `if` false hai aur `best` waisa hi rehta hai. Program 8 chhapta hai.

**Time complexity (samay) kya hai?** O(n): har stop 2 updates aur 1 comparison karta hai. 10^5 stops ke liye ye turant hai. Brute O(n^2) hai.

**Space complexity kya hai?** Optimal program ke liye O(1): wo sirf 2 chalti values rakhta hai aur har stop ko use karke bhool jaata hai. Brute saare stops rakhta hai, isliye wo O(n) hai.

**Khud kaise test karo.** Brute aur tez program ko kai random chhote safaron par chalao, maan lo 1 se 10 stops aur chhote numbers. Aise safar shaamil karo jahan kisi stop par sab utar jaate hain, jahan koi nahi chadhta, aur jahan peak aakhri stop par hai. Agar 2 programs hamesha maante hain, to kuch bade stops se 64-bit wala hissa test karo.

**Dilchasp observations.**

- Jawab "Chadhne ke baad" column ki sabse badi value aur 0 me se bada bhi hai. Ise maths me ek line me likh sakte ho: `i` par `(b_1 + ... + b_i) - (a_1 + ... + a_i)` ka max, aur 0.
- Agar har `a_i` 0 hai, to koi kabhi nahi utarta, aur jawab bas saare `b_i` ka total hai.
- Agar wahi peak 2 stops par aaye, to `onBoard > best` pehla rakhta hai. `>=` ke saath jawab wahi number hai, lekin agar stop number bhi rakhte, to baad wala stop milta. Ye chunaav tabhi maayne rakhta hai jab sawaal "kahan" poochhe.
- 2 chalti values alag raftaar se kaam karti hain. `onBoard` har stop par badalta hai. `best` sirf tab badalta hai jab naya record bane, jo lambe safar me shayad ek ya do baar hi ho.

**Aam galtiyan.**

- `a` ghatane se pehle `b` jodna.
- `best` ko 2 updates ke beech check karna, ya sirf loop ke baad.
- Loop ke andar `onBoard = 0` karna, jisse har stop par ginti phir se shuru hoti hai.
- `best` ko pehle `b` se shuru karna aur loop me stop 1 chhodna, jo lamba hai aur galat hona aasaan hai.
- Ginti ya `best` ke liye `int` lena.
- `best` ko aakhir me ek baar ki jagah loop ke andar har stop par chhapna.

> **Note:** Agar tumhara jawab bahut bada hai, to aisa pal dhoondho jo kabhi hua hi nahi, jaise utarne se pehle chadhna. Agar bahut chhota hai, to aisa pal dhoondho jo tumne kabhi check nahi kiya, jaise aakhri stop.

**Related problems.** `snail-climb-days` bhi har round ke andar ke kram par tika hai: ghonghaa chadhta hai, phir check, phir fisalna, aur check ko khiskane se jawab badal jaata hai. `running-minimum-print` ek chalti sabse chhoti value rakhta hai aur har round ke baad use chhapta hai, jo is sawaal ka ulta roop hai.

**Interview follow-up.** Bus me zyada se zyada `C` log aa sakte hain. Tum pehla stop kaise bataoge jahan wo limit se upar hai, ya kaise kahoge ki aisa kabhi nahi hota? Wahi loop rakho, aur boarding ke baad `onBoard > C` check karo. Phir poochho: check boarding ke baad hona chahiye ya utarne ke baad? Pakka karne ke liye ek chhota case table me trace karo. Doosra follow-up: peak ka stop number bhi chhapo. `best` ke saath `i` bhi rakho, aur tay karo ki tie me pehla stop rakhna hai ya aakhri.

**Loop ke andar kahaani follow karo: pehle ghatao, phir jodo, phir check karo, aur dono chalti values 64 bits me rakho.**
