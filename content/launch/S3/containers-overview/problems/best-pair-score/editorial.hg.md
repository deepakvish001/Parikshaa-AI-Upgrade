## Samasya

**Ek quiz night har team ko ek naam aur ek score deti hai, aur score negative bhi ho sakta hai. Winner ka naam aur score print karo: sabse uncha score, aur barabar score par wo naam jo dictionary order me pehle aata hai.**

```
Input:
5
meena 72
arjun 90
zoya 90
dev 65
bina 88

Output:
arjun 90
```

Sabse uncha score 90 hai. arjun aur zoya dono ke paas ye hai, aur dictionary me arjun zoya se pehle aata hai, isliye arjun jeet-ta hai.

## Samasya samjho

Kuch bhi likhne se pehle dheere padho aur sawaal poochho.

> **Note:** Jab 2 rules hon, to poochho ki pehle kaunsa check hota hai. Yahan score faisla karta hai, aur naam sirf tie todta hai. Ye order ulta karna aisi problems ka sabse aam bug hai.

Statement ko tod kar dekho:

- **Har line ek pair hai:** ek naam aur ek score. Ye 2 values saath rehti hain.
- **Uncha score jeet-ta hai.** Ye mukhya rule hai.
- **Barabar score par chhota naam jeet-ta hai.** "Chhota" matlab dictionary order: `ab` `abc` se pehle aata hai, aur `abc` `b` se pehle.
- **Padhne ka order maayne nahi rakhta.** Ye "pehla jeet-ta hai" wale rule se alag hai.

Hal ka dhaancha:

```
list of (name, score) pairs -> the one pair that is best by (score high, then name small)
```

### Input ke sawaal

- Kitni teams? **1 se 5 · 10^4.** To winner hamesha hai.
- Naam kaisa dikhta hai? **1 se 8 chhote angrezi letters.** Naam dohra sakte hain.
- Score kitne ho sakte hain? **−10^9 se 10^9.** 32-bit `int` inhe rakh leta hai, par sab negative bhi ho sakte hain.

### Output ke sawaal

- Kya print karna hai? **Ek line: naam, ek space, score.**

## Hal tak pahuncho

Chalo kuch result sheets haath se karte hain.

**Example 1:** meena 72, arjun 90, zoya 90, dev 65, bina 88 → arjun 90.

**Kyun ye example?** Top par tie pehli padhi gayi tie wali team aur baad wali team ke beech hai. Jo program baad wali team ko pehli ki jagah lene de, wo zoya print karta hai.

**Example 2:** rohit −5, sunita −5, anil −7 → rohit −5.

**Kyun ye example?** Har score negative hai. Jo program 0 ke banawati best score se shuru karta hai, use kabhi koi behtar nahi milta aur wo bakwaas print karta hai.

**Example 3:** neel 100, abha 3, neel 100, kiran 99 → neel 100.

**Kyun ye example?** abha ka naam sabse chhota hai par score bahut kam. Jo program pehle naam compare karta hai, wo abha chunta hai. Isme ek hi team 2 baar likhi hai, jisse kuch gadbad nahi honi chahiye.

Observations:

- Padhte waqt hum sirf ek pair rakh sakte hain: ab tak ka best.
- Naya pair uski jagah leta hai agar uska score zyada ho, ya score barabar ho aur naam chhota ho.
- Ab tak ka best pehle asli pair se shuru hona chahiye, banawati se nahi.

### Brute force

Har pair ek list me daalo. List ko sort karo: uncha score pehle, aur barabar score par chhota naam pehle. Sort ke baad pehla pair winner hai.

```
rows = all (name, score) pairs
sort rows by (score high to low, then name small to large)
print rows[0]
```

Ye sahi aur seedha hai. Sort O(n log n) leta hai, aur hum saare n pairs memory me rakhte hain. 5 · 10^4 pairs ke liye ye kaafi tez hai, par zaroorat se zyada kaam karta hai: ek pair dhoondhne ke liye sab kuch sort karte hain.

### Optimal

List par ek baar chalo aur best pair rakho. Dilchasp hissa ye hai ki "behtar" kaise likhein taaki rule ek hi jagah rahe. Yahan pair container madad karta hai.

C++ me `pair<A, B>` ko compare karna pehle se aata hai: wo `.first` compare karta hai, aur sirf barabar hone par `.second` compare karta hai. To hum har line ke liye ek key `{-score, name}` banate hain:

- Uncha score **chhota** `-score` deta hai, to wo pehle aata hai.
- Barabar score par chhota naam pehle aata hai.

Ab "behtar" bas `key < best` hai. Ek `<` dono rules sambhal leta hai. Minus sign `int` me fit hota hai kyunki score kam se kam −10^9 hai.

