## Samasya

**Ek dukaan ke ledger me order se `n` entries hain. Negative entry ek refund hai. Refunds ke bina ledger print karo, baaki ka order wahi rakhte hue (0 rehta hai), ya kuch na bache to `NONE`. Phir print karo ki kitni entries hatayi gayi.**

```
Input:
6
12 -3 0 7 -8 5

Output:
12 0 7 5
2
```

-3 aur -8 refunds hain, to wo hat jaate hain. 12, 0, 7 aur 5 usi order me rehte hain, aur 2 entries hatayi gayi.

## Samasya samjho

Kuch bhi likhne se pehle dheere padho aur sawaal poochho.

> **Note:** "List se kuch items hatao" sabse aasaan kaam lagta hai. Par yahi wo jagah hai jahan bahut programs crash hote hain ya dheeme ho jaate hain, kyunki list us loop ke neeche badalti hai jo us par chal raha hai.

Statement ko tod kar dekho:

- **Har negative number hatao.** 0 negative nahi hai, to wo rehta hai.
- **Bache hue sabka order wahi rakho.**
- **2 lines print karo:** kya bacha (ya `NONE`), aur kitne hate.

Hal ka dhaancha:

```
list of numbers -> the same list with the negatives gone, plus a count
```

### Input ke sawaal

- Kitni entries? **1 se 10^5.**
- Kitni badi? **−10^6 se 10^6.** 32-bit `int` kaafi hai.
- Kya 2 refunds paas-paas ho sakte hain? **Haan**, aur ye bahut maayne rakhta hai.

### Output ke sawaal

- Agar har entry refund ho? **Pehli line par `NONE` print karo**, phir n.

## Hal tak pahuncho

Chalo kuch ledgers haath se saaf karte hain.

**Example 1:** 12 −3 0 7 −8 5 → `12 0 7 5`, hate 2.

**Kyun ye example?** Isme ek 0 hai, jo rehna chahiye, aur aise refunds jo paas-paas nahi hain.

**Example 2:** 4 −1 −2 9 −6 → `4 9`, hate 3.

**Kyun ye example?** −1 aur −2 paas-paas hain. Yahi wo case hai jo neeche wale "chalte-chalte delete karo" loop ko tod deta hai.

**Example 3:** −5 −5 −5 → `NONE`, hate 3.

**Kyun ye example?** Sab kuch hat jaata hai. Pehli line par `NONE` aana chahiye, khaali nahi rehni chahiye.

Observations:

- Koi entry rahegi ya nahi, ye sirf us entry par nirbhar hai, padosiyon par nahi.
- To sab kuch tay karne ke liye list par ek walk kaafi hai.
- Mushkil hissa faisla nahi hai. Mushkil hai list ko safely badalna.

### Brute force

List me pehla negative number dhoondho aur use delete karo. Jab tak koi negative na bache, dohrao.

```
removed = 0
while the list has a negative:
    j = index of the first negative
    delete a[j]
    removed = removed + 1
```

Ye sahi hai. Par har search phir se front se shuru hota hai, aur har delete baaki list ko khiskata hai. 10^5 refunds ke saath ye lagbhag 10^10 kadam hain.

### Optimal

Ek-ek karke delete mat karo. Har entry ke liye tay karo ki wo rahegi ya nahi, aur ek hi pass me **rehne walon ko aage khiskao**. Har language hume ye deti hai:

- **C++: erase-remove idiom.** `remove_if(a.begin(), a.end(), isNegative)` vector par ek baar chalta hai aur har rehne wale number ko order me aage ki agli khaali jagah par copy karta hai. Ye size nahi badalta; ye naye logical end ka iterator lautata hai. Phir `a.erase(newEnd, a.end())` bacha hua tail kaat deta hai. Dono kadam milkar O(n) hain. Hatayi gayi ginti `a.end() - newEnd` hai, erase se pehle li hui.
- **Java: `removeIf`.** `list.removeIf(x -> x < 0)` `ArrayList` par wahi ek pass karta hai: O(n).
- **Ya nayi list banao.** Purani list par chalo aur har rehne wala number ek nayi list me jodo. Python aur JavaScript yahi karte hain (`append` wala loop, ya `filter`). Isme O(n) extra memory lagti hai, jo yahan theek hai.

```
kept = empty list, removed = 0
for each x in a:
    if x >= 0: kept.append(x)
    else:      removed = removed + 1
print kept (or NONE), then removed
```

