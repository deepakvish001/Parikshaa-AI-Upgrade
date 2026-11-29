## Samasya

**Starter ko 1 se 10^6 tak kisi bhi `n` ke liye 1 + 2 + … + `n` chhapna chahiye. Wo chalta hai, par usme ek off-by-one bug aur ek type bug hai. Dono dhoondho aur theek karo.**

```text
Input:  5
Output: 15
```

Ye ek "bug theek karo" sawaal hai. Tum program shuru se nahi likhte. Tumhe Lalit ka program milta hai, jo compile hota hai aur chalta hai, aur Wrong Answer deta hai. Tumhara kaam ye pata karna hai ki wo kahan galat jaata hai, aur kam se kam badlaav karna hai. Lesson ka tareeka bilkul fit baithta hai: sabse chhota fail input, trace, milao, ek cheez badlo.

## Samasya samjho

**Input.** Ek poora number `n`. Starter ne use pehle se `n` naam ke `int` me padh liya hai. Wo hissa sahi hai.

**Starter.** Ye C++ version hai. Baaki bhashaon me wahi loop hai.

```cpp
int total = 0;
for (int i = 1; i < n; i++) {
    total += i;
}
cout << total << "\n";
```

- Kya `n` ka padhna bug hai? **Nahi.** `n` zyada se zyada 10^6 hai, isliye `int` use rakh leta hai.
- Kya `i` ko 64 bits chahiye? **Nahi.** Wo `n` tak jaata hai, zyada se zyada 10^6.
- Kya `total` ko 64 bits chahiye? **Haan.** 1 + … + 10^6 500000500000 hai.
- Python aur JavaScript me kya type bug hai? **Nahi.** Python ke numbers zaroorat ke hisaab se badhte hain, aur JavaScript Number lagbhag 9 × 10^15 tak poore numbers rakhta hai. Wahan sirf loop wala bug hai.

**Output.** Ek line me jod 1 + 2 + … + `n`, `n` shamil.

> **Note:** Mishra Sir ke board wala formula ek muft checker hai: jod `n × (n + 1) / 2` hai. 5 ke liye ye 15 hai, 100 ke liye 5050. Jab bhi program badlo, uska output formula se milao.

## Hal tak pahuncho

Chalo starter ko chhote inputs par chalakar sahi jawab se milate hain.

**Udaharan 1:** `5` → sahi jawab 15, starter 10 chhapta hai

Kyun ye example? Ye pehla sample hai. Fark 5 hai, jo bilkul `n` hai. Ye ek mazboot ishaara hai: aakhri number joda nahi ja raha.

**Udaharan 2:** `1` → sahi jawab 1, starter 0 chhapta hai

Kyun ye example? Ye sabse chhota fail hone wala input hai. Starter ka loop `1 < 1` check karta hai, jo false hai, isliye wo 0 round chalta hai. Jo loop 1 round ki jagah 0 round chale, uski condition galat hai.

**Udaharan 3:** `65536` → sahi jawab 2147516416

Kyun ye example? Maan lo tumne sirf loop theek kiya. Ab har chhota test pass hota hai. Par ye jod 2147483647, sabse bade `int`, se zara aage hai. C, C++ aur Java me `int` total ghoomkar negative number ban jaata hai. Ye doosra bug hai.

**Udaharan 4:** `1000000` → 500000500000

Kyun ye example? Ye sabse bada input hai. Loop 10^6 round chalta hai, jo tez hai. Sirf 64-bit total ise sahi karta hai.

**`5` ke liye starter ka trace.**

| i | i < 5? | baad me total |
|---|---|---|
| 1 | haan | 1 |
| 2 | haan | 3 |
| 3 | haan | 6 |
| 4 | haan | 10 |
| 5 | nahi: ruko | 10 |

Trace turant dikha deta hai: `i` ko kabhi 5 jodne ka mauka nahi milta. Loop 1 round pehle ruk jaata hai.

**Observations.**

- `i` ki pehli value 1 hai. Ye sahi hai: jod 1 se shuru hota hai.
- `i` ki aakhri value `n` honi chahiye, par `i < n` `n - 1` par ruk jaata hai. Yahi off-by-one bug hai.
- `total` ka type `int` hai, par sabse bade jod ko 64 bits chahiye. Yahi type bug hai.
- 2 bugs alag tests par dikhte hain. Chhote tests pehla pakadte hain, sirf bade tests doosra.

### Brute force

Brute tareeka hai starter ko phenk dena aur jod ko shuru se, dhyaan se, dobara likhna:

```text
READ n
total ← 0             (64-bit)
i ← 1
WHILE i <= n:
    total ← total + i
    i ← i + 1
PRINT total
```

Ye kaam karta hai, par asli baat chhoot jaati hai. Asli naukri me tum har bug wale program ko dobara nahi likh sakte. Tumhe wo ek galat line dhoondhna seekhna hoga.

### Optimal

Starter rakho aur bilkul 2 cheezein badlo:

```text
READ n
total ← 0             (change 1: 64-bit, not int)
FOR i FROM 1 TO n (both included):     (change 2: i <= n, not i < n)
    total ← total + i
PRINT total
```

