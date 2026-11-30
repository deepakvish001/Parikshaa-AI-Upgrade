## Samasya

**Ek dukaan ke paas letter stickers ka stock hai, letters ki ek line ki tarah diya hua. Har poster text (letters aur spaces) ke liye `YES` print karo agar poore stock me har letter ke kaafi stickers hain, warna `NO` aur chahiye extra stickers ki kul ginti. Spaces ke liye sticker nahi lagta, aur har poster poore stock se jaancha jaata hai.**

```text
Input                    Output
aabdeeiilllnorsstw       YES
3                        NO 1
diwali sale              NO 3
sweet lassi
bubble tea
```

`diwali sale` stock me aa jaata hai. `sweet lassi` ko teen `s` chahiye aur stock me do hain: ek extra. `bubble tea` ko teen `b` chahiye (stock me ek hai) aur ek `u` (stock me koi nahi): `2 + 1 = 3` extra stickers.

## Samasya samjho

Turant code par mat koodo. Agar pehle ek system se samasya samjhoge, to baad me galti kam hogi.

> **Note:** Ye revision problem hai, isliye statement auzaar ka naam nahi batata. Auzaar chunna bhi kaam ka hissa hai. "Har letter kitne" poore module ke sabse saaf ishaaron me se ek hai.

Chalo statement ko uske **key hisson** me todte hain:

- **Stock** lowercase letters ki ek line hai. Har letter **ek sticker** hai. Stickers ka kram bilkul maayne nahi rakhta; sirf ye ki har letter kitne hain.
- Phir `t` **posters**. Har poster lowercase words ki ek line hai, single spaces ke saath.
- **Space ke liye sticker nahi** lagta. Sirf letters gine jaate hain.
- Har poster ke liye stock **phir se poora** hai. Posters ek doosre se stickers nahi lete.
- Poster ka jawab `YES` hai, ya `NO` ke baad **kul extra stickers**: har letter ke liye, poster ko stock se kitne zyada chahiye, saare letters par joda hua.

Is list ke do shabd zyaadatar kaam karte hain: "kitne" aur "har letter". Dono ek hi auzaar ki taraf ishaara karte hain.

Poora program hum khud likhte hain, to pehle uska dhaancha likh lete hain:

```cpp
int main() {
    // read the stock line and count its letters once: have[26]
    // read t, then eat the rest of that line
    // for each poster line:
    //     count its letters, skipping spaces: need[26]
    //     extra = sum of (need[i] - have[i]) over the letters where need[i] > have[i]
    //     print YES if extra is 0, else NO extra
    return 0;
}
```

### Input ke baare me sawaal

- Stock me kaunse characters ho sakte hain? **Sirf lowercase letters**, koi space nahi.
- Poster me kya ho sakta hai? **Lowercase letters aur single spaces**, aur ye letter se shuru aur letter par khatam hota hai.
- Stock kitna lamba hai? **2·10^5 letters tak.**
- Kitne posters, aur kitne lambe? `10^4` posters tak, har ek `2·10^5` characters tak, aur **sab milakar zyada se zyada 5·10^5 characters**.
- Kya lines poori padhi jaati hain? **Haan**. Poster me spaces hain, to use `getline` / `nextLine` se padhna padega.

### Numbers ke baare me sawaal

- Jawab kitna bada ho sakta hai? Zyada se zyada ek poster ki length, `2·10^5`. Ye `int` me aa jaata hai; phir bhi aadat ke liye `long long` / `long` lete hain.
- Kul kitne letters chhoote hain? Stock ek baar, `2·10^5`, aur har poster ek baar, `5·10^5`. Achhe hal ko itna hi kaam karna chahiye: lagbhag `7·10^5` kadam.

### Output ke baare me sawaal

- Har poster ki ek line: `YES`, ya `NO`, ek space aur ek number.
- Kya jawab `NO 0` ho sakta hai? **Nahi**. Kuch kam na ho to jawab `YES` hai.

### Module ka kaunsa auzaar?

Is chapter ki method table me teen badi rows hain: **ginti**, **two pointers** aur **build**. Kuch likhne se pehle har ek ko is samasya par aazmaate hain.

- **Two pointers** tab kaam aate hain jab characters ka **kram** maayne rakhe: palindrome pehle ko aakhri se milata hai, phir doosre ko doosre aakhri se. Yahan stickers ka kram bematlab hai. Stock `abc` aur stock `cab` ek hi stock hain. To two pointers ke paas pakadne ko kuch nahi.
- String **build** karna tab kaam aata hai jab jawab **khud** ek lambi string ho jise hum tukdon se jodte hain. Yahan poster ka jawab ek chhoti line hai, `YES` ya `NO` aur ek number. Build sirf ant me maayne rakhta hai, `10^4` lines jaldi print karne ke liye.
- **Ginti** tab kaam aati hai jab sawaal ho "har ek kitne". Sawaal theek yahi hai: poster ko kitne `b` chahiye, stock me kitne `b` hain.

