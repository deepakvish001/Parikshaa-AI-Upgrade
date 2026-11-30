## Samasya

**Ek deck `n` numbered cards se shuru hota hai, upar se neeche tak likhe hue. `q` commands chalao: `top x` card `x` ko upar rakhta hai, `bottom x` use neeche rakhta hai, aur `draw-top` aur `draw-bottom` us end se ek card nikaal kar print karte hain (ya `NONE` agar deck khaali hai). End me deck ko upar se neeche tak print karo, ya `EMPTY`.**

```
Input:
3 6
4 7 2
top 9
bottom 5
draw-top
draw-bottom
top 1
draw-bottom

Output:
9
5
2
1 4 7
```

`top 9` aur `bottom 5` ke baad deck 9 4 7 2 5 hai. Draws upar se 9 aur neeche se 5 lete hain. Phir 1 upar jata hai aur 2 neeche se nikalta hai, to 1 4 7 bachta hai.

## Samasya samjho

Kuch bhi likhne se pehle dheere padho aur sawaal poochho.

> **Note:** Cards **dono** ends par aate aur jaate hain. Stack sirf 1 end par kaam karta hai, aur queue 1 end par jodti hai aur doosre se hatati hai. Jo container dono ends par O(1) me jode aur hataye, wo **deque** hai, "double-ended queue" ka chhota naam.

Statement ko tod kar dekho:

- **`top x`** aur **`bottom x`** us end par 1 card jodte hain.
- **`draw-top`** aur **`draw-bottom`** us end se 1 card hata kar print karte hain. Khaali deck par `NONE` print karo aur kuch mat badlo.
- **Aakhri line** poora deck hai, upar se neeche tak, spaces se alag, ya `EMPTY`.

Hal ka dhaancha:

```
deck = deque of the n cards (front = top)
top x       -> push x at the front
bottom x    -> push x at the back
draw-top    -> if empty: NONE, else print the front and remove it
draw-bottom -> if empty: NONE, else print the back and remove it
at the end  -> print the deque from front to back, or EMPTY
```

### Input ke sawaal

- Kitne cards aur commands? **Shuru me 1 se 2 · 10^5 cards, 1 se 10^5 commands.**
- Card numbers kitne bade? **1 se 10^9.** Ye 32-bit `int` me aa jata hai, aur hum unhe kabhi jodte nahi.
- Kya numbers repeat ho sakte hain? **Haan.** Hum numbers print karte hain, to same number ke 2 cards theek hain.

### Output ke sawaal

- Har draw ke liye ek line, order me, phir deck ki 1 aakhri line. Jodne wale commands kuch print nahi karte.

## Hal tak pahuncho

Chalo kuch commands haath se chalaate hain.

**Example 1:** upar wala sample → `9`, `5`, `2`, `1 4 7`.

**Kyun ye example?** Isme saare 4 commands hain, to ye check karta hai ki har end sahi wala hai.

**Example 2:** deck `8`, phir `draw-bottom`, `draw-top`, `draw-bottom`, `bottom 3` → `8`, `NONE`, `NONE`, `3`.

**Kyun ye example?** Akela card nikal jata hai, aur phir 2 draws khaali deck paate hain. Uske baad joda gaya card hi poora deck hai.

**Example 3:** deck `6 6`, phir `draw-top`, `draw-top` → `6`, `6`, `EMPTY`.

**Kyun ye example?** Deck khaali hokar khatam hota hai, to aakhri line `EMPTY` hai, khaali line nahi.

Observations:

- Har badlaav ek end par hai. Beech me kuch nahi ghusaaya jata.
- To hume front aur back dono par O(1) kaam chahiye. Array ye sirf back par deta hai.

### Brute force

Cards ko ek saade array me rakho, top index 0 par. Neeche jodna ya nikaalna sasta hai. Upar jodna ya nikaalna har card ko 1 jagah khiskata hai.

```
top x       -> insert x at index 0 (shift all cards right)
draw-top    -> remove index 0 (shift all cards left)
```

Ye sahi hai, par dheema. C++ me ye `vector::insert(begin(), x)` hai. 2 · 10^5 cards aur 10^5 `top` commands ke saath ye lagbhag 2.5 · 10^10 numbers khiskata hai. Tez memory copies ke saath bhi isme lagbhag 2 seconds lagte hain, limit se zyada.

### Optimal

Deque use karo. Saare 4 badlaav O(1) hain, aur end me hum use ek end se doosre tak chal bhi sakte hain.

2 main bhashayein calls ke naam alag rakhti hain.

- **C++:** `std::deque<int>`. `push_front(x)` aur `push_back(x)` jodte hain. `front()` aur `back()` padhte hain. `pop_front()` aur `pop_back()` hatate hain, aur `void` lautate hain. To pehle `front()` ya `back()` padho, phir pop karo. Khaali deque par in 4 me se koi bhi call undefined behaviour hai, to pehle `empty()` check karo. Deque `deck[k]` bhi deta hai, to print karna ek seedha loop hai.
- **Java:** `ArrayDeque<Integer>`. `addFirst(x)` aur `addLast(x)` jodte hain. `pollFirst()` aur `pollLast()` card hata kar lautate hain, ya `null` agar deque khaali hai. `for (int c : deck)` loop pehle se aakhri tak jata hai.

