## Samasya

**Students ek line me khade hain aur right ki taraf dekhte hain. Student `i` student `j` ko dekhta hai agar unke beech sab dono se strictly chhote hon. Har student ke liye gino ki wo kitne students dekhta hai. Ye indices ke stack se `O(n)` me karo.**

```text
Input           Output
2               3 1 1 2 1 0
6               0
5 3 4 4 2 6
1
7
```

`5` `3`, pehle `4` aur `6` ko dekhti hai. Pehla `4` sirf doosre `4` ko dekhta hai: wo `4` `4` se chhota nahi, to nazar wahin ruk jaati hai. Doosra `4` `2` aur `6` ko dekhta hai. Ek student wali line me koi kisi ko nahi dekhta.

## Samasya samjho

Seedhe code par mat koodo. Lesson ka stack poochhta tha "**agla** greater element kaun hai?": har element ka ek jawab. Ye samasya poochhti hai "main **kitne** dekh sakta hoon?", aur ek jagah se kai students dikh sakte hain. Phir bhi jawab usi stack se aata hai. Har pop ek dikha hua student hai, aur jo student pops ko rokta hai wo ek aur hai.

> **Note:** Interview me line ko bars ki tarah banao aur ek bar ke top se doosre bar ke top tak nazar ki line kheencho. Phir poochho: "kya barabar bar nazar rokta hai?" Yahan rokta hai, kyunki rule **strictly** chhota kehta hai.

Statement ko uske **key parts** me todte hain:

- Sab sirf **right** ki taraf dekhte hain.
- `i` `j` ko dekhta hai jab unke **beech** sab **dono se strictly chhote** hon. Doosre shabdon me: beech ka sabse lamba student `min(h[i], h[j])` se chhota hai.
- **Padosi** hamesha ek doosre ko dekhte hain: beech me koi nahi.
- Dono me se chhote wale ki **barabar** height ka student nazar **rokta** hai.
- Hum har student ke liye ek **ginti** print karte hain. Aakhri student ki ginti **`0`** hai.
- Ek input me kai lines hain, kul milakar zyada se zyada `10^5` students.

Koi bhi logic likhne se pehle, function ka shape likh lete hain jise hum bharenge:

```cpp
vector<int> countVisible(const vector<int>& h) {
    // walk from right to left
    // a stack keeps the students that someone further left could still see
    // the pops for student i are the students i sees, plus maybe one more
}
```

Abhi har line nahi pata. Par itna pata hai ki hum right se chalenge, kyunki `i` ka jawab sirf uske right wale students par depend karta hai.

### Input ke baare me sawaal

- Kya ek line me ek student ho sakta hai? **Haan.** Jawab `0` hai.
- Kya heights repeat ho sakti hain? **Haan**, aur barabar height nazar rok sakti hai.
- Kitne lambe? **10^6 tak**: seedha `int`. Hum heights sirf compare karte hain.
- Kitne students? Sab lines milakar **`10^5` tak**.

### Dekhne ke baare me sawaal

- Kya ek chhota student door ke lambe ko dekh sakta hai? **Haan**, agar beech me sab chhote student se bhi chhote hon. `2 1 5` me `2` `1` ke upar se `5` ko dekhta hai.
- Kya ek student apne jitne ya usse lambe kisi ke aage dekh sakta hai? **Nahi.** Wo insaan beech me hai, aur usse chhota nahi.
- Kya ek lamba student medium ke peeche chhote ko dekh sakta hai? **Nahi.** `9 5 3` me `5` `9` aur `3` ke beech hai, aur `5` `3` se chhota nahi.

> **Note:** Aakhri do jawab hi poora idea hain. Student `i` ki nazar pehle us student par **rukti** hai jo kam se kam `i` jitna lamba ho. Aur usse pehle `i` sirf un students ko dekhta hai jo apne se pehle walon sabse lambe hain.

Ab hum input aur output samajh gaye. Chalo hal dhoondhte hain.

## Hal tak pahuncho

Pehle kuch examples dekhte hain. Positions 0 se ginte hain.

```text
h = 1 2 3 4        ->   1 1 1 0
```

**Kyun ye example?** Ek chadhti line. Har student agle ko dekhta hai, jo lamba hai aur nazar rok deta hai. To har ginti `1` hai, aur aakhri `0`.

```text
h = 4 3 2 1        ->   1 1 1 0
```

**Kyun ye example?** Girti line bhi wahi gintiyan deti hai. `4` `3` ko dekhta hai, par `2` ko nahi: beech wala `3` `2` se lamba hai. To girti line bhi padosi ke baad sab chhupa deti hai. Sirf gintiyon se pata nahi chalta ki line kis taraf jaati hai.

```text
h = 4 4 9          ->   1 1 0
```