To auzaar 26-box ginti hai, aur design ka bas ek sawaal bachta hai: har string ko **kitni baar** ginte hain.

## Hal tak pahuncho

Pehle kuch examples dekhte hain.

```text
stock: mela      poster: mela    ->  YES
stock: mela      poster: me la   ->  YES
```

**Kyun ye example?** Wahi letters, ek baar andar space ke saath. Space ko sticker nahi ginna chahiye. Agar gina, to `me la` se `NO 1` print hoga.

```text
stock: mela      posters: mela, mela, aam   ->  YES, YES, NO 1
```

**Kyun ye example?** Wahi poster do baar. Agar pehle poster ke liye stock se stickers nikaale aur wapas rakhna bhool gaye, to doosra `mela` khaali stock paata hai aur `NO 4` print karta hai. Aur `aam` ko do `a` chahiye par stock me ek hai: ek extra.

```text
stock: aabdeeiilllnorsstw    poster: bubble tea   ->  NO 3
```

**Kyun ye example?** Do letters kam hain: `b` 2 se aur `u` 1 se. Jawab **stickers** ginta hai, to 3 hai, 2 nahi. Jo program kam **letters** ginta hai wo `NO 2` print karta hai.

Kuch observations:

- Stock letters ka ek **thaila** hai. Uska kram kabhi maayne nahi rakhta. Lowercase letters ka thaila theek ek **26-box count array** hai: `have[c − 'a']`.
- Spaces hataane ke baad poster bhi ek thaila hai: `need[c − 'a']`.
- Do thailon ki tulna 26 jodi numbers ki tulna hai. Letter `i` ke liye extra stickers `need[i] − have[i]` hain jab ye positive ho, warna 0.
- Stock kabhi nahi badalta. To use shuru me **ek baar** gin kar `have` ko har poster ke liye dobara use kar sakte hain.

### Brute force

Sabse seedha idea: har poster ke liye, 26 letters me se har ek ko stock aur poster me gino.

```python
for c in "abcdefghijklmnopqrstuvwxyz":
    need = poster.count(c)
    have = stock.count(c)
    if need > have:
        extra += need - have
```

Ye sahi hai. Par keemat dekho: har poster ke liye ye stock ko 26 baar aur poster ko 26 baar chalta hai. `10^4` posters aur `2·10^5` letters ke stock ke saath, sirf stock hi `26 · 10^4 · 2·10^5 ≈ 5·10^10` baar chalta hai. Tez built-in `count` ke saath bhi ye bahut zyada hai.

Isse bhi dheema roop wo hai jo kai log pehle likhte hain: poster ke **har letter** ke liye stock chalo aur dekho us letter ke kitne hain. Ye `5·10^5` poster letters guna `2·10^5` stock letters hai, lagbhag `10^11` kadam. Python me isme ghante lagte hain, second nahi.

### Optimal

Do ideas ise tez banate hain.

**Idea 1: dhoondhne ki jagah gino.** String par ek walk 26 boxes bhar deta hai. Uske baad "kitne `s` hain?" ek array read hai, `cnt['s' − 'a']`, walk nahi.

**Idea 2: stock nahi badalta, to use ek baar gino.** `have` posters se pehle ek baar bharta hai. Har poster ko sirf apne `need` boxes chahiye, us poster ke liye naye (sab zero).

Plan:

1. Stock line padho. `have[26]` = uske letters ki ginti.
2. `t` padho, aur us line ka bacha hissa khao.
3. Har poster ke liye: poori line padho; `need[26]` = uske letters ki ginti, **spaces chhodkar**.
4. `extra = 0`; `i` 0 se 25 tak: agar `need[i] > have[i]`, to `extra += need[i] − have[i]`.
5. `extra` 0 ho to `YES` print karo, warna `NO extra`.

Ek helper function `countLetters(s)` kadam 1 aur 3 karta hai, to ginti ka code ek hi baar likha jaata hai, aur "spaces chhodo" wala niyam ek hi jagah rehta hai.

Chalo pehle sample par haath se chalate hain, stock se shuru karke:

