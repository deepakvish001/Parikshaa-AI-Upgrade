## Samasya

**2 stack hain, ek amounts ka aur ek item ke naamon ka. `q` operations (`pushn x`, `pushw s`, `popn`, `popw`, `sizes`) chalao aur har pop aur har `sizes` ke liye ek line print karo. Khaali stack par pop `EMPTY` print karta hai.**

```
Input:
9
pushn 120
pushw chai
pushn -35
pushw biscuit
popw
popn
sizes
popn
popn

Output:
biscuit
-35
1 1
120
EMPTY
```

4 push ke baad amount stack me 120 aur −35 hain, aur naam stack me chai aur biscuit. `popw` aakhri naam leta hai, biscuit. `popn` aakhri amount leta hai, −35. Ab har stack me 1 item hai, isliye `sizes` `1 1` print karta hai. Agla `popn` 120 leta hai, aur aakhri `popn` ko kuch nahi milta aur wo `EMPTY` print karta hai.

## Samasya samjho

Turant code par mat koodo. Ye samasya warm-up jaisi dikhti hai, aur isi wajah se log isme chhoti galtiyan karte hain. Chalo dheere padhte hain aur pehle sawaal poochhte hain.

> **Note:** Interview me kisi bhi stack ya queue wale kaam ka pehla sawaal hai "khaali wale se pop karun to kya hoga?" Yahan jawab statement me hai: `EMPTY` print karo aur kuch mat badlo. Is samasya ke zyadatar bug isi ek case me rehte hain.

Statement ko tod kar dekho:

- **2 stack hain, aur wo kabhi nahi milte.** Amount kabhi naam stack par nahi jaata, aur `popn` kabhi naam nahi leta.
- **Har stack last in, first out hai.** Jo item aakhir me push hua, wahi pehle pop hota hai. "Stack" ka matlab yahi hai.
- **Khaali stack par pop `EMPTY` print karta hai.** Ye error nahi hai, aur program ko chalte rehna hai.
- **`sizes` 2 numbers print karta hai.** Pehle amounts, phir naam.
- **Sirf 3 operations print karte hain.** `pushn` aur `pushw` kuch print nahi karte.

Hal pata nahi, par dhaancha pata hai:

```
make an amount stack and a name stack
for each operation: push, pop or count on the right stack
print the collected lines
```

### Input ke sawaal

- Kitne operations? **1 se 10^5 tak.**
- Amount kitna bada? **−10^9 se 10^9 tak.** 32-bit `int` 2147483647 tak jaata hai, jo lagbhag 2.1 · 10^9 hai, isliye `int` kaafi hai.
- Naam kya hai? **1 se 10 chhote akshar.** Koi space nahi, isliye har line saaf-saaf ek operation aur zyada se zyada 1 value me bant jaati hai.
- Kya naam `popn` ya `empty` jaisa shabd ho sakta hai? **Haan.** `pushw` ke baad wala shabd hamesha naam hai. Line ka matlab hum sirf uske pehle shabd se tay karte hain.
- Kya koi pop kisi push se pehle aa sakta hai? **Haan.** Doosra sample 2 pop se shuru hota hai.

### Output ke sawaal

- Kitni lines? **Har `popn`, `popw` aur `sizes` ki ek.** Kam se kam 1 operation print karta hai, isliye output kabhi khaali nahi.
- Kya `EMPTY` aur naam `empty` ek hi hain? **Nahi.** `EMPTY` capital letters me hai aur matlab "pop karne ko kuch nahi". Naam `empty` chhote aksharon me hai aur jaisa hai waisa print hota hai.

Ab kaam pata hai. Asal me ye 1 stack likhne aur use 2 types ke liye chalane ke baare me hai. Chalo hal dhoondhte hain.

## Hal tak pahuncho

Chalo kuch chhote case haath se chalate hain. Har ek me hum 2 stack neeche se upar likhte hain.

**Example 1:** pehla sample. 4 push ke baad: amounts `[120, -35]`, naam `[chai, biscuit]`. Output hai `biscuit`, `-35`, `1 1`, `120`, `EMPTY`.

