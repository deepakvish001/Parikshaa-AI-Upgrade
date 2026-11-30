## Samasya

**Log ticket counter par line me lagte hain, aur clerk unhe usi order me serve karta hai jisme wo aaye. `q` commands chalao: `join name` ek insaan ko peeche jodta hai, `serve` aage wale insaan ka naam print karke use hatata hai (ya `NOBODY` agar line khaali hai), aur `size` print karta hai ki kitne log intezaar kar rahe hain.**

```
Input:
9
join asha
join bilal
join chetan
serve
size
join divya
serve
serve
size

Output:
asha
2
bilal
chetan
1
```

Asha sabse pehle aayi, to wo sabse pehle serve hoti hai. Jab `divya` join karti hai, wo `chetan` ke peeche jaati hai, to end me bhi wo intezaar kar rahi hai.

## Samasya samjho

Kuch bhi likhne se pehle dheere padho aur sawaal poochho.

> **Note:** Jo insaan **sabse pehle** join hua, wahi sabse pehle serve hota hai. Ye rule first in, first out, ya **FIFO** hai. Is tarah kaam karne wala container **queue** kehlata hai. Naye items peeche se andar aate hain, aur purane items aage se nikalte hain.

Statement ko tod kar dekho:

- **`join name`** line ke peeche 1 insaan jodta hai.
- **`serve`** aage dekhta hai. Agar koi hai, to naam print karo aur us insaan ko hatao. Agar line khaali hai, to `NOBODY` print karo aur kuch mat badlo.
- **`size`** line me logon ki ginti print karta hai. Ye kuch nahi badalta.

Hal ka dhaancha:

```
line = empty queue
join x -> add x at the back
serve  -> if empty: NOBODY, else print the front and remove it
size   -> print the count
```

### Input ke sawaal

- Kitne commands? **1 se 10^5.**
- Naam kya hai? **1 se 8 lowercase letters.** 2 logon ka naam same ho sakta hai, aur ye theek hai: jo aage hai uska naam print karte hain.
- Kya print karne ko hamesha kuch hai? **Haan.** Kam se kam 1 `serve` ya `size` hai.

### Output ke sawaal

- Har `serve` aur har `size` ke liye ek line, order me. `join` kuch print nahi karta.

## Hal tak pahuncho

Chalo kuch commands haath se chalaate hain.

**Example 1:** upar wala sample → `asha`, `2`, `bilal`, `chetan`, `1`.

**Kyun ye example?** 3 log ek saath intezaar karte hain, to hum dekhte hain ki pehle kaun nikalta hai. Serving ke beech me ek naya insaan join karta hai.

**Example 2:** `serve`, `join om`, `serve`, `serve` → `NOBODY`, `om`, `NOBODY`.

**Kyun ye example?** Ye khaali line par `serve` se shuru aur khatam hota hai. Zyaadatar programs yahin tootte hain.

**Example 3:** `size`, `join ravi`, `join ravi`, `size`, `serve`, `size` → `0`, `2`, `ravi`, `1`.

**Kyun ye example?** Khaali line par `size` `0` hai, `NOBODY` nahi. 2 logon ka 1 naam hai, aur ek ko serve karne par doosra bacha rehta hai.

Observations:

- Log ek end se aate hain aur doosre end se jaate hain. Ye bilkul queue hai.
- Hum line ke andar kabhi nahi dekhte. Hume bas aage wala, peeche wala aur ginti chahiye.

### Brute force

Naamon ko ek saade array ya list me rakho. End me jodo. Serve ke liye element 0 lo aur baaki har naam ko 1 jagah left khiskao.

```
line = []
join x -> line.append(x)
serve  -> print line[0], then shift everyone left by 1
```

Ye sahi hai, par har serve intezaar kar rahe har naam ko khiskata hai. 5 · 10^4 log intezaar me aur 5 · 10^4 serves ke saath ye lagbhag 1.25 · 10^9 moves hain. C++ me `vector::erase(begin())` theek yahi karta hai, aur hamare bade tests par isme kai seconds lagte hain.

### Optimal

Asli queue use karo. Peeche jodna aur aage se hatana dono O(1) hain. Kuch nahi khiskta.

2 main bhashayein ise alag tarah likhti hain.

- **C++:** `std::queue<string>`. `push(x)` peeche jodta hai. `front()` sabse purana naam padhta hai. `pop()` use hatata hai. `size()` aur `empty()` wahi karte hain jo naam kehta hai. Dhyaan do ki `pop()` `void` lautata hai: ye tumhe naam nahi deta. To pehle `front()` padho, phir `pop()` call karo.
- **Java:** `Queue<String> line = new ArrayDeque<>();` declare karo. `offer(x)` peeche (tail par) jodta hai. `poll()` aage wala (head) hatata hai aur lautata hai. `peek()` aage wala bina hataye padhta hai. `size()` ginta hai.

