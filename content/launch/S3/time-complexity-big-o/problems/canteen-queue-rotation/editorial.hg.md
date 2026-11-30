## Samasya

**Canteen ki line me `n` students khade hain. `k` ghantiyon me se har ghanti par sabse aage wala student peeche chala jaata hai. `k` ghantiyon ke baad ki line print karo.**

```
Input:
5 2
11 22 33 44 55

Output:
33 44 55 11 22
```

Ghanti 1 par 11 peeche jaata hai: `22 33 44 55 11`. Ghanti 2 par 22 peeche jaata hai: `33 44 55 11 22`.

## Samasya samjho

Turant code par mat koodo. Pehle statement dheere padho aur sawaal poochho.

> **Note:** Interview me hamesha poochho "k, n ke muqable kitna bada hai?" Yahan `k` line se bahut bada ho sakta hai, aur yahi ek baat hal tay karti hai.

Statement ko tod kar dekho:

- **Aage wala student peeche jaata hai.** Baaki sab 1 jagah aage aate hain. Na koi jaata hai, na koi judta hai.
- **Ye `k` baar hota hai.** `k` 0 ho sakta hai, aur 10^18 bhi.
- **Aakhri kram print karo**, aage se peeche, ek line me.

Hal pata nahi, par dhaancha pata hai:

```
final_queue(a, k) -> the queue after k rings
```

### Input ke sawaal

- Kitne students? **1 se 10^5.**
- `k` kitna bada ho sakta hai? **10^18 tak.** Ye 32-bit `int` me nahi aata, jo 2147483647 par ruk jaata hai. Ye `long long` (C++) aur `long` (Java) me aata hai.
- Kya `k` 0 ho sakta hai? **Haan.** Tab line nahi badalti.

### Output ke sawaal

- Kya print hota hai? Wahi `n` token numbers, naye kram me.
- Kya kisi ko hilaye bina jawab print ho sakta hai? Chalo dekhte hain.

## Hal tak pahuncho

Chalo haath se ghanti bajate hain.

**Example 1:** `1 2 3 4`, 4 baar ghanti.

- Ghanti 1: `2 3 4 1`
- Ghanti 2: `3 4 1 2`
- Ghanti 3: `4 1 2 3`
- Ghanti 4: `1 2 3 4`

**Kyun ye example?** Theek `n = 4` ghantiyon ke baad line wapas shuru wali jagah par hai. Is samasya ki chaabi yahi hai.

**Example 2:** `1 2 3 4`, 5 baar ghanti. 4 ghantiyan apne aap ko mita deti hain, to 5 ghantiyan 1 ghanti jaisi hain: `2 3 4 1`.

**Kyun ye example?** Ye dikhata hai ki sirf remainder matter karta hai. `k` ghantiyan `k mod n` ghantiyon jaisi hain.

**Example 3:** `7 8 9`, 10^18 baar ghanti. 10^18 ko 3 se bhaag dene par remainder 1 bachta hai, to ye 1 ghanti hai: `8 9 7`.

**Kyun ye example?** Ye dikhata hai ki `k` itna bada ho sakta hai ki uspar loop bhi na chale, par uska remainder chhota hai.

To `r = k mod n` lo. Ab `0 ≤ r < n`. `r` ghantiyon ke baad pehle `r` students apne purane kram me peeche chale gaye. Ab line us student se shuru hoti hai jo position `r` par tha:

```
a[r], a[r+1], ..., a[n-1], a[0], a[1], ..., a[r-1]
```

Ise likhne ka ek saaf tareeka hai. Jawab ki jagah `j` (0 se ginti) par `a[(r + j) mod n]` hai. `j` 0 se badhta hai to `r + j` array par chalta hai, aur end paar karte hi `mod n` use wapas 0 par le aata hai. Sample 1 me `r = 2` aur `n = 5`, to jagahen `a[2], a[3], a[4], a[0], a[1]` = `33 44 55 11 22` padhti hain.

### Brute force

Wahi karo jo kahani kehti hai:

```
repeat k times:
    front = remove the first element
    add front at the end
```

Is chhote code me do dikkatein chhupi hain.

Pehli, khud `k`. Agar ek ghanti sirf ek kadam le, phir bhi 10^18 kadam us lagbhag 10^8 se bahut aage hai jo computer ek second me karta hai.

Doosri, ek ghanti ki keemat. C++ me `vector.erase(v.begin())` pehla element hatane ke liye baaki har element ko 1 jagah left khiskaata hai: yaani `n − 1` moves. Java ka `ArrayList.remove(0)` bhi yahi karta hai. To ek ghanti O(n) hai, O(1) nahi.

