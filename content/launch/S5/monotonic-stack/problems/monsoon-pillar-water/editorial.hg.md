## Samasya

**Chaudai 1 ke pillars ki ek row agal-bagal khadi hai. Baarish ke baad kisi pillar ke upar paani uske left ke sabse lambe aur right ke sabse lambe pillar me se chhote tak khada hota hai. Har row ka kul paani print karo. Ye kaam ek stack se karo jo paani ko flat layers me bharta hai.**

```text
Input           Output
2               7
6               0
3 0 2 0 4 1
3
5 5 5
```

`3 0 2 0 4 1` me `3` aur `4` ke beech paani level `3` tak chadhta hai: har `0` ke upar `3` units aur `2` ke upar `1` unit. Chapti row `5 5 5` kuch nahi rokti.

## Samasya samjho

Seedhe code par mat koodo. Ek hi paani ko dekhne ke do tareeke hain. **Column view** har pillar se poochhta hai, "mere upar paani kitna ooncha khada hai?". **Layer view** har gaddhe se poochhta hai, "ye paani ki kaunsi flat slab rokta hai, kis deewar se kis deewar tak?". Statement column view deta hai. Stack layer view ke saath kaam karta hai. Dono ka jod ek hi aata hai, aur iski wajah dekhna is samasya ka dil hai.

> **Note:** Interview me pillars ko kagaz par bars ki tarah banao aur paani ko shade karo. Phir poochho: "yahan paani ka level kaun tay karta hai, left side ya right side?" Jawab, "do sabse lambi deewaron me se chhoti", wahi rule hai jo har tareeka use karta hai.

Statement ko uske **key parts** me todte hain:

- Pillars ek row me khade hain, har ek **1 unit chauda**, ek doosre ko chhoote hue.
- Pillar `i` ke upar paani **`min(tallest on the left, tallest on the right)`** tak khada hota hai, dono taraf `i` ko bhi ginte hue.
- To pillar `i` ke upar paani wo level **minus `h[i]`** hai, kabhi negative nahi.
- Row ke **siron** par paani beh jaata hai.
- Heights **`0`** ho sakti hain (khaali zameen).
- Hum **kul** print karte hain, jo `2^31` paar kar sakta hai.

Koi bhi logic likhne se pehle, function ka shape likh lete hain jise hum bharenge:

```cpp
long long trappedWater(const vector<long long>& h) {
    // a stack of pillars that can still be a left wall
    // when a taller pillar comes, the pillar on top is a floor: fill one flat layer above it
    // the layer reaches from the new top (left wall) to the new pillar (right wall)
}
```

Abhi har line nahi pata. Par itna pata hai ki ek pass hai, indices ka ek stack, aur 64-bit kul.

### Input ke baare me sawaal

- Kya row me 1 ya 2 pillars ho sakte hain? **Haan.** Tab koi paani nahi ruk sakta: jawab `0` hai.
- Kya height `0` ho sakti hai? **Haan.** Wo bas zameen hai.
- Kitne lambe? **`10^6` tak.**
- Kitne pillars? Saari rows milakar **`10^5` tak**.

### Paani ke baare me sawaal

- Kya sabse lambe pillar ke upar paani ruk sakta hai? **Nahi.** Uska level uski apni height hai, to wo apne upar `0` rokta hai.
- Kya paani **chhoti** deewar ke upar se beh jaata hai? **Haan.** Level do sabse lambi deewaron ka minimum hai.
- Kitna paani ho sakta hai? Lagbhag `10^5 · 10^6 = 10^11` units tak, agar do bahut lambi deewarein ek lamba, neecha beech rokein. Ye `int` me nahi aata.

> **Note:** "Heights `int` me aa jaati hain, to jawab bhi aa jaayega" yahi jaal hai. Jawab `10^5` tak numbers ka jod hai, har ek `10^6` tak. Poochho ki **jod** kitna bada ho sakta hai, sirf inputs nahi.

Ab hum input aur output samajh gaye. Chalo hal dhoondhte hain.

## Hal tak pahuncho

Pehle kuch examples dekhte hain. Pillars 0 se ginte hain.

```text
h = 3 0 2 0 4 1        ->   7
```

**Kyun ye example?** Ye sample 1 hai. `3` aur `4` ke beech level `3` hai, jo **left** deewar tay karti hai, chhoti wali. Aakhri pillar `1` ke right me koi lamba pillar nahi, to wo kuch nahi rokta.

