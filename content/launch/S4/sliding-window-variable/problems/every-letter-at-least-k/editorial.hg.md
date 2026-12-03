## Samasya

**`n` chhote letters (motiyon ke rang) ki ek string `s` aur ek number `k` diya hai. Lagaatar letters ke us sabse lambe tukde ki lambai dhoondho jisme jo bhi letter aata hai, wo kam se kam `k` baar aata hai. Agar aisa koi tukda nahi hai, to 0 print karo.**

```
Input:
8 2
aaabbcbb

Output:
5
```

Tukda `aaabb` (moti 1 se 5) me `a` 3 baar aur `b` 2 baar hai, to dono rang `k = 2` tak pahunchte hain. Isse lamba har tukda moti 6 wala `c` rakhta hai, aur `c` poori string me sirf ek baar aata hai, to uske saath koi tukda accha nahi ho sakta. Moti 7 aur 8 par tukda `bb` bhi accha hai, par chhota hai.

Socho ki mele ke ek stall par moti bechne wale ki string hai. Wo grahak ke liye string se ek tukda kaatna chahta hai. Grahak nakhrewala hai: "Mere tukde me agar koi rang hai, to uske kam se kam `k` moti chahiye. Kisi rang ka akela ek moti mujhe galti jaisa lagta hai." Hume aisa sabse lamba tukda chahiye.

## Samasya samjho

Chalo seedhe code par nahi koodte. Ye problem apne chapter ke aakhir me ek wajah se hai. Ye "longest window" wala sawaal hai, par lesson ka seedha window template isme galat jawab deta hai, aur iska ilaaj ek naya aur bahut kaam ka idea hai. To hum padhne par, galat modon par aur proof par sach me waqt lagayenge. Pehle pakka karte hain ki hum shart bilkul sahi padh rahe hain.

- **Tukda lagaatar moti hai.** Moti 2 se 6 ek tukda banate hain. Akele moti 2 aur 6 nahi banate.
- **Tukde me kam se kam 1 moti hota hai.** Khaali tukda kabhi nahi ginta.
- **"Jo letter aata hai" sabse zaroori hissa hai.** Jo letter tukde me nahi hai use `k` baar aane ki zaroorat nahi hai. Wo bilkul maayne nahi rakhta. To `k = 2` ke saath `aaabb` accha hai, chahe `c` se `z` gaayab hon.
- **"Kam se kam `k`" me theek `k` bhi shaamil hai.** Sample 1 me `aaabb` me `b` theek 2 baar hai, aur wo theek hai.
- **Jawab ek lambai hai.** 1 aur `n` ke beech, ya 0 jab koi tukda accha nahi.

> **Note:** Interview me sabse pehle shart ko ek chhote example ke saath dobara bolo: "to `k = 2` ke liye `aab` accha nahi kyunki `b` ek baar hai, par `aa` accha hai, hai na?" Phrase "every character appears at least k times" ko galat padhna aasaan hai. Kuch log sunte hain "koi character `k` baar aata hai". Kuch sunte hain "alphabet ka har letter `k` baar aata hai". Har galat padhaai ek alag problem hai, aur tum galat problem ka pakka jawab de doge. 20 second ki jaanch 20 minute bachati hai.

Chalo statement ko uske hisson me todte hain, jaise hum hamesha karte hain.

- **"`n` chhote letters … ki ek string `s`"**: input me 1 string aur 2 numbers hain. Letters sirf `a` se `z` hain.
- **"Lagaatar letters ke … tukde"**: hum substrings dekhte hain, subsequences nahi. Order aur padosi maayne rakhte hain.
- **"jo bhi letter aata hai, wo kam se kam `k` baar aata hai"**: ye letters ki ginti par shart hai, jo tukde ke andar ki hai, poori string ki nahi. Yahi jaal hai. Poori string ki ginti tukde ki ginti nahi hoti.
- **"sabse lambe"**: hume sabse badi lambai chahiye, to hum tukdon me dhoondhte hain aur sabse accha rakhte hain.
- **"Agar aisa koi tukda nahi hai, to 0 print karo"**: 0 ek asli jawab hai, aur hamara code `best = 0` se shuru hona chahiye.

Hal ka dhaancha, hal jaane se pehle:

```
read n, k and s -> find the longest piece where every present letter has count >= k -> print its length or 0
```

Code me hume jo function chahiye uska signature ye hai:

```
function longestGoodPiece(s, k) { return length }
```

Algorithm abhi pata nahi hai. Par input, output aur algorithm ko kya karna hai ye pata hai: tukdon ko dekho aur ginti ki shart test karo.

### Input ke sawaal

- String kitni lambi hai? **1 se 10^5 tak.** To O(n^2) ends ke lagbhag 5 · 10^9 pairs hai, jo bahut slow hai. Hume lagbhag O(n) guna ek chhota factor chahiye.
- Kaunse characters? **Sirf `a` se `z`, 26 letters.** Ye chhota alphabet poore hal ki chaabi hai, to ise yaad rakho.
- Kya string khaali ho sakti hai? **Nahi.** `n` kam se kam 1 hai.
- `k` kitna bada hai? **1 se 10^5 tak.** Ye `n` se bada ho sakta hai. Tab koi tukda accha nahi ho sakta aur jawab 0 hai.
- Agar `k = 1`? Jo letter aata hai wo definition se kam se kam ek baar aata hai, to poori string acchi hai. Jawab `n` hai.
- Agar string 1 hi letter dohraaya hua ho? **To jawab `n` hai agar `n ≥ k`, warna 0.** `zzzz` ke saath `k = 5` ka jawab 0 hai, aur `k = 4` ka 4.
- Kya string sorted hai, ya duplicates hain? **Dono ka vaada nahi hai.** Duplicates hi poora point hain, aur order hi tukde ko define karta hai. To hum ise sort nahi kar sakte.
- Kya spaces ya capital letters hain? **Nahi.** Word chhote letters ka 1 token hai.

### Output ke sawaal

- Kya print hota hai? **1 integer: lambai,** 1 aur `n` ke beech, ya 0.
- Kya hum tukda khud print karte hain? **Nahi,** sirf uski lambai. Agar 2 tukde barabar hon, to lambai waise bhi same hai.
- Kya `k ≤ n` hone par bhi jawab 0 ho sakta hai? **Haan.** Sample 2 me, `abcab` `k = 2` ke saath, har tukde me koi letter sirf ek baar hai.
- Kya hamesha jawab hota hai? **Nahi.** 0 ka matlab "koi accha tukda nahi". Use asli lambai se mila nahi sakte, kyunki asli lambai kam se kam 1 hoti hai.
- Bahut se tukde acche hon to kaunsa jawab? **Sabse lamba.** Baaki sab chhote hain.

Jawab zyada se zyada `10^5` hai, to har jagah `int` kaafi hai. Ye problem idea ke baare me hai, overflow ke baare me nahi.

> **Note:** Ye sawaal chhote lagte hain, par har jawab hal ko badal deta hai. Agar `k` 0 ho sakta, to khaali shart har tukde ko accha bana deti. Agar alphabet bina hadd ke hota, to hum har letter ke liye 1 pass nahi jhel sakte, aur jo plan hum banane wale hain wo bahut slow hota. Agar chhote ke saath capital letters bhi hote, to 26 ki jagah 52 passes hote, aur idea phir bhi chalta. Puchho, aur jawab likh lo.

Ab task pata hai. Chalo hal dhoondhte hain.
## Hal tak pahuncho

Chalo pehle kuch inputs haath se hal karte hain. Inhe hum aage aane wale har idea ko test karne me use karenge. Har example ek alag cheez dikhane ke liye chuna gaya hai.

**Udaharan 1:** Sample 1, `s = aaabbcbb`, `k = 2` → `5`.

**Kyun ye example?** Isme beech me ek akela letter, `c`, hai, jo string ko baant deta hai. Sabse accha tukda uske left me hai. Isme 1 rang ka accha tukda (`aaa`) aur 2 rangon ka usse lamba accha tukda (`aaabb`) bhi hai, to jawab ek baar me 1 letter dekh kar nahi milta.

**Udaharan 2:** Sample 2, `s = abcab`, `k = 2` → `0`.

**Kyun ye example?** `a` aur `b` me se har ek poori string me do baar aata hai, par 2 copies hamesha akele `c` ke dono taraf hain. Har tukda bura hai. Ye check karta hai ki hum 0 print karein, aur dikhata hai ki poori string me letter ki ginti kaafi nahi hai. Maayne wo ginti rakhti hai jo tukde ke andar hai.

**Udaharan 3:** Sample 3, `s = xyzzyxxw`, `k = 2` → `7`.

**Kyun ye example?** 3 rang, aapas me mile hue, har ek kam se kam do baar, aur bilkul aakhir me 1 akela letter. Jawab lagbhag poori string hai. Ye dikhata hai ki accha tukda bahut se rangon ka ho sakta hai, sirf 1 ya 2 ka nahi.

**Udaharan 4:** `s = aabb`, `k = 2` → `4`.

**Kyun ye example?** Ye chhota hai, poori string acchi hai, phir bhi pehla moti akela bura hai, pehle 3 moti `aab` bure hain, aur sirf chauthe moti ke baad tukda phir accha banta hai. Yahi input dikhata hai ki "accha" monotone nahi hai.

**Udaharan 5:** `s = aaabc`, `k = 2` → `3`.

**Kyun ye example?** Sabse aam letter, `a`, aaraam se `k` tak pahunchta hai, par `b` aur `c` ek ek baar hi aate hain. Jo check sirf sabse aam letter dekhta hai wo `aaabc` ko accha kehta hai aur 5 print karta hai. Sahi jawab `aaa` hai, lambai 3.

**Udaharan 6 (tricky):** `s = aabcabb`, `k = 2` → `2`.

