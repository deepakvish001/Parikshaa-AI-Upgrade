## Samasya

**`n` slots ka ek rack diya hai, jahan `a[i]` slot `i` ke dabbe ka code hai, ya khaali slot ke liye 0. Har dabbe ko baayein khiskao taaki dabbe slot 1 se apne purane order me saath khade hon, aur khaali slots daayein sire par hon. Naya rack print karo aur wo sankhya jitne dabbe kisi doosre slot me pahunche.**

```
Input:
7
4 0 0 7 0 5 2

Output:
4 7 5 2 0 0 0
3
```

Baayein se daayein padhein to dabbe 4, 7, 5 aur 2 hain. Move ke baad wo isi order me slot 1 se 4 tak khade hote hain, aur slot 5 se 7 khaali hain. Dabba 4 pehle se slot 1 me tha, to wo uthaaya nahi jaata. Dabba 7 slot 4 se slot 2 me jaata hai, dabba 5 slot 6 se slot 3 me, aur dabba 2 slot 7 se slot 4 me. Yaani 3 dabbe uthaaye gaye.

## Samasya samjho

Turant code par mat koodo. System se bana plan galti ki jagah kam chhodta hai, to pehle statement ko tukdon me todte hain.

Rack ek seedha array hai. **0 ek khaali slot hai**, aur koi bhi doosra number **code wala dabba** hai. Hame **2 cheezein** banani hain:

1. **Naya rack.** Iski length wahi `n` hai. Pehle dabbe aate hain, **usi order me jo pehle tha**, phir saare zeros. Ye zaroori hai: dabbon ka order jawab ka hissa hai. `4 7 5 2` sahi hai, `4 2 5 7` galat hai, bhale dono me dabbe aage hain.
2. **Uthaaye gaye dabbon ki ginti.** Dabba tab uthaaya jaata hai jab uska aakhri slot uske pehle slot se alag ho. Jo dabba pehle se sahi jagah khada hai wo gina nahi jaata.

Dabba kahan jaayega, ye kaun tay karta hai? Sirf usse pehle ke dabbe. Agar kisi dabbe ke baayein `k` dabbe hain, to move ke baad wo slot `k + 1` me khada hota hai. To dabba apna slot theek tab rakhta hai jab **uske baayein koi khaali slot nahi**. Example me dabba 4 ke baayein kuch nahi hai, to wo rehta hai. Dabba 7 ke baayein 2 khaali slots hain, to use hilna padega.

Hal ka dhaancha, hal jaanne se pehle:

```
read n and a -> move the boxes to the front, same order -> zeros fill the rest -> print the rack, then the count
```

Tareeka abhi nahi pata, par ye pata hai ki kya andar jaata hai, kya bahar aata hai, aur "sahi" ka matlab kya hai.

> **Note:** Interview me code se pehle poochho: "Kya non-zero items ka order same rehna chahiye? In place chahiye, ya main doosra array use kar sakta hoon?" Yahan order rehna chahiye, aur lesson in-place tareeka maangta hai, bina doosre array ke.

### Input ke baare me sawaal

- Kitne slots? **1 se 2 · 10^5 tak.** 1 slot bhi allowed hai.
- Kya har slot khaali ho sakta hai? **Haan.** Tab kuch nahi hilta.
- Kya koi bhi slot khaali na ho, aisa ho sakta hai? **Haan.** Tab bhi kuch nahi hilta.
- Kya 2 dabbon ka code same ho sakta hai? **Haan.** Wo phir bhi 2 alag dabbe hain. Har ek order me apni jagah rakhta hai aur uthaaya jaaye to gina jaata hai.
- Code kitna bada? **10^9 tak.** Ye 32-bit `int` me aata hai, to array `int` ho sakta hai.

### Output ke baare me sawaal

- Pehli line kitni lambi? **Hamesha `n` numbers.** Zeros khiskaaye jaate hain, hataaye kabhi nahi.
- Ginti kitni badi ho sakti hai? **Zyada se zyada `n - 1`.** Agar slot 1 khaali hai aur baaki har slot me dabba hai, to saare `n - 1` dabbe hilte hain. Ye 2 · 10^5 se kam hai, to `int` kaafi hai, waise 64-bit counter se koi nuksaan nahi.
- Kya jawab unique hai? **Haan.** Dabbon ka order tay hai, to sirf 1 sahi rack hai.