- Stock `aabdeeiilllnorsstw`: `have[a] = 2`, `have[b] = 1`, `have[d] = 1`, `have[e] = 2`, `have[i] = 2`, `have[l] = 3`, `have[n] = 1`, `have[o] = 1`, `have[r] = 1`, `have[s] = 2`, `have[t] = 1`, `have[w] = 1`. Baaki har box 0 hai.
- Poster 0, `diwali sale`: `need[a] = 2`, `need[d] = 1`, `need[e] = 1`, `need[i] = 2`, `need[l] = 2`, `need[s] = 1`, `need[w] = 1`. Har need apne have se zyada nahi, to `extra = 0`. `YES` print.
- Poster 1, `sweet lassi`: `need[s] = 3`, par `have[s] = 2`. `extra = 1`. Baaki har letter aa jaata hai (`e` ko 2 chahiye, stock me 2 hain). `NO 1` print.
- Poster 2, `bubble tea`: `need[b] = 3` aur `have[b] = 1`, to `extra = 2`. `need[u] = 1` aur `have[u] = 0`, to `extra = 3`. Baaki aa jaate hain. `NO 3` print.

Doosra sample "naya stock" wale niyam ki achhi jaanch hai. Stock `mela` deta hai `have[m] = have[e] = have[l] = have[a] = 1`. Pehle `mela` ko har ek ka ek chahiye: `YES`. Doosra `mela` **naye** `need` boxes me gina jaata hai aur **usi** `have` se milaya jaata hai, jise kisi ne nahi badla: phir `YES`. `me la` wahi `need` boxes deta hai, kyunki space chhoot jaata hai: `YES`. Aakhir me `aam` ko `need[a] = 2` aur `need[m] = 1` chahiye; sirf `a` kam hai, ek se, to line `NO 1` hai. Dhyaan do ki hume kabhi "stickers wapas dene" nahi pade: humne unhe kabhi liya hi nahi.

> **Note:** `need` boxes **har** poster ke liye zero se shuru hone chahiye. C++ me `int need[26]` loop ke andar banao aur zeros se bharo (ya naye array me gino); Java me har baar `new int[26]`. Doosri taraf `have` boxes ko koi poster **chhoo** na paaye.

Ek galat raasta jo dekhna chahiye: ek swabhavik pehla program poster ko letter-dar-letter chalta hai, aur har letter ke liye stock chalkar us letter ko gin kar "stock jaanchta" hai. Samples par aur kisi bhi chhote test par ye sahi jawab deta hai. Phir ek test aata hai jisme `2·10^5` letters ka stock aur kul `5·10^5` letters ke posters hain, aur program ghanton chalta hai. Logic me kuch galat nahi; program bas stock ke baare me wahi sawaal baar-baar poochhta hai, aur jawab kabhi nahi badalta. **Seekh: agar koi value loop ke andar nahi badalti, to use loop se pehle ek baar nikaalo. Stock ko ek baar ginne se `10^11` kadam `7·10^5` ban jaate hain.**

Doosra galat raasta: "memory bachane" ke liye kuch log poster ke letters seedhe `have` se ghata dete hain. Pehla poster theek hai, par agla wo stock dekhta hai jo pehle poster ne use kar liya. Statement ne kaha tha ki har poster **poore** stock se jaancha jaata hai. **Seekh: jab statement kahe "har case ke liye naya", to pakka karo ki tumhara loop koi saajha cheez na badle.**

## Code likho

Bade input par speed ek aur cheez tay karti hai: **lines kaise padhte hain**. Akela stock `2·10^5` characters ka ho sakta hai aur posters `5·10^5` aur. C++ me `ios::sync_with_stdio(false)` lagane ke baad `getline` tez hai. Java me `BufferedReader.readLine`, jise hamari `In` class `nextLine()` ki tarah deti hai, tez hai; `Scanner` kai guna dheema hai. Python me ek baar `sys.stdin.read()` aur phir `split("\n")` sab kuch ek saath padh leta hai. Output ki taraf, saari lines ek string ya `StringBuilder` me jodo aur ek baar print karo, `'\n'` ke saath, `endl` kabhi nahi.

Agar examples aur plan ho gaye, to ye hissa aasan hai. Likhne se pehle kuch sanity checks:

- Kya stock poster loop se pehle **ek baar** gina gaya? Haan.
- Kya `c − 'a'` nikaalne se pehle spaces chhode gaye? Haan. Space se index `−65` banta.
- Kya har poster ke liye `need` boxes naye hain, aur kya `have` kabhi nahi badla? Haan.
- Kya hum `need[i] − have[i]` jodte hain, yaani stickers ki ginti, har kam letter par sirf 1 nahi? Haan.
- `cin >> t` ke baad kya pehle `getline` se pehle line ka bacha hissa khaaya? Haan.
- Kya output ek string ya `StringBuilder` me bana aur ek baar print hua? Haan, `10^4` lines ho sakti hain.

[[code-tabs]]

Dekho ye hissa kitna chhota hai. Asli kaam sochne me tha.

## Jaancho aur seekho

Chalo pehle sample par code ko kadam-kadam chalte dekhte hain: stock ek baar gina gaya, har wo letter jo kam hai, aur har faisla.

[[visual:poster-letter-budget-dry-run]]

### Time complexity kya hai?