**Kyun ye example?** Ye sabse zaalim hai. Poori string ginti karo: `a` 3 hai, `b` 3 hai, `c` 1 hai. Sirf `c` 2 se neeche hai, to tum soch sakte ho ki `c` hi akeli deewar hai, aur uske dono taraf ke tukde `aab` aur `abb` theek hain. Wo theek nahi hain. `aab` me `b` ek baar hai. `abb` me `a` ek baar hai. Sabse accha tukda sirf `aa` ya `bb` hai, lambai 2. Ek letter poori string me deewar na ho, phir bhi ek hisse ke andar deewar ban sakta hai.

Reference in saare 6 inputs par ye jawab print karta hai, aur brute force bhi wahi.

In sab me se kaunsa dimaag me rakhein? Udaharan 1 sabse accha hai. Isme ek deewar (`c`) hai, 1 rang ka accha tukda hai, 2 rangon ka usse accha tukda hai, aur jawab na 0 hai na poori string. Ye itna chhota hai ki dimaag me rakh sakte hain: 8 moti. Isi ko hum main example banayenge. Baaki har idea ke test cases honge.

Haath se run se pehle, Udaharan 3 ko moti dar moti rakhte hain:

| moti | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 |
|---|---|---|---|---|---|---|---|---|
| rang | x | y | z | z | y | x | x | w |

`x` 3 baar hai, `y` 2 baar, `z` 2 baar aur `w` ek baar. Kyunki `w` poori string me sirf ek baar hai, koi accha tukda moti 8 ko nahi rakh sakta. Moti 1 se 7 me `x` ki saari 3 copies aur `y` aur `z` dono ki copies hain, to wo tukda accha hai, aur moti 8 ke bina isse lamba kuch nahi ho sakta. Yahan poori string ki ek chhoti ginti se hi jawab mil jaata hai. Udaharan 2 aur Udaharan 6 me nahi milta. Poori string ki ginti batati hai ki kaunse letters deewar hain, par ye nahi ki kaunse tukde acche hain.

Chalo moti 1 se shuru karke Udaharan 1 haath se hal karte hain. Hum tukda moti 1 se badhate hain aur har baar ginti likhte hain:

- `a`: `a` ek baar. Bura (`a < 2`).
- `aa`: `a` do baar. Accha, lambai 2.
- `aaa`: `a` 3 baar. Accha, lambai 3.
- `aaab`: `a` 3, `b` 1. Bura.
- `aaabb`: `a` 3, `b` 2. Accha, lambai 5.
- `aaabbc`: `c` 1. Bura. Aur `c` phir kabhi nahi aata, to moti 1 se shuru har lamba tukda bhi bura hai.

Moti 2, 3, 4 ya 5 se shuru karne par isi ke chhote roop milte hain, aur moti 7 se `bb` milta hai, lambai 2. Moti 6 se shuru karne ka matlab `c` andar hai, jo hamesha bura hai. To jawab 5 hai.

Dekho moti 1 se tukda badhne par acchapan kaise badla: **bura, accha, accha, bura, accha, bura.** Ye idhar-udhar palat-ta hai. Is vaakya ko yaad rakho. Ye problem ka dil hai.

Observations:

- **Ek moti jodne se accha tukda bura ho sakta hai.** Ek naya letter ginti 1 ke saath aata hai, jo `k` se neeche hai (`aaa` → `aaab`).
- **Ek moti jodne se bura tukda accha bhi ho sakta hai.** Jo letter `k` se neeche tha wo `k` tak pahunch jaata hai (`aaab` → `aaabb`).
- **Jo letter kisi range me `k` se kam baar aata hai wo us range ke kisi acche tukde ke andar kabhi nahi ho sakta.** Jaise Udaharan 1 me `c`. Aisa letter ek deewar hai jo range ko hisson me kaat deti hai.
- **Sirf 26 letters hain,** to acche tukde me 1 se 26 alag letters hote hain.
- **Acche tukde me kam se kam `k` moti hote hain.** Usme jo bhi letter hai wo `k` baar aata hai, to `k` se chhota tukda kabhi accha nahi ho sakta. Agar `k > n`, to jawab turant 0 hai.
- **Do aasaan hadein.** Agar `k = 1`, to jawab `n` hai. Agar koi letter lagaatar kam se kam `k` baar aaye, to jawab kam se kam `k` hai.
- **Tukde ginne laayak hain.** Kul `n · (n + 1) / 2` tukde hain. Udaharan 1 (`n = 8`) ke liye ye 36 hai. `n = 10^5` ke liye lagbhag 5 · 10^9.

Ab socho ki observations kaunse tools ki taraf ishara karte hain. Complexity ke dibbe jo hum dimaag me rakhna pasand karte hain:

- **O(n log n)** ka matlab sorting ya heap hota. Sorting motiyon ka order bigaad deti hai, aur order hi tukde ko define karta hai, to sorting out hai.
- **O(n)** ka matlab 1 pass aur ek counter. Ye hamara target hai, shayad ek chhote factor jaise 26 ke saath.
- **O(log n)** ka matlab binary search hota. Hume jawab ki lambai par binary search karna padta, aur uske liye "agar lambai `L` chalti hai to `L - 1` chalti hai" ya ulta chahiye. Hum dekhenge ki ye galat hai.
- **O(n^2)** saare tukdon par brute force hai. Bahut slow.

> **Note:** Abhi mat tay karo ki kaunsa observation kaam aayega. Sab ikatthe karo. Inme se ek (chhota alphabet) poora hal nikalega, aur shuru me wo boring detail jaisa lagta hai. Interview me zor se kehna "alphabet me sirf 26 letters hain, kya main ye use kar sakta hoon?" aksar wo pal hota hai jab interviewer muskurata hai.

### Ek galat mod: 1 window, bura ho to shrink

"Sabse lamba window jisme koi shart ho" ke liye lesson ka template ye hai:

```
l = 0
for r = 0 .. n - 1:
    add s[r]
    while the window [l, r] is bad:
        remove s[l]; l++
    best = max(best, r - l + 1)
```

Yahan ise try karna swabhavik hai. Chalo ise Udaharan 4, `aabb`, `k = 2` par chalate hain. `r = 0` par window `a` hai, `a` ek baar: bura. To loop `a` hata deta hai, aur window khaali ho jaati hai. `r = 1` par window akela doosra `a` hai: phir bura, hata diya. Har `b` ke saath yahi hota hai. Window kabhi accha nahi hota, aur template **0 print karta hai. Par ye galat jawab hai!** Poori string `aabb` acchi hai, aur jawab 4 hai.

Template ne pehla `a` isliye phenk diya kyunki window `a` bura tha. Par `a` problem nahi tha. Use bas saathi chahiye tha. Ek aur `a` use theek kar deta.

Ye dikhne se bhi bura hai. Har `k ≥ 2` ke liye 1 moti ka window hamesha bura hota hai, kyunki uska akela letter ek baar hai. To loop window ko hamesha khaali tak shrink kar deta hai. Ye template `k ≥ 2` wale har input par 0 print karta hai. Ise Samples 1, 2 aur 3 par chalao (jawab 5, 0 aur 7): ye 0, 0 aur 0 print karta hai. Ye Sample 2 par sirf kismat se sahi hai. Ye sirf wahi tests paas karta hai jinme `k = 1` ho ya jawab 0 ho.

**Seekh: shrinking window tabhi sahi hai jab shart monotone ho.** Yahan monotone ka kya matlab hai? "Longest" window ke liye hume chahiye: agar window accha hai, to uske andar har chhota window bhi accha hai. Ya, template jis tarah ise use karta hai: agar window bura hai, to use left ya right badhane se wo theek nahi hota, to left end phenkna safe hai. Yahan bura window **badhne** par accha ban sakta hai, to shrink karne se jawab nasht ho sakta hai. "Shart toote to shrink karo" jaisa koi ek niyam nahi hai, kyunki shart dono taraf se theek ho sakti hai.

### Doosra galat mod: sirf sabse aam letter dekho

Ek lubhaawna shortcut: "tukda accha hai jab uska sabse aam letter `k` tak pahunche". Ise track karna aasaan hai, aur ye `aaaa` par sahi hai. Ise Udaharan 5, `aaabc`, `k = 2` par chalao: poori string ka sabse aam letter `a` hai, 3 baar, to ye kehta hai ki poori string acchi hai, aur **5 print karta hai. Par ye galat jawab hai!** `b` aur `c` ek ek baar hain. Jawab `aaa` hai, lambai 3.

Ye idea us behtar tareeke ke andar daalo jo hum neeche banate hain, to ye un galat solutions me se ek ban jaata hai jinhe hamare tests pakadne chahiye. 3 samples par ye 8, 5 aur 8 print karta hai, jabki asli jawab 5, 0 aur 7 hain. Ye har ek ke liye kehta hai ki poori string acchi hai, kyunki har ek me sabse aam letter 2 tak pahunchta hai.

**Seekh: shart tukde ke har letter ke baare me hai, aur sabse zyada rare letters ke baare me.** Acchapan wahi letters tay karte hain jo sabse neeche hain, sabse kam ginti ke saath. Koi bhi check jo window ko 1 bade number me summarise karta hai unhe chook jaata hai. Hume har pal pata hona chahiye ki window ke kitne letters `k` se neeche hain.

### Teesra galat mod: wahan kaato jo poori string me rare hain

Ye ek smart idea hai, aur bahut lubhaawna. Humne paaya ki jis letter ki `k` se kam copies hain wo kabhi accha tukde me nahi ho sakta. To poori string me har letter ek baar ginlo, jinka total `k` se kam hai unhe deewar maan lo, string ko deewaron par kaato, aur sabse lamba hissa lo. Ye O(n) hai, simple hai, aur Sample 1 par sahi hai: `c` deewar hai, hisse `aaabb` (5) aur `bb` (2) hain, aur jawab 5 hai.