```text
h = 2 0 3              ->   2
```

**Kyun ye example?** Sabse chhota case jahan dono deewarein alag hain. `0` ke upar paani `2` tak pahunchta hai, `3` tak nahi: wo left deewar ke upar se beh jaata hai. Jo tareeka naye, lambe deewar tak bharta hai wo `3` paata hai.

```text
h = 3 0 0 3            ->   6
```

**Kyun ye example?** Ek flat pool, do pillars chauda. Layer wale tareeke ko depth `3` ko **chaudai** `2` se guna karna chahiye. Chaudai bhoolne se `3` milta hai.

Aur do jaldi wale: chadhti row `1 2 3 4 5` aur girti row `0` rokti hain: kabhi dono taraf lambi deewar nahi hoti.

Kuch observations:

- Paani ko **dono** taraf deewar chahiye. Jis pillar ki ek taraf kuch lamba nahi, wo kuch nahi rokta.
- Pillar ke upar level do sabse lambi deewaron me se chhoti tay karti hai.
- Pool me paani **flat** hota hai: wo do deewaron ke beech horizontal slabs banata hai.

### Brute force

Column view ek seedha program deta hai. Har pillar ke liye left chalkar wahan ka sabse lamba pillar dhoondho, right chalkar wahan ka sabse lamba, aur `min(left, right) - h[i]` jodo.

```python
for i in range(n):
    left_max = max(h[:i + 1])
    right_max = max(h[i:])
    total += min(left_max, right_max) - h[i]
```

Ye sahi hai, chhota hai, aur chhote tests ke liye hamara checker hai. Par har pillar poori row chalta hai: `10^5` pillars ke liye lagbhag `n^2 = 10^10` steps. Bahut slow.

Column view ka ek jaana-maana `O(n)` sudhaar hai: saare left maximums ek pass me aur saare right maximums doosre pass me nikaalo, aur do arrays me rakho. Hum aakhir me us par wapas aayenge. Is chapter me hum **stack** seekhte hain, jo paani ko layer-dar-layer bharta hai, aur jo un sawaalon ka bhi jawab deta hai jo column view nahi de sakta, jaise "har pool kitna chauda hai?".

### Optimal

Pillars ko left se right chalo. Un pillars ka stack rakho jo abhi bhi kisi pool ki **left deewar** ho sakte hain. Unki heights neeche se upar **kabhi nahi badhti**: jo pillar apne baad wale se neecha hai wo ab deewar nahi, wo **farsh** hai.

Jab pillar `i` aata hai:

1. Jab tak top pillar `h[i]` se **strictly neecha** hai, wo farsh hai. Use pop karo; use `bottom` kaho.
2. Agar ab stack khaali hai, to left deewar nahi: `bottom` ke upar ka paani left me beh jaata hai. Pop karna band karo.
3. Warna naya top left deewar hai, `left`. `left` aur `i` ke beech, farsh `bottom` ke upar, paani ek flat **layer** banata hai:
   - **chaudai** `= i - left - 1` (do deewaron ke strictly beech ke pillars),
   - **gehraai** `= min(h[left], h[i]) - h[bottom]` (farsh se chhoti deewar tak).
   `width · depth` jodo.
4. Pops ke baad `i` push karo. Wo baad ke pillars ke liye deewar ho sakta hai.

```python
for i in range(len(h)):
    while stack and h[stack[-1]] < h[i]:
        bottom = stack.pop()
        if not stack:
            break
        left = stack[-1]
        width = i - left - 1
        depth = min(h[left], h[i]) - h[bottom]
        water += width * depth
    stack.append(i)
```

**Layers jodkar sahi kul kyun banta hai?** Paani ko slabs ki tarah socho. Har pop wo slab bharta hai jo **seedhe farsh `bottom` par** baithi hai, un sabse paas wali deewaron ke beech jo usse lambi hain: stack par uske neeche `left`, aur `i`, right me pehla lamba pillar. `left` aur `i` ke beech sab `h[bottom]` se ooncha nahi, kyunki wo pillars pehle pop hue farsh the. To height `h[bottom]` se `min(h[left], h[i])` tak ki slab poori chaudai me paani se bhari hai. Agla pop uske upar wali slab bharta hai, zyada chaudai aur oonche farsh ke saath. Paani ki har unit theek ek slab me hai: wo jiska farsh uske neeche ka sabse ooncha farsh hai. To slabs jodkar column wala kul banta hai.

