## Samasya

**Ek text box ko `q` commands milte hain: `type c` letter `c` ko end me jodta hai, `undo` sabse aakhir me type hua letter hatata hai (agar koi ho), aur `print` text dikhata hai. Har `print` par current text output karo, ya `EMPTY` agar usme koi letter nahi hai.**

```
Input:
12
type c
type a
type r
print
undo
type t
print
undo
undo
undo
undo
print

Output:
car
cat
EMPTY
```

Pehla `undo` `r` ko hatata hai, to `t` "car" ko "cat" bana deta hai. Lagaatar 4th `undo` text ko khaali paata hai aur kuch nahi karta.

## Samasya samjho

Kuch bhi likhne se pehle dheere padho aur sawaal poochho.

> **Note:** `undo` **sabse naya** letter hatata hai. Jo letter sabse aakhir me type hua, wahi sabse pehle jata hai. Is rule ka ek naam hai: last in, first out, ya **LIFO**. Is tarah kaam karne wala container **stack** kehlata hai.

Statement ko tod kar dekho:

- **`type c`** text ke end me 1 letter rakhta hai.
- **`undo`** end se 1 letter utaarta hai. Agar text khaali hai, to kuch nahi hota. Crash nahi hona chahiye.
- **`print`** poora text pehle letter se aakhri tak padhta hai. Ye kuch nahi badalta.

Hal ka dhaancha:

```
text = empty stack
type c -> push c
undo   -> if not empty: pop
print  -> show the stack from bottom to top, or EMPTY
```

### Input ke sawaal

- Kitne commands? **1 se 10^5.**
- Kya type ho sakta hai? **Sirf lowercase letters `a` se `z`.** To text kabhi capitals wala shabd `EMPTY` nahi ban sakta.
- Kitna print hota hai? **Saare prints milakar zyada se zyada 4 · 10^5 letters.** To har baar poora text print karna theek hai.

### Output ke sawaal

- Har `print` ke liye ek line, order me: text, ya `EMPTY`. Kam se kam 1 `print` hai.

## Hal tak pahuncho

Chalo kuch commands haath se chalaate hain.

**Example 1:** upar wala sample → `car`, `cat`, `EMPTY`.

**Kyun ye example?** 2 prints ke beech ek `undo` aata hai, to hum dekhte hain ki wo kis end se leta hai. Ye khaali text par `undo` ke saath khatam bhi hota hai.

**Example 2:** `undo`, `print`, `type z`, `print` → `EMPTY`, `z`.

**Kyun ye example?** Sabse pehla command hi `undo` hai. Jo program khaali text kabhi check nahi karta, wo turant toot jata hai.

**Example 3:** `type a`, `type a`, `type b`, `undo`, `print`, `undo`, `print` → `aa`, `a`.

**Kyun ye example?** Same letter 2 baar type hota hai. `undo` ko end wala `b` hatana hai, shuru wala `a` nahi. Agar wo shuru se leta, to pehla print `ab` hota.

Observations:

- Har badlaav text ke **end** par hota hai. Shuru ya beech ko kabhi koi nahi chhoota.
- To ek stack kaafi hai. Uska top text ka aakhri letter hai, aur uska bottom pehla letter.

### Brute force

Text ko ek saadi string ki tarah rakho aur har badlaav par nayi string banao.

```
s = ""
type c -> s = s + c
undo   -> s = s without its last letter
print  -> show s, or EMPTY
```

Ye sahi hai, aur chhota hai. Lekin kai bhashaon me `s + c` aur "aakhri letter ke bina s" string ki poori nayi copy banate hain. 10^5 letters ke text aur 10^5 commands ke saath ye 10^10 tak copy hue letters hain. Stack iske badle har command par 1 letter badalta hai.

### Optimal

Letters ka ek stack use karo. `type` push karta hai, `undo` empty check ke baad pop karta hai, `print` use bottom se top padhta hai. Har `type` aur `undo` O(1) hai.

2 main bhashayein stack alag tarah deti hain.

- **C++:** `std::stack<char>` me `push`, `top`, `pop`, `empty` aur `size` hain, aur kuch nahi. Ye sirf top dikhata hai. Iske neeche ke letters padhne ka koi raasta nahi, to ye text print nahi kar sakta. `std::string` me wahi 3 stack calls hain: `push_back(c)`, `back()` aur `pop_back()`. Ise poora print bhi kar sakte hain. Isliye C++ solution `string` ko stack ki tarah use karta hai.
- **Java:** `ArrayDeque<Character>` use karo. `push(c)` top par rakhta hai, `pop()` top utaarta hai, `peek()` use padhta hai, `isEmpty()` check karta hai. Print ke liye `descendingIterator()` se chalo, jo bottom (pehle letter) se top tak jata hai.