Ab ise Udaharan 6, `aabcabb`, `k = 2` par chalao. Sirf deewar `c` hai. Hisse `aab` aur `abb` hain, dono lambai 3 ke. Idea **3 print karta hai. Par ye galat jawab hai!** Asli jawab 2 hai. `aab` me letter `b` ek baar hai, aur `abb` me letter `a` ek baar hai. Udaharan 2, `abcab`, par ye 2 print karta hai aur asli jawab 0 hai.

Idea lagbhag sahi hai. Ye isliye galat hai kyunki ye poori string ki ginti ek hi baar dekhta hai. Kaatne ke baad har hisse ke andar ginti kam ho jaati hai, aur naye letters deewar ban jaate hain. Ilaaj hai **dohraana**: har hisse ke andar phir ginti karo, phir kaato. Yahi divide and conquer hal hai, jo hum is section ke aakhir me dekhenge. Wo sahi hai. Galat version wo hai jo 1 round ke baad ruk jaata hai.

**Seekh: deewar us range par depend karti hai jise tum dekh rahe ho. Jab range chhoti hoti hai, ginti kam hoti hai, aur nayi deewarein aati hain. Bade range ki ginti se kabhi chhote range ko mat parkho.**

### Chautha galat mod: lambai par binary search

Bahut se longest-kuch problems jawab par binary search se hal hote hain: "agar lambai `L` ka accha tukda hai, to lambai `L - 1` ka bhi hai", to beech ki lambai test karo. Kya ye yahan sach hai? Nahi. `aabb` me `k = 2` ke saath, lambai 4 ka accha tukda hai, par lambai 3 ka koi nahi (`aab` aur `abb` bure hain). Binary search lambai 0 se 4 se shuru karta hai, beech ki lambai 2 test karta hai (`aa` accha hai), upar jaata hai, lambai 3 test karta hai (kuch accha nahi), neeche aata hai, aur **2 print karta hai. Par ye galat jawab hai!** Asli jawab 4 hai.

**Seekh: binary search ko lambai me monotone yes/no chahiye, aur "lambai `L` ka accha tukda maujood hai" monotone nahi hai.** Dhyan do ki ye wahi non-monotone sach hai, bas doosri taraf se dekha hua.

### Brute force

Sabse saada sahi idea: har tukda try karo. Ek tay start `l` ke liye `r` ko `l` se badhao, 26 counts rakho, aur har naye moti ke baad saare 26 letters check karo. Har count 0 ya kam se kam `k` hona chahiye.

```
best = 0
for l = 0 .. n - 1:
    cnt[0..25] = 0
    for r = l .. n - 1:
        cnt[s[r]]++
        if every cnt[c] is 0 or >= k:
            best = max(best, r - l + 1)
print best
```

Ye saaf taur par sahi hai: har tukda bilkul waise check hota hai jaise statement kehta hai. Udaharan 1 ke liye ye 36 tukde dekhta hai aur 5 paata hai.

Ye kitna slow hai? `n = 10^5` ke liye lagbhag `n^2 / 2 = 5 · 10^9` tukde hain, aur har check zyada se zyada 26 letters dekhta hai: worst case me lagbhag `1.3 · 10^11` steps. Is brute force ka C++ version 30000 letters ki random string par `k = 1` ke saath lagbhag 5.6 second leta hai, aur `n = 10^5` par lagbhag 58 second. Limit lagbhag 1 second hai, to ye fail hota hai.

Kya check O(1) ho sakta hai? Haan. `0 < cnt < k` wale letters ka ek counter `bad` rakho, aur jab 1 ginti badle to use update karo. Isse 26 ka factor hat jaata hai, par `5 · 10^9` tukde phir bhi 1 second ke liye bahut hain. Asli barbaadi check nahi hai. Wo hai ends ke saare pairs try karna. Window sirf O(n) pairs try karta, bas shart monotone hoti. To sawaal ye ban jaata hai: **shart ko monotone kaise banayein?**

### Optimal

Ye wo idea hai jo is problem ko chalata hai. **Alag letters ki ginti ko fix karo.**

Maan lo `t` 1 se 26 ke beech ek number hai. Ek chhota sawaal puchho: "**theek** `t` alag letters wala sabse lamba accha tukda kaunsa hai?" Poore problem ka jawab `t = 1, 2, ..., 26` par sabse accha jawab hai. Hum 1 bade sawaal ki jagah 26 chhote sawaal ka daam dete hain.

`t` fix karne se kya fayda? Kyunki shart "window me **zyada se zyada** `t` alag letters hain" monotone hai. Agar window me zyada se zyada `t` letters hain, to uske andar har window me bhi zyada se zyada `t` letters hain, kyunki moti hatane se letters sirf ghat sakte hain, badh nahi sakte. Aur agar window me `t` se zyada letters hain, to uske charon taraf ke har window me bhi `t` se zyada hain. Longest-window template theek isi tarah ki shart sambhalta hai. To ek tay `t` ke liye:

```
for r = 0 .. n - 1:
    add s[r]
    while the window has more than t different letters:
        remove s[l]; l++
    // now [l, r] is the LONGEST window ending at r with at most t letters
    if the window has exactly t letters and all t have count >= k:
        best = max(best, r - l + 1)
```

Window ab "kya ye tukda accha hai?" se shrink hone ka faisla nahi karta. Wo sirf monotone wajah se shrink hota hai, bahut zyada letters. Acchapan baad me check hota hai, un windows par filter ki tarah jo template banata hai.

Ek chinta par ruko. Template har `r` ke liye 1 window dekhta hai. Ek accha tukda chhota ho sakta hai aur us window se baad me shuru ho sakta hai. Kya hum use kho rahe hain? Iska jawab dene ke liye hume 2 chhote facts aur 1 asli proof chahiye. Ye problem ka dil hai, to dheere chalte hain.

**Fact 1: window sach me `r` par khatam hone wala sabse lamba window hai jisme zyada se zyada `t` letters hain.** `lo(r)` ko wo sabse chhota start maano jisme `s[lo(r)..r]` me zyada se zyada `t` letters hain. Do baatein sach hain.

- `r` badhne par `lo(r)` kabhi left nahi jaata. Window `s[lo(r + 1) .. r + 1]` lo jisme zyada se zyada `t` letters hain. Uska aakhri moti hata do: `s[lo(r + 1) .. r]` uske andar hai, to usme bhi zyada se zyada `t` letters hain. To `lo(r) ≤ lo(r + 1)`.
- `while` loop pehle `l` par rukta hai jahan letters ki ginti `t` ya kam hai. Hum `l` ko sirf right chalate hain, aur asli `lo(r)` kabhi hamare paas ke `l` ke left me nahi hota, to hum theek `lo(r)` par rukte hain. `l` ko ek ek step chalane par hum ise laangh nahi sakte, kyunki purane `l` aur `lo(r)` ke beech har start `t` se zyada letters wala window deta hai, to loop chalta rehta hai.

Chhote me: 2 pointers standard 2 pointers hain, aur template is monotone shart ke liye sahi hai.

**Fact 2: hum kabhi bura tukda note nahi karte.** Hum sirf tab note karte hain jab `uniq == t` aur `good == t`. Hum thodi der me dekhenge ki iska matlab hai "har maujood letter `k` tak pahunch gaya hai", jo statement ki shart hai. To `best` hamesha kisi accha tukde ki lambai hai, asli jawab se kabhi zyada nahi.

**Mukhya proof: hum sabse accha tukda chookte nahi.** Sabse accha tukda `P = s[L..R]` lo, aur uske alag letters ki ginti `t*` maano. Pass `t = t*` ko dekho, us pal par jab `r = R`.

- Window `[l, R]` `R` par khatam hone wala sabse lamba window hai jisme zyada se zyada `t*` letters hain (Fact 1).
- `P` bhi `R` par khatam hota hai aur usme theek `t*` letters hain, to `P` ek candidate hai. Sabse lamba window kam se kam `P` jitna lamba hai, to `l ≤ L`. Window `P` ko **rakhta hai**.
- Window `P` ke saare `t*` letters rakhta hai, aur usme zyada se zyada `t*` letters hain. To usme theek `P` ke letters hain, aur koi nahi.
- In letters me se har ek window me kam se kam utni baar aata hai jitni baar `P` me, kyunki window `P` ko rakhta hai. `P` me har ek kam se kam `k` baar aata hai. To window me bhi har ek kam se kam `k` baar aata hai.

To window accha hai, theek `t*` letters ke saath, aur check uski lambai note karta hai, jo kam se kam `|P|` hai. Kyunki `P` sabse accha tha, lambai theek `|P|` hai. (Window lamba nahi ho sakta, warna wo `P` se behtar accha tukda hota.) To pass `t*` sabse achhi lambai note karta hai, aur saare passes milke sabse achhi lambai se bada kuch note nahi karte (Fact 2). Jawab sahi hai.

Dekho us argument me kya hua. Pass `t*` me window `P` se **lamba** ho sakta hai, par wo bas unhi letters ki aur copies jod sakta hai, aur isse wo accha hi rehta hai. Yahi asli wajah hai ki letters ki ginti fix karna kaam karta hai: **letters ka set pin hone par, lamba kabhi bura nahi.**

Chalo ise ek example par dekhte hain jahan window us tukde se lamba hai jisse hamne shuru kiya. `s = aaabbbabc` aur `k = 3` lo. Jawab 8 hai, tukda `aaabbbab`, jisme `a` 4 baar aur `b` 4 baar hai. Chhota tukda `aaabbb` (6 moti) bhi accha hai. Pass `t = 2` chalao:

| r | moti | window | uniq | good | accha tukda? |
|---|---|---|---|---|---|
| 0 | a | a | 1 | 0 | nahi |
| 1 | a | aa | 1 | 0 | nahi |
| 2 | a | aaa | 1 | 1 | nahi (uniq 2 nahi hai) |
| 3 | b | aaab | 2 | 1 | nahi |
| 4 | b | aaabb | 2 | 1 | nahi |
| 5 | b | aaabbb | 2 | 2 | haan, 6 |
| 6 | a | aaabbba | 2 | 2 | haan, 7 |
| 7 | b | aaabbbab | 2 | 2 | haan, 8 |
| 8 | c | bc | 2 | 0 | nahi |

