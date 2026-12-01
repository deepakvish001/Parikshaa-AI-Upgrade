## Samasya

**Ek cup chai 10 rupaye ki hai. Line me `n` customers me se har ek 10, 20 ya 50 ke 1 note se paise deta hai, aur stall khaali box se shuru hoti hai. Change sirf box me pehle se pade notes se aa sakta hai. Agar change hamesha sabse acche tareeke se chuna jaaye, to jab har customer serve ho to `YES` print karo, warna us pehle customer ka number jo serve nahi ho sakta.**

```
Input:
10
10 10 10 20 20 50 10 20 50 20

Output:
9
```

Pehle 3 customers theek paise dete hain, to box me 3 tens hain. Customers 4 aur 5 20 dete hain aur har ek ko 10 milta hai: 1 ten aur 2 twenties bachte hain. Customer 6 50 deta hai aur 20 + 20 paata hai. Customer 7 ek ten jodta hai, customer 8 use change me waapas leta hai aur ek twenty jodta hai. Customer 9 50 deta hai, par box me 1 ten aur 1 twenty hain, sirf 30 rupaye. Pehle ki koi bhi pasand madad nahi kar sakti thi, to jawab 9 hai.

## Samasya samjho

Turant code par mat koodo. Kahani seedhi hai, par "sabse acche tareeke se" waale shabd asli sawaal chhupaate hain.

Stall line par **kram se** kaam karti hai. Wo kisi customer ko chhod ya baad me serve nahi kar sakti. Har customer ke liye:

- **10 ka note:** koi change nahi. Box me ek 10 judta hai.
- **20 ka note:** 10 waapas dena hai. Wo 10 **10 ka note** hi hona chahiye, kyunki isse chhota kuch nahi. Box se ek 10 jaata hai aur ek 20 aata hai.
- **50 ka note:** 40 waapas dena hai. 3 tareeke hain: **20 + 20**, **20 + 10 + 10**, ya **10 + 10 + 10 + 10**. Shambhu ek chunta hai. 50 ka note khud box me jaata hai, par bekaar hai: change kabhi 40 se zyada nahi hota.

To poore problem me sirf ek pasand hai: **40 kis tareeke se dena hai**. Aur sawaal hai: sabse acchi pasand ke saath, stall line me kitni door tak pahunch sakti hai?

Customers ke beech hume kya yaad rakhna hai? Sirf box me **kitne 10 ke notes** aur **kitne 20 ke notes** hain. Ateet ki aur koi baat maayne nahi rakhti.

Hal ka dhaancha, hal jaanne se pehle:

```
tens = 0, twenties = 0
for each customer: give change (if a 50, decide how) -> if impossible, print the number and stop
print YES
```

> **Note:** "Wo pehla customer print karo jo serve nahi ho sakta" me dhyaan chahiye: iska matlab hai wo pehla jo **pehle ki sabse acchi pasand ke saath bhi** serve nahi ho sakta. Buri pasand pehle fail kar sakti hai. To hume pasand ka sabse accha tareeka dhoondhna hai, koi bhi tareeka nahi.

### Input ke baare me sawaal

- Kitne customers? **1 se 2 · 10^5 tak.**
- Kaunse notes aate hain? **Sirf 10, 20 aur 50.**
- Kya box me shuru me paise hain? **Nahi.** Wo khaali hai.
- Kya pehla customer 50 de sakta hai? **Haan.** Tab koi change nahi hai, aur jawab 1 hai.

### Output ke baare me sawaal

- Jab sab serve hon to kya print karein? **`YES`**, capitals me.
- Aur warna? **Us pehle customer ka 1-based number jo serve nahi ho sakta.** `NO` nahi, 0-based index nahi.
- Kya kai outputs sahi ho sakte hain? **Nahi.** Sabse acchi pasand line me ek tay jagah tak pahunchti hai.

Chhote sawaal, par har ek code me dikhta hai: 1-based number, jaldi rukna, aur ye ki 50 ke notes change me nahi gine jaate.

