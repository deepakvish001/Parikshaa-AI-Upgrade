## Samasya

**Ek teacher ke paas `n` lowercase words hain. Unhe sabse chhote se sabse lambe tak print karo; ek hi length ke words dictionary order me jaate hain.**

```
Input:
6
mango kiwi fig apple pear plum

Output:
fig kiwi pear plum apple mango
```

fig me 3 letters hain, to wo pehle hai. kiwi, pear aur plum sab me 4 letters hain, to dictionary unka order tay karti hai. apple aur mango dono me 5 letters hain, aur dictionary me apple mango se pehle aata hai.

## Samasya samjho

Kuch bhi likhne se pehle dheere padho aur sawaal poochho.

> **Note:** Ye chapter ka pehla problem hai jisme **2 keys** hain. Length main key hai. Word khud sirf tie todta hai. Keys ka order sahi rakhna hi poora problem hai.

Statement ko tod kar dekho:

- **Chhote words pehle.** Length pehle tay karti hai.
- **Barabar length: dictionary order.** "ant" phir "bee" phir "zoo".
- **Har word print hota hai**, repeats bhi, ek line me.

Hal ka dhaancha:

```
list of words -> the same words, sorted by (length, word)
```

### Input ke sawaal

- Kitne words? **1 se 3 × 10^4.**
- Kitne lambe? **1 se 15 lowercase letters**, to dictionary order seedha letter-by-letter order hai.
- Kya word repeat ho sakta hai? **Haan.** Dono copies print hoti hain, ek doosre ke paas.

### Output ke sawaal

- Kya sirf ek sahi jawab hai? **Haan.** Jo 2 words dono keys par barabar hain wo ek hi word hain, to unka order dikhta nahi.

## Hal tak pahuncho

Chalo kuch lists haath se sort karte hain.

**Example 1:** mango kiwi fig apple pear plum → `fig kiwi pear plum apple mango`.

**Kyun ye example?** Isme 4 letters wale 3 words ka group hai aur 5 letters wale 2 words ka group. Input me mango apple se pehle hai, to tie-break ko use khiskana padega.

**Example 2:** zoo ant bee cat dog → `ant bee cat dog zoo`.

**Kyun ye example?** Har word me 3 letters hain. Yahan length kuch tay nahi karti; dictionary order sab kuch tay karta hai.

**Example 3:** zebra ox apple b ox → `b ox ox apple zebra`.

**Kyun ye example?** Dictionary me "apple" "b" se pehle aata hai. Yahan "b" ko pehle aana hai, kyunki wo chhota hai. Isse dikhta hai ki length pehle check hoti hai.

Observations:

- Hum 2 words ko 2 stages me compare karte hain: pehle unki lengths, phir, sirf agar lengths barabar hon, words.
- Custom comparator wala library sort bilkul aise hi kaam karta hai.

### Brute force

Ek chhote function `before(x, y)` ke saath insertion sort: true agar `x` chhota hai, ya lengths barabar hain aur `x < y`.

```
for i from 1 to n - 1:
    j = i
    while j > 0 and before(w[j], w[j - 1]):
        swap w[j] and w[j - 1]
        j = j - 1
```

Ye sahi hai, par ye lagbhag n²/2 swaps kar sakta hai: 3 × 10^4 words ke liye 4 × 10^8 se zyada.

### Optimal

Library sort ko wahi `before` test comparator ki tarah do.

- **C++:** lambda pehle `x.size() != y.size()` check karta hai aur `x.size() < y.size()` lautata hai. Sirf agar sizes barabar hon tab wo `x < y` lautata hai, jo strings ko dictionary order me compare karta hai. Ye sahi kyun hai? Har stage ek strict "less than" hai, aur doosra stage tabhi use hota hai jab pehla "barabar" kahe. To `x` kabhi khud se pehle nahi aata, aur agar `x` `y` se pehle aur `y` `z` se pehle, to `x` `z` se pehle aata hai. `sort` ko yahi chahiye.
- **Java:** `(x, y) -> x.length() != y.length() ? Integer.compare(x.length(), y.length()) : x.compareTo(y)`. `Integer.compare` lengths ka sign deta hai; `compareTo` dictionary order ka sign deta hai. Yahi order `Comparator.comparingInt(String::length).thenComparing(Comparator.naturalOrder())` se bhi likh sakte hain.
- **Python:** `key=lambda s: (len(s), s)`. Tuples hissa-hissa compare hote hain, to ye ek line me wahi rule hai.

```
sort w with "x before y when len(x) < len(y), or len(x) == len(y) and x < y"
print w
```