Chalo sample 1, `h = 3 0 2 0 4 1`, par haath se chalate hain. Stack indices unki heights ke saath dikhata hai.

```text
i  h[i]  what happens                                               water  stack
0  3     push 0                                                     0      0:3
1  0     3 is not < 0; push 1                                       0      0:3 1:0
2  2     pop 1 (0 < 2): left 0, width 2-0-1 = 1,
         depth min(3,2)-0 = 2, layer 2                              2      0:3
         3 is not < 2; push 2                                       2      0:3 2:2
3  0     push 3                                                     2      0:3 2:2 3:0
4  4     pop 3 (0 < 4): left 2, width 4-2-1 = 1,
         depth min(2,4)-0 = 2, layer 2                              4      0:3 2:2
         pop 2 (2 < 4): left 0, width 4-0-1 = 3,
         depth min(3,4)-2 = 1, layer 3                              7      0:3
         pop 0 (3 < 4): no left wall, the rest runs off             7      (empty)
         push 4                                                     7      4:4
5  1     push 5                                                     7      4:4 5:1
```

Kul `7` hai. Aur ye rahi teeno layers, pillars par bani hui (`#` eent hai, digits layers hain jis order me bhari gayin, `.` hawa hai):

```text
level 4   . . . . # .
level 3   # 3 3 3 # .
level 2   # 1 # 2 # .
level 1   # 1 # 2 # #
          0 1 2 3 4 5
```

Layer 1 pillar 1 ke upar `2 x 1` slab hai, jo pillar 2 aane par bhari. Layer 2 pillar 3 ke upar `2 x 1` slab hai, jo pillar 4 aane par bhari. Layer 3 level 3 par pillars 1, 2 aur 3 ke upar `1 x 3` slab hai, jo theek baad, pillar 4 se hi bhari. Column view wahi squares ginta hai: pillar 1 ke upar `3`, pillar 2 ke upar `1`, pillar 3 ke upar `3`.

> **Note:** Column view har pillar ko zameen se upar bharta hai; stack har pool ko farsh se upar, ek slab ek baar me, bharta hai. Dono wahi squares alag order me ginte hain. Jab do tareeke kisi chhote case par alag jawab dein, to squares banao.

#### Ek galat mod: chaudai bhoolna

Koi har pop par sirf `depth` jodta hai, jaise har slab ek pillar chaudi ho. `3 0 0 3` par stack doosra `0` pop karta hai (gehraai `0` ki slab, kyunki pehla `0` left deewar hai) aur phir pehla `0`, `left = 0` ke saath: gehraai `3`, chaudai `2`. Sirf gehraai jodne se `6` ki jagah `3` milta hai. **Seekh: slab ek rectangle hai. Uska area chaudai guna oonchaai hai, aur chaudai do deewaron se aati hai.**

#### Ek galat mod: nayi deewar tak bharna

Ek aur koshish gehraai `h[i] - h[bottom]` leti hai: "naya pillar lamba hai, to paani wahan tak pahunchta hai". `2 0 3` par ye `2` ki jagah `3` deta hai. Paani left deewar ke upar se beh jaata hai, jo chhoti hai. **Seekh: level chhoti deewar tay karti hai. Har pool ki do deewarein hain, aur dono dekhni hain.**

#### Ek galat mod: `int` kul

Stack sahi hai, par `water` ek `int` hai. `10^5` pillars ke siron par height `10^6` ke do pillars aur beech me height `0` lagbhag `10^11` units rokte hain, `2147483647` se bahut aage. **Seekh: jab bahut saare products jodo, to type chunne se pehle sabse bade kul ka andaaza lagao.**

## Code likho

Agar examples aur plan ho gaye, to ye hissa aasaan hai. Likhne se pehle kuch sanity checks:

- Kya hum tab tak pop karte hain jab tak top `h[i]` se **strictly** neecha ho? Haan.
- Pop ke baad, kya stack khaali ho to rukte hain? Haan: left deewar nahi.
- Kya chaudai `i - left - 1` hai? Haan.
- Kya gehraai `min(h[left], h[i]) - h[bottom]` hai? Haan, kabhi negative nahi.
- Kya kul 64-bit hai? Haan: `long long` / `long`. JavaScript me `Number` `2^53` tak exact hai, jo kaafi hai.
- Kya har row khaali stack se shuru hoti hai? Haan.

[[code-tabs]]

Dekho ye hissa kitna chhota hai. Asli kaam sochne me tha.