Ab task pata hai. Chalo hal dhoondhte hain.

## Hal tak pahuncho

Chalo pehle kuch cases haath se nikaalte hain.

**Example 1:** `10 10 10 20 20 50 10 20 50 20` → `9`.

**Kyun ye example?** Ye teeno 3 notes use karta hai, isme ek 50 hai jise 20 + 20 milta hai, aur ye ek aise customer par khatam hota hai jo sach me serve nahi ho sakta kyunki box me 40 rupaye se kam hain. Isme 10 customers bhi hain, box ko upar-neeche jaate dikhane ke liye kaafi.

**Example 2:** `10 10 10 10 20 20 50 20` → `YES`.

**Kyun ye example?** Customer 7 se pehle box me 2 tens aur 2 twenties hain, to 20 + 20 aur 20 + 10 + 10 dono mumkin hain. Unme se sirf 1 customer 8 ko serve hone deta hai. Ye galat pasand todne ke liye bana hai.

**Example 3:** `20 10 10` → `1`.

**Kyun ye example?** Sabse pehle customer ko khaali box se change chahiye. Jawab 1 hai, aur jo program 0-based index print karta hai wo 0 print karta hai.

Chalo Example 2 par index 0 se shuru karte hain aur box ko `(tens, twenties)` ki tarah rakhte hain:

- Customer 1 10 deta hai: `(1, 0)`.
- Customer 2 10 deta hai: `(2, 0)`.
- Customer 3 10 deta hai: `(3, 0)`.
- Customer 4 10 deta hai: `(4, 0)`.
- Customer 5 20 deta hai, 10 paata hai: `(3, 1)`.
- Customer 6 20 deta hai, 10 paata hai: `(2, 2)`.
- Customer 7 50 deta hai. **Pasand!** 20 + 20 se `(2, 0)` milta hai. 20 + 10 + 10 se `(0, 1)`. 4 tens mumkin nahi.
- Customer 8 20 deta hai aur use 10 chahiye. `(2, 0)` se: haan, `(1, 1)`. `(0, 1)` se: nahi.

To customer 7 par pasand sab kuch tay karti hai. 20 + 20 ke saath jawab `YES` hai; 20 + 10 + 10 ke saath 8 hota.

Observations:

- **Box bas 2 counters hai,** tens aur twenties.
- **20 dene wale ko khaas taur par 10 ka note chahiye.** 20 ka note madad nahi kar sakta.
- **50 dene wala dono kinds use kar sakta hai,** 3 combinations me.
- **To tens twenties se zyada kaam ke hain.** Ek ten 20 dene wale ko serve kar sakta hai aur kisi bhi 40 ka hissa ban sakta hai. Ek twenty sirf 40 ka hissa ban sakta hai.
- **40 dene ka har tareeka box se wahi 40 rupaye nikaalta hai.** Tareeke sirf is baat me alag hain ki kaunse notes bachte hain.

### Brute force

Sabse seedha sahi idea: har 50 par teeno 3 tareeke aazmao, aur har shaakha ko follow karke dekho ki wo kitni door jaati hai.

```
served(i, tens, twenties):            // most customers from i onward
    if i == n: return 0
    if note[i] == 10: return 1 + served(i + 1, tens + 1, twenties)
    if note[i] == 20: return tens >= 1 ? 1 + served(i + 1, tens - 1, twenties + 1) : 0
    best = 0
    for each way (20+20, 20+10+10, 10+10+10+10) that the box allows:
        best = max(best, 1 + served(i + 1, the box after that way))
    return best
k = served(0, 0, 0); print YES if k == n, else k + 1
```

Ye sahi hai, kyunki ye sach me pasandon ka har mumkin silsila aazmaata hai. Par `f` customers 50 dene wale hon, to `3^f` tak shaakhayein ho sakti hain. 100 fifties ke saath ye lagbhag 5 · 10^47 hai. Hamara `brute.py` dekhe hue states yaad rakhta hai, jo chhote tests par use tez rakhta hai, par is chapter ka maqsad wo niyam dhoondhna hai jo is saari shaakha-baazi ko bekaar kar de.