**Kyun ye example?** Barabar height rokti hai. Pehla `4` doosre `4` ko dekhta hai (padosi). Wo `9` ko nahi dekhta: doosra `4` beech me hai, aur `4` `min(4, 9) = 4` se strictly chhota nahi. Ye tie ka rule apne sabse chhote roop me hai.

Kuch observations:

- `i` se right dekhte hue nazar pehle us student par rukti hai jo **kam se kam `i` jitna lamba** ho. Wo student phir bhi dikhta hai (agar hai).
- Rukne se pehle `i` theek un students ko dekhta hai jo **apne se pehle walon sabse lambe** hain (`i + 1` se ginte hue). Inhe nazar ki **seedhiyan** kaho: har ek naya sabse lamba hai.
- Har `i` ke liye seedhiyan right ke sire se ek hi tareeke se milti hain. Yahi stack rakh sakta hai.

### Brute force

Har student se right ki taraf chalo aur ab tak ke sabse lambe guzre student ko yaad rakho. Student `j` dikhta hai agar wo sabse lamba `h[i]` aur `h[j]` dono se chhota ho.

```python
for i in range(n):
    seen = 0
    tallest_between = 0
    for j in range(i + 1, n):
        if tallest_between < min(h[i], h[j]):
            seen += 1
        tallest_between = max(tallest_between, h[j])
    ans[i] = seen
```

Ye sahi hai, aur chhote tests par hamara check hai. Par ye har jodi dekhta hai: lagbhag `n^2 / 2` steps. `10^5` students ke liye ye `5 · 10^9` steps hain, bahut slow.

### Optimal

**Right se left** chalo. Un students ka stack rakho jinhe aur left wala koi abhi bhi dekh sakta hai. Jab hum student `i` par hain, stack `i + 1` se nazar ki **seedhiyan** rakhta hai: top se neeche, har ek apne upar wale se strictly lamba hai. Top khud student `i + 1` hai.

Ab student `i` aata hai. Teen cheezein hoti hain.

1. **Chhote walon ko pop karo.** Jab tak top `h[i]` se strictly chhota hai, student `i` use dekhta hai. `i` aur us student ke beech sab usse chhote hain (wo seedhi hai) aur `h[i]` se bhi chhote, to rule poora hota hai. `i` ke aane ke baad aur left wala koi use nahi dekh sakta, kyunki ab `i` beech me khada hai aur lamba hai. To hum use pop karte hain aur 1 jodte hain.
2. **Rokne wale ko gino.** Agar ab stack khaali nahi, to uska top pehli seedhi hai jo **kam se kam `i` jitni lambi** hai. Student `i` use bhi dekhta hai: beech me sab dono se chhote hain. Nazar yahan rukti hai, to hum 1 jodte hain aur ginna band karte hain.
3. **Barabar heights.** Agar us top ki height **theek** `i` ki height jitni hai, to `i` ke left me koi use ab nahi dekh sakta: `i` beech me khada hai aur usse chhota nahi. To use bhi pop karte hain, dobara gine bina. Agar top `i` se lamba hai, to wo rehta hai: aur left wala koi lamba student `i` ke upar se use dekh sakta hai.

Aakhir me hum `i` push karte hain. Left walon ke liye `i` pehla student hai aur hamesha seedhi hai.

```python
for i in range(n - 1, -1, -1):
    seen = 0
    while stack and h[stack[-1]] < h[i]:
        stack.pop()
        seen += 1
    if stack:
        seen += 1
        if h[stack[-1]] == h[i]:
            stack.pop()
    ans[i] = seen
    stack.append(i)
```

**Ye sahi kyun hai?** Hum ek vaada nibhaate hain: student `i` ko sambhalne se pehle stack me theek `i + 1` se nazar ki seedhiyan hain, wo students jo `i + 1` aur apne beech sabse strictly lambe hain, sabse paas wala top par. Student `i` ek seedhi ko dekhta hai agar usse paas ki saari seedhiyan `h[i]` se chhoti hon. To `i` `h[i]` se chhoti saari seedhiyan dekhta hai, aur pehli seedhi jo kam se kam utni lambi ho. Ye theek pops plus ek hai. `i` ke baad, `i` se seedhiyan hain: khud `i`, phir purani seedhiyan jo `h[i]` se **strictly lambi** hain. Pops ne chhoti hata di, equal pop ne same height wali hata di, aur push ne `i` jod diya. Agle student ke liye vaada bana rehta hai.

Chalo sample 1, `h = 5 3 4 4 2 6`, par haath se chalate hain. Stack indices dikhata hai, colon ke baad heights, top right me.