Ab wo lalchane wala galat mod. "Problem kehta hai length se sort karo, to main length se sort karta hoon." Comparator ban jaata hai `return x.size() < y.size();` aur kuch nahi. **Lekin ye galat jawab deta hai!** Ek hi length ke 2 words ke liye ye comparator kehta hai "koi pehle nahi aata". `std::sort` unhe kisi bhi order me chhod sakta hai. Example 2 me har word me 3 letters hain, to kuch bhi reorder nahi hua, aur program ne `zoo ant bee cat dog` print kiya.

> **Note:** Sirf length se **stable** sort bhi yahan galat hai. Stable sort tie ke andar input order rakhta hai, aur input order dictionary order nahi hai. Example 1 par wo mango ko apple se pehle print karta.

Doosra galat mod keys ko ulat deta hai. Ek Java comparator jo pehle `x.compareTo(y)` call kare aur lengths sirf tab check kare jab words barabar hon, wo bas dictionary order hai: 2 alag words kabhi "barabar" nahi hote, to length kabhi use nahi hoti. Example 3 par isne `apple b ox ox zebra` print kiya: "apple" "b" se pehle, kyunki "a" "b" se pehle aata hai.

> **Note:** Kai keys ho to unhe importance ke order me likho. Jo pehli key alag hoti hai wahi tay karti hai, aur baad wali keys sirf tie todti hain. Tie-breaker ko pehle rakhne se poora jawab badal jaata hai.

JavaScript ke liye ek chhoti baat: `x.length - y.length` comparator ki tarah safe hai, kyunki lengths chhote numbers hain. Strings ke liye wo `x < y ? -1 : x > y ? 1 : 0` use karta hai, kyunki 2 strings ko subtract nahi kar sakte.

## Code likho

Pehle sanity checks:

- Kya length pehle compare hoti hai?
- Kya barabar lengths dictionary order par girti hain?
- Kya saare repeat words print hote hain?
- Kya output ek string me banke ek baar print hota hai?

[[code-tabs]]

C++ `vector<string>` ko 2-stage lambda se sort karta hai. Java `BufferedReader` aur `StringTokenizer` se tokens `String[]` me padhta hai aur lengths par `Integer.compare` aur ties par `compareTo` se sort karta hai. Python tuple key se sort karta hai. JavaScript 2 stages ko `||` se jodta hai: jab length ka difference 0 ho, string comparison tay karta hai. C `qsort` ko `strlen` aur `strcmp` ke saath use karta hai.

## Jaancho aur seekho

Chalo code ko pehle sample par chalate hain. Dekho fig pehle aata hai, phir 4 letters wale 3 words dictionary order me, phir apple mango se pehle.

[[visual:sort-words-dry-run]]

**Time complexity:** O(n log n) comparisons. Har comparison 15 letters tak dekhta hai, to yahan wo O(1) hai. Brute force O(n²) tha.

**Space complexity:** words aur output ke liye O(n).

Dilchasp baatein:

- **Tie-breaker order ka hissa hai.** Uske bina problem ka koi ek jawab hi nahi jise sort dhoondhe.
- **Stability tie-breaker ki jagah nahi leti.** Wo input order rakhti hai, jo shayad maanga gaya order na ho.
- **Tuples aur `thenComparing` ek hi idea hain.** Key 1, phir key 2, phir key 3.

Aam galtiyan:

- Sirf length se compare karna.
- Pehle words aur baad me lengths compare karna.
- C++ comparator me `<` ki jagah `<=` likhna, jo `sort` ka zaroori strict order tod deta hai.

Is chapter ke related problems: `stable-roll-call` (jab input order khud tie-breaker ho) aur `custom-alphabet-order` (alag alphabet wala dictionary order).

Interview follow-ups:

- **Agar lambe words pehle aane chahiye, par ties dictionary order me rahein?** Sirf pehla stage palto: `x.size() > y.size()`, aur ties ke liye `x < y` rakho.
- **Agar words me capital letters bhi hon?** Seedha `<` har capital ko har small letter se pehle rakhta hai. Agar case maayne na rakhe to lowercase copies compare karo.

**Revision card:** 2 keys: C++ `if (x.size() != y.size()) return x.size() < y.size(); return x < y;`; Java `Integer.compare(lengths)`, phir ties par `compareTo`; Python `key=(len(s), s)`. Sirf length ties ko bina order chhodti hai (WA); pehle word length ko ignore karta hai (WA).

**Kai keys me, jo pehli key alag ho wahi tay karti hai.**
