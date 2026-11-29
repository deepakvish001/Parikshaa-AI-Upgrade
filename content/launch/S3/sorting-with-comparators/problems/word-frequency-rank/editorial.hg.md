## Samasya

**`n` words ke text me har alag word kitni baar aata hai, gino. Words ko unke counts ke saath print karo: sabse zyada wala pehle, barabar counts dictionary order me.**

```
Input:
10
the cat and the dog and the bird sat down

Output:
the 3
and 2
bird 1
cat 1
dog 1
down 1
sat 1
```

`the` 3 baar aata hai aur `and` 2 baar, to wo upar hain. Baaki 5 words ek ek baar aate hain. Wo barabar hain, to dictionary order faisla karta hai: bird, cat, dog, down, sat.

## Samasya samjho

Turant code par mat koodo. Yahan 2 kaam hain. Pehle **ginna** hai: har alag word kitni baar aata hai. Phir counts ko 2 levels wale rule se **order** karna hai.

Statement ko tod kar dekho:

- **Jawab me har alag word ki 1 line hai, har word ki nahi.** 10 words ka text 7 lines de sakta hai.
- **Level 1 count hai, bada pehle.**
- **Level 2 word hai, dictionary order me, chhota pehle.** Ye sirf same count wale words ke liye maayne rakhta hai.
- **Text ka order jawab ke liye maayne nahi rakhta.** Sirf counts aur words rakhte hain. Yahi wo key baat hai jisse poora method chalta hai.

Hal pata nahi, par dhaancha pata hai:

```
read n words -> count each different word -> sort the (word, count) pairs -> print
```

> **Note:** Ginne ka aam auzaar word se count tak ka map hai, aur maps agla chapter sikhata hai. Yahan hum sirf sorting se ginte hain, jo ek classic trick hai aur is chapter se aage kuch nahi maangti.

### Input ke sawaal

- Kitne words? **1 se 8 · 10^4 tak.**
- Word kaisa dikhta hai? **1 se 10 lowercase letters.** Capitals nahi aur punctuation nahi, to 2 words tabhi same hain jab unke letters milein.
- Words kaise alag hain? **Spaces ya line breaks se.** Token by token padhna dono sambhal leta hai.

### Output ke sawaal

- Kitni lines? **Alag words ki ginti**, 1 se `n` tak.
- Kya order unique hai? **Haan.** 2 alag words dictionary order me kabhi barabar nahi, to 2 levels har jodi ka faisla karte hain.

Ab kaam pata hai. Chalo hal dhoondhte hain.

## Hal tak pahuncho

Chalo kuch texts haath se ginte hain.

**Example 1:** `the cat and the dog and the bird sat down` → `the 3`, `and 2`, phir `bird cat dog down sat` 1 ke saath.

**Kyun ye example?** Isme 3 alag counts hain aur count 1 par bada tie. Tie dictionary order se tootta hai, jo text ka order nahi hai: text me `cat` `bird` se pehle aata hai, par jawab me `bird` pehle aata hai.

**Example 2:** `mango apple mango apple kiwi kiwi` → `apple 2`, `kiwi 2`, `mango 2`.

**Kyun ye example?** Har word barabar hai. Sirf doosra level faisla karta hai. Text ka pehla word, `mango`, aakhir me pahunchta hai. Jo hal ties ko pehli appearance se tode wo `mango apple kiwi` print karta hai aur fail hota hai.

**Example 3:** `ab a abc a ab` → `a 2`, `ab 2`, `abc 1`.

**Kyun ye example?** Ye un words par dictionary order test karta hai jo ek doosre ke prefix hain. `a` `ab` se pehle aata hai, kyunki jab ek word doosre ki shuruaat ho, to chhota wala chhota hai. Aur `a` ki 2 copies text me paas paas nahi hain.

Haath se humne kya kiya? Humne text scan kiya aur har word ka tally rakha. Tally sheet ek map hai. Bina map ke, ek word ki copies aur kaise ikatthi karein?

Observations:

- **Sorting barabar items ko paas paas rakh deti hai.** Words sort karne ke baad `the` ki saari copies 1 block me baithti hain, `and` ki saari doosre me.
- **Block ki length hi count hai.** Sorted list par chalo, aur jab bhi word badle, ek block khatam hota hai.
- Uske baad har alag word ki 1 jodi hai, aur samasya un jodiyon ka 2-key sort ban jaati hai.

### Brute force

Seedha tareeka har alag word ko poora text scan karke ginta hai.

```
distinct = the different words of the text
for each word w in distinct:
    count[w] = number of positions where the text has w
repeat until no pair is left:
    take the pair with the biggest count (the smallest word on a tie), print it, remove it
```