Length `S` ke stock ko ginna `O(S)` hai. Length `P` ke har poster ko ginna `O(P)` hai aur upar se 26 tulna. To Time complexity `O(S + total poster length + 26 · t)` hai, sabse bade input par lagbhag `7·10^5 + 2.6·10^5` kadam. Dheema roop `O(S · total poster length)` tha, lagbhag `10^11`.

### Space complexity kya hai?

`O(1)` extra: 26 numbers ke do arrays. Padhte waqt lines khud `O(S + P)` leti hain.

### Dilchasp observations

- **Stock ek thaila hai, string nahi.** Jaise hi dikhta hai ki sirf ginti maayne rakhti hai, samasya har poster par 26 ghataav ban jaati hai.
- **Tay cheezein ek baar nikaali jaati hain.** Ye wahi aadat hai jo input ek baar padhne ya prefix ek baar nikaalne me hai: jo cheez loop variable par tiki nahi, wo loop se pehle aati hai.
- **Do thailon ki tulna box-dar-box hoti hai.** Yahi 26-box tulna batati hai "kya ye anagram hai?" (saare box barabar), "kya ek word se doosra ban sakta hai?" (har need ≤ have) aur "kitne letters kam hain?" (positive farkon ka jod).
- Jawab **stickers** jodta hai, to har fark ka size maayne rakhta hai, sirf ye nahi ki wo positive hai.
- Yahi program kitne bhi posters ke liye chalta hai, kyunki ek poster ki keemat sirf uski apni length par tiki hai, stock ke size par kabhi nahi.

### Aam galtiyan

- Har poster ke liye, ya poster ke har letter ke liye stock dobara chalna: sahi, aur bahut zyada dheema.
- Spaces ko letters ki tarah ginna, jisse har space jawab me ek jod deta hai, ya space par `c − 'a'` se program crash.
- Kam **stickers** ki jagah kam **letters** ki ginti print karna.
- `have` se stickers nikaalna aur kabhi wapas na rakhna, jisse baad ke posters chhota stock dekhte hain.
- Posters ke beech `need` reset karna bhoolna.
- Posters ko `cin >> word` se padhna, jo poster ko uske words me tod deta hai.
- `t` ke baad newline khaana bhoolna, jisse pehla poster khaali line ki tarah padha jaata hai.

### Edge cases jo hamare tests jaanchte hain

Ek letter ka stock, ek letter ka poster, aise posters jo theek poora stock use karte hain, aise posters jinme ek ya do stickers kam hain, wahi poster kai baar (khatam hote stock ko pakadne ke liye), ek hi letter se bhare posters, sirf paanch tarah ke letters wala stock, kai spaces wale posters, `2·10^5` letters ka sabse bada stock, `2·10^5` characters ka ek poster, aur `10^4` chhote posters.

### Har galat program kaise pakda jaata hai

- Jo program poster ke har letter ke liye stock chalta hai, wo har chhota test pass karta hai. Sirf bade tests, poore stock aur `5·10^5` poster letters ke saath, use time se pakadte hain.
- Jo program spaces ginta hai, wo pehle sample par hi fail hota hai: `diwali sale` me ek space hai, to ye `YES` ki jagah `NO 1` print karta hai.
- Jo program kam letters ginta hai, wo `bubble tea` par fail hota hai, jahan ek letter 2 se kam hai. Jin tests me har kam letter theek 1 se kam ho, wo ise nahi pakadte, isliye humne pakka kiya ki kai tests me bade fark hon.
- Jo program stock khatam karta hai, wo doosre sample par fail hota hai, jahan `mela` do baar aata hai, aur us test par jisme wahi poster paanch baar hai.

### Interview follow-ups

- "Dukaan stickers ek hi letter ke 5 ke pack me bechti hai. Kitne pack kharidne padenge?" Har letter ke liye pack `ceil(extra_i / 5)` hain, to `extra_i` ki jagah har letter par `(extra_i + 4) / 5` jodo.
- "Posters ek ke baad ek bante hain aur stock sach me khatam hota hai." Tab `have` se ghataana hi sahi hai, aur posters ka kram maayne rakhta hai.
- "Capital letters aur digits bhi allowed hain." Badi table lo, jaise character code ke hisaab se 128 boxes, aur spaces ko saaf-saaf chhodo.
- "Agar saare posters ek hi text ke hon, to stock se zyada se zyada kitne posters ban sakte hain?" Poster ko chahiye har letter ke liye `have[i] / need[i]` copies sambhav hain; jawab inme sabse chhota hai.

**Reflection naye idea ko purane se jodta hai: ye patterns chapter ka 26-box anagram count hai, letters ke do thailon ki tulna ke liye, aur saath me na badalne wale stock ko sirf ek baar ginne ki aadat.**