## Jaancho aur seekho

Chalo pehle sample par code ko step by step dekhte hain: farsh pop hote hain, har pop do deewaron ke beech ek flat layer bharta hai, aur kul `7` tak badhta hai.

[[visual:monsoon-water-dry-run]]

### Time complexity kya hai?

Har pillar ek baar push aur zyada se zyada ek baar pop hota hai, aur har pop thoda sa fixed kaam karta hai. To time complexity har row ke liye `O(n)` hai aur kul `O(N)`, `N ≤ 10^5`: lagbhag `2 · 10^5` stack moves, dono taraf scan wale tareeke ke `10^10` steps ke muqable.

### Space complexity kya hai?

Stack zyada se zyada `n` indices rakhta hai: `O(n)`.

### Dilchasp observations

- Stack ki heights neeche se upar kabhi nahi badhti. Wahan ruke pillars mumkin left deewarein hain, har ek apne neeche wale se chhota ya barabar.
- Barabar left deewar wala pop gehraai `0` ki slab deta hai. Wo kuch nahi jodta, to `<` ki jagah `<=` par pop karna bhi sahi kul deta hai. Hum `<` rakhte hain taaki barabar pillars deewar bane rahein, jo sochne me aasaan hai.
- Row ka sabse lamba pillar apne baad ke kisi pillar se kabhi pop nahi hota (uske baad kuch strictly lamba nahi). Wo baaki row ke liye deewar ki tarah stack par rehta hai.
- Har slab theek us pal bharti hai jab uski right deewar aati hai. To pool ka paani uski right deewar padhte hi poora ho jaata hai; baad me kuch use nahi badalta.
- Kul zyada se zyada `(n - 2) · max(h)` hai, aur ye tab milta hai jab do barabar lambi deewarein zeros ki row rokti hain.

### Aam galtiyan

- Chaudai ke bina gehraai jodna.
- Chhoti deewar ki jagah naye pillar tak bharna.
- Pop ke baad stack khaali ho to na rukna (khaali stack ka `st.back()` padhna).
- `int` kul.
- Pops se pehle `i` push karna, to naya pillar khud ki left deewar ban jaata hai.
- C ya Java me rows ke beech stack saaf karna bhoolna.

### Hamare tests kin edge cases ko check karte hain

1 aur 2 pillars ki rows, `0` ki heights, saari heights barabar, chadhti aur girti rows, alag height ki do deewaron ke beech ek pool (chhoti tay karti hai), ek chauda flat pool (chaudai), barabar heights ki seedhiyan, chapti zameen par lambe spikes, `10^5` pillars ka ek katora jiska kul `2^31` paar karta hai, aur ek input me `10^4` chhoti rows.

### Ek lamba haath ka run: sample 2

`h = 4 1 1 0 2 1 3` lo, jawab `10`. Pillars 1, 2 aur 3 push hote hain (heights `1, 1, 0`; barabar `1` dono rehte hain). Pillar 4 (`2`) pillar 3 (`0`) ko pop karta hai: left deewar pillar 2 (`1`), chaudai `1`, gehraai `min(1, 2) - 0 = 1`, layer `1`. Phir pillar 2 (`1`) ko pop karta hai: left deewar pillar 1 (`1`), chaudai `2`, gehraai `min(1, 2) - 1 = 0`. Phir pillar 1 (`1`): left deewar pillar 0 (`4`), chaudai `3`, gehraai `min(4, 2) - 1 = 1`, layer `3`. Pillar 5 (`1`) push hota hai. Pillar 6 (`3`) pillar 5 ko pop karta hai: left deewar pillar 4 (`2`), chaudai `1`, gehraai `min(2, 3) - 1 = 1`, layer `1`. Phir pillar 4 (`2`): left deewar pillar 0, chaudai `5`, gehraai `min(4, 3) - 2 = 1`, layer `5`. Kul: `1 + 0 + 3 + 1 + 5 = 10`. Pool me ek ke upar ek paanchon layers dekhne ke liye squares banao.

### Slow idea itna slow kyun hai?

Har pillar ke liye wo poori row do baar chalta hai. Pillar `i` ke baare me jo seekhta hai, pillar `i + 1` ke liye kuch dobara use nahi hota, jabki unke left maximums me zyada se zyada ek pillar ka farak hai. Stack sab kuch dobara use karta hai: ek farsh, ek baar upar bhar jaane ke baad, pop ho jaata hai aur phir kabhi dekha nahi jaata. Anti tests par slow scan ko lagbhag `10^10` steps chahiye, jo C++ me bhi minute hain, jabki stack milliseconds me khatam hota hai.