```
best = {-score0, name0}
for each next line:
    key = {-score, name}
    if key < best: best = key
print best.second, -best.first
```

Java me is order wali koi `pair` class nahi hai. Hamara reference har line ko `record Entry(String name, int score)` me rakhta hai aur use ek method `beats(other)` deta hai: score alag hon to uncha jeet-ta hai; warna `name.compareTo(other.name) < 0`. Python ko C++ wala behaviour muft me milta hai, kyunki tuples bhi item by item compare hote hain.

Ab lalchane wala galat raasta. Naam pehle likhna, `pair<string, int>{name, score}`, natural lagta hai, kyunki input me naam pehle hai. **Lekin ye galat jawab deta hai!** Ab pair pehle naam compare karta hai, aur score sirf barabar naamon par. Example 3 par ye 3 points wali abha chunta hai. Pair ke andar fields ka order hi rules ka order hai.

> **Note:** `pair` aur `tuple` left se right compare hote hain. Jo field **pehle** faisla karta hai use left me rakho, aur tie todne wala right me. Jab "bada jeete" chahiye par `<` use karna ho, to us field ka sign ulta kar do.

Doosra jaal tie ki disha hai. `if (score >= best_score) best = this line` likhne se **aakhri** tie wali team jeet jaati hai, naam chahe jo ho. Example 1 par ye arjun nahi, zoya print karta hai. Barabar score ko naam ke check tak jaana chahiye.

> **Note:** Java me `String`s ko kabhi `<` ya `==` se compare mat karo. `compareTo` use karo. Aur agar scores `List<Integer>` me rakhte ho, to unhe `equals` se compare karo ya pehle unbox karo: 127 se upar do `Integer` objects par `==` false ho sakta hai, chahe values barabar hon.

## Code likho

Pehle sanity checks:

- Kya score pehle faisla karta hai aur naam sirf tie par?
- Kya `best` pehle asli pair se shuru hota hai?
- Kya barabar score aur **bade** naam wali baad ki team ko nazarandaz kiya jaata hai?
- Kya input tez padha jaata hai? C++ sync band karta hai; Java `BufferedReader` aur `StringTokenizer` use karta hai.

[[code-tabs]]

C++ `{-score, name}` key ke saath `pair<int, string>` use karta hai. Java `beats` method wala `record` use karta hai, kyunki records ka koi built-in order nahi. Python tuple key use karta hai. C aur JavaScript 2 conditions haath se likhte hain; C me `strcmp` aur JavaScript me strings par `<` dono chhote letters ke liye dictionary order dete hain.

## Jaancho aur seekho

Chalo code ko pehle sample par chalate hain. Dekho zoya arjun ke barabar aati hai aur uski jagah nahi le paati.

[[visual:best-pair-dry-run]]

**Time complexity (samay):** O(n · L), jahan L ≤ 8 naam ki lambai hai: har line ek baar compare hoti hai. Brute force sort ki wajah se O(n log n · L) tha.

**Space complexity:** padhne ke alawa O(1): hum sirf best pair rakhte hain.

Dilchasp observations:

- **Pair ke andar ka order ek priority list hai.** Pehla field pehle, doosra field sirf tie par.
- **Minus sign "sabse bada" ko "sabse chhota" bana deta hai.** Isse ek `<` "uncha score, chhota naam" sambhal leta hai.
- **Value se tay hone wale ties** padhne ke order ki parwaah nahi karte. Sirf comparison maayne rakhta hai.

Aam galtiyan:

- Pair me naam pehle rakhna.
- `>=` use karna, jisse aakhri tie wali team jeet jaati hai.
- Score negative ho sakte hon tab bhi 0 ke banawati best se shuru karna.

Is chapter ke related sawaal: `sort-pairs-by-second` (wahi key idea poori list sort karne me) aur `three-key-ranking` (3 rules wala `tuple`).

Interview follow-ups:

- **Agar tie par bada naam jeete?** Tab `{-score, name}` par ek `<` kaam nahi karta. Pehle scores compare karo, aur tie par nayi line tab lo jab `name > best_name`.
- **Agar top 3 teams print karni hon?** Saari keys ko `sort` se sort karo, jo wahi pair order use karta hai, aur pehli 3 print karo. Ye O(n log n) hai.

**Revision card:** key = `{-score, name}` aur sabse chhoti rakho; pair `.first` phir `.second` compare karta hai; Java me pair order nahi, isliye `compareTo` ke saath `beats` likho.

**Faisla karne wala rule pair me pehle rakho, aur ek comparison poora kaam kar deta hai.**