Chhote sawaal, par har ek code badalta hai: order ka niyam kuch tricks ko bahar kar deta hai, "zeros khiskaate hain, hataate nahi" length tay karta hai, aur "same code wale alag dabbe hain" ka matlab hai hum dabbe ginte hain, codes nahi.

Ab basic samajh hai. Chalo hal ki taraf chalte hain.

## Hal tak pahuncho

Chalo pehle kuch cases haath se nikaalte hain.

**Example 1:** `4 0 0 7 0 5 2` → `4 7 5 2 0 0 0` aur `3`.

**Kyun ye example?** Isme gaps shuru me, beech me aur dabbon ke beech hain, ek dabba rehta hai (4) aur baaki alag-alag doori tak hilte hain. Ye itna chhota hai ki dimaag me aa jaaye, aur neeche ka dry run isi example par hai.

**Example 2:** `0 0 0 9` → `9 0 0 0` aur `1`.

**Kyun ye example?** Saare gaps akele dabbe se pehle hain. Ye sabse aasan case hai jisme kuch hilta hai, aur dikhata hai ki ek dabba ek hi lift me kai khaali slots laangh sakta hai.

**Example 3:** `6 2 8 0 0` → `6 2 8 0 0` aur `0`.

**Kyun ye example?** Kuch bhi nahi hilta. Laaparwaah counter jo har dabbe par, ya har baar "phir se likhe" dabbe par 1 jodta hai, yahan 0 ki jagah 3 print karta hai.

**Example 4:** `5 0 4 0 3 0` → `5 4 3 0 0 0` aur `2`.

**Kyun ye example?** Dabbe girte order me hain, 5, 4, 3. Jo tareeka unka order badalta hai wo turant dikh jaata hai, kyunki output girta hua nahi rehta. Ise hum ek lubhaane wale galat raaste ko pakadne ke liye use karenge.

Chalo Example 1 par index 0 se shuru karke haath se jawab banate hain. Hum baayein se daayein chalte hain aur yaad rakhte hain ki **agla dabba kahan khada hona chahiye**. Us jagah ko `w` kaho, slot 1 se shuru.

- Slot 1 me dabba 4 hai. Agla dabba slot 1 me khada hona chahiye. Wo pehle se wahin hai: koi lift nahi. Ab agla dabba slot 2 me jaayega.
- Slot 2 khaali hai. Chhod do.
- Slot 3 khaali hai. Chhod do.
- Slot 4 me dabba 7 hai. Use slot 2 me khada hona hai. 4 ≠ 2, to use uthao: 1 lift. Agli jagah: slot 3.
- Slot 5 khaali hai. Chhod do.
- Slot 6 me dabba 5 hai. Use slot 3 me khada hona hai. Lift: 2 lifts. Agli jagah: slot 4.
- Slot 7 me dabba 2 hai. Use slot 4 me khada hona hai. Lift: 3 lifts. Agli jagah: slot 5.

Dabbe slot 1 se 4 bharte hain, aur slot 5 se 7 me zeros aate hain. 3 lifts. Mel khaata hai.

Observations:

- **Har slot ko kam se kam ek baar dekhna padega**, kyunki kisi bhi slot me dabba ho sakta hai. To jawab kam se kam O(n) hai.
- **Dabbe ka naya slot "usse pehle ke dabbon ki ginti, plus 1" hai.** Hame kabhi aage dekhne ki zaroorat nahi.
- **Dabba theek tab uthaaya jaata hai jab uska padhne wala slot aur likhne wala slot alag hon.** Lift ki poori ginti bas yahi hai.
- **Jab likhne ki jagah padhne ki jagah se peeche ho, to unke beech ka har slot khaali hai.** Humne wo slots isiliye chhode kyunki wo 0 the. Yahi ek baat in-place swap ko safe banaati hai, jaise hum dekhenge.

### Brute force

Sabse seedha tareeka wahi karta hai jo koi insaan asli dabbon ke saath karega: jab bhi gap dikhe, uske baad ka sab kuch 1 kadam baayein dhakelo, aur gap ko end me rakh do.

```
end = n, i = 0
while i < end:
    if a[i] == 0:
        for j = i to end - 2: a[j] = a[j + 1]
        a[end - 1] = 0
        end = end - 1
    else:
        i = i + 1
```