```text
i  h[i]  what happens                               seen  stack after
5  6     stack empty: sees nobody                   0     5:6
4  2     6 is not < 2; blocker 6, seen +1           1     5:6 4:2
3  4     pop 4:2, seen +1; blocker 6, seen +1       2     5:6 3:4
2  4     4 is not < 4; blocker 3:4, seen +1;        1     5:6 2:4
         equal height: pop 3:4
1  3     4 is not < 3; blocker 2:4, seen +1         1     5:6 2:4 1:3
0  5     pop 1:3 (+1), pop 2:4 (+1);                3     5:6 0:5
         blocker 6, seen +1
```

Gintiyan `3 1 1 2 1 0` hain, jaisa expected tha. `i = 2` dekho: doosra `4` (index 3) stack par tha, aur pehla `4` (index 2) use dekhta hai aur phir hata deta hai. Jab baad me `5` aati hai, doosra `4` ja chuka hai, to `5` use nahi ginti. Yahi tie ka rule kaam kar raha hai.

> **Note:** Teen steps ek student ke baare me teen baaton se milte hain: "main apne se chhote har us student ko dekhta hoon jo seedhi hai", "main pehle us student ko dekhta hoon jo chhota nahi", aur "main apni hi height wale ko apne peeche chhupa deta hoon". Har baat code ki ek line hai.

#### Ek galat mod: rokne wale ko bhool jaana

Pehli koshish aksar sirf pops ginti hai:

```python
while stack and h[stack[-1]] < h[i]:
    stack.pop()
    seen += 1
```

`1 2 3 4` me ye `0 0 0 0` deta hai, jabki har student agle ko dekhta hai. Rokne wala wo student hai jo nazar **rokta** hai, aur jo tumhari nazar rokta hai use tum dekhte ho. **Seekh: jab loop kisi element par rukta hai, to poochho ki kya wo element khud jawab ka hissa hai.**

#### Ek galat mod: barabar heights rakhna

Ab rokne wala gina jaata hai, par barabar wala kabhi hataya nahi jaata. `5 4 4` me doosra `4` stack par pehle `4` ke neeche reh jaata hai. Jab `5` aati hai, wo dono ko pop karke 2 ginti hai. Par pehla `4` `5` aur doosre `4` ke beech khada hai, aur `4` `min(5, 4) = 4` se chhota nahi. Sahi ginti 1 hai. **Seekh: stack me sirf wo students hone chahiye jo abhi bhi dikh sakte hain. Har step ke baad poochho "abhi kaun adrishya hua?"**

#### Ek galat mod: barabar heights ko pop karke ginna

Ek aur koshish `<=` se pop karti hai aur har pop ginti hai, phir rokne wala jodti hai. `4 4 9` me pehla `4` doosre `4` ko pop karta hai (ginti 1), phir `9` ko rokne wala maanta hai (ginti 2). Par doosra `4` `9` ko rokta hai: sahi ginti 1 hai. Barabar student ko nazar khatam karni chahiye, uske aar-paar nahi jaana chahiye. **Seekh: barabar height dikhti bhi hai aur deewar bhi hai. Code ko use rokne wala maanna chahiye, chhoton me se ek nahi.**

## Code likho

Agar examples aur plan ho gaye, to ye hissa aasaan hai. Likhne se pehle kuch sanity checks:

- Kya hum right se left chalte hain? Haan: `i` `n - 1` se `0` tak neeche.
- Kya pop ki condition strictly `<` hai? Haan: sirf chhote students paar hote hain.
- Kya stack khaali na ho to rokne wale ke liye 1 jodte hain? Haan.
- Kya same height wale rokne wale ko hatate hain? Haan, use ginne ke baad.
- Kya aakhir me `i` push karte hain? Haan, hamesha.
- Kya nayi line khaali stack se shuru hoti hai? Haan.

C, Java aur JavaScript versions stack ko ek `int` array aur `top` index me rakhte hain, lesson ke do-line stack ki tarah.

[[code-tabs]]

Dekho ye hissa kitna chhota hai. Asli kaam sochne me tha.

## Jaancho aur seekho

Chalo pehle sample par code ko step by step dekhte hain: har pop ek dikha hua student hai, har rokne wala ek aur, aur barabar height stack se nikal jaati hai.

[[visual:assembly-line-dry-run]]

### Time complexity kya hai?

Har index ek baar push hota hai. Wo stack se do tareeke se nikal sakta hai: `while` loop me pop, ya equal pop. Dono me wo zyada se zyada ek baar nikalta hai. To zyada se zyada `n` pushes aur `n` pops hain, aur har student par thoda sa fixed kaam. Time complexity har line ke liye `O(n)` hai aur kul `O(N)`, `N ≤ 10^5`.

### Space complexity kya hai?

Stack zyada se zyada `n` indices rakhta hai, aur jawab `n` numbers lete hain: `O(n)`.