**Kyun ye example?** Isme har operation hai, aur ye dikhata hai ki 2 stack apna-apna order rakhte hain. Sabse aakhir me push hua item ek naam tha, phir bhi `popn` aakhri **amount** hi leta hai.

**Example 2:** `popw`, `popn`, `pushw sugar`, `pushw rice`, `popw`, `sizes` → `EMPTY`, `EMPTY`, `rice`, `0 1`.

**Kyun ye example?** Ye khaali stacks par pop se shuru hota hai. Jo program bina check kiye pop kare, wo operations ki line 1 par hi crash hoga.

**Example 3:** `pushn 1`, `pushw a`, `pushn 2`, `popw`, `popn` → `a`, `2`.

**Kyun ye example?** Dono kind baari-baari aate hain. 1 shared stack par top 2 hota, isliye `popw` 2 print karta. Alag stack `a` print karte hain.

**Example 4:** `pushw popn`, phir `popw` → `popn`.

**Kyun ye example?** Naam operation jaisa dikh sakta hai. Jo program input ko shabd-shabd padhe aur har shabd ko sambhavit operation maane, wo yahan bhatak jaata hai. Hum poori line padhte hain aur sirf uska pehla shabd dekhte hain.

Chalo Example 1 dheere chalate hain. Har stack ka top hum right side par likhte hain.

- `pushn 120`: amounts `[120]`, naam `[]`.
- `pushw chai`: amounts `[120]`, naam `[chai]`.
- `pushn -35`: amounts `[120, -35]`, naam `[chai]`.
- `pushw biscuit`: amounts `[120, -35]`, naam `[chai, biscuit]`.
- `popw`: `biscuit` print karo. Naam `[chai]`.
- `popn`: `-35` print karo. Amounts `[120]`.
- `sizes`: 1 amount aur 1 naam. `1 1` print karo.
- `popn`: `120` print karo. Amounts `[]`.
- `popn`: amount stack khaali hai. `EMPTY` print karo.

Ye expected output se milta hai.

Observations:

- Dono stack wahi 4 kaam karte hain: push, pop, "kya main khaali hoon?" aur "kitne items?".
- Un 4 kaamon ke code ko farak nahi padta ki item kya hai. Number pop karna aur shabd pop karna same steps hain.
- Sirf items ka **type** alag hai: ek stack me poora number, doosre me text ka tukda.

Ye aakhri baat is chapter ka sabak hai. Hum ek `IntStack` aur ek `StringStack` same code se 2 baar likh sakte the. Par tab har fix 2 baar karna padta, aur ek din sirf ek copy ko milta. Behtar tareeka hai stack ek baar likho aur item ka type khula chhodo: **T ka stack**, jahan T baad me bhara jaata hai. C++ ise **template** kehta hai, aur Java ise **generic** class.

Ab lalchane wala galat mod. "2 stack kyun? Sab kuch 1 stack par push karo aur usi se pop karo." Code bachta hai. **Lekin ye galat jawab deta hai!** Example 3 dekho. Akela stack `[1, a, 2]` hota. `popw` top leta, jo amount 2 hai, aur `a` ki jagah `2` print karta. Phir `popn` `a` leta, ek naam. Statement kehta hai 2 stack kabhi nahi milte, aur shared stack unhe tabhi mila deta hai jab kind baari-baari aate hain. Sahi idea hai 1 **class** aur 2 **objects**: code share hota hai, data nahi.

### Brute force

Sabse simple sahi stack ek list hai jisme har badlav par nayi list banti hai. Pop karne ke liye aakhri item chhod kar baaki sab nayi list me copy karo. Ek aur seedha tareeka top ko index 0 par rakhta hai: push ke liye har item ko 1 jagah right khiskao aur naya item aage rakho; pop ke liye aage wala item lo aur baaki ko 1 jagah left khiskao.

```
push(x):  move items[size-1] .. items[0] one place right; items[0] = x
pop():    top = items[0]; move items[1] .. items[size-1] one place left
```

Dono saaf-saaf sahi hain. Dono dheeme hain, kyunki 1 push ya pop stack ke har item ko chhoota hai.