> **Note:** Ek baar tay karo ki kaunsa end top hai, aur use comment me likho. Yahan front (C++) ya first end (Java) top hai. Is problem ka har bug 1 line me us faisle ko bhoolne se aata hai.

Ye raha lalchaane wala galat mod. Student `top x` ko front par rakhta hai, par baad me `draw-top` ko `back()` aur `pop_back()` se likhta hai. Ye sahi lagta hai, kyunki "cards ka dher" upar badhta hai aur `back` "aakhri joda gaya card" jaisa sunta hai. **Lekin ye galat jawab deta hai!** Sample me deck 9 4 7 2 5 hai, 9 front par. Pehle `draw-top` ko 9 print karna chahiye, par ye 5 print karta hai, neeche wala card. Uske baad har line galat hai.

> **Note:** Java ke `ArrayDeque` me har end se hatane ke 2 tareeke hain. `pollFirst()` aur `pollLast()` deque khaali hone par `null` lautate hain. `removeFirst()` aur `removeLast()` `NoSuchElementException` throw karte hain. Doosre sample par `removeFirst()` pehle `draw-top` par crash hota hai, runtime error.

> **Note:** `ArrayDeque` `null` sweekar nahi karta. `addFirst(null)` `NullPointerException` throw karta hai. Isiliye `pollFirst()` ka `null` bina dar ke "khaali" ka matlab ho sakta hai: asli card kabhi `null` nahi hota.

## Code likho

Pehle sanity checks:

- Kya `draw-top` wahi card leta hai jo pichhle `top x` ne wahan rakha?
- Kya khaali deck par draw `NONE` print karta hai, bina crash ke?
- Kya aakhri line cards ko upar se neeche tak dikhati hai, aur khaali deck ke liye `EMPTY` kehti hai?

[[code-tabs]]

C++ front ko top maan kar `std::deque<int>` use karta hai, aur har draw se pehle `empty()` check karta hai. Java `addFirst`, `addLast`, `pollFirst` aur `pollLast` ke saath `ArrayDeque<Integer>` use karta hai, aur `null` check karta hai. Python ke `collections.deque` me `appendleft`, `append`, `popleft` aur `pop` hain. JavaScript aur C me deque nahi hai. Wo `n + 2q + 2` slots ka array rakhte hain, cards beech me, aur 2 indexes, taaki dono ends badh sakein.

## Jaancho aur seekho

Chalo code ko pehle sample par chalaate hain. Deck 4 7 2 se shuru hota hai, 4 upar.

[[visual:two-end-deck-dry-run]]

**Time complexity:** O(n + q): har command O(1) hai, aur aakhri line zyada se zyada n + q cards print karti hai. Brute force O(q · (n + q)) tha.

**Space complexity:** deck ke liye O(n + q).

Dilchasp observations:

- **Deque ek saath stack aur queue dono ka kaam karta hai.** Sirf 1 end use karo to stack hai. 1 end par jodo aur doosre se hatao, to queue hai.
- **C++ me `std::stack` aur `std::queue` default roop se `std::deque` par bane hain.** Wo bas un calls ko chhupa dete hain jo tumhe use nahi karni chahiye.
- **Java me in 3 ke liye 1 hi class hai.** `ArrayDeque` Java ka stack, queue aur deque hai. Method ke naam end chunte hain.

Aam galtiyan:

- Ends mix karna: upar ke cards front par rakhna, par top ko back se nikaalna.
- Empty check ke bina `removeFirst()` ya `removeLast()` use karna (Java), ya khaali deque par `pop_front()` (C++).
- `vector::insert(begin(), x)`, Python list ka `insert(0, x)` ya JavaScript ka `unshift` use karna: sahi, par har ek O(n).

Is chapter ke related problems: `recent-calls-deque` (ek deque jo purane items front se giraata hai) aur `rotate-queue-k` (cards ko 1 end se doosre par le jana).

Interview follow-ups:

- **Agar upar se position k wala card bhi padhna ho?** C++ `deque` O(1) me `deck[k]` deta hai. Java ke `ArrayDeque` me index access nahi hai, to tumhe apna circular array rakhna padega.
- **Agar deck kata jaaye: upar ke k cards neeche chale jaayein?** Front se k cards pop karo aur har ek ko back par push karo. Ye O(k) hai. Circular array start index khiska kar ise O(1) me kar sakta hai.

**Revision card:** dono ends par jodna aur hatana deque hai. C++ `std::deque`: `push_front` / `push_back`, `front()` / `back()` padho, phir `pop_front()` / `pop_back()`, sab `empty()` check ke baad. Java `ArrayDeque`: `addFirst` / `addLast`, `pollFirst` / `pollLast` `null` check ke saath. Ulte ends WA hain, khaali par `removeFirst()` RE hai, `vector::insert(begin())` TLE hai.

**Ek baar chuno ki kaunsa end top hai, aur har call usi faisle se nikalti hai.**