### Dilchasp observations

- Stack top se neeche hamesha **strictly** chadhta hai. Equal pop hi use strict rakhta hai.
- Saari gintiyon ka jod `2n` se kam hai. Har jodi "i j ko dekhta hai" ya to ek pop hai (har index zyada se zyada ek baar pop hota hai) ya ek rokne wala (har student ka ek). To dikhne wali jodiyan `2n` se kam hain, jabki kul lagbhag `n^2 / 2` jodiyan hain.
- Kisi student ki ginti uske left walon par depend nahi karti. Isiliye right se pahunchte hi hum `i` ko khatam kar sakte hain.
- Chadhti aur girti dono lines saare `1` deti hain. Jin lines me 1 se badi kai gintiyan hain, unme chhoton ki "ghaati" ke aage lambe students hote hain.

### Aam galtiyan

- Sirf pops ginna aur rokne wale ko bhool jaana.
- Barabar height kabhi na hatana, to aur left ka lamba student ek chhupe student ko gin leta hai.
- `<=` se barabar heights pop karna aur unhe paar hua ginna, to nazar barabar student ke aar-paar chali jaati hai.
- Left se right chalna par pops ko naye student me jodna: left se, pops batate hain ki naye student ko kaun dekhta hai, ye nahi ki wo kise dekhta hai.
- C ya Java me pichhli line ka `top` rakh lena.

### Hamare tests kin edge cases ko check karte hain

Ek student, do students (barabar aur alag), chadhti aur girti lines, saari heights barabar, lambe student ke aage barabar padosi, ghaati ka shape jahan left ka sira bahut dekhta hai, barabar heights ke runs, `10^4` chhoti lines, aur `10^5` students ki lines.

### Ek lamba haath ka run: ek ghaati

`h = 6 2 3 1 4 6` lo. Jawab `4 1 2 1 1 0` hai. Pehla `6` `2`, `3`, `4` dekhta hai (har ek apne se pehle walon se lamba) aur phir aakhri `6`, jo uske jitna lamba hai aur nazar rokta hai. Code me `i = 0` par stack `5:6 4:4 2:3 1:2` hai (top right me), to `6` `2`, `3` aur `4` ko pop karta hai, phir aakhri `6` ko rokne wala ginta hai aur hata deta hai, kyunki uski height same hai. Aage padhne se pehle ise kagaz par follow karo: ye samasya ka har rule ek baar use karta hai.

### Khud test karo: stress test

Ek chhota random test maker likho jisme heights `1` se `3` tak hon aur lines 1 se 8 students ki, brute force aur tez code chalao, aur milao. Sirf teen heights ke saath barabar students har jagah hote hain, aur upar ka har galat mod kuch dozen koshishon me fail hota hai. Badi random heights lagbhag kabhi repeat nahi hoti, to wo tie wale bugs chhupa deti.

### Right se kyun chalein?

Kya hum left se right chal sakte hain, lesson ke "days to wait" pass ki tarah? Haan, wo bhi kaam karta hai. Tab students stack par rukte hain, aur naya student `j` har us rukne wale student ki ginti me 1 jodta hai jise wo pop karta hai (wo use dekhte hain, aur ab wo unse baaki line chhupa deta hai), aur unke neeche wale rokne wale me 1 jodta hai (wo bhi use dekhta hai). Tab gintiyan sirf line ke aakhir me poori hoti hain, aur har student ki ginti kai chhote tukdon me likhi jaati hai. Right se, ginne wala student naya wala hai, aur jo students wo dekhta hai wo theek wahi hain jinhe wo hatata hai, to uski ginti us tak pahunchte hi poori ho jaati hai. Dono directions wahi pops karti hain. **Wo direction chuno jisme jawab likhna sabse aasaan ho, aur doosri ko dimaag me check karo.**

### Interview follow-ups

- "Ek doosre ko dekhne wale students ki saari jodiyan gino." Gintiyan jodo; ye `2n` se kam hai.
- "Students dono taraf dekhte hain." Ulti line par wahi code chalao aur dono gintiyan jodo.
- "Barabar heights nahi roktin." Rule badlo "beech me sab chhote wale se chhote ya barabar hain": tab barabar students nazar jaane dete hain, aur stack barabar heights bhi rakhta hai.
- "Har ek jis sabse door student ko dekhta hai use print karo." Agar rokne wala hai to wahi, warna aakhri pop hua student.

**Reflection ek naye idea ko purane se jodta hai: lesson ka stack har element ka ek "next greater" dhoondhta tha; yahan wahi pops gine jaate hain, aur jo element pops rokta hai wo bhi gina jaata hai, to jo stack "agla kaun hai" batata hai wahi "agle se pehle kitne" bhi batata hai.**
