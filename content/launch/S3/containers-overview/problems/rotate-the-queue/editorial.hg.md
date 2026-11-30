## Samasya

**Ek LED board ek line me `n` bus stop ke naam dikhata hai. Har tick par pehla naam end me chala jaata hai. Operator `m` test runs chalata hai, i-th run `k_i` ticks ka hai, aur `k_i` 10^18 tak bada ho sakta hai. Saare runs ke baad board print karo.**

```
Input:
5 2
asha bilal chetan divya esha
3 4

Output:
chetan divya esha asha bilal
```

Dono 2 runs milkar 3 + 4 = 7 ticks chalte hain. 5 ticks ke baad har naam wapas apni jagah par hai, to sirf 7 − 5 = 2 ticks kuch badalte hain: asha aur bilal end me chale jaate hain.

## Samasya samjho

Kuch bhi likhne se pehle dheere padho aur sawaal poochho.

> **Note:** Interview me hamesha sizes compare karo. Yahan `n` zyada se zyada 10^5 hai, par ek `k` 10^18 ho sakta hai. Jab koi ginti us cheez se bahut badi ho jis par wo kaam karti hai, to dohraav (repeat) dhoondho.

Statement ko tod kar dekho:

- **Ek tick aage wala naam peeche bhejta hai.** Koi jaata nahi, koi aata nahi, aur baaki ka order nahi badalta.
- **Runs ek ke baad ek chalte hain.** Run 2 us board se shuru hota hai jo run 1 ne chhoda.
- **Aakhri board print karo**, pehle naam se aakhri tak, ek line me.

Hal ka dhaancha:

```
names + many tick counts -> the same names, turned by some amount
```

### Input ke sawaal

- Kitne naam? **1 se 10^5**, har ek me 1 se 6 chhote letters.
- Kitne runs? **1 se 10^4.**
- Ek run kitna lamba? **0 se 10^18 ticks.** Ye 32-bit `int` me nahi aata; C++ me `long long` aur Java me `long` chahiye.

### Output ke sawaal

- Kya print karna hai? **Saare `n` naam**, ek-ek space se alag, ek line me.

## Hal tak pahuncho

Chalo kuch boards haath se karte hain.

**Example 1:** 5 naam, 3 aur 4 ticks ke runs → `chetan divya esha asha bilal`.

**Kyun ye example?** Total, 7, `n` = 5 se zyada hai. Ye dikhata hai ki `n` ticks ke baad board wapas shuru jaisa ho jaata hai.

**Example 2:** `om ravi sita`, 10^18 aur 2 ticks ke runs → `om ravi sita`.

**Kyun ye example?** Ek run bahut bada hai. 10^18 ko 3 se divide karo to remainder 1 bachta hai, aur 1 + 2 = 3 phir se poora chakkar hai, to kuch nahi badalta. Jo program 10^18 nahi rakh sakta, wo yahan galat hota hai.

**Example 3:** akeli `zoya`, 0, 5 aur 10^18 ticks ke runs → `zoya`.

**Kyun ye example?** 1 naam ke saath har tick zoya ko end me bhejta hai, jo front bhi hai. Koi bhi shift mod 1 hamesha 0 hai. Isme 0 ticks ka run bhi hai.

Observations:

- Theek `n` ticks ke baad har naam apni jagah wapas aa jaata hai. To `n` ticks hamesha phenke ja sakte hain.
- Isliye `k` ticks ka run `k mod n` ticks jaisa kaam karta hai.
- Aur runs bas jud jaate hain: board ko kul `shift = (k_1 + k_2 + … + k_m) mod n` ticks hi chahiye.

### Brute force

Kahani ke hisaab se chalo: har run ke liye aage wala naam peeche bhejo, ek tick ek baar me.

```
for each run k:
    repeat k times:
        line.push_back(line.front()); line.pop_front()
print line
```

Ye sahi hai, aur deque ke saath har tick O(1) hai. Par ticks ki ginti saare `k` ka jod hai, 10^4 · 10^18 tak. Sirf 10^18 ticks ka ek run bhi 30 saal se zyada lega.

### Optimal

Phenkne ka kaam pehle karo. `shift` rakho aur har run ke liye `shift = (shift + k mod n) mod n` karo. Ab `shift` hamesha `n` se chhota hai, to wo kabhi 10^5 se aage nahi badhta. Phir deque par `shift` asli moves karo.

Deque kyun? Har move ek naam **front** se uthata hai aur **back** me rakhta hai:

- **C++ `deque<string>`:** `front()`, `pop_front()` aur `push_back()` sab O(1) hain. `vector` ko `erase(begin())` chahiye hota, jo baaki har naam ko khiskata hai: har move O(n).
- **Java `ArrayDeque<String>`:** `pollFirst()` aur `addLast()` O(1) hain. Andar se ye ek ring buffer hai, isliye naam kabhi nahi khiskata. `ArrayList.remove(0)` sabko khiskata.

```
shift = 0
for each run k:
    shift = (shift + k % n) % n
repeat shift times:
    moved = line.front(); line.pop_front(); line.push_back(moved)
print line
```

C reference ek teesra tareeka dikhata hai jisme koi move hi nahi: `shift` ticks ke baad board index `shift` se shuru hota hai, to i ko 0 se n − 1 tak chalao aur `names[(shift + i) % n]` print karo.

> **Note:** Jodne se pehle `k % n` lo. Tab `shift + k % n` 2 · 10^5 se chhota hai, aur jod kabhi overflow nahi hota, chahe kitne bhi runs hon.

Ab lalchane wala galat raasta. Jawab `shift` 10^5 se chhota hai, to `int k` aur `int shift` likhna safe lagta hai. **Lekin ye galat jawab deta hai!** C++ me `int` me `cin >> k` 1000000000000000000 nahi padh sakta. Read fail hota hai, `k` asli value nahi rehta, aur uske baad ka har number bhi kho jaata hai. Board galat amount se ghoomta hai. Jo number tum padhte ho wo apne type me fit hona chahiye, chahe result chhota ho.

> **Note:** Java me `k` ko `StreamTokenizer` se mat padho. Uska `nval` ek `double` hai, aur `double` 2^53 se upar har integer nahi rakh sakta. Token par `Long.parseLong` use karo. JavaScript me `Number` ki bhi yahi seema hai, isliye reference `k` ko `BigInt` ki tarah padhta hai.

## Code likho

Pehle sanity checks:

- Kya `k` 64-bit integer ki tarah padha gaya: `long long`, `long`, ya `BigInt`?
- Kya jodne se pehle `k % n` liya gaya?
- Kya moves deque par (ya index se) hote hain, `erase(begin())` ya `remove(0)` se nahi?
- Kya board ek string me banke ek baar print hota hai?

[[code-tabs]]

C++ `deque<string>` use karta hai aur sync band karke `cin` se padhta hai. Java `BufferedReader` ke saath `StringTokenizer` aur `Long.parseLong` use karta hai. Python `collections.deque` ko `popleft()` aur `append()` ke saath use karta hai. C aur JavaScript moves ki jagah index arithmetic use karte hain.

## Jaancho aur seekho

Chalo code ko 4 naamon, `asha bilal chetan divya`, par chalate hain, 5 aur 1000000000000000002 ticks ke runs ke saath. Pehla run shift 1 deta hai, doosra 2 jodta hai, to 3 naam move hote hain.

[[visual:rotate-dry-run]]

**Time complexity (samay):** O(n + m): runs par ek pass, phir zyada se zyada n − 1 moves. Brute force O(saare k ka jod) tha.

**Space complexity:** naamon ke deque ke liye O(n).

Dilchasp observations:

- **Dohraav badi ginti ko chhota karta hai.** Jo cheez `n` kadmon ke baad shuru par lautti hai, use sirf `k mod n` kadam chahiye.
- **Front se nikalo, back me daalo, matlab deque.** Vector ya ArrayList sirf apne end par tez hain.
- **Input ka size jawab ka size nahi.** Jawab `int` me aata hai, par input nahi.

Aam galtiyan:

- Har tick simulate karna, jo k = 10^18 ke liye kabhi khatam nahi hota.
- `k` ko `int` me, ya `double` ke through padhna.
- `vector::erase(begin())` ya `ArrayList.remove(0)` use karna, jo har move par O(n) leta hai.

Is chapter ke related sawaal: `last-item-tracker` (sirf end par use hone wali list) aur `josephus-with-deque` (baar-baar ghoomta deque, jisme log circle se nikalte hain).

Interview follow-ups:

- **Agar kuch runs aakhri naam ko front par laayein?** Un runs ko negative ticks gino, aur end me sign ko `((shift % n) + n) % n` se theek karo.
- **Agar har run ke baad "front par kaun hai?" batana ho?** Har run ke baad `names[shift]` print karo; koi move chahiye hi nahi.

**Revision card:** `k` se ghumaana `k mod n` se ghumaane jaisa hai; runs ko mod n me jodo, `k` ko 64-bit me padho, aur naam `deque`/`ArrayDeque` par move karo (ya index `shift` se print karo).

**Pehle ginti chhoti karo, baaki kaam deque kar deta hai.**