`r = 5` par window 6 moti wala tukda hai. `r = 6` aur `r = 7` par ye sirf unhi 2 letters ke moti paata hai, to accha rehta hai aur 8 tak badhta hai. `r = 8` par akela `c` aata hai, teesra letter, aur window left se tab tak shrink hota hai jab tak sirf 2 letters na bachein: moti 8 ka `b` aur `c`. Pass ne 8 paa liya. Reference is input par 8 print karta hai.

**Check ko O(1) rakhna.** Hum window ke liye 3 cheezein rakhte hain:

- `cnt[c]`: window me letter `c` ke motiyon ki ginti.
- `uniq`: un letters ki ginti jinka `cnt ≥ 1` hai, yaani window ke alag letters.
- `good`: un letters ki ginti jinka `cnt ≥ k` hai.

Jab letter `x` ka moti andar aata hai:

```
cnt[x]++
if cnt[x] == 1: uniq++     // a new letter in the window
if cnt[x] == k: good++     // x just reached k
```

Jab letter `y` ka moti bahar jaata hai:

```
if cnt[y] == k: good--     // y is about to drop below k
cnt[y]--
if cnt[y] == 0: uniq--     // y is gone from the window
```

**Ye updates counters ko sach kyun rakhte hain.** Hum ise moves ki ginti par induction se prove kar sakte hain. Shuru me saare counts 0 hain, to `uniq = 0` aur `good = 0`, aur dono sach hain. Ab maan lo ek move se pehle dono sach hain.

- `x` ka moti andar aata hai, aur `cnt[x]` `c` se `c + 1` ho jaata hai. Maujood letters ki ginti tabhi badalti hai jab `x` pehle gaayab tha, yaani `c = 0`, jo badhane ke baad test `cnt[x] == 1` hai. `≥ k` ginti wale letters ki ginti tabhi badalti hai jab theek `c + 1 = k`, kyunki `c + 1 < k` ke liye letter pehle bhi `k` se neeche tha aur ab bhi hai, aur `c + 1 > k` ke liye pehle bhi `k` ya upar tha aur ab bhi hai. Wahi badhane ke baad test `cnt[x] == k` hai.
- `y` ka moti bahar jaata hai, aur `cnt[y]` `c` se `c - 1` ho jaata hai. Letter window se tabhi jaata hai jab `c = 1`, jo ghatane ke baad test `cnt[y] == 0` hai. Letter `k` se neeche tabhi girta hai jab theek `c = k`, jo ghatane se **pehle** test `cnt[y] == k` hai.

To har move ke baad counters phir sach hain. Induction se wo har step par sach hain. Jaate waqt ke case me order dekho: hum `cnt[y] == k` ko ghatane se pehle compare karte hain. Aur jab `k = 1`, andar aane wala moti `uniq` aur `good` dono badhata hai, aur bahar jaane wala dono ghatata hai. Ye sahi hai: `k = 1` ke saath har maujood letter theek hai.

**Test ka matlab.** Window accha hai jab har maujood letter ki ginti `≥ k` ho. Counters me: `good == uniq`, kyunki `≥ k` ginti wale letters maujood letters me se kuch hain, aur hume saare chahiye. `while` loop ke baad `uniq ≤ t`, aur hamesha `good ≤ uniq`. To neeche ke 3 tests hamare passes ke liye same test hain:

- `uniq == t && good == t` (hamare code wala, saaf batata hai ki kaunsa pass kya dhoondhta hai),
- akela `good == t` (ye `uniq == t` ko majboor karta hai, kyunki `t ≥ uniq ≥ good`),
- `uniq == good` (ye bhi theek hai: ye `t` se kam letters wala window note kar sakta hai, par wo bhi accha tukda hai, aur chhota pass use bhi note karta hai).

Ye 3 roop 5000 random chhoti strings par agree karte hain. Hum `uniq == t && good == t` likhte hain kyunki ye saaf kehta hai ki kaunsa pass kaunse tukde dhoondhne ke liye hai. Jo bhi chuno, `most frequent letter ≥ k` use mat karo, jo hamara doosra galat mod tha.

Chalo Udaharan 1, `s = aaabbcbb`, `k = 2` chalate hain. String me 3 alag letters hain, to hume sirf `t = 1, 2, 3` chahiye. Jis pass ka `t` poori string ke letters ki ginti se bada ho, usme kabhi `uniq == t` nahi ho sakta.

**Pass `t = 1`:** window sirf 1 letter rakhta hai.

| r | moti | window | uniq | good | accha tukda? | best |
|---|---|---|---|---|---|---|
| 0 | a | a | 1 | 0 | nahi | 0 |
| 1 | a | aa | 1 | 1 | haan, 2 | 2 |
| 2 | a | aaa | 1 | 1 | haan, 3 | 3 |
| 3 | b | b | 1 | 0 | nahi | 3 |
| 4 | b | bb | 1 | 1 | haan, 2 | 3 |
| 5 | c | c | 1 | 0 | nahi | 3 |
| 6 | b | b | 1 | 0 | nahi | 3 |
| 7 | b | bb | 1 | 1 | haan, 2 | 3 |

`r = 3` par `b` 2 letters bana deta hai, to window left se tab tak shrink hota hai jab tak saare `a` moti chale na jaayein.

**Pass `t = 2`:** zyada se zyada 2 letters.

| r | moti | window | uniq | good | accha tukda? | best |
|---|---|---|---|---|---|---|
| 0 | a | a | 1 | 0 | nahi | 3 |
| 1 | a | aa | 1 | 1 | nahi (uniq 2 nahi hai) | 3 |
| 2 | a | aaa | 1 | 1 | nahi | 3 |
| 3 | b | aaab | 2 | 1 | nahi | 3 |
| 4 | b | aaabb | 2 | 2 | haan, 5 | 5 |
| 5 | c | bbc | 2 | 1 | nahi | 5 |
| 6 | b | bbcb | 2 | 1 | nahi | 5 |
| 7 | b | bbcbb | 2 | 1 | nahi | 5 |

`r = 5` par `c` 3 letters bana deta hai, to saare `a` moti chale jaate hain, aur window `bbc` hai. Uske baad `c` 2 letters wale har window me rehta hai, aur wo kabhi 2 tak nahi pahunchta, to aur kuch note nahi hota.

**Pass `t = 3`:** zyada se zyada 3 letters. Window poori string `aaabbcbb` tak badhta hai, `uniq = 3` ke saath, par `c` 1 par hai, to `good` zyada se zyada 2 hai. Ye kabhi accha nahi hota. Jawab 5 rehta hai.

Ab Udaharan 2, `s = abcab`, `k = 2`, jahan jawab 0 hai. Isme 3 letters hain, to phir 3 passes.

- **Pass `t = 1`:** window hamesha 1 letter ka run hota hai. `abcab` me har run ki lambai 1 hai, to `good` 0 rehta hai. Kuch nahi.
- **Pass `t = 2`:** windows `a`, `ab`, `bc` (`c` `a` ko dhakel deta hai), `ca` (doosra `a` `b` ko dhakel deta hai), `ab` hain. Har ek me uske letters ek ek baar hain. Kuch nahi.
- **Pass `t = 3`:** window `abcab` tak badhta hai, jisme `a` aur `b` do do baar hain, to `good = 2`, par `c` ek baar hai, aur `uniq = 3`. Accha nahi. Kuch nahi.

Jawab 0 rehta hai. Ye observations wali "deewar" kaam par hai: `c` har us window me hai jo 2 copies kisi bhi cheez ki rakhne laayak lamba hai.

Udaharan 3, `s = xyzzyxxw`, `k = 2`, me 4 letters hain, to 4 passes. Unke nateeje ye hain: pass 1 `zz` aur `xx` paata hai (best 2); pass 2 `yzzy` paata hai (best 4); pass 3 `r = 5` par `xyzzyx` aur phir `r = 6` par `xyzzyxx` paata hai (best 7); pass 4 `r = 7` par poori string tak pahunchta hai, par `w` ek baar hai, to `good = 3` aur `uniq = 4`, aur kuch note nahi hota. Ye raha pass 3, jo jeetta hai:

| r | moti | window | uniq | good | accha tukda? |
|---|---|---|---|---|---|
| 0 | x | x | 1 | 0 | nahi |
| 1 | y | xy | 2 | 0 | nahi |
| 2 | z | xyz | 3 | 0 | nahi |
| 3 | z | xyzz | 3 | 1 | nahi |
| 4 | y | xyzzy | 3 | 2 | nahi |
| 5 | x | xyzzyx | 3 | 3 | haan, 6 |
| 6 | x | xyzzyxx | 3 | 3 | haan, 7 |
| 7 | w | yxxw | 3 | 1 | nahi |

`r = 7` par `w` chautha letter hai, to window left se shrink hota hai: `x`, `y`, `z`, `z` jaate hain, aur window `yxxw` 3 letters ke saath bachta hai. Pass 3 best 7 ke saath khatam hota hai.

Ab Udaharan 4, `s = aabb`, `k = 2`, wo input jisne single window ko toda. Pass `t = 1` `aa` note karta hai (lambai 2). `r = 2` par `b` `a` motiyon ko dhakel deta hai, aur `r = 3` par `bb` sirf 2 lamba hai. Pass `t = 2` ko kabhi shrink nahi karna padta, kyunki string me sirf 2 letters hain. `r = 3` par window `aabb` hai, `uniq = 2` aur `good = 2` ke saath. Ye pass 4 note karta hai. Single window ne ye tukda phenk diya tha, aur 2 passes ise dhoondh lete hain.

Udaharan 5, `s = aaabc`, `k = 2`: pass 1 `aa` aur phir `aaa` paata hai (best 3). Pass 2 `good = 1` ke saath `aaab` tak aur `good = 0` ke saath `bc` tak pahunchta hai, kuch naya nahi. Pass 3 `good = 1` ke saath poori string tak pahunchta hai, par `uniq = 3`. Jawab 3 hai, aur most-frequent-letter check, jo poori string ko accha kehta, use nahi hota.