Ye saaf taur par sahi hai: har count apni definition se nikalta hai, aur selection rule follow karta hai.

Par har count saare `n` words scan karta hai. Agar saare words alag hon, to `n` counts nikalne hain, to n = 8 · 10^4 par lagbhag n · n = 6.4 · 10^9 steps. Bahut dheema, par chhote texts par achha checker.

### Optimal

**Step 1: words sort karo.** Strings sort karne se wo dictionary order me aa jaati hain, aur barabar strings paas paas pahunchti hain. Example 1 ke liye milta hai `and and bird cat dog down sat the the the`.

**Step 2: runs gino.** Sorted list par 2 indices ke saath chalo. `k` run ki shuruaat hai. Jab tak `words[j] == words[k]`, `j` ko aage badhao. Ab run positions `k` se `j − 1` tak hai, aur uski length `j − k` count hai. Jodi (word, count) save karo aur `k = j` se aage chalo.

```
k = 0
while k < n:
    j = k
    while j < n and words[j] == words[k]: j += 1
    save (words[k], j - k)
    k = j
```

Har position `j` ek baar visit karta hai, to ye walk O(n) hai.

Chalo ise Example 1 par chalate hain. Sorted list me 10 words hain, positions 0 se 9: `and and bird cat dog down sat the the the`.

- k = 0: `and`. j 2 tak jaata hai, jahan `bird` shuru hota hai. Jodi (and, 2) hai. Ab k = 2.
- k = 2: `bird`. j 3 tak jaata hai. Jodi (bird, 1) hai. Phir k = 3 se (cat, 1), k = 4 se (dog, 1), k = 5 se (down, 1) aur k = 6 se (sat, 1).
- k = 7: `the`. j 10 tak jaata hai, list ka end. Jodi (the, 3) hai. Ab k = 10 aur loop rukta hai.

7 alag words ke liye 7 jodiyan, aur counts ka jod 2 + 1 + 1 + 1 + 1 + 1 + 3 = 10 hai, words ki ginti. Haath se test karte waqt ye jod kaam ka self-check hai: counts ka jod hamesha `n` hona chahiye.

Dhyan do ki jodiyan pehle se dictionary order me nikalti hain, kyunki words sorted the. To doosre sort ko sirf bade counts wali jodiyon ko aage lana hai. Same count wali jodiyan pehle se sahi aapsi order me hain. Isi wajah se pehle sort ke baad **yahan** sirf count se stable sort bhi chal jaata. Par wo code me door ki ek baat par nirbhar hai, aur code badalne wala agla insaan use shayad na dekhe. Word ko asli doosre level ki tarah likhne se rule 1 jagah rehta hai.

**Step 3: jodiyon ko comparator se sort karo.** Rule hai: bada count pehle; same count ho to chhota word pehle.

**C++: `pair<string, int>` par lambda.**

```cpp
sort(pairs.begin(), pairs.end(), [](const pair<string, int>& a, const pair<string, int>& b) {
    if (a.second != b.second) return a.second > b.second;   // more often first
    return a.first < b.first;                               // then dictionary order
});
```

Jodiyan `const` reference se li jaati hain, to har comparison par strings copy nahi hoti. Pehli line `>` use karti hai, jo bada count pehle rakhta hai. Doosri strings par `<` use karti hai, jo dictionary order hai.

Ye comparator sahi kyun hai? Ye bilkul jodi (−count, word) ka order hai, field by field compare. Wo asli order hai, to sort us par bharosa kar sakta hai. Ye strict hai: jodi ko khud se compare karo to counts barabar hain aur `a.first < a.first` false hai. Aur 2 alag jodiyon ke words hamesha alag hote hain, to comparator 2 alag jodiyon ko kabhi "barabar" nahi kehta. Result stability par nirbhar nahi.

Kya comparator chhod sakte hain? Haan: jodiyon ko `pair<int, string>` me negate kiye count ke saath rakho, (−count, word), aur plain `sort` call karo. Pair ka built-in `<` pehla field, phir doosra compare karta hai. Dono tareeke theek hain. Lambda statement ke zyada kareeb padhta hai.

**Java: ek `record` aur comparator lambda.**

```java
record Pair(String word, int count) {}

pairs.sort((a, b) -> {
    if (a.count() != b.count()) return Integer.compare(b.count(), a.count());   // big first
    return a.word().compareTo(b.word());
});
```

`List.sort` `Arrays.sort` ki tarah comparator leta hai. `Integer.compare(b.count(), a.count())` ke 2 sides badle hue hain, jo bada count pehle rakhta hai. `String.compareTo` letter by letter compare karta hai, aur jab ek word doosre ki shuruaat ho, to chhota wala chhota hai. Bilkul dictionary order.