Niyam chunne se pehle, chalo lalchaane wale niyam aazmaate hain aur har ek ke liye ek chhota case dhoondhte hain jo use tod de. **Jis greedy ko todne ki koshish nahi ki, us par kabhi bharosa mat karo.**

**Lalchaane wala niyam 1: tens pehle do.** "Chhote notes se chhutkaara pao, bade rakho, box halka rahe." 40 ke liye pehle 4 tens aazmao, phir 20 + 10 + 10, phir 20 + 20. Example 2 par: customer 7 par box `(2, 2)` hai. 4 tens mumkin nahi, to ye 20 + 10 + 10 deta hai, `(0, 1)` chhodta hai. Customer 8 20 deta hai aur koi ten nahi hai. Ye 8 print karta hai. **Lekin ye galat jawab hai!** Jawab `YES` hai. Seekh: **wo note kharch karo jo aage sabse kam kaam ka hai.** Tens lachiile notes hain; unhe pehle kharch karna lachak phenk dena hai.

**Lalchaane wala niyam 2: 40 banane ke sirf 2 tareeke.** Bahut log change ko "ek 20 aur do 10, ya chaar 10" likhte hain aur bhool jaate hain ki **20 + 20 = 40** bhi hai. `10 10 20 20 50` par 50 se pehle box `(0, 2)` hai. 20 + 20 ke bina ye customer 5 par fail hota hai. Uske saath sab serve hote hain. Seekh: **unme se chunne se pehle saare vikalp list karo.** Greedy utna hi accha hai jitna vikalpon ka set jo wo dekhta hai.

**Lalchaane wala niyam 3: sirf rupaye gino.** "Agar box me kam se kam 40 rupaye hain, to main 40 de sakta hoon." `10 10 10 10 50 50` par: 4 tens ke baad box me 40 rupaye hain. Customer 5 50 deta hai aur 4 tens paata hai; ab box me 50 ka 1 note hai, yaani 50 rupaye. Customer 6 50 deta hai, aur "50 rupaye ≥ 40" haan kehta hai. Par 50 ka note change me toda nahi ja sakta, to customer 6 serve nahi ho sakta; jawab 6 hai, `YES` nahi. Seekh: **state notes hai, paisa nahi.** Yahan 50 ke notes bilkul nahi gine jaane chahiye.

> **Note:** Niyam 3 sirf 50 ke notes ki wajah se galat hai. Agar hum sirf **tens aur twenties** ke rupaye ginein, to "kam se kam 40 rupaye" ka sach me matlab hai "40 diya ja sakta hai", jaise hum dekhenge. Jab koi shortcut fail ho, theek se dhoondho ki uska kaunsa hissa galat hai; aksar ek chhota sudhaar use sachchi baat bana deta hai.

**Niyam 4: sabse bade notes pehle.** 40 ke liye: 2 twenties hon to 20 + 20 do; warna 1 twenty aur 2 tens hon to 20 + 10 + 10; warna 4 tens hon to 4 tens; warna fail. Chhote me: `u = min(2, twenties)` twenties aur `4 - 2u` tens use karo. Customer 7 par Example 2: `u = 2`, koi ten nahi chahiye, `(2, 0)`, aur customer 8 serve hota hai. Customer 6 par Example 1: box `(1, 2)`, `u = 2`, `(1, 0)`. Phir customer 7 use `(2, 0)` banata hai, customer 8 use `(1, 1)`. Customer 9: `u = 1`, 2 tens chahiye, 1 hai. 9 par fail. Sahi.

### Optimal