Ye sahi hai. Har shift dabbon ka order rakhta hai, aur `end` chhota hota jaata hai taaki hum wahi zeros hamesha na dhakelte rahein. Shift ke baad hum usi `i` par rukte hain aur use phir se check karte hain, kyunki ab `a[i]` par nayi value baithi hai. Lift ki ginti ek alag aasan pass hai: wo dabbe gino jinke baayein kahin kam se kam 1 zero hai.

Ye kitna dheema hai? Har gap ke liye uske baad ka sab kuch shift hota hai. Sabse bura rack lo: 10^5 khaali slots, phir 10^5 dabbe. 10^5 me se har gap lagbhag 10^5 se 2 · 10^5 values shift karta hai, to kul lagbhag **1.5 · 10^10 moves**. C++ me bhi isme kai second lagte hain, aur limit 1 second hai. Hamare tests me theek yahi rack hai, to ye tareeka wahan time out hota hai. Chhote racks par ye theek hai, aur `brute.py` iska ek aasan rishtedaar hai: dabbon ko order me ek nayi list me jama karo, phir zeros se bhar do.

> **Note:** "Ek item hataane ke liye baaki ko shift karo" har item ke liye O(n) hai. Ise items ke loop ke andar karna O(n^2) hai. Jab loop ke andar shift dikhe, poochho ki kya ek doosra index seedhe aakhri jagah likh sakta hai.

### Optimal

Upar ka haath wala run hi tez idea hai. Hamare paas **2 positions thi jo ek hi disha me chalti thi**:

- `r`, **reader**, har slot ko ek baar, baayein se daayein dekhta hai.
- `w`, **writer**, wo slot hai jahan agla dabba khada hona chahiye. Ye sirf tab badhta hai jab dabba rakha jaaye.

`w` kabhi `r` se aage nahi jaata, kyunki har padhe gaye slot par hum zyada se zyada 1 dabba rakhte hain. To hamesha `w ≤ r`.

Slot `w` me dabba in place kaise "rakhein"? Hum `a[w]` aur `a[r]` ka **swap** karte hain. Swap safe kyun hai? Aakhri observation ki wajah se: jab `w < r`, to `w` se `r - 1` tak har slot padha gaya aur khaali mila. To `a[w]` 0 hai. Swap dabbe ko slot `w` me aur 0 ko slot `r` me rakhta hai. 0 reader ke peeche girta hai, us hisse me jise hum dabbon ki tarah phir kabhi nahi dekhte. Koi aur dabba laangha nahi jaata, to dabbon ka order bana rehta hai.

Jab `w == r`, dabba pehle se apni jagah par hai. Hum bas `w` aage badhaate hain, aur ye lift **nahi** hai.

```
w = 0, lifted = 0
for r = 0 to n - 1:
    if a[r] != 0:
        if r != w:
            swap a[w] and a[r]
            lifted = lifted + 1
        w = w + 1
print a, then lifted
```

Chalo Example 1 ko 0-based indices me chalate hain. `a = 4 0 0 7 0 5 2`.

- `r = 0`: dabba 4, `r == w = 0`. Koi swap nahi. `w = 1`.
- `r = 1`, `r = 2`: zeros. Kuch nahi hota; `w` 1 par rehta hai.
- `r = 3`: dabba 7, `r != w`. `a[1]` aur `a[3]` ka swap: `4 7 0 0 0 5 2`. `lifted = 1`, `w = 2`.
- `r = 4`: zero.
- `r = 5`: dabba 5. `a[2]` aur `a[5]` ka swap: `4 7 5 0 0 0 2`. `lifted = 2`, `w = 3`.
- `r = 6`: dabba 2. `a[3]` aur `a[6]` ka swap: `4 7 5 2 0 0 0`. `lifted = 3`, `w = 4`.

Rack `4 7 5 2 0 0 0` hai aur ginti 3 hai. Haath wale jaisa hi.

Example 3 dikhata hai ki `r != w` wala test kyun zaroori hai. `6 2 8 0 0`: `r = 0, 1, 2` ke liye har baar `w = r` hai, to na swap na lift. Phir 2 zeros. Hum rack waisa hi aur 0 print karte hain.