Udaharan 6, `s = aabcabb`, `k = 2`, zaalim wala. Pass 1 `aa` aur `bb` paata hai, best 2. Pass 2 `aab`, `bc`, `ca`, `ab`, `abb` dekhta hai, aur inme se kisi me dono letters 2 tak nahi pahunchte, to `good` zyada se zyada 1 hai aur kuch note nahi hota. Pass 3 poori string tak badhta hai, jahan `c` ek baar hai: `good = 2`, `uniq = 3`. Jawab 2 rehta hai. Teesra galat mod yahan 3 print karta tha, aur passes nahi karte.

Code me hum tabhi note karte hain jab lambai `best` se zyada ho, to Udaharan 1 me pass 1 2 aur phir 3 note karta hai, aur pass 2 5 note karta hai. Yahi aakhir ka dry run dikhata hai.

**Har pass O(n) kyun hai?** 1 pass me `r` 0 se `n - 1` tak ek baar chalta hai, aur `l` sirf right chalta hai, kul zyada se zyada `n` baar. Har moti andar ek baar aata hai aur zyada se zyada ek baar bahar jaata hai. To 1 pass O(n) hai, aur 26 passes O(26 · n).

**C++.**

```cpp
int best = 0;
for (int t = 1; t <= letters; t++) {
    int cnt[26] = {0};
    int uniq = 0, good = 0, l = 0;
    for (int r = 0; r < n; r++) {
        int x = s[r] - 'a';
        cnt[x]++;
        if (cnt[x] == 1) uniq++;
        if (cnt[x] == k) good++;
        while (uniq > t) {
            int y = s[l] - 'a';
            if (cnt[y] == k) good--;
            cnt[y]--;
            if (cnt[y] == 0) uniq--;
            l++;
        }
        if (uniq == t && good == t) best = max(best, r - l + 1);
    }
}
```

`letters` poori string ke alag letters ki ginti hai, zyada se zyada 26. `int cnt[26] = {0};` loop ke andar har pass ko taaza counts deta hai. Unhe reset karna bhool jaane se pichhle pass ki ginti aage chali jaati hai aur sab toot jaata hai. 26 ka plain array kisi bhi map se tez hai aur reset karna aasaan hai.

**Java.**

```java
int best = 0;
for (int t = 1; t <= letters; t++) {
    int[] cnt = new int[26];
    int uniq = 0, good = 0, l = 0;
    for (int r = 0; r < n; r++) {
        int x = s.charAt(r) - 'a';
        cnt[x]++;
        if (cnt[x] == 1) uniq++;
        if (cnt[x] == k) good++;
        while (uniq > t) {
            int y = s.charAt(l) - 'a';
            if (cnt[y] == k) good--;
            cnt[y]--;
            if (cnt[y] == 0) uniq--;
            l++;
        }
        if (uniq == t && good == t) best = Math.max(best, r - l + 1);
    }
}
```

`new int[26]` zeros se bhara hota hai, to har pass saaf shuru hota hai. Yahan `int[26]` `HashMap<Character, Integer>` ko bahut peeche chhodta hai: na boxing, na hashing, aur `10^5` motiyon par 26 passes ka matlab lakhon updates.

### Doosra raasta: akele letters par divide and conquer

Ek doosra classic hal hai, jise jaanna kaam ka hai. Ye hamare teesre galat mod ka sudhra hua roop hai. Current range me har letter ginlo. Agar koi letter range me `k` se kam baar aata hai, to wo us range ke kisi acche tukde ke andar kabhi nahi ho sakta. Wo ek deewar hai. To **us letter ke har moti par range ko kaato** aur har hisse ko apni taaza ginti ke saath alag hal karo. Agar range me koi deewar nahi hai, to har maujood letter ki ginti `≥ k` hai, aur poori range acchi hai: uski lambai return karo.

Ye sahi kyun hai. Maan lo `P` range ke andar ka accha tukda hai. `P` ka har letter `P` me kam se kam `k` baar aata hai, aur `P` range ke andar hai, to wo letter range me bhi kam se kam `k` baar aata hai. To `P` me koi deewar letter nahi hai. Isliye `P` poori tarah deewaron ke beech ke 1 hisse ke andar hai, aur range ka sabse accha accha tukda uske hisson me sabse accha hai. Aur agar koi deewar nahi, to range khud acchi hai aur isse lamba kuch nahi.

Udaharan 1 par: `aaabbcbb` me `c` ek baar aata hai, 2 se neeche. `c` par kaato: hisse `aaabb` aur `bb`. `aaabb` me `a` 3 aur `b` 2 hai, dono theek, to poora hissa accha hai, lambai 5. `bb` theek hai: lambai 2. Jawab 5 hai.

Udaharan 6, `aabcabb` par: `c` deewar hai, to hum `aab` aur `abb` me kaatte hain. `aab` me `b` ek baar aata hai, to `b` par kaato: hisse `aa` aur ek khaali hissa. `aa` accha hai, lambai 2. `abb` me `a` ek baar aata hai, to `a` par kaato: hisse ek khaali hissa aur `bb`, accha, lambai 2. Jawab 2 hai, pehle jaisa hi. Udaharan 2, `abcab` par: `c` ek baar aata hai, to usi par kaato: `ab` aur `ab`. Har hisse me `a` aur `b` ek ek baar aate hain, 2 se neeche, to phir kaato, aur hisse akele letters, phir khaali ho jaate hain. Kuch accha nahi: 0. Dhyan do ki poori string me `a` deewar **nahi** tha, par hisson ke andar wo deewar ban gaya.

Udaharan 6 ki poori recursion ek chhoti table me aa jaati hai.

| range | counts | deewarein | hisse |
|---|---|---|---|
| `aabcabb` | a 3, b 3, c 1 | `c` | `aab`, `abb` |
| `aab` | a 2, b 1 | `b` | `aa`, khaali |
| `aa` | a 2 | koi nahi | accha, lambai 2 |
| `abb` | a 1, b 2 | `a` | khaali, `bb` |
| `bb` | b 2 | koi nahi | accha, lambai 2 |

Ye kitna tez hai? Dekho deewar letter kya karta hai: uske **har** moti par kaatne ke baad wo kisi hisse me nahi bachta. To har hisse me apne parent se kam se kam 1 letter kam hai. Gehrai zyada se zyada 26 hai, aur har level me hisse overlap nahi karte, to 1 level ka ginti ka kaam kul O(n) hai. To worst case me ye bhi O(26 · n) hai, aur aksar kaafi tez, kyunki string jaldi chhote hisson me kat jaati hai. Ye raha poora C++ program:

```cpp
#include <bits/stdc++.h>
using namespace std;

string s;
int k;

// Longest good piece inside s[lo..hi) (half-open range).
int solve(int lo, int hi) {
    if (hi - lo < k) return 0;
    int cnt[26] = {0};
    for (int i = lo; i < hi; i++) cnt[s[i] - 'a']++;
    int best = 0, start = lo;
    bool split = false;
    for (int i = lo; i < hi; i++) {
        if (cnt[s[i] - 'a'] < k) {          // a wall: no good piece contains this bead
            best = max(best, solve(start, i));
            start = i + 1;
            split = true;
        }
    }
    if (!split) return hi - lo;              // no wall: the whole range is good
    return max(best, solve(start, hi));
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n >> k >> s;
    cout << solve(0, n) << '\n';
    return 0;
}
```

Aur Java me:

```java
import java.io.*;
import java.util.*;

public class Main {
    static String s;
    static int k;

    static int solve(int lo, int hi) {
        if (hi - lo < k) return 0;
        int[] cnt = new int[26];
        for (int i = lo; i < hi; i++) cnt[s.charAt(i) - 'a']++;
        int best = 0, start = lo;
        boolean split = false;
        for (int i = lo; i < hi; i++) {
            if (cnt[s.charAt(i) - 'a'] < k) {
                best = Math.max(best, solve(start, i));
                start = i + 1;
                split = true;
            }
        }
        if (!split) return hi - lo;
        return Math.max(best, solve(start, hi));
    }

    public static void main(String[] args) throws IOException {
        BufferedReader br = new BufferedReader(new InputStreamReader(System.in));
        StringTokenizer st = new StringTokenizer(br.readLine());
        int n = Integer.parseInt(st.nextToken());
        k = Integer.parseInt(st.nextToken());
        s = br.readLine().trim();
        System.out.println(solve(0, n));
    }
}
```

Dono programs 300 random chhoti strings par brute force se agree karte hain. Recursion zyada se zyada 26 level gehri hai, to `n = 10^5` ke liye bhi stack ka khatra nahi.

> **Note:** "Ek aur parameter fix karo taaki window ki shart monotone ho jaaye" ek pattern hai jo tumhe phir milega. Ye tab chalta hai jab extra parameter ki sirf kuch values hon, jaise yahan 26 letters, ya thode rang, digits ya types. Daam har value ke liye 1 pass hai, jo chhote alphabet me ek chhota constant hai. Jab parameter `10^5` values le sakta ho, har value ke liye 1 pass O(n^2) hai. Divide and conquer aksar practice me tez hai, par uska worst case bhi quadratic hai, to tumhe koi alag idea chahiye.

**Complexity ke dibbe.** Jitne ideas hamne try kiye unme sirf `t` fix ke saath O(26 · n) aur divide and conquer ke saath O(26 · n) limit me fit hote hain. 26 alphabet ka size hai, ek constant jo hum afford kar sakte hain.

**Safar ka recap.**