**Algorithm:** `tens` aur `twenties` rakho. 10 ke liye ek ten jodo. 20 ke liye, agar `tens ≥ 1`, to 1 ten bahar aur 1 twenty andar; warna ye customer fail hai. 50 ke liye, `u = min(2, twenties)` aur `need = 4 - 2u` lo; agar `tens ≥ need`, to `u` twenties aur `need` tens hatao; warna ye customer fail hai. Pehli fail ka number print karo, ya `YES`.

**Ye sahi kyun hai? "Greedy stays ahead."** Hamare greedy ko change chunne ke **kisi bhi** doosre tareeke se milao, use doosra tareeka kaho. Same customers serve hone ke baad dono boxes dekho.

**Tathya 1: dono boxes me tens aur twenties ke rupaye same hain.** Tens aur twenties ke rupayon ke liye `M` likho. 10 dene wala `M` me 10 jodta hai. 20 dene wala 20 jodta hai aur 10 waapas leta hai, to `M` 10 badhta hai. 50 dene wala `M` se 40 waapas leta hai, aur 50 ka note `M` ka hissa nahi, to `M` 40 ghat ta hai. Inme se kuch bhi is par nirbhar nahi ki 40 **kaise** banaya gaya. To same customers ke baad, **dono boxes me same `M` hai**.

**Tathya 2: greedy box me kam se kam utne hi tens hain.** Shuru me ye sach hai (dono 0). 10 ya 20 dono boxes ko same tarah badalte hain, to ye sach rehta hai. 50 ke liye 2 cases hain. Agar greedy box me 2 ya zyada twenties hain, to greedy 20 + 20 deta hai aur uske tens nahi badalte, jabki doosra tareeka tens sirf rakh ya kho sakta hai. Agar greedy box me 2 se kam twenties hain, to greedy sab de deta hai, to uske baad uske paas 0 twenties hain: uske saare `M - 40` rupaye tens me hain. Doosre box me wahi `M - 40` rupaye hain (Tathya 1), shayad kuch twenties me, to usme zyada tens nahi ho sakte. Dono tarah greedy peeche nahi hai.

**Tathya 3: jab bhi doosra tareeka kisi customer ko serve kar sake, greedy bhi kar sakta hai.** 10 hamesha theek hai. 20 ko 1 ten chahiye: agar doosre box me 1 hai, to greedy box me kam se kam 1 hai (Tathya 2). 50 ko tens aur twenties se 40 chahiye: doosre box me `M ≥ 40` hai, to greedy box me bhi `M ≥ 40` hai (Tathya 1). Aur **tens aur twenties ka koi bhi box jisme kam se kam 40 rupaye hon, 40 de sakta hai**: 2 twenties hon to wo do; 1 twenty ho to baaki kam se kam 20 rupaye tens me hain, yaani kam se kam 2 tens; koi twenty na ho to kam se kam 4 tens. Yahi theek greedy ki pasandon ka kram hai, to greedy safal hota hai.

Sab jodkar: greedy har us customer ko serve karta hai jise doosra tareeka serve karta hai, aur har ek ke baad boxes tulna laayak rehte hain. To greedy line me **kisi bhi** change chunne ke tareeke jitna door kam se kam pahunchta hai. Uski pehli fail sachcha jawab hai.

> **Note:** Ye "stays ahead" style ka saboot hai. 1 pasand badalne ki jagah, hum ek naap dhoondhte hain (yahan, tens ki sankhya, rupayon ka total barabar rakhte hue) jisme greedy kabhi peeche nahi hota, aur dikhate hain ki aage rehna chalte rehne ke liye kaafi hai. Ise tab use karo jab pasand waqt ke saath ek ke baad ek hoti hain.

Tathya 2 me ek exchange argument bhi chhupa hai. Agar koi best strategy kabhi 2 twenties hote hue 20 + 10 + 10 deti hai, to use 20 + 20 se badlo. Tab box me 2 zyada tens aur 1 kam twenty hai, same rupaye. Best strategy ka har agla kadam ab bhi chalta hai: jab bhi wo wo extra twenty deti, uski jagah 2 tens do. To badla kabhi nuksaan nahi karta, aur use dohraane se koi bhi best strategy greedy ban jaati hai.

