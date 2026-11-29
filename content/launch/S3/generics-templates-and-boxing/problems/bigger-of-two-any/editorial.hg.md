## Samasya

**Kabir ke paas chits ka ek dher hai. Har chit par ya to do numbers hain ya do words. Har chit ke liye bada value print karo: bada number, ya wo word jo dictionary order me baad me aata hai. Agar dono value barabar hain, to wo value ek baar print karo.**

```
Input:
4
num 9 10
word mango apple
num -5 -12
word tara tara

Output:
10
mango
-5
tara
```

10, 9 se bada hai. "mango" dictionary me "apple" ke baad aata hai. −5, −12 se bada hai. Aakhri chit par ek hi word do baar hai, isliye use ek baar print karte hain.

## Samasya samjho

Code par mat koodo. Pehle dheere padho aur sawaal poochho.

> **Note:** Ye chapter ek hi code ko kai types ke liye likhne ke baare me hai. Yahan ek hi sawaal, "kaun bada hai?", do alag types se poochha ja raha hai. Yahi signal hai template (C++) ya generic method (Java) ka.

Statement ko tod kar dekho:

- **Har chit ka ek kind hai.** `num` matlab do integers. `word` matlab do lowercase words.
- **Bada ka matlab do alag cheezein.** Numbers ke liye normal order: −12 < −5 < 9 < 10. Words ke liye dictionary order: "apple" < "mango" < "tara".
- **Barabar value ek baar print.** Dono me se koi bhi print karo, text same hai, to bas ek return kar do.

### Input ke sawaal

- Kitni chits? **1 se 10^4.**
- Number kitna bada ho sakta hai? **Absolute value me 10^18 tak.** Yani 19 digit.
- Kya numbers negative ho sakte hain? **Haan.**
- Word kitna lamba? **1 se 20 lowercase letters.**

### Output ke sawaal

- Har chit ki ek line, input ke order me.
- Number normal form me print hota hai, jaise `-5`, kabhi `-05` nahi.

Ab input, output aur do khatre pata hain: bade numbers, aur galat tareeke se compare karna.

## Hal tak pahuncho

Chalo kuch chits haath se karte hain.

**Example 1:** `num 9 10` → 10.

**Kyun ye example?** Text ke roop me "9", "10" ke baad aata hai, kyunki pehla character '9', '1' se bada hai. Jo program numbers ko text ki tarah compare kare, wo yahan 9 print karta hai.

**Example 2:** `word zoo zookeeper` → zookeeper.

**Kyun ye example?** Ek word doosre ki shuruaat hai. Dictionary order me chhota word pehle aata hai, isliye "zookeeper" bada hai.

**Example 3:** `num -1 -10` → −1.

**Kyun ye example?** Text me "-10", "-1" se lamba hai aur usi se shuru hota hai, to text order kehta hai "-10" bada hai. Numbers me −1 bada hai. Negative numbers text comparison ko doosre tareeke se bhi todte hain.

**Example 4:** `num 2147483648 2147483647` → 2147483648.

**Kyun ye example?** 2147483648 = 2^31. Ye pehla number hai jo 32-bit `int` me nahi aata.

Observations:

- Dono kinds ka rule ek hi hai: "agar a < b, jawab b, warna a". Sirf `<` ka matlab badalta hai.
- Numbers ko numbers ki tarah compare karo. Words ko text ki tarah.
- 10^18, 32-bit `int` (max 2147483647) me nahi aata. 64-bit `long long` / `long` (max lagbhag 9.2 · 10^18) me aata hai.

### Brute force

Seedha tareeka hai do functions likhna:

```
biggerNumber(a, b): if a < b return b else return a
biggerWord(a, b):   if a < b return b else return a
```

Inhe dekho. Ye same code hai, bas types alag. C me (templates nahi hain) yahi kar sakte hain, aur ye theek hai. Par agar teesra kind aaye, jaise fractions, to code teesri baar copy karna padega.

Ek lalchane wala shortcut hai types chhod dena: har chit ke dono value text ki tarah padho aur text compare karo. Words chal jaate hain. **Lekin ye galat jawab deta hai!** `num 9 10` par text order 9 kehta hai, aur `num -1 -10` par −10. Text order number order nahi hai.

Doosra lalchane wala shortcut hai numbers ko `int` me padhna. Chhote tests pass ho jaate hain. 2147483648 par C++ me read fail hota hai, aur Java ka `Integer.parseInt` exception phenkta hai.