Kitne dheeme? 5 · 10^4 push lo aur uske baad 5 · 10^4 pop. Push me 1 + 2 + ... + 5 · 10^4 moves lagte hain, jo lagbhag (5 · 10^4)^2 / 2 = 1.25 · 10^9 hai. Pop me phir utna hi. Kul lagbhag 2.5 · 10^9 moves. C++ me bhi ye 1 second se bahut upar hai, aur Python me minute lagte hain.

> **Note:** Stack ko sirf apna top chhoona chahiye. Agar tumhare push ya pop me items par loop hai, to wo har operation O(size) hai aur kul O(q^2). Top ko array ke **end** par rakho, jahan jodna aur hatana muft hai.

Brute force phir bhi rakhte hain. Ye chhota hai aur saaf sahi hai, isliye chhote tests par fast hal ko jaanchta hai.

### Optimal

**Stack khud.** Items ko ek badhte array me rakho aur uske end ko top maano. Push end par jodta hai. Pop end se hatata hai. Dono O(1) time lete hain, kyunki koi aur item nahi khiskta. C++ ka `vector` aur Java ka `ArrayList` bhar jaane par apni capacity double karke badhte hain. Doubling saare items copy karti hai, par itni kam hoti hai ki har push ki average cost O(1) rehti hai. 10^5 push ke liye copies milakar 2 · 10^5 moves se kam hoti hain.

**C++ template.** Class ek baar likhte hain, item ke type ko parameter `T` banakar:

```cpp
template <typename T>
class Stack {
    vector<T> items;
public:
    void push(const T& item) { items.push_back(item); }
    T pop() { T top = items.back(); items.pop_back(); return top; }
    bool empty() const { return items.empty(); }
    size_t size() const { return items.size(); }
};

Stack<int> nums;
Stack<string> words;
```

`template <typename T>` ko aise padho: "kisi bhi type T ke liye, ye raha ek stack". Jab compiler `Stack<int>` dekhta hai, wo class ki ek copy likhta hai jisme `T` ki jagah `int` hai. Jab `Stack<string>` dekhta hai, to `string` wali doosri copy likhta hai. To code hum ek baar likhte hain, par program ko 2 asli classes milti hain, har ek haath se likhi class jitni tez. `Stack<int>` apne vector me simple `int` values paas-paas rakhta hai, har ek 4 bytes.

Types program compile hote waqt jaanche jaate hain. `nums.push("chai")` compile nahi hota, kyunki `"chai"` `int` nahi hai. Compiler wahi milawat rok deta hai jo shared-stack idea ne ki thi.

C++ ki ek aur baat: khaali vector par `items.back()` **undefined behaviour** hai. Program kachra print kar sakta hai, crash ho sakta hai, ya chalta hua dikh sakta hai. Isliye `pop()` sirf tab bulana hai jab stack khaali na ho, aur caller pehle `empty()` check karta hai aur `EMPTY` khud print karta hai.

**Java generic class.** Java lagbhag isi tarah likhta hai:

```java
static class Stack<T> {
    private final ArrayList<T> items = new ArrayList<>();
    void push(T item) { items.add(item); }
    T pop() { return items.remove(items.size() - 1); }
    boolean isEmpty() { return items.isEmpty(); }
    int size() { return items.size(); }
}

Stack<Integer> nums = new Stack<>();
Stack<String> words = new Stack<>();
```

C++ se 2 bade farak hain.

Pehla, **`T` object type hona chahiye.** Java me `Stack<int>` compile nahi hota. Hum `Stack<Integer>` likhte hain, aur Java `int` aur `Integer` ke beech khud badalta hai. `int x` ke saath `nums.push(x)` chupchaap `nums.push(Integer.valueOf(x))` ban jaata hai. Ye **autoboxing** hai: number ek chhote box me rakha jaata hai, heap par ek object. Use waapas nikaalna **unboxing** hai.

Doosra, Java saare `T` ke liye sirf 1 class banata hai. Class ke andar `T` ko `Object` maana jaata hai; ise **type erasure** kehte hain. Ek asar: `new T[n]` allowed nahi, kyunki run time par class ko pata hi nahi ki `T` kya hai. Isiliye hamari class items ko array me nahi, `ArrayList<T>` me rakhti hai.