> **Note:** C++ me khaali queue par `front()` undefined behaviour hai. Ye throw nahi karta, aur kachra print kar sakta hai ya crash ho sakta hai. `front()` ya `pop()` call karne se pehle hamesha `empty()` check karo.

Ab Java ka jaal. Khaali queue par `poll()` throw nahi karta. Ye `null` lautata hai. Student likhta hai `out.append(line.poll())`. **Lekin ye galat jawab deta hai!** `StringBuilder.append(null)` 4 letters `null` likh deta hai. Doosre sample par pehli line `NOBODY` ki jagah `null` ban jaati hai. Fix: result ko ek `String` me rakho, `null` se compare karo, aur `NOBODY` khud print karo.

> **Note:** Java ke `Queue` me calls ke 2 sets hain. `offer`, `poll` aur `peek` fail hone par `false` ya `null` lautate hain. `add`, `remove` aur `element` uski jagah exception throw karte hain. 1 set chuno aur uske fail case ko sambhalo.

Java ka ek doosra jaal bhi hai, aur ye aasaani se chhoot jata hai. `ArrayDeque` me `push(x)` bhi hai, jo **head** par jodta hai, usi end par jahan se `poll()` leta hai. Student join ke liye `line.push(name)` aur serve ke liye `line.poll()` likhta hai. Dono head par kaam karte hain, to line ek stack ban jaati hai: sabse naya insaan pehle serve hota hai. Pehle sample par ye sabse pehle `chetan` print karta hai. Queue me join karne ke liye `offer` (ya `addLast`) use karo.

## Code likho

Pehle sanity checks:

- Kya sabse pehle join hone wala sabse pehle serve hota hai?
- Kya khaali line par `serve` `NOBODY` print karta hai, bina crash aur bina `null` ke?
- Kya khaali line ke liye `size` `0` print karta hai?

[[code-tabs]]

C++ `std::queue<string>` use karta hai: ye `empty()` check karta hai, `front()` padhta hai, phir `pop()` call karta hai. Java `ArrayDeque` par bana `Queue<String>` use karta hai, `offer` aur `poll` aur `null` check ke saath. Python `append` aur `popleft` ke saath `collections.deque` use karta hai, dono O(1). List ka `pop(0)` har naam ko khiskata. JavaScript ek array aur head index rakhta hai, kyunki `shift()` bhi har element ko khiskata hai. C naamon ke array ke saath yahi karta hai.

## Jaancho aur seekho

Chalo code ko pehle sample par chalaate hain.

[[visual:ticket-queue-dry-run]]

**Time complexity:** O(q · m), jahan m ≤ 8 naam ki length hai: har command O(1) queue ka kaam hai plus 1 naam padhna ya print karna. Brute force worst case me O(q^2) moves tha.

**Space complexity:** line ke naamon ke liye O(q · m).

Dilchasp observations:

- **Jab items usi order me nikle jisme aaye, tab queue sahi tool hai.** Counters, printers, aur server par jobs ka order sab isi tarah kaam karte hain.
- **Java ki ek hi class stack bhi ho sakti hai aur queue bhi.** `push` aur `pop` ke saath `ArrayDeque` stack hai. `offer` aur `poll` ke saath ye queue hai. Calls ke naam tay karte hain ki tum kaunsa end use karte ho.
- **C++ "padhna" aur "hatana" alag karta hai.** `front()` padhta hai, `pop()` hatata hai aur kuch nahi lautata. Java ka `poll()` dono ek saath karta hai.

Aam galtiyan:

- `poll()` se aaya `null` print karna (Java) ya khaali queue par `front()` call karna (C++).
- `ArrayDeque` par `push` se join aur `poll` se serve karna, jo sabse naye insaan ko pehle serve karta hai.
- Vector par `erase(begin())`, Python list par `pop(0)` ya JavaScript me `shift()` se serve karna: sahi, par har serve O(n).

Is chapter ke related problems: `undo-typing-stack` (isi tarah ke commands, par last in, first out) aur `rotate-queue-k` (queue ke aage se logon ko peeche bhejna).

Interview follow-ups:

- **Agar clerk bina serve kiye jaanna chahe ki agla kaun hai?** Java `peek()`, C++ `front()`, dono empty check ke baad.
- **Agar koi insaan line ke peeche se bhi nikal sake?** Tab dono ends chahiye: ek deque. `ArrayDeque.pollLast()` ya C++ `deque::pop_back()`.

**Revision card:** first in, first out matlab queue. C++ `std::queue`: `empty()` check karo, `front()` padho, phir `pop()` (jo `void` lautata hai). Java `Queue<String> q = new ArrayDeque<>()`: `offer` aur `poll`, aur `poll()` ko `null` ke liye test karo. Wo `null` print karna WA hai, `push` + `poll` stack hai (WA), aur har serve par `vector::erase(begin())` TLE hai.

**Jo pehle join karta hai wahi pehle jata hai: ye queue hai, aur Java me khaali queue `null` jawab deti hai.**