> **Note:** Galat type aksar samples pass kar leta hai. `int` chunne se pehle constraints ka sabse bada value hamesha dekho.

### Optimal

Rule ek baar likho aur type compiler ko bharne do.

C++ me, ek function template:

```
template <typename T>
T bigger(const T& a, const T& b) {
    if (a < b) return b;
    return a;
}
```

Jab hum `bigger(a, b)` ko do `long long` values se bulate hain, compiler `long long` ke liye `bigger` ki ek copy likhta hai. Jab do `string` values se bulate hain, wo `string` ke liye doosri copy likhta hai. Dono copies haath se likhe code jitni tez hain. `string` me dictionary order ka `<` pehle se hai. Hum `const T&` se pass karte hain taaki lamba string copy na ho.

Java me, ek generic method:

```
static <T extends Comparable<T>> T bigger(T a, T b) {
    if (a.compareTo(b) < 0) return b;
    return a;
}
```

`T extends Comparable<T>` kehta hai: T ko khud ko compare karna aana chahiye. `String` aur `Long` dono ko aata hai. Java generics sirf objects ke saath chalte hain, isliye `long` T nahi ban sakta. Hum `Long` lete hain, jo wrapper class hai. Java `long` ko apne aap `Long` bana deta hai; ise **autoboxing** kehte hain.

> **Note:** `Long` values ko `compareTo` ya `equals` se compare karo, `==` se kabhi nahi. Do objects par `==` poochhta hai "same object?", "same number?" nahi. Is chapter ka agla sawaal dikhata hai ki ye kaise tootta hai.

Kya boxing dheema hai? Har `Long` heap par ek chhota object hai. 10^4 chits ke liye 2 · 10^4 objects, jo kuch bhi nahi. Garam loop me lakhon values ho to farak padta.

Python aur JavaScript me declared types nahi hain, isliye ek simple function hi dono kinds ke liye chal jaata hai. JavaScript me 2^53 se bade numbers ki precision jaati hai, isliye `BigInt` use karte hain.

## Code likho

Pehle sanity checks:

- Kya numbers **64-bit** type (`long long`, `Long`, `BigInt`) me padhe gaye?
- Kya comparison `a < b` hai, taaki barabar value par `a` return ho aur ek baar print ho?
- Kya words text ki tarah aur numbers numbers ki tarah compare hue?
- Kya har chit ki ek output line hai?

[[code-tabs]]

> **Note:** Java me `Long` arguments ke saath `bigger(a, b)` ek `Long` return karta hai. `String.valueOf` use wapas text banata hai. Kahin bhi `==` nahi.

## Jaancho aur seekho

Chalo code ko pehle sample par chalate hain aur `a`, `b` aur jawab dekhte hain.

[[visual:bigger-dry-run]]

**Time complexity (samay):** number chit par O(1) aur word chit par O(L), jahan L ≤ 20 word ki lambai hai. Kul O(t · 20).

**Space complexity:** output ke alawa O(1).

Dilchasp observations:

- **Template ek recipe hai.** C++ har use kiye type ke liye ek asli function likhta hai. Program chalte waqt koi samay nahi jaata.
- **Java generics objects ke liye ek function hain.** Isliye `long` ko `Long` banna padta hai. Yahan kharcha chhota hai.
- **Text order aur number order sirf tab milte hain jab numbers non-negative hon aur digit ginti same ho.** Baaki jagah alag ho sakte hain.

Aam galtiyan:

- Numbers ko text ki tarah compare karna.
- Numbers ko `int` me padhna.
- Java me `Long` objects par `==` lagana.

Is chapter ke related sawaal: `same-number-check` (jab `Integer` par `==` jhooth bolta hai) aur `generic-pair-ranking` (ek generic pair jo do keys se sort hota hai).

Interview follow-ups:

- Agar chit par `3/4` jaise fractions hon? Apne `<` (C++) ya `Comparable` (Java) ke saath ek `Fraction` type likho. `bigger` bilkul nahi badalta.
- Agar chit par 2 ki jagah k values hon? Wahi template loop me lo: `best = bigger(best, next)`.

**Revision card:** ek rule, kai types: C++ me `template <typename T>`, Java me `<T extends Comparable<T>>`; numbers 64-bit me, objects ko `compareTo` se compare karo.

**Rule ek baar likho; "bada" ka matlab type ko tay karne do.**