> **Note:** Array wali list ke **aage** se hatana O(n) hai. **Peeche** se hatana O(1) hai. Agar asli queue chahiye, to `std::deque` (C++) ya `ArrayDeque` (Java) lo, jahan dono sire O(1) hain.

Ek behtar version pehle `r = k mod n` leta hai aur phir `r` baar ghanti bajata hai. Ab `n` se kam ghantiyan hain. Par `erase` ya `remove(0)` ke saath har ghanti phir bhi O(n) hai, to worst case lagbhag `n · n / 2` element moves: `n = 10^5` par 5 · 10^9. Memory moves tez hain, isliye hamare tests me Java me ye lagbhag 1 second laga. Aaj shayad kaam chal jaaye, par ye O(n²) hai: agar `n` 10 guna ho, to ye 100 guna dheema hoga.

Ek lalchane wala shortcut hai doosri taraf ghumana aur `a[n − r:] + a[:n − r]` likhna, jo students ko peeche se aage laata hai. **Lekin ye galat jawab deta hai!** Sample 1 par ye `44 55 11 22 33` print karta hai. Apna formula hamesha chhote example par haath se jaancho.

### Optimal

Kisi ko hilao hi mat. `r = k mod n` nikaalo, phir ek pass me jawab banao:

```
r = k mod n
for j in 0 .. n-1:
    output a[(r + j) mod n]
```

Ye `n` kadam hain: O(n), `k` chahe jitna ho.

Types par dhyan do:

- **C++:** `k` ko `long long` me padho. Tab `k % n` 64-bit remainder hai, aur wo `n` se chhota hai, isliye baad me `int` me aa jaata hai.
- **Java:** `k` ko `long` me padho, `Long.parseLong` ya apne likhe reader se. `Integer.parseInt` 10^18 par exception phenkta hai. Dhyan rakho: `StreamTokenizer` har number ko `double` bana deta hai, aur `double` 10^18 + 1 ko exact nahi rakh sakta, isliye remainder galat aata hai.
- **JavaScript:** 10^18, 2^53 se upar hai, to `BigInt(k) % BigInt(n)` lo.

## Code likho

Code se pehle sanity checks:

- Kya `k` 64-bit type (`long long`, `long`, `BigInt`) me padha gaya?
- Kya remainder `r = k mod n` sabse pehle liya gaya?
- Kya jagah `j` `a[(r + j) mod n]` padhti hai, taaki line aage se peeche ghoome?
- Kya output ek baar, single spaces ke saath bana aur ek baar print hua?

[[code-tabs]]

## Jaancho aur seekho

Chalo code ko pehle sample par chalate hain, `n = 5` aur `k = 2`.

[[visual:canteen-dry-run]]

**Time complexity (samay):** line padhne me O(n) aur print karne me O(n). `k` ki keemat bas ek remainder hai.

**Space complexity:** line aur output ke liye O(n).

Dilchasp observations:

- **Dohraav me remainder chhupa hota hai.** Jab koi process `n` kadam baad shuru par aa jaaye, to sirf `k mod n` kadam matter karte hain. Ghadi, hafte ke din aur gol queue sab aise hi chalte hain.
- **Data structures ki chhupi keemat hoti hai.** `erase(begin())` 1 kadam dikhta hai par `n − 1` moves hai.
- **Data hilane se index ka hisaab behtar hai.** Logon ko hilane ki jagah humne bas padhna shuru karne ki jagah badli.

Aam galtiyan:

- Saari `k` ghantiyan simulate karna (Time Limit Exceeded).
- `k` ko `int` me padhna (Java me crash, C++ me kachra).
- Galat disha me ghumana.

Is chapter ke related sawaal: `loop-shape-counter` (code se pehle kaam ginna) aur `running-best-score` (baar baar kaam ki jagah ek pass ka jawab).

Interview follow-ups:

- Agar har baar **peeche** wala student aage aaye? `a[(j − r) mod n]` lo, yaani `a[(j + n − r) mod n]`.
- Agar array ko apni jagah par O(1) extra memory me ghumana ho? Pehle `r` elements ulte karo, baaki ulte karo, phir poora array ulta karo.

**Revision card:** `r = k mod n`; jawab `a[(r + j) mod n]`; loop me kabhi `erase(begin())` nahi; `k` 64-bit hai.

**Jab process har n kadam par dohraye, pehle bhaag do, phir chalo.**