Ye comparator sahi kyun hai? Ye negative number theek tab lautata hai jab `a` pehle aana chahiye, positive theek tab jab `b` pehle aana chahiye, aur 0 sirf jab jodi khud se compare ho. `compare(a, b)` aur `compare(b, a)` ke sign hamesha ulte hote hain, kyunki `Integer.compare` aur `compareTo` dono aise hi behave karte hain.

Java yahi comparator chain ke roop me bhi bana sakta hai:

```java
pairs.sort(Comparator.comparingInt(Pair::count).reversed().thenComparing(Pair::word));
```

Yahan `.reversed()` `thenComparing` se theek **pehle** hai, to ye sirf count ulatta hai. Agar `.reversed()` bilkul aakhir me lagao, to wo words bhi ulat dega, aur ties ulte dictionary order me niklengi.

**Python aur JavaScript.** Strings par Python ka `sorted` dictionary order deta hai, aur key `(-count, word)` jodiyan sort karti hai. JavaScript ka default `sort()` strings par UTF-16 code units compare karta hai, jo lowercase letters ke liye dictionary order hai. Jodiyon ke liye reference `b[1] - a[1]` lautata hai (bada count pehle), aur tie par words ko `<` aur `>` se compare karta hai.

Chalo Example 3 par method check karte hain: `ab a abc a ab`. Sorted: `a a ab ab abc`. Runs: `a` positions 0 se 1 par, count 2; `ab` 2 se 3 par, count 2; `abc` 4 par, count 1. Jodiyan hain (a, 2), (ab, 2), (abc, 1). Rule se sorted: a 2, ab 2, abc 1. Sahi.

Ab lalchaane wale galat mod. Pehla hai **pehle sort kiye bina** runs ginna. Ye wahi loop lagta hai, aur un texts par chalta hai jahan barabar words pehle se saath khade hain, jaise `x x x y y`. **Lekin ye galat jawab deta hai!** Example 3 me text `ab a abc a ab` me koi 2 barabar words paas paas nahi. Loop length 1 ke 5 runs dhoondhta hai aur 3 ki jagah 5 lines print karta hai, `a 1`, `a 1`, `ab 1`, `ab 1`, `abc 1`. Sort hi runs ko "ek word ki saari copies" ka matlab deta hai.

Doosra galat mod pichhle language course ka map use karta hai, phir entries ko sirf count se sort karta hai. Python me `dict` insertion order rakhta hai, aur `sorted` stable hai, to same count wale words pehli appearance ke order me rehte hain. Example 2 par ye `mango 2`, `apple 2`, `kiwi 2` print karta hai. Statement ne ties par dictionary order maanga tha. Stability input order deti hai, jo alag order hai. Doosra level comparator me likhna hi padega.

> **Note:** Stable sort ties ke liye **input** order rakhta hai. Agar statement koi alag tie order maange, jaise dictionary order, to use comparator me asli level ki tarah daalo.

Teesra, chhota jaal count ki disha hai. `a.second < b.second` sabse kam aane wale words ko upar rakhta hai. Pichhle problems ki aadat madad karti hai: code se pehle dishayein bol kar kaho, "count descending, word ascending".

**Poora method sahi kyun hai?** Step 1 ke baad ek word ki saari copies 1 block me hain, kyunki sorting list ko non-decreasing banati hai, aur `w` ki 2 copies ke beech ka koi bhi word kam se kam `w` aur zyada se zyada `w` hona chahiye, to wo `w` hi hai. To blocks bilkul alag words hain, aur har block ki length us word ka count hai. Step 3 phir un jodiyon ko 2-level rule se order karta hai, jo asli order hai. 3 steps milkar bilkul wahi list dete hain jo statement maangta hai.

## Code likho

Plan saaf ho to code chhota hai. Pehle sanity checks:

- Kya runs ginne se **pehle** words sort hote hain?
- Kya run loop `k` ko `j` par le jaata hai, taaki koi word do baar na gine?
- Kya jodi comparator bada count pehle rakhta hai (C++ me `>`, Java me badle sides)?
- Kya wo ties word se todta hai, dictionary order me?
- Kya hum har alag word ki 1 line print karte hain, "word count" ki tarah?
- Kya input tez padha jaata hai, aur output ek string me banakar ek baar print hota hai?

[[code-tabs]]

C++ aur Java code step by step milte hain: words padho aur sort karo, `k` aur `j` wala run loop, jodi sort, print. Java me run loop words ko `equals` se compare karta hai, kabhi `==` se nahi, kyunki `==` references compare karta hai, letters nahi. C++ me `std::string` par `words[j] == words[k]` letters compare karta hai, to wo sahi hai. C reference ek 2-D `char` array ko `strcmp` se sort karta hai, structs ka array banata hai aur use doosre compare function se sort karta hai.