Kya yahan boxing problem hai? Har `Integer` lagbhag 16 bytes ka object hai, plus list me 4-byte reference. 10^5 amounts ke liye ye lagbhag 2 MB hai, limit se bahut neeche, aur 10^5 values box karne me kuch milliseconds lagte hain. To yahan generic class hi sahi chunaav hai: 1 class, 2 use, koi copy kiya code nahi. Agar 10^7 numbers hote, to box saikdon megabytes lete, aur simple `int[]` soch-samajh kar chuna jaata. Wo trade-off is chapter ki ek aur samasya ka vishay hai.

**null ka jaal.** `pop()` likhne ka ek aam tareeka hai "top lautao, ya stack khaali ho to `null`". `Stack<String>` ke liye ye chalta hai: caller `if (s == null)` check karta hai aur `EMPTY` print karta hai. Phir wahi programmer amounts ke liye ye likhta hai:

```java
int x = nums.pop();      // pop() returned null on an empty stack
out.append(x);
```

`nums.pop()` ek `Integer` lautata hai. Use `int` me rakhna use unbox karta hai, matlab us par `intValue()` bulana. Jab result `null` hai, to bulane ke liye koi object hi nahi, aur Java `NullPointerException` phenkta hai. Program pehle us `popn` par ruk jaata hai jo amount stack khaali paata hai, jo sample 1 ki aakhri line hi hai.

> **Note:** Java me `int x = someInteger;` ek method call chhupata hai. Agar `someInteger` `null` ho sakta hai, to ye line crash kar sakti hai. Pop se **pehle** empty check karo, aur `EMPTY` caller se print karo, jaise hamara reference karta hai.

Java ka doosra jaal unka intezaar karta hai jo 2 pop kiye amounts ko `==` se compare karte hain. 2 `Integer` objects par `==` poochhta hai "kya ye same box hai?", "kya ye same number hai?" nahi. Java −128 se 127 tak ki values ke liye taiyar box rakhta hai, isliye chhote numbers par `==` sanyog se chal jaata hai aur 128 par fail hota hai. Hamari samasya amounts compare nahi karti, par agar kabhi karna pade to `.equals()` lo ya pehle `int` me unbox karo.

**Python, JavaScript aur C.** Python lists aur JavaScript arrays koi bhi value rakh sakte hain, isliye 1 simple `Stack` class dono kind ke liye pehle se chalti hai: likhne ko koi `T` nahi. C me na templates hain na generics. C reference 2 alag arrays rakhta hai, amounts ke liye `int` array aur naamon ka `char` array, har ek ka apna top index. Ye wahi "same code 2 baar" hai jisse templates bachate hain, bas chhota rakha hai.

**Input padhna.** Har line 1 operation hai. C++ me `cin >> op` operation padhta hai aur, sirf push ke liye, `cin >> x` ya `cin >> s` value padhta hai. `popn` jaisa naam tab value ki tarah padha jaata hai, kabhi operation ki tarah nahi, kyunki value hum sirf `pushn` ya `pushw` ke theek baad padhte hain. Java reference `BufferedReader` se poori lines padhta hai aur har line ko pehle space par todta hai.

## Code likho

Agar class saaf hai, to code chhota hai. Pehle sanity checks:

- Kya **1 stack class** aur uske **2 objects** hain, har kind ka ek?
- Kya push aur pop array ke **end** par kaam karte hain, taaki har ek O(1) ho?
- Kya har pop se **pehle** `empty()` check hota hai, aur `EMPTY` caller print karta hai?
- Java me, kya code shayad-`null` `Integer` ko `int` me rakhne se bachta hai?
- Kya `sizes` **pehle** amounts, phir naam print karta hai?
- Kya output ek string me banakar ek baar print hota hai? 10^5 lines tak ho sakti hain.

[[code-tabs]]

C++ aur Java references line-by-line milte hain: operation padho, phir sahi stack par push, pop ya ginti karo. Java code me `String.valueOf(nums.pop())` boxed `Integer` ko kabhi `int` me rakhe bina text banata hai. Pop tak sirf tab pahunchte hain jab stack khaali na ho, isliye wo kabhi kuch ajeeb nahi lautata.