1. Seedha window fail hota hai, kyunki "accha" badhne se theek ho sakta hai.
2. Window ko 1 number me summarise karna (sabse aam letter) rare letters ko chook jaata hai.
3. Poori string ki ginti se deewarein kaafi nahi hain, kyunki deewarein range par depend karti hain.
4. Alag letters ki ginti `t` fix karne se shrink karne ka niyam monotone ho jaata hai, to window phir kaam karta hai, har `t` ke liye ek baar.
5. `t` fix hone par, apne end ke liye sabse lamba window sabse accha tukda bhi rakhta hai, to sirf template ke windows note karna kaafi hai.
6. Teen counters check ko O(1) rakhte hain.

**Final hal ka pseudocode.**

```
read n, k, s
letters = number of different letters in s
best = 0
for t = 1 .. letters:
    cnt = [0] * 26; uniq = 0; good = 0; l = 0
    for r = 0 .. n - 1:
        enter s[r]  (update cnt, uniq, good)
        while uniq > t:
            leave s[l]  (update cnt, uniq, good); l++
        if uniq == t and good == t: best = max(best, r - l + 1)
print best
```

## Code likho

Agar passes aur 3 counters saaf hain, to code chhota hai. Pehle sanity checks:

- Kya har pass `cnt` sab 0, `uniq = 0`, `good = 0` aur `l = 0` ke saath shuru hota hai?
- Jab moti aata hai: `cnt++`, phir 1 par `uniq++`, phir `k` par `good++`?
- Jab moti jaata hai: ghatane se **pehle** `cnt == k` ho to `good--`, phir `cnt--`, phir 0 par `uniq--`?
- Kya `while` sirf `uniq > t` ke liye shrink karta hai, kabhi "tukda bura hai" ke liye nahi?
- Kya tukda sirf tab note hota hai jab `uniq == t` aur `good == t`?
- Kya `k = 1` `n` deta hai, aur `k > n` 0 deta hai?
- Kya jawab 0 se shuru hota hai, taaki "koi accha tukda nahi" 0 print kare?
- Kya har number `int` hai? Sabse badi value `10^5` hai, to haan.

**Har check kahan baitha hai, ye maayne rakhta hai.** Andar aate waqt dono tests, `cnt[x] == 1` aur `cnt[x] == k`, badhane ke **baad** aate hain. Jab `k = 1`, dono sach hain, aur dono counters badhte hain, jo sahi hai. Bahar jaate waqt `good` wale test ko wo pal pakadna hai jab letter `k` se `k - 1` par girta hai. To ya to ghatane se pehle `cnt[y] == k` test karo, jaisa hamara code karta hai, ya uske baad `cnt[y] == k - 1` test karo. Dono wahi pal pakadte hain. Bug inhe milana hai, aur Galti 2 neeche dikhati hai ki iska daam kya hai.

**Jaldi rukna.** Jis pass ka `t` poori string ke alag letters ki ginti se bada ho usme kabhi `uniq == t` nahi ho sakta, to references `t` ko sirf us number tak chalate hain. Ek aur jaldi skip: `t` letters wale acche tukde me kam se kam `t · k` moti hote hain, to agar `t · k > n` wo pass kuch note nahi kar sakta. Ye time bachaate hain par sahi hone ke liye zaroori nahi hain.

**Input ke baare me.** Input 2 numbers aur `10^5` letters tak ka 1 word hai. C++ me `ios::sync_with_stdio(false)` ke saath `cin >> n >> k >> s` use ek baar me padhta hai. Java me `In` class ka `next()` poora word 1 token ki tarah deta hai. Letters ko numbers `0..25` (`s[i] - 'a'`) ki tarah rakho taaki wo seedhe `cnt` ko index karein.

**Ise brute force ke against test karo.** 2 ya 3 letters par 10 tak lambai ki random strings aur 1 se 4 tak `k` ke saath ek chhota stress loop 1-window bug turant aur sabse-aam-letter bug kuch koshishon me pakad leta hai. Jaan-boojh kar kam letters use karo: saare 26 letters ke saath random chhoti strings lagbhag kabhi acchi nahi hoti, aur har program 0 print karta hai. Aisa loop khud chalao: passes hazaaron random strings par brute force se agree karte hain, aur upar ka har galat mod unme se bahut si par fail hota hai. Do aur tarah ke test jodne laayak hain. Aisi strings jinme rare letters is tarah rakhe hain ki har ek `k` se kam baar aaye, string ko hisson me kaat-ti hain, aur jawab 1 hisse ke andar hota hai. Patches se bani strings, har patch apne 1 se 4 letters ke saath, aise jawab deti hain jo string ke beech me shuru aur khatam hote hain.

> **Note:** Dekho ye hissa kitna chhota hai. Sochne ka kaam pehle ke hisse me tha: fail hue templates, fix kiya hua `t`, proof. Ye saaf hone ke baad code lagbhag 20 lines ka hai. Agar kabhi window problem me 100 lines likhne lago, ruko aur chhoota hua idea dhoondho.

[[code-tabs]]

C++ aur Java code passes ko line by line follow karte hain, unhi 3 counters ke saath. C version har pass me 26 ints ka array use karta hai aur word ko `%s` se `n + 1` chars ke buffer me padhta hai. JavaScript version letters ko `Int32Array` me aur counts ko har pass me naye `Int32Array(26)` me rakhta hai. Python version lists ke saath yahi karta hai. `n = 10^5` aur 26 passes tak bhi ye apni time limit ke kaafi andar rehta hai, kyunki har step kuch list operations hai. 26 rangon wali `10^5` letters ki random string par Python reference ko lagbhag 0.5 second lagte hain aur C++ ko lagbhag 0.02 second lagte hain.

## Jaancho aur seekho

Chalo code ko Sample 1 par chalate hain. Hum har pass shuru hote dekhte hain, aur har wo pal jab ek window ab tak ke best se lamba accha tukda nikalta hai.

[[visual:lonely-colour-dry-run]]

Pass 1 `aa` aur `aaa` note karta hai, pass 2 `aaabb` note karta hai, aur pass 3 ko kuch nahi milta: akela `c` 3 letters wale har window me hai, to `good`, `uniq` se neeche rehta hai. Jawab 5 print hota hai.

**Time complexity:** O(26 · n). Zyada se zyada 26 passes hain, aur har pass me har moti window me ek baar aata hai aur zyada se zyada ek baar jaata hai, har move par O(1) kaam ke saath. `n = 10^5` ke liye ye lagbhag `5 · 10^6` saade steps hain, brute force ke lagbhag `1.3 · 10^11` ke muqable.

**Space complexity:** string rakhne ke liye O(n), aur counts ke liye O(26).

Chalo constants aur limits dekhte hain, kyunki imaandaar analysis big-O par nahi rukta.

- **Moves ginna.** 1 pass me har moti ek baar andar aata hai, to `n` enters hain, aur zyada se zyada `n` leaves. Ye ek pass me zyada se zyada `2n = 2 · 10^5` moves hain, aur saare passes ke liye zyada se zyada `26 · 2 · 10^5 = 5.2 · 10^6` moves. Har move 3 ya 4 array reads aur writes aur ek ya do compare hai. To kul kuch guna `10^7` basic operations hai. Ek aaj ki machine ek second me lagbhag `10^9` saade operations karti hai, to hum worst case me 1 second ke lagbhag 2 se 5 percent par hain.
- **Humne kya naapa.** C++ reference ko `10^5` letters ki random string par lagbhag 0.02 second lage. Limit 1000 ms hai. Python reference ko lagbhag 0.5 second lage, limit 3000 ms ke saamne. Dono kaafi andar hain, to idea kaafi tez hai aur jagah bachti hai.
- **Brute force, naapa hua.** Wahi brute force C++ me `n = 30000` ke liye lagbhag 5.6 second aur `n = 10^5` ke liye lagbhag 58 second laga. Ye hisaab se milta hai: 30000 se 100000 jaane par tukdon ki ginti lagbhag 11 guna ho jaati hai, aur 5.6 guna 11 lagbhag 62 hai.
- **26 ek chhat hai, aur aksar pahunchi nahi jaati.** `t` letters wale acche tukde me kam se kam `t · k` moti hote hain, to pass tabhi kaam ka hai jab `t · k ≤ n`. Jab `k` bada ho, sirf `t ≤ n / k` passes kuch note kar sakte hain. Agar "Jaldi rukna" ki skip (`t · k ≤ n`) jodo, to sirf `min(26, n / k)` passes chalte hain, aur `k = 10^4` ke liye ye 10 hai. Hamare references ise nahi jodte, kyunki 26 passes pehle se fit hain.
- **Memory.** String `10^5` bytes hai. Reference me letter numbers ka array `4 · 10^5` bytes hai. Counters 26 ints hain, lagbhag 100 bytes, jo 1 ya 2 cache lines me baithte hain. To memory 1 MB se neeche hai, 256 MB limit se bahut neeche, aur passes string ko order me padhte hain, jo cache ke liye sabse dostana pattern hai.
- **Lower bound.** Hume saare `n` letters padhne hain, to koi hal O(n) se behtar nahi. Hum us se 26 guna upar hain, aur 26 problem ka ek constant hai, `n` ka nahi.
- **Chhota factor kyun nahi?** Koi saare 26 passes ko ek hi sweep me 26 left pointers ke saath chalane ki koshish kar sakta hai. Kaam wahi hai aur code mushkil. 26 ka factor idea ki keemat hai, aur ye theek keemat hai.

Dilchasp observations:

- **Kuch shartein monotone nahi hoti, aur template ko monotone chahiye.** "Har letter kam se kam `k` baar" moti jodne se toot bhi sakti hai aur theek bhi ho sakti hai. Lesson ka template sirf tab kaam karta hai jab badhna sirf tod sake aur shrink sirf theek kar sake.
- **1 aur parameter fix karna monotonicity wapas la sakta hai.** "Zyada se zyada `t` letters" monotone hai. Uske andar unhi letters ke aur moti kabhi nuksaan nahi karte. To template kaam karta hai, har `t` ke liye ek baar.
- **Alphabet ka size ek sansaadhan hai.** 26 passes saste hain. `10^5` possible values ke saath yahi trick phir O(n^2) hogi. Divide and conquer ka worst case bhi alag values ki ginti ke saath badhta hai (follow-ups dekho), to koi alag idea chahiye.
- **Deewarein.** Jis letter ki kisi range me `k` se kam copies hain wo us range me kabhi acche tukde ke andar nahi ho sakta. Ye divide and conquer hal ka dil hai, aur ye Sample 2 bhi samjhata hai. Deewarein range par depend karti hain, to ek letter bade range me harmless aur chhote hisse me deewar ho sakta hai.
- **Do proofs, ek idea.** Window ka proof kehta hai "letters pin karo, phir lamba behtar hai". Divide and conquer ka proof kehta hai "deewar kisi acche tukde me nahi, to wahin kaato". Dono ek hi fact use karte hain: acche tukde ke andar har letter ki `k` copies hain, aur jo letter pehle se wahan hai uski aur copies jodna kabhi nuksaan nahi karta.

Aam galtiyan:

- Bina `t` ke, 1 window ke saath, tukda bura ho to shrink karna. Ye `k ≥ 2` hone par hamesha 0 print karta hai.
- Sirf sabse aam letter check karna, ya sirf wo letter jo abhi aaya.
- String ko ek hi baar un letters par kaatna jo poori string me rare hain.
- Lambai par binary search karna.
- Window ko bina ye dekhe note karna ki `good`, `uniq` se match karta hai, to wo windows bhi accha maan liye jaate hain jinke andar abhi rare letter hai.
- Ghatane ke baad test `cnt == k` ke saath `good` update karna, jo wo pal chook jaata hai jab letter `k` se neeche girta hai.
- Passes ke beech `cnt`, `uniq`, `good` aur `l` reset na karna.
- 26 letters ke liye `HashMap<Character, Integer>` ya `unordered_map` use karna, jo sahi hai par 26 passes me slow.
- Jawab ko "alag letters ki ginti" ya "sabse accha letter ki ginti" padhna, tukde ki lambai ki jagah.

### Debugging: do bugs jo lagbhag sahi dikhte hain

Passes ke code me do chhoti galtiyan dekhne laayak hain, kyunki program phir bhi chalte hain aur theek dikhte hain. Neeche hamare hal me 2 badlaav hain, har ek 7 chhote inputs par chalaya gaya. Asli jawab 5, 0, 7, 4, 3, 2 aur 8 hain (aakhri `aaabbbabc` hai `k = 3` ke saath).

**Galti 1: passes ke beech counters reset karna bhool jaana.** Agar `cnt`, `uniq` aur `good` ek baar, `t` ke loop ke bahar, bana diye jaayein, to pass 2 un counts ke saath shuru hota hai jo pass 1 chhod gaya, aur window pointer `l` 0 se shuru hota hai jabki counts kehte hain ki kuch moti andar hain. Numbers ab window ko describe nahi karte. Hamare 7 inputs par ye version 8, 0, 8, 4, 5, 3 aur 9 print karta hai. 7 me se paanch galat hain. `aaabbcbb` par ye 8 print karta hai, poori string ki lambai, jisme akela `c` hai. Asli jawab se bada galat jawab aksar is bug ki nishani hai: purani ginti `good` ko bahut bada kar sakti hai, to bure windows acche dikhte hain. **Fix: 3 counters aur `l` ko `t` ke loop ke andar banao.**

**Galti 2: moti bahar jaate waqt ghatane ke baad `cnt[y] == k` test karna.** Test tab chalta hai jab ginti `k + 1` se `k` par aati hai, `k` se `k - 1` par nahi. To `good` bahut jaldi (ya galat waqt) ghatata hai aur sach se door ho jaata hai. 7 inputs me ye version sirf 1 par galat tha, `aabcabb`, jahan isne 2 ki jagah 3 print kiya. Yahi khatra hai. 3 samples sab paas ho jaate hain, aur kamzor test set ise nikalne dega. Isiliye brute force aur kam letters wale random tests kaam ka hissa hain, extra nahi.

`aabcabb` par `k = 2` ke saath pass `t = 2` ye raha (1-based `r`). `good` sahi value hai, aur `good (bug)` wo value hai jo galat test rakhta hai.

| r | window | uniq | good | good (bug) | note hua? |
|---|---|---|---|---|---|
| 1 | `a` | 1 | 0 | 0 | nahi |
| 2 | `aa` | 1 | 1 | 1 | nahi |
| 3 | `aab` | 2 | 1 | 1 | nahi |
| 4 | `bc` | 2 | 0 | 1 | nahi |
| 5 | `ca` | 2 | 0 | 1 | nahi |
| 6 | `ab` | 2 | 0 | 1 | nahi |
| 7 | `abb` | 2 | 1 | 2 | sirf bug ke saath |

`r = 4` par `c` aata hai, aur dono `a` moti bahar jaate hain. Sahi test ghatane se pehle `cnt[a] == 2` dekhta hai aur `good` ghatata hai. Galat test ghatane ke baad dekhta hai, 1 paata hai, aur kabhi nahi ghatata, to `bc` window me jisme koi letter ek se zyada baar nahi, `good` 1 par atka rehta hai. `r = 7` par `b` 2 tak pahunchta hai, `good (bug)` 2 = `t` ho jaata hai, aur 3 lambai ka window `abb` note ho jaata hai, jabki usme `a` ek hi baar hai.

> **Note:** Window problems me wo bug jo samples paas kar le aam hai, kyunki samples chhote hote hain aur moti ke jaate waqt ginti `k` ko kam hi paar karti hai. Hamesha aisa test banao jisme window ke andar koi letter `k` se `k - 1` par jaaye, aur use brute force se milao.

### Log passes ke baare me kya puchte hain

**`best` ek pass se doosre pass me kyun jaata hai?** Kyunki har pass sirf acche tukde note karta hai, aur jawab har tarah ka sabse lamba accha tukda hai. 1 letter wala tukda aur 3 letters wala tukda ek hi maximum ke liye muqabla karte hain. Agar har pass par `best` reset karoge, to pehle passes ke nateeje kho doge.

**Pehle `t` par ruk kyun nahi jaate jo accha tukda paata hai?** Kyunki zyada letters lamba tukda de sakte hain. Udaharan 1 me pass 1 3 paata hai aur pass 2 5 paata hai. Udaharan 3 me pass 2 4 paata hai aur pass 3 7 paata hai. Passes ka order jawab nahi badalta, kyunki hum sabka maximum lete hain. Hum unhe 26 se 1 tak chala sakte the aur wahi number print hota.

**Kya pass `t` ka window hamesha bina deewar wale hisse ke andar hota hai?** Hamesha nahi. Window me deewar letter ho sakta hai, tab `good`, `uniq` se chhota hota hai, to window note nahi hota. Udaharan 1 me `r = 5` se aage pass 3 `c` ko apne window me rakhta hai aur kuch note nahi karta. Passes deewaron ke baare me nahi jaante. Counters jaante hain.

**Kya `l`, `r` ko paar kar sakta hai?** `while` loop tabhi chalta hai jab `uniq > t ≥ 1`, to window me kam se kam 2 letters hain, isliye kam se kam 2 moti. Loop tab rukta hai jab `uniq` `t` tak gir jaata hai, jo window khaali hone se pehle hota hai. To loop ke baad `l ≤ r` hamesha sach hai, aur lambai `r - l + 1` kam se kam 1 hai.

### Hal kiye hue variants

Chalo problem ko 3 baar badalte hain aur har version hal karte hain, ye dekhne ke liye ki idea kitni door jaata hai. Neeche har program compile hua aur 300 chhoti random strings par brute force se milaya gaya.

**Variant 1: har letter jo aata hai theek `k` baar aana chahiye.** Ab maujood letter ke aur moti nuksaan kar sakte hain, to "lamba kabhi bura nahi" khatam. Par kuch aur aa jaata hai. Agar tukde me theek `t` alag letters hain, har ek theek `k` baar, to uski lambai theek `t · k` hai. Lambai `t` se tay hai. To har `t` ke liye hum `t · k` motiyon ka **fixed-size** window chalate hain, aur puchte hain ki kya usme theek `t` letters hain, har ek ki ginti theek `k`. Counters thoda badalte hain: `uniq` maujood letters ki ginti hai, aur `exact` unki jinki ginti theek `k` hai. Jab ginti `k - 1` se `k` hoti hai, `exact` badhta hai. Jab `k` se `k + 1` hoti hai, `exact` ghatta hai. Bahar jaate waqt ulta. Window accha hai jab `uniq == t` aur `exact == t`.

Udaharan (asli outputs): `aaaabbb` `k = 3` ke saath is variant me 6 deta hai (tukda `aaabbb`), jabki original problem 7 deta hai (poori string, `a` 4 baar ke saath). `aaabbbcc` `k = 3` ke saath 6 deta hai (`aaabbb`, kyunki `c` sirf 2 hai). Ye raha C++ program.

```cpp
#include <bits/stdc++.h>
using namespace std;

// Longest piece in which every letter that appears appears EXACTLY k times.
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, k;
    string s;
    cin >> n >> k >> s;
    int best = 0;
    for (int t = 1; t <= 26 && (long long)t * k <= n; t++) {
        int w = t * k;                  // the only possible length with t letters
        int cnt[26] = {0};
        int uniq = 0, exact = 0;        // letters present, letters with count == k
        for (int r = 0; r < n; r++) {
            int x = s[r] - 'a';
            cnt[x]++;
            if (cnt[x] == 1) uniq++;
            if (cnt[x] == k) exact++;
            else if (cnt[x] == k + 1) exact--;
            if (r >= w) {               // the bead at r - w leaves
                int y = s[r - w] - 'a';
                if (cnt[y] == k) exact--;
                else if (cnt[y] == k + 1) exact++;
                cnt[y]--;
                if (cnt[y] == 0) uniq--;
            }
            if (r >= w - 1 && uniq == t && exact == t) best = max(best, w);
        }
    }
    cout << best << '\n';
    return 0;
}
```