> **Note:** `n` strings sort karne me O(n log n) comparisons lagte hain, aur har string comparison 10 letters tak dekh sakta hai. Zyada se zyada 10 letters ke words ke saath ye phir bhi chhota hai: n = 8 · 10^4 par lagbhag 1.3 · 10^6 comparisons.

## Jaancho aur seekho

Chalo code ko 7 words par chalate hain: `chai paani chai doodh paani chai lassi`. Hum runs ka ginna, jodi sort, aur output lines dekhte hain.

[[visual:frequency-dry-run]]

Sorted words hain `chai chai chai doodh lassi paani paani`. Runs dete hain (chai, 3), (doodh, 1), (lassi, 1) aur (paani, 2). Jodi sort chai ko 3 ke saath pehle rakhta hai, phir paani ko 2 ke saath. doodh aur lassi 1 par barabar hain, aur dictionary order me doodh pehle aata hai. Output hai chai 3, paani 2, doodh 1, lassi 1.

**Time complexity:** words sort karne me O(n log n), run walk me O(n), aur `d` jodiyan sort karne me O(d log d), jahan `d ≤ n`. Kul O(n log n). n = 8 · 10^4 par ye lagbhag 1.3 · 10^6 string comparisons hain.

**Space complexity:** words, jodiyon aur output ke liye O(n).

Dilchasp observations:

- **Sorting barabar items ko group karti hai.** Isse ginna blocks ki length naapna ban jaata hai, bina map ke.
- **2 sorts, 2 alag kaam.** Pehla sort words ko group karta hai. Doosra results ko order karta hai.
- **Stability tie rule nahi hai.** Wo sirf input order rakhti hai. Koi aur tie order comparator me hona chahiye.
- **Counts ka jod hamesha `n` hota hai.** Har haath ke trace ya debug print par ye free check hai: agar jod na mile, to koi run toota ya do baar gina gaya.

Humne kaise test kiya:

- Brute force, har word ko poore scan se ginna, har chhote test ko jaanchta hai.
- Jin texts me 2 se 4 words baari baari aate hain, wo bina sort ke runs ginna pakadte hain.
- Jin texts me har word barabar baar aata hai, shuffled, wo pehli appearance wale ties pakadte hain.
- `ka`, `kab`, `kabi` jaise prefixes wale texts prefixes par dictionary order check karte hain.
- 8 · 10^4 baar repeat hua 1 word aur 8 · 10^4 alag words lines ki ginti ki 2 extremes check karte hain.

Aam galtiyan:

- Sort se pehle runs ginna.
- Ties ko input order ya stability par chhod dena.
- Count par `<` use karke sabse kam wala word pehle rakhna.
- Java me run loop me strings ko `==` se compare karna.
- Java comparator chain ke aakhir me `.reversed()` lagana.
- Sirf words print karna aur counts bhoolna, ya unhe galat order me print karna, count pehle.

Is chapter ke related problems: `team-stable-groups` (group ikattha karne ke liye sort, phir dobara sort) aur `kth-after-sort` (ek baar sort, phir position se jawab padho).

Interview follow-ups:

- **Agar sirf top 10 words chahiye?** Pehle jaisa gino, phir 10 best jodiyon ke liye C++ me `partial_sort`, ya size 10 ka min-heap, O(d log 10) me.
- **Agar text memory me sort karne ke liye bahut bada ho?** Streaming karte hue hash map se gino, ya text ko chunks me baanto, har chunk gino, aur counts merge karo.
- **Agar capital letters aayein aur `The` aur `the` ek hi word hon?** Sort se pehle har word lowercase karo.
- **Agar ties aakhir pehli appearance se hi jaani hon?** Words ki jagah (word, position) jodiyan sort karo. Har run me pehli position word ki pehli appearance hai. Word ki jagah use doosre level ki tarah use karo.
- **Kya yahan map tez hai?** Hash map average O(n) me ginta hai, aur sirf `d` alag words sort karne padte hain. Jab `d` `n` se bahut chhota ho, to ye tez hai. Agla chapter ise sikhata hai.

**Revision card:** words sort karo; barabar words ka har run (word, run length) deta hai; jodiyon ko count zyada pehle, phir word se sort karo; O(n log n); sort se pehle kabhi runs mat gino, aur ties kabhi stability par mat chhodo.

**Sorting barabar cheezon ko saath laati hai: runs gino, phir results ko statement ke rule se sort karo.**