> **Note:** Template ya generic class har use ke liye jaanchi jaati hai. C++ me `Stack<int>` aur Java me `Stack<Integer>` sirf poore numbers lete hain, aur `Stack<string>` / `Stack<String>` sirf text. Type system 2 stacks ko muft me alag rakhta hai.

## Jaancho aur seekho

Chalo code ko 7 operations par chalate hain: `pushn 250`, `pushw atta`, `pushn -40`, `popn`, `popw`, `popw`, `sizes`. Hum dono stack aur print hui lines dekhte hain.

[[visual:two-stacks-dry-run]]

Amount stack `[250, -40]` tak badhta hai aur naam stack `[atta]` tak. `popn` −40 print karta hai, top amount, jabki atta usse pehle push hua tha. `popw` atta print karta hai. Doosra `popw` naam stack khaali paata hai aur `EMPTY` print karta hai. `sizes` `1 0` print karta hai: 250 abhi bhi hai, aur koi naam nahi bacha.

**Time complexity:** har operation O(1) (average me, kabhi-kabhi ki doubling gin kar), to kul O(q), lagbhag 10^5 steps.

**Space complexity:** stacks aur output ke liye O(q).

Dilchasp observations:

- **1 class, 2 objects.** Code share hota hai aur data nahi. Poora design yahi hai.
- **Template ek nuskha hai, class nahi.** C++ har use kiye type ke liye usse asli class banata hai. Java 1 class banata hai aur compile karte waqt types jaanchta hai.
- **Boxing ki keemat hai.** Yahan wo kuch megabytes hai, isliye hum chuka dete hain aur code simple rakhte hain. 10^7 numbers par nahi chukate.

Humne kaise test kiya:

- Brute force, ek stack jo har pop par khud ko copy karta hai, ne har chhota test jaancha.
- Pop se shuru hone wale tests, aur jahan 1 stack khatam ho jaata hai jabki doosre me items hain, bina empty check ke pop pakadte hain, Java ka `null` unboxing crash bhi.
- Amounts aur naam baari-baari wale tests 1 shared stack pakadte hain.
- `empty`, `sizes` aur `popn` jaise naam jaanchte hain ki naam kabhi operation ki tarah na padha jaaye.
- 5 · 10^4 push aur phir 5 · 10^4 pop wale bade tests items khiskane wala stack pakadte hain.

Aam galtiyan:

- Empty check kiye bina pop karna.
- `pop()` se `null` lautana aur use `int` me rakhna.
- Dono kind ke liye 1 shared stack.
- `sizes` me pehle naam, phir amounts print karna.
- Top ko index 0 par rakhna.

Is chapter ki related samasyayein: `bigger-of-two-any` (ek template function jo `<` wale kisi bhi type par chalta hai) aur `same-number-check` (`Integer == Integer` ka jaal poora).

Interview follow-ups:

- **`peekn` jodo, jo top amount bina hataye print kare.** Class me `T top() const` jodo. Har stack type ko wo ek saath mil jaata hai; class ek baar likhne ka yahi fayda hai.
- **(amount, naam) pairs ka teesra stack jodo.** C++ me `Stack<pair<int, string>>` lo; Java me ek chhota record banao aur `Stack<Bill>` lo. Class me koi badlav nahi.
- **Agar `pop()` ko "khaali" khud batana ho to?** C++ me `optional<T>` lautao. Java me `Optional<T>` lautao ya exception phenko. Dono caller ko khaali case sambhalne par majboor karte hain, chupchaap `null` ki jagah.
- **Agar Java me 10^7 amounts hote to?** Tab `int[]` ke upar ek chhota `IntStack` likho, aur logic ki 1 copy maan lo, kyunki box memory me nahi samaate.

**Revision card:** 1 generic `Stack<T>` (C++ me template, Java me generic class), 2 objects; push aur pop end par O(1) me; pop se pehle empty check; `null` ko kabhi unbox mat karo.

**Logic ek baar likho aur type ko parameter banne do. Tab 2 stack 1 jitne hi code me ban jaate hain, aur compiler unhe alag rakhta hai.**