### Khud test karo: stress test

1 se 10 pillars ki random rows banao jinki heights `0` se `4` tak hon, aur brute force se milao. Chhoti heights barabar pillars aur flat pools ko aam banati hain. Upar ka har galat mod kuch dozen rows me fail hota hai. `int` jaal ke liye chhote tests bekaar hain: `10^5` pillars ki ek row banao, dono siron par `10^6` aur beech me `0`, aur check karo ki jawab `99998 · 10^6` hai.

### Tests kaise bane

Generator kai shapes ki rows banata hai: random heights; ek katora, do lambi deewaron aur neeche beech ke saath, jiska kul `2^31` paar karta hai; chadhti aur girti rows, jo kuch nahi rokti; barabar heights ki seedhiyan; chapti zameen par lambe spikes, jo chaude pools banate hain; aur chhoti left deewar ke saath lambi right deewar, jahan level left deewar tay karti hai. Literal tests chaudai ke liye `3 0 0 3`, chhoti deewar ke liye `2 0 3`, aur chhoti rows jodte hain.

### Ek aur tareeka: do arrays, ya do pointers

Column view ka bhi `O(n)` hal hai: ek pass me `leftMax[i]` = `h[0..i]` ka sabse lamba, doosre me `rightMax[i]` = `h[i..n-1]` ka sabse lamba, aur jawab `min(leftMax[i], rightMax[i]) - h[i]` ka jod hai. Andar ki taraf chalte do pointers ke saath arrays bhi nahi chahiye. Is samasya ke liye dono achhe jawab hain. Stack jaanne layak hai kyunki wo sirf columns nahi, **pools** dekhta hai: use har slab ki dono deewarein pata hain, to wo "sabse bada pool kitna chauda hai?" ya "ye pool kaunsi deewar band karti hai?" ka jawab de sakta hai, aur uska pattern (farsh pop karo, dono taraf ki deewarein dekho) wahi hai jo humne histogram ke liye use kiya.

### Har language me

- **C++**: stack ke liye `vector<int>`, kul aur `width · depth` ke liye `long long`.
- **Java**: `top` index wala `int[]` stack; `width` aur `depth` ko `long` banao taaki product 64 bits me nikle.
- **Python**: stack ke liye list; integers kabhi overflow nahi hote.
- **C**: heights aur stack ke liye static arrays; kul ke liye `long long`.
- **JavaScript**: stack ke liye `Int32Array`; kul `2^53` se neeche rehta hai, to seedha number exact hai.

### Stack kya rakhta hai, shabdon me

Pillar `i` par stack `i` se pehle ke wo pillars rakhta hai jo `i - 1` tak **apne baad ke har pillar se lambe ya barabar** hain. Neeche se padho to wo ab tak ka sabse lamba pillar, phir uske baad ka sabse lamba, aur aise hi hain: right ki taraf utarti ek seedhi. Inme se har ek abhi bhi left deewar ho sakta hai, kyunki uske baad kuch lamba nahi. Jo stack par nahi hai wo pehle hi "doob" chuka: uske baad ek lamba pillar aaya, aur uske upar ka paani uski deewaron ke level tak bhar gaya.

Jab pillar `i` aata hai, wo seedhi ki un sidhiyon ko pop karta hai jo usse neechi hain. Har pop hui seedhi farsh hai, aur uske neeche wali seedhi uski left deewar. Pops sabse neechi seedhi se upar ki taraf chalte hain, to slabs pool ke neeche se upar ki taraf bharti hain, har ek pichhli se zyada chaudi.

### Strictly neecha kyun?

Hum sirf tab tak pop karte hain jab tak top `h[i]` se **strictly** neecha ho. Agar top ki height `h[i]` jitni hai, to wo `i` ke liye farsh nahi: uske aur `i` ke beech uske upar paani nahi ruk sakta, kyunki unke beech paani ka level zyada se zyada unki saajhi height hoga. To wo deewar bana rehta hai, aur `i` uske upar push hota hai. Use phir bhi (`<=` se) pop karna gehraai `0` ki slab deta, nuksaan-rahit par bekaar. Strict version chitra saaf rakhta hai: stack deewaron ki seedhi hai, aur har pop asli farsh hai.

### Khud ko jaancho