**Ye sahi kyun hai?** Slot `r` padhne se theek pehle rack dekho. Slot `0` se `w - 1` me theek wahi dabbe hain jo ab tak dikhe, usi order me jis me dikhe, aur slot `w` se `r - 1` saare 0 hain. Shuru me ye sach hai, jab `w = r = 0` aur dono hisse khaali hain. Agar `a[r]` 0 hai, to `r` aage badhta hai aur khaali hissa 1 se badhta hai. Agar `a[r]` dabba hai, to swap use pichhle dabbon ke theek baad aur 0 ko khaali hisse ke end me rakhta hai, phir `w` 1 se badhta hai. Dono hisse sach rehte hain. Jab `r`, `n` tak pahunchta hai, to slot `0` se `w - 1` me saare dabbe order me hain aur baaki 0 hain. Lift theek tab gini jaati hai jab dabbe ka purana slot `r` aur naya slot `w` alag hon.

Ab lubhaane wale galat raaste.

Pehla hai pair-sum problems wale **opposite-end pointers**: `l` baayein se 0 dhoondhta hai, `r` daayein se dabba dhoondhta hai, aur dono swap karte hain. Isse har dabba baayein aur har 0 daayein pahunch jaata hai. Example 4 aazmao, `5 0 4 0 3 0`. `l` slot 2 (ek 0) par rukta hai, `r` aakhri 0 chhodkar dabba 3 par rukta hai. Swap: `5 3 4 0 0 0`. **Lekin ye galat jawab hai!** Sahi rack `5 4 3 0 0 0` hai. Dabba 3 dabba 4 ko laangh gaya. Seekh: opposite-end pointers un problems ke liye hain jahan har taraf ke andar ka order maayne nahi rakhta, jaise 2 groups me baantna. Jab order rehna chahiye, to dono pointers ek hi disha me chalne chahiye.

Doosra galat raasta hai dabbon ko aage copy karna aur **zeros bhool jaana**: har dabbe ke liye `a[w++] = a[r]` likho, phir sirf `a[0..w-1]` print karo. Example 1 par ye `4 7 5 2` print karta hai, 7 ki jagah 4 numbers. Statement gaps ko khiskaata hai, mitaata nahi. Agar copy wala version use karo, to end me ek loop lagao jo slot `w` se `n - 1` tak 0 likhe, aur saare `n` print karo.

Teesra ginti me hai: sirf `r != w` par nahi, balki har dabbe par, ya har write par 1 jodna. Example 3 me 0 ki jagah 3 print hota hai.

> **Note:** Two pointers ki 2 shakalein hain. **Opposite ends** (`l` baayein se, `r` daayein se) sorted pairs aur aise batwaare ke liye hain jahan ek taraf ke andar order maayne nahi rakhta. **Same direction** (tez reader ke peeche dheema writer) un in-place filters ke liye hai jinhe order rakhna hai. Shakal is baat se chuno ki kya bachaana hai.

**C++: reader `r`, writer `w`, swap sirf tab jab dono alag hon.**

```cpp
int w = 0;
long long lifted = 0;
for (int r = 0; r < n; r++) {
    if (a[r] != 0) {
        if (r != w) {
            int t = a[w]; a[w] = a[r]; a[r] = t;
            lifted++;
        }
        w++;
    }
}
```

`ios::sync_with_stdio(false)` ke saath 2 · 10^5 numbers ek-ek `cout` se print karna theek hai; hamara reference line ko ek string me banakar ek baar print karta hai.

**Java: wahi loop.**

```java
int w = 0;
long lifted = 0;
for (int r = 0; r < n; r++) {
    if (a[r] != 0) {
        if (r != w) {
            int t = a[w]; a[w] = a[r]; a[r] = t;
            lifted++;
        }
        w++;
    }
}
```

Java me `StringBuilder` se print karo. `System.out.print` ko 2 · 10^5 baar bulaana dheema hai, aur 1 bada print tez hai.

## Code likho

Agar haath wala run saaf hai, to code chhota hai. Pehle sanity checks:

- Kya dono indices 0 se shuru hote hain aur sirf daayein chalte hain?
- Kya `w` sirf dabba rakhne par badhta hai, aur `r` har slot par?
- Kya swap sirf `r != w` par hota hai, aur lift bhi sirf tabhi gini jaati hai?
- Kya poora rack print hota hai, saare `n` numbers, zeros samet?
- Kya ginti apni alag doosri line par print hoti hai?

[[code-tabs]]

Saare 5 programs rack padhte hain, reader aur writer ke saath 1 pass chalate hain, aur rack aur ginti print karte hain. C++ aur Java pehli line ko print se pehle ek buffer me banate hain. JavaScript array ko spaces se jodta hai.