Ab lalchane wala galat raasta. Index ke saath chalo aur wahin delete kar do, kyun nahi? `for (i = 0; i < a.size(); i++) if (a[i] < 0) a.erase(a.begin() + i);` **Lekin ye galat jawab deta hai!** Jab `a[i]` erase hota hai, agla number khisak kar position `i` par aa jaata hai. Phir `i++` uske aage kood jaata hai, aur wo kabhi check nahi hota. Example 2 par −1 erase hota hai, −2 uski jagah aata hai aur skip ho jaata hai, to output me −2 abhi bhi hai. Har erase poora tail bhi khiskata hai, to ye loop dheema bhi hai.

4 −1 −2 9 −6 par kadam-kadam: i = 0 par 4 rehta hai. i = 1 par −1 erase hota hai aur list 4 −2 9 −6 ban jaati hai. Ab i = 2 9 ko dekhta hai, to index 1 wala −2 kabhi nahi dikhta. i = 3 par −6 erase hota hai. Loop `4 -2 9` print karta hai aur kehta hai 2 hate, par sahi jawab `4 9` aur 3 hai.

> **Note:** Agar chalte waqt index se erase karna hi pade, to ya to **ulta** chalo (end se front ki taraf), ya `i++` tabhi karo jab erase **nahi** kiya. Erase-remove dono se chhota aur tez hai.

Java me is jaal ka apna roop hai, aur wo crash karta hai. `for (Integer x : list) if (x < 0) list.remove(x);` likhne se list us chhupe iterator ki peeth peeche badal jaati hai jo for-each loop use karta hai. Agle kadam par iterator badlaav dekhta hai aur `ConcurrentModificationException` phenkta hai. Program runtime error ke saath ruk jaata hai.

> **Note:** Java me chalte waqt hatane ke sirf do safe tareeke hain: `Iterator.remove()` aur `removeIf`. `Iterator.remove()` sahi hai, par `ArrayList` par har call tail ko khiskata hai, to bahut saare removals O(n²) lete hain. `removeIf` saare gaps ek pass me band karta hai.

## Code likho

Pehle sanity checks:

- Kya 0 rehta hai?
- Kya rehne wali entries ka order nahi badla?
- Kya kuch na bachne par pehli line `NONE` hai?
- Kya usi list par chalne wale loop ke andar kuch delete nahi hota?

[[code-tabs]]

C++ `vector<int>` par `remove_if` aur `erase` use karta hai. Java `StreamTokenizer` se `ArrayList<Integer>` me padhta hai aur `removeIf` bulata hai. Python loop me nayi list banata hai, JavaScript `filter` use karta hai, aur C ek write index `w` se erase-remove wala idea haath se karta hai.

## Jaancho aur seekho

Chalo code ko doosre sample, 4 −1 −2 9 −6, par chalate hain. Dekho −1 aur −2 dono hat jaate hain, padosi hone ke baawajood.

[[visual:drop-negatives-dry-run]]

**Time complexity (samay):** O(n): har entry ek baar dekhi jaati hai aur zyada se zyada ek baar khiskayi jaati hai. Brute force O(n²) tha.

**Space complexity:** erase-remove aur `removeIf` ke liye O(1) extra; nayi list banane wale version ke liye O(n).

Dilchasp observations:

- **Ek-ek karke delete karna dheema raasta hai.** Vector me har delete tail khiskata hai; ek compacting pass har item ko ek baar khiskata hai.
- **Loop aur usi list me badlaav saath nahi chalte.** C++ items skip karta hai, Java exception phenkta hai.
- **`remove_if` hatata nahi.** Wo sirf rehne walon ko aage khiskata hai. Vector ko chhota `erase` karta hai.

Aam galtiyan:

- Index `i` par erase karke phir `i++` karna.
- Java for-each ke andar `list.remove` bulana.
- `remove_if` ke baad `erase` bhool jaana, jisse purana tail vector me reh jaata hai.

Is chapter ke related sawaal: `erase-while-walking` (walk ke dauraan list badalne par aur) aur `collapse-adjacent-repeats` (ek aur single pass jo kuch items rakhta hai aur kuch chhodta hai).

Interview follow-ups:

- **Agar har value ki sirf pehli copy rakhni ho?** Wahi compacting pass, pehle dekhi values ke ek set ke saath; item tabhi rakho jab wo naya ho.
- **Agar list linked list ho?** Tab beech me delete O(1) hai, to `LinkedList` par `Iterator.remove()` kul O(n) hai. `ArrayList` ke saath `removeIf` behtar auzaar hai.

**Revision card:** ek compacting pass me hatao: C++ `a.erase(remove_if(...), a.end())`, Java `removeIf` (ya `Iterator.remove`), ya nayi list banao; kabhi `erase(i)` ke baad `i++` nahi, kabhi Java for-each ke andar remove nahi.

**Har item ka faisla karo, rehne walon ko ek baar aage khiskao, aur tail kaat do.**