> **Note:** Java me `java.util.Stack` use mat karo. Ye `Vector` par bani purani class hai, har call synchronised hai, aur ye beech me haath daalne deti hai. `ArrayDeque` wahi stack hai jo Java docs suggest karte hain.

Ab empty check. C++ me khaali string par `pop_back()` undefined behaviour hai: ye kaam karta dikh sakta hai aur baad me kuch tod sakta hai. Java me khaali `ArrayDeque` par `pop()` `NoSuchElementException` throw karta hai. Student har `undo` par `text.pop();` likhta hai. Program sample ke 4th `undo` par runtime error ke saath crash hota hai. Fix 1 line ka hai: `if (!text.isEmpty()) text.pop();`.

> **Note:** Java top hatane ke 2 tareeke deta hai. `pop()` khaali deque par throw karta hai. `poll()` uski jagah `null` lautata hai. Pehle check karo to dono theek hain. Bas pata hona chahiye ki tumne kaunsa call kiya.

Ab lalchaane wala galat mod. Kuch students letters ko `deque` ya queue me rakhte hain aur `undo` par `pop_front()` call karte hain. Letters usi order me nikalte hain jisme gaye the. **Lekin ye galat jawab deta hai!** Ye first in, first out hai, queue ka rule. Sample me "car" apna `r` nahi, `c` khota hai, aur doosra print `cat` ki jagah `art` dikhata hai. `undo` ke liye sabse naya letter pehle jana chahiye. Stack aur queue me poora farak yahi hai.

## Code likho

Pehle sanity checks:

- Kya khaali text par `undo` kuch nahi karta, bina crash ke?
- Kya `undo` aakhri letter hatata hai, pehla nahi?
- Kya `print` letters pehle se aakhri tak dikhata hai, aur khaali text ke liye `EMPTY`?

[[code-tabs]]

C++ `push_back` aur `pop_back` ke saath `std::string` use karta hai, `empty()` se check karke. Java `push` aur `pop` ke saath `ArrayDeque<Character>` use karta hai, `isEmpty()` se check karke, aur `descendingIterator()` se print karta hai. Python ki list ek stack hai (`append` aur `pop`). JavaScript ka array bhi (`push` aur `pop`). C ek `char` array aur letters ki ginti rakhta hai.

## Jaancho aur seekho

Chalo code ko pehle sample par chalaate hain, ek baar me 1 command.

[[visual:undo-typing-dry-run]]

**Time complexity:** O(q + P), jahan P print hue letters ki ginti hai: har `type` aur `undo` O(1) hai, aur har `print` text ki length jitna kharch karta hai. Brute force har badlaav par poori string copy karta tha.

**Space complexity:** stack ke liye O(q).

Dilchasp observations:

- **Jab har badlaav ek hi end par ho, tab stack sahi tool hai.** Editors me undo, browser ka back button aur program ki calls sab isi tarah kaam karte hain.
- **Container ko wo reads bhi dene chahiye jo tumhe chahiye.** Undo ke liye `std::stack` kaafi hai, par print ke liye nahi, to C++ `string` chunta hai. Java ka `ArrayDeque` dono kar leta hai.
- **Har pop ke paas empty case ka plan hona chahiye.** C++ me ye undefined behaviour hai, aur Java me exception.

Aam galtiyan:

- Khaali `ArrayDeque` par `pop()` (Java) ya khaali `string` par `pop_back()` (C++) call karna.
- Front se hatana, jo queue ka bartaav hai.
- Java `ArrayDeque` ko front se print karna. Front hi top hai, to text ulta nikalta hai. `descendingIterator()` use karo.

Is chapter ke related problems: `bracket-depth-check` (khule brackets ka stack) aur `ticket-counter-queue` (isi tarah ke commands, par first in, first out).

Interview follow-ups:

- **Agar `redo` bhi ho?** Ek doosra stack rakho. `undo` text se letter pop karke redo stack par push karta hai. `redo` use wapas laata hai. Naya `type` redo stack khaali kar deta hai.
- **Agar `undo k` aakhri k letters hataye?** k baar pop karo, ya bache letters jitni baar. Har letter ek baar push aur ek baar pop hota hai, to kul kaam ab bhi O(q) hai.

**Revision card:** sabse naye letter ka undo LIFO hai, yaani stack. C++: `push_back`, `back`, `pop_back` ke saath `string`, kyunki `std::stack` print nahi kar sakta. Java: `push`, `pop` ke saath `ArrayDeque`, aur print ke liye `descendingIterator()`; kabhi `java.util.Stack` nahi. Khaali deque par `pop()` throw karta hai (RE). Front se hatana queue hai (WA).

**Sabse naya letter sabse pehle jata hai: ye stack hai, aur har pop pehle empty check karta hai.**