Code ki kuch details.

Pehli, **50 ka note kabhi rakha nahi jaata.** Hum sirf tens aur twenties ginte hain. Fifties rakhna nuksaan nahi karta agar tum unhe kabhi use na karo, par unke rupaye ginna theek niyam 3 wala bug hai.

Doosri, **pehli fail par ruko.** Statement kehta hai ki stall bechna band karti hai. Uske baad ka koi customer maayne nahi rakhta, chahe wo theek 10 de.

Teesri, **`i + 1` print karo.** Loops 0 se chalte hain, customers 1 se numbered hain.

**C++: 2 counters aur sabse bade notes pehle.**

```cpp
int tens = 0, twenties = 0;
for (int i = 0; i < n; i++) {
    int note = notes[i];
    bool ok;
    if (note == 10) { tens++; continue; }
    if (note == 20) {
        ok = tens >= 1;
        if (ok) { tens--; twenties++; }
    } else {
        int use20 = min(2, twenties);       // as many twenties as possible
        int need10 = (40 - 20 * use20) / 10;
        ok = tens >= need10;
        if (ok) { twenties -= use20; tens -= need10; }
    }
    if (!ok) { cout << i + 1 << "\n"; return 0; }
}
cout << "YES\n";
```

`use20` 2, 1 ya 0 hai, aur tab `need10` 0, 2 ya 4 hai. Ek formula 40 dene ke teeno 3 tareeke, sahi kram me, sambhaal leta hai.

**Java: wahi counters.**

```java
int tens = 0, twenties = 0;
for (int i = 0; i < n; i++) {
    int note = notes[i];
    boolean ok;
    if (note == 10) { tens++; continue; }
    if (note == 20) {
        ok = tens >= 1;
        if (ok) { tens--; twenties++; }
    } else {
        int use20 = Math.min(2, twenties);  // as many twenties as possible
        int need10 = (40 - 20 * use20) / 10;
        ok = tens >= need10;
        if (ok) { twenties -= use20; tens -= need10; }
    }
    if (!ok) { System.out.println(i + 1); return; }
}
System.out.println("YES");
```

Counts 2 · 10^5 se neeche rehte hain, to `int` kaafi hai. `In` reader 2 · 10^5 notes jaldi sambhaal leta hai.

## Code likho

Agar examples aur saboot saaf hain, to ye hissa chhota hai. Pehle sanity checks:

- Kya theek 2 counters hain, aur 50 ke notes bahar hain?
- Kya 20 ko ek ten chahiye, sirf 10 rupaye nahi?
- Kya 50 pehle 20 + 20, phir 20 + 10 + 10, phir 4 tens aazmaata hai?
- Kya loop pehli fail par rukta hai?
- Kya print hua number 1-based hai?
- Kya sab serve hone par `YES` capitals me print hota hai?

[[code-tabs]]

Saare 5 programs wahi 2 counters rakhte hain aur sabse bade notes pehle se change dete hain. Har kadam O(1) hai, to poori line 1 pass hai.

## Jaancho aur seekho

Chalo code ko Example 1 par chalaate hain aur box dekhte hain.

[[visual:chai-dry-run]]

Box 3 tens tak badhta hai, do 20 use 1 ten aur 2 twenties bana dete hain, aur pehla 50 dono twenties le leta hai. Customer 9 par box me 1 ten aur 1 twenty hain: 30 rupaye, 40 se kam, to change dene ka koi tareeka nahi.

**Time complexity:** O(n), har customer par O(1) kaam ke saath 1 pass. `n = 2 · 10^5` ke liye ye kuch laakh kadam hain, jabki brute force ke liye `3^f` tak shaakhayein.

**Space complexity:** input ke alawa O(1), bas 2 counters.

Dilchasp observations:

- **Sabse kam kaam ka resource pehle kharch karo.** Twenties sirf 40 ka hissa ban sakte hain; tens sab kuch kar sakte hain. To twenties pehle do.
- **Tens aur twenties me rupayon ka total har strategy me same hai.** Strategies sirf mel me alag hain, aur greedy ke paas sabse accha mel hai.
- **"Tens aur twenties me kam se kam 40 rupaye" ka matlab hai 40 diya ja sakta hai.** Isiliye 50 sirf tab fail hota hai jab total bahut kam ho.
- **Chunne se pehle har vikalp list karo.** 20 + 20 bhoolna ek alag problem hai, alag strategy nahi.
- **"Stays ahead" waqt ke saath hone wali pasandon par fit hota hai,** exchange argument ek saath hone wali pasandon par; yahan dono chalte hain.

Humne ise kaise test kiya:

- Brute force ne, har 40 dene ka har tareeka aazma kar, har chhota test jaancha.
- Dohraaya gaya block `10 10 10 10 20 20 50 20` "tens pehle" ko baar-baar todta hai.
- Dohraaya gaya block `10 10 20 20 50` "20 + 20 bhoolna" todta hai.
- Jin tests me pehle ke 50 ke notes box me pade hain, wo "sirf rupaye gino" todte hain.
- Jin tests me customer 1 fail hota hai, ya sirf aakhri customer, wo 0-based index aur galat loop ant pakadte hain.
- 2 · 10^5 customers wale bade tests, kuch poore `YES`, kuch der se fail, speed jaanchte hain.

Aam galtiyan:

- 50 ke liye tens pehle dena.
- 20 + 20 bhool jaana.
- Notes ki jagah rupaye ginna, ya 50 ke notes ko change me ginna.
- 0-based index, ya `NO` print karna.
- Pehli fail ke baad chalte rehna.

Is chapter ke related problems: `most-shows-one-hall` (sorted list par exchange argument, usi "sabse pehle" wale greedy ke swaad ke saath), `tempo-load-most-units` (ek aur "har unit ka best" greedy), aur `cheapest-pairing-of-rates` (2-item badle se saabit greedy).

Interview follow-ups:

- **Agar chai 5 ki hoti aur notes 5, 10 aur 20 hote?** Wahi idea: 15 ka change 10 + 5 ya 5 + 5 + 5 hai, aur 10 pehle jaane chahiye, lachiile 5 bachaate hue.
- **Agar Shambhu box me kuch notes ke saath shuru karta?** 2 counters un numbers se shuru karo; aur kuch nahi badalta.
- **Agar wo serve na ho sakne wale customer ko chhod kar aage badh sakta?** Tab sawaal "kitne serve ho sakte hain" ban jaata hai, aur chhodne ki greedy pasandon ko naya argument chahiye; 10 dene wale ko chhodna kabhi madad nahi karta, to sirf 20 aur 50 chhode jaate.
- **Agar koi bhi notes allowed hote, asli currency ki tarah?** Indian notes ke liye, change banane me sabse bada pehle ab bhi chalta hai, jaise stage S1 ke `fewest-coins-greedy` ne use kiya. Ajeeb note sets ke liye ye fail ho sakta hai, aur tab amounts par DP chahiye (stage S7).
- **Agar diye gaye change ki poori list chahiye?** Har 50 ke liye `use20` aur `need10` record karo; greedy unhe pehle hi tay karta hai.

**Revision card:** 2 counters, tens aur twenties; 10: +1 ten; 20: 1 ten chahiye; 50: `u = min(2, twenties)`, `need = 4 - 2u` tens; fail → `i + 1` print karo; warna `YES`; saboot: har strategy me same rupaye, greedy sabse zyada tens rakhta hai; O(n).

**Jab greedy waqt ke saath ek-ek karke pasand karta hai, to wo resource dhoondho jo zyada lachiila hai, doosra pehle kharch karo, aur dikhakar saabit karo ki greedy kabhi peeche nahi hota.**