Aur Java:

```java
import java.io.*;
import java.util.*;

public class Main {
    public static void main(String[] args) throws IOException {
        BufferedReader br = new BufferedReader(new InputStreamReader(System.in));
        StringTokenizer st = new StringTokenizer(br.readLine());
        int n = Integer.parseInt(st.nextToken()), k = Integer.parseInt(st.nextToken());
        String s = br.readLine().trim();
        int best = 0;
        for (int t = 1; t <= 26 && (long) t * k <= n; t++) {
            int w = t * k;
            int[] cnt = new int[26];
            int uniq = 0, exact = 0;
            for (int r = 0; r < n; r++) {
                int x = s.charAt(r) - 'a';
                cnt[x]++;
                if (cnt[x] == 1) uniq++;
                if (cnt[x] == k) exact++;
                else if (cnt[x] == k + 1) exact--;
                if (r >= w) {
                    int y = s.charAt(r - w) - 'a';
                    if (cnt[y] == k) exact--;
                    else if (cnt[y] == k + 1) exact++;
                    cnt[y]--;
                    if (cnt[y] == 0) uniq--;
                }
                if (r >= w - 1 && uniq == t && exact == t) best = Math.max(best, w);
            }
        }
        System.out.println(best);
    }
}
```

Ye phir O(26 · n) hai. Seekh: jab koi variant ek tarah ki monotonicity le leta hai, dekho ki kya wo tumhe doosri deta hai, yahan fixed lambai.

**Variant 2: har letter zyada se zyada `k` baar aata hai.** Ye ulti shart hai, aur ye monotone hai. Agar tukde ki har ginti `≤ k` hai, to uske andar har tukde ki bhi hai, kyunki moti hatane se ginti sirf ghat sakti hai. To seedha single window kaam karta hai, bina passes ke. Jab letter `x` ka moti andar aata hai, sirf `x` zyada ho sakta hai, to hum left se tab tak shrink karte hain jab tak `cnt[x] > k`. Udaharan: `aaaabbb` `k = 3` ke saath 6 deta hai (`aaabbb`), aur `aaabbbcc` `k = 3` ke saath 8 deta hai, poori string, kyunki `a` aur `b` 3 hain aur `c` 2 hai. Aakhri ko original problem se same input par milao, jahan jawab 6 hai. Wahi string "at least" aur "at most" ke liye alag jawab deti hai, aur sirf "at most" monotone hai. C++:

```cpp
#include <bits/stdc++.h>
using namespace std;

// Longest piece in which every letter appears AT MOST k times: one window is enough.
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, k;
    string s;
    cin >> n >> k >> s;
    int cnt[26] = {0};
    int best = 0, l = 0;
    for (int r = 0; r < n; r++) {
        int x = s[r] - 'a';
        cnt[x]++;
        while (cnt[x] > k) {            // only the letter that just entered can be too many
            cnt[s[l] - 'a']--;
            l++;
        }
        best = max(best, r - l + 1);
    }
    cout << best << '\n';
    return 0;
}
```

Java:

```java
import java.io.*;
import java.util.*;

public class Main {
    public static void main(String[] args) throws IOException {
        BufferedReader br = new BufferedReader(new InputStreamReader(System.in));
        StringTokenizer st = new StringTokenizer(br.readLine());
        int n = Integer.parseInt(st.nextToken()), k = Integer.parseInt(st.nextToken());
        String s = br.readLine().trim();
        int[] cnt = new int[26];
        int best = 0, l = 0;
        for (int r = 0; r < n; r++) {
            int x = s.charAt(r) - 'a';
            cnt[x]++;
            while (cnt[x] > k) {
                cnt[s.charAt(l) - 'a']--;
                l++;
            }
            best = Math.max(best, r - l + 1);
        }
        System.out.println(best);
    }
}
```

Ye O(n) hai. Seekh: inequality ki disha sab kuch tay karti hai. "At least" badhne se theek hota hai. "At most" badhne se toot-ta hai. Sirf doosra lesson ka template hai.

**Variant 3: tukde me zyada se zyada `m` alag letters ho sakte hain.** Rango ki ginti par ek hadd jodo, maan lo nakhrewala grahak `m` rang se zyada nahi le jaayega. Original hal pehle se `t` par loop karta hai, to hum bas `t` ko `letters` ki jagah 1 se `min(m, letters)` tak chalate hain. Aur kuch nahi badalta, aur daam O(min(m, 26) · n) ho jaata hai. Udaharan (badle hue program ke asli outputs, `k = 2`): `aaabbcbb` ke liye `m = 1` 3 deta hai (`aaa`), `m = 2` 5 deta hai (`aaabb`) aur `m = 3` 5. `xyzzyxxw` ke liye `m = 1` 2 deta hai, `m = 2` 4 deta hai (`yzzy`) aur `m = 3` 7. Ye variant dikhata hai ki passes swabhavik kyun hain: pass number `t` problem ki asli matra hai, sirf trick nahi.

### Milte-julte problems

Is chapter ke related problems: `longest-k-distinct-letters` (zyada se zyada `k` alag letters wala window, jo theek is problem ka 1 pass hai), `longest-at-most-two-kinds` (wahi window `t = 2` ke saath) aur `min-window-all-letters` (ek sabse chhota window jo apne zaroori saare letters rakhta hai). Inhe is order me hal karo: pehla akele "zyada se zyada `t` letters" wala window sikhata hai, jo yahan har pass ke andar ka engine hai.

### Interview follow-ups

- **Agar alphabet bada ho, jaise `10^9` tak koi bhi integer?** `t` par passes ab saste nahi. Deewaron par divide and conquer use karo: current range me `k` se kam baar aane wali har value par kaato, counts ke liye hash map ke saath. Recursion ki gehrai ab 26 se bandhi nahi, to worst case quadratic hai: `0 1 0 2 1 3 2 …` jaisi chain `k = 2` ke saath har level par sirf 1 value utaarti hai. Ye imaandaari se kaho, aur ye bhi ki typical case tez hai kyunki string jaldi kat jaati hai.
- **Agar hume lambai ke saath tukda bhi chahiye?** Note karte waqt `best` ke saath `l` aur `r` store karo. Sabse lambe tukdon me se koi bhi chalega jab tak interviewer sabse left wala na maange. Sabse left wala paane ke liye (lambai, start) ka jodi rakho aur stored jodi tab badlo jab nayi lambai badi ho, ya barabar ho aur naya start `l` chhota ho. Sirf sakhti se badi lambai note karna kaafi nahi, kyunki baad ka pass ek barabar tukda dhoondh sakta hai jo pehle shuru hota hai.
- **Agar shart "har maujood letter theek `k` baar aaye" ho, ya "zyada se zyada `k` baar"?** Ye hamare variants 1 aur 2 hain. Theek `k` lambai ko har `t` ke liye `t · k` par tay karta hai, to har `t` ke liye fixed-size window ise O(26 · n) me hal karta hai. Zyada se zyada `k` monotone hai, to 1 window ise O(n) me hal karta hai.
- **Agar hume acche tukdon ki ginti chahiye?** Pairs `(l, r)` ginte hain. Har accha tukda theek 1 pass ka hai: wo pass jiska `t` tukde ke letters ki ginti ke barabar ho. `t` aur `r` fix karo. Jo starts `l` theek `t` letters dete hain wo ek range `[lo, hi]` banate hain, aur uske andar letters ka set nahi badalta, kyunki letters ki ginti tabhi girti hai jab koi letter window se gayab ho. `l` right jaata hai to har count sirf ghatta hai, to `good == t` range ke ek prefix par sach hai aur uske baad kabhi nahi. Prefix `p` par khatam hota hai: `t` letters me se har letter ki `r` ya usse pehle ki `k`-th aakhri copy ki position, unme sabse chhoti. Agar kisi letter ki ab tak `k` se kam copies hain to prefix khaali hai. To `(t, r)` `max(0, min(p, hi) - lo + 1)` tukde jodta hai. Har letter ki positions rakho to ye har `(t, r)` par O(t) hai, to kul O(26 · 26 · n), aur ye fit hota hai. Pehle brute force likho aur usse milao.
- **Agar sawaalon ke beech updates akele moti badlein?** Tab string par ek segment tree jo har node par counts rakhe "kya ye range acchi hai" O(26 log n) me bata sakta hai, par sabse lamba accha tukda online dhoondhna kaafi mushkil hai. Ye imaandaari se kaho.
- **Kya hum 26 passes se bach sakte hain?** Windows ke saath aasaani se nahi. Divide and conquer wala nazariya inse bachta hai, aur practice me aksar kam kaam karta hai, par uska worst case bhi O(n) ke lagbhag 26 levels hai. Interview me dono ka naam lo aur wo chuno jo tum bina galti ke code kar sako.
- **Prefix-count table aur 2 loops kyun nahi?** Prefix counts ki table kisi bhi tukde ki ginti O(26) me deti hai, to tukda check karna sasta hai, par tukde phir bhi `n^2 / 2` hain. Table check theek karti hai, tukdon ki ginti nahi.

**Revision card:** acchapan monotone nahi, to `t` = alag letters ki ginti fix karo, 1 se 26. Har pass me zyada se zyada `t` letters wala sabse lamba window. `cnt[26]`, `uniq` aur `good` (ginti `≥ k`) rakho. Jab `uniq == t` aur `good == t` ho tab note karo. O(26 · n). Akele letters par divide and conquer bhi kaam karta hai, aur har hisse me phir ginti karni padti hai. Jaal: 1 window (`k ≥ 2` par 0 print karta hai), sirf sabse aam letter, global deewaron par ek baar kaatna, lambai par binary search.

**Jab window ki shart ek hi move se toot bhi sake aur theek bhi ho sake, to ek aur cheez fix karne ko dhoondho: letters ki ginti tay ho jaaye to lamba kabhi bura nahi, aur purana template phir kaam karta hai.**