Jawab padhne se pehle inhe stack ke saath hal karo.

- `5 0 5 0 5`: gehraai `5` ke do pools, har ek ek pillar chauda. Jawab `10` hai. Beech wala `5` pehle `5` ke upar push hota hai (barabar heights), aur doosre pool ki left deewar banta hai.
- `1 0 0 2`: left deewar chhoti hai. Pehla pop (doosra `0`) gehraai `0` ki slab deta hai; doosra pop (pehla `0`) chaudai `2`, gehraai `min(1, 2) - 0 = 1` deta hai. Jawab `2` hai.
- `0 2 0 2 0`: siron ke zeros kuch nahi rokte (unke bahar deewar nahi). Beech ka `0` `2` rokta hai. Jawab `2` hai.
- `4 2 0 3 2 5`: `3` do slabs bharta hai (`0` ke upar `2`, phir `2` aur `0` ke upar `1 · 2`), aur `5` do aur bharta hai (doosre `2` ke upar `1`, phir level `4` par `1 · 4`). Jawab `2 + 2 + 1 + 4 = 9` hai. Column view se check karo: pillars 1 se 4 ke upar paani ka level `4` hai, to paani `2 + 4 + 1 + 2 = 9` hai.

Agar tumhari ginti code se alag ho, to squares banao aur har slab ko waise rang do jaise stack use bharta hai. Dono views ko theek wahi squares dhakne chahiye.

### Jab left deewar na ho to kya hota hai?

Jab pop stack ko khaali kar deta hai, to pop hua pillar ab tak ka sabse lamba tha, aur uske left me kuch lamba nahi. Uske upar ka paani left me beh jaata, to bharne ke liye koi slab nahi. Hum pop karna rokte hain (`break`) aur `i` push karte hain: naya pillar ab tak ka sabse lamba hai aur ek nayi seedhi ka neeche wala hissa. Dhyan do ki `break` `while` loop chhodta hai, `for` loop nahi. C, Java aur JavaScript me code ko `top` ke `-1` ho jaane ke baad `st[top]` nahi padhna chahiye; `break` theek iski hifaazat karta hai.

### Ek katora, step by step

Anti-test ka shape lo: pillar 0 ki height `10^6`, aakhri pillar ki height `10^6 - 5`, aur unke beech ke `10^5 - 2` pillars neeche. Har neecha pillar push hota hai aur baad me thode lambe padosi se pop hota hai, patli slabs bharte hue. Jab aakhri pillar aata hai, wo beech ki poori seedhi pop karta hai. Left deewar se pehle ka aakhri pop lagbhag `10^5` chauda aur lagbhag `10^6` gehra hai: lagbhag `10^11` units ki ek slab. Wo akela product hi 64 bits maangta hai, to sirf chalta kul nahi, `width * depth` ko 32 bits me nikaalna bhi galat hai. Java me isi wajah se `width` aur `depth` `long` declare hain.

### Yahi idea aur jagah

"Farsh" pop karke dono taraf ki deewarein dekhna histogram wala idea ulta karke hai. Jab bhi koi samasya left aur right padosi ke beech fanse kisi cheez ki baat kare, jaise paani, roshni, ya pehli badi value par khatam hone wala span, to stack aazmao: pop hue ke neeche wala element left padosi hai, aur pop karne wala element right wala.

### Interview follow-ups

- "Har pillar ke upar ka paani print karo." Do arrays ke saath column view use karo, ya har slab ki gehraai uski chaudai ke har pillar me jodo (sabse bure case me ye `O(n^2)` hai, to arrays behtar hain).
- "Pillars 2D grid par khade hain, aur paani chaaron dishaon me behta hai." Bahut alag samasya: isme ek priority queue chahiye jo paani ko bahar ki border se andar ki taraf badhaaye.
- "Kitne alag pools hain?" Column view chalo aur un pillars ke runs gino jinke upar paani hai.
- "Sabse bada pool kaunsa pillar band karta hai?" Pops ke har daur ke liye right deewar `i` aur joda gaya paani yaad rakho; stack ko har slab ki dono deewarein pehle se pata hain.

**Reflection ek naye idea ko purane se jodta hai: lesson ka histogram ek bar pop karke uske neeche ka rectangle uske do neeche padosiyon ke beech naapta tha; yahan hum ek farsh pop karke uske upar ka paani uske do lambe padosiyon ke beech naapte hain. Wahi stack, wahi do deewarein, ulta padha hua.**