## Jaancho aur seekho

Chalo code ko Example 1 par chalakar dekhte hain ki writer pehle gap par rukta hai jab reader aage badhta hai.

[[visual:slide-dry-run]]

Dabba 4 slot 1 me rehta hai. Phir writer slot 2 par rukta hai jab reader 2 gaps paar karta hai. Dabba 7 swap hokar slot 2 me aata hai, dabba 5 slot 3 me, aur dabba 2 slot 4 me. Har swap ek 0 ko daayein bhejta hai.

**Time complexity:** O(n). Reader har slot ko ek baar dekhta hai, aur har baar O(1) kaam hota hai: zyada se zyada 1 comparison, 1 swap aur 1 jod. `n = 2 · 10^5` ke liye ye kuch laakh kadam hain, jabki shift wala brute force lagbhag 10^10.

**Space complexity:** array ke alawa O(1). Hum 2 indices aur 1 counter use karte hain.

Dilchasp observations:

- **Writer kabhi reader se aage nahi jaata.** Isiliye in place likhna safe hai.
- **Writer aur reader ke beech sab 0 hai.** Isiliye copy nahi, swap order rakhta hai.
- **Dabba theek tab uthaaya jaata hai jab uske baayein gap ho.** To ginti "pehle 0 ke baad ke dabbon ki sankhya" bhi hai.
- **Same direction order rakhta hai; opposite ends nahi.** Order ke niyam ne pointer ki shakal chuni.

Humne kaise test kiya:

- Brute force ne har chhota test check kiya.
- Girte order wale racks, jaise `5 0 4 0 3 0`, dono siron se swap wale idea ko pakadte hain.
- 0 wala har sample us program ko pakadta hai jo zeros chhod deta hai.
- Bina lift wale racks (sab khaali, sab bhare, pehle se packed) us ginti ko pakadte hain jo har dabbe par 1 jodti hai.
- `7 7 0 7 7` jaise repeat codes check karte hain ki dabbe gine jaate hain, codes nahi.
- 10^5 gaps ke baad 10^5 dabbon wala rack shift wale tareeke se lagbhag 10^10 moves karwata hai.
- Sabse badi ginti, `n - 1`, us rack se aati hai jiska akela gap slot 1 hai.

Aam galtiyan:

- Dono siron se swap karke order todna.
- Sirf dabbe print karna aur zeros kho dena.
- Na hile dabbe ke liye lift ginna.
- Har gap ke liye baaki array shift karna.
- `w` ko sirf dabbon par nahi, har slot par badhaana.

Is chapter ke related problems: `remove-repeat-tokens` (wahi reader aur writer, par writer pichhli rakhi value ke repeat chhodta hai), `remove-duplicates-at-most-twice` (writer value tabhi rakhta hai jab wo teesri copy na ho), aur `squares-of-sorted-signed` (jahan opposite ends sahi shakal hai).

Interview follow-ups:

- **Agar zeros ko aage jaana ho?** Wahi idea daayein se baayein chalao: reader aur writer dono `n - 1` se shuru hokar baayein chalte hain.
- **Agar 0 nahi, kisi value `x` ki har copy hataani ho?** `a[r] != 0` ko `a[r] != x` se badlo, aur writer ki aakhri position `w` nayi length hai.
- **Agar array me sabse kam writes chahiye?** Copy wala version har dabbe ko ek baar likhta hai aur end me zeros bharta hai; swap wala har lift par 2 values likhta hai aur apni jagah wale dabbon par kuch nahi. Apne rack par dono gino aur chuno.
- **Agar rack ek linked list ho?** List me 2 pointers rakho aur non-zero nodes ko order me jodo; kisi value ko hilaane ki zaroorat hi nahi.
- **Agar order maayne na rakhe?** Tab opposite-end swap theek hai aur kam swaps kar sakta hai.

**Revision card:** reader `r` har slot dekhta hai; writer `w` dabbe ki agli jagah hai; agar `a[r] != 0`: jab `r != w`, swap karo aur 1 gino; phir `w++`. O(n) time, O(1) space; zeros khiskaaye jaate hain, chhode kabhi nahi.

**Jab order bachaana ho, to tez reader ke peeche ek hi disha me dheema writer chalao: dono ke beech sab khaali hai, to swap kabhi kisi dabbe ko nahi laanghta.**