C++ me 2 badli lines `long long total = 0;` aur `for (int i = 1; i <= n; i++)` hain. Java me ye `long total = 0;` hai. C me ye `long long total = 0;` hai aur print bhi: `printf("%lld\n", total);`, kyunki `%d` `int` chhapta hai. Python me fix `range(1, n + 1)` hai.

**Ek galat mod: sirf loop theek karna.** Tum `<` ko `<=` karte ho, dono samples chalate ho, `15` aur `1` dekhte ho, aur submit karte ho. Ek hidden test par Wrong Answer. Samples chhote hain, isliye unpar `int` kabhi overflow nahi hota. Hamesha poochho ki har variable ki sabse badi value kya ho sakti hai.

**Ek aur galat mod: sirf type theek karna.** Tum dekhte ho "jod bada ho sakta hai", `int` ko `long long` karte ho, aur wahin ruk jaate ho. Ab sample `5` bhi 10 chhapta hai. Bada dabba kaam nahi aata agar loop aakhri number usme daalta hi nahi.

**Teesra galat mod: galat sira theek karna.** Kuch log shuruaat ko 0 kar dete hain, jaise `range(0, n)`. Ye pehle 0 jodta hai aur phir bhi `n` se pehle ruk jaata hai. Output bilkul nahi badalta. Badalne se pehle trace karo: trace dikhata hai ki gayab value ant me hai, shuruaat me nahi.

> **Note:** Ek baar me ek cheez badlo aur har badlaav ke baad dobara chalao. Agar tum ek saath 3 lines badlo aur jawab sahi ho jaaye, to tumhe pata nahi chalta ki kis badlaav ne theek kiya, ya kisi ne kuch aur to nahi toda.

## Code likho

Submit se pehle ye check karo:

- Kya condition `i <= n` hai (Python: `range(1, n + 1)`)?
- Kya `i` ab bhi 1 se shuru hota hai?
- Kya `total` `long long` (C, C++) ya `long` (Java) hai?
- C me kya print `%lld` use karta hai?
- Kya `1` se 1 aata hai, aur `65536` se 2147516416?
- Kya tumne `n` ka padhna waisa hi chhoda?

[[code-tabs]]

Har tab starter hi hai, bas theek ki gayi lines badli hain. Ise apne starter se line-dar-line milao: padhna aur print waise hi rehte hain.

## Jaancho aur seekho

Chalo theek kiye code ko pehle sample, `5`, par dry-run karte hain.

[[visual:fixed-sum-dry-run]]

| i | i <= 5? | baad me total |
|---|---|---|
| 1 | haan | 1 |
| 2 | haan | 3 |
| 3 | haan | 6 |
| 4 | haan | 10 |
| 5 | haan | 15 |
| 6 | nahi: ruko | 15 |

Is table ko starter ki table ke saath rakho. Dono 5 wali row tak milti hain. Wahi pehli alag row bilkul wahan hai jahan bug tha.

> **Note:** Invariant hai: "`i` wale round ke baad `total` 1 + 2 + … + `i` hai". Jab loop rukta hai, aakhri round `i = n` tha, isliye `total` 1 + … + `n` hai. Starter me aakhri round `i = n - 1` tha, isliye invariant batata hai ki jawab `n` se kam hai.

**Time complexity (samay) kya hai?** O(n): har number ka ek round, har round 1 jod. Zyada se zyada 10^6 round. Formula `n × (n + 1) / 2` O(1) hai, par use 64 bits me nikaalo, kyunki akela `n × (n + 1)` bhi `int` ki seema paar kar jaata hai.

**Space complexity kya hai?** O(1). Hum sirf `i` aur `total` rakhte hain.

**Dilchasp observations.**

- Starter aur sahi jawab ka fark hamesha bilkul `n` hota hai. Aakhri value jitna fark us loop ki pehchaan hai jo 1 round pehle ruk jaata hai.
- Sabse bada `n` jiska jod `int` me fit hota hai, 65535 hai. 65536 se aage `int` total galat hai.
- Overflow program ko crash nahi karta. Wo chupchaap galat number deta hai, isliye sirf bada test use pakadta hai.

**Aam galtiyan.**

- Ek bug theek karke ruk jaana.
- Condition ki jagah shuruaat badalna.
- `long long` use karna par C me phir bhi `%d` se chhapna.
- Formula `n * (n + 1) / 2` se `int` me check karna, jo khud bhi overflow hota hai.
- Submit se pehle khud bade tests chalana bhool jaana.

**Related problems.** `every-kth-number` ek aur loop hai jahan `<=` ki jagah `<` aakhri value kho deta hai, par sirf kuch inputs par. `trace-doubling-loop` wahi aadat sikhata hai: loop par bharosa karne se pehle use round-dar-round trace karna.

**Interview follow-up.** Interviewer tumhe ek loop deta hai aur kehta hai "ye kahin galat hai". Ek shaant jawab hai: "Main `n` = 1 aur `n` = 2 haath se try karta hoon, phir sabse bada `n`." Chhote inputs seema wale bugs pakadte hain; sabse bada input type wale bugs. Dono zor se bolo.

**Dono bugs theek karo: `i <= n` se loop ko `n` tak pahunchne do, aur total 64 bits me rakho.**
