## Samasya

**`()[]{}` ki har string ke liye `NO` print karo agar uske brackets balanced nahi hain, ya `YES` aur ek hi pal me khule brackets ki sabse badi ginti.**

```
Input:
4
([]{})
([)]
((
{[()()]}

Output:
YES 2
NO
NO
YES 3
```

`([]{})` me round bracket khula rehta hai jab uske andar pehle ek square pair aur phir ek curly pair khulta aur band hota hai. To ek saath zyada se zyada 2 brackets khule hain. `([)]` me `)` tab aata hai jab `[` abhi bhi khula hai, to 2 pairs cross karte hain. `((` me kuch bhi kabhi band nahi hota. `{[()()]}` me ek curly, ek square aur ek round bracket ek saath khule hain, isliye depth 3 hai.

## Samasya samjho

Turant code par mat koodo. Pehle statement dheere padhte hain aur har zaroori baat nikaalte hain.

Statement ko tod kar dekho:

- **Brackets ke 3 kinds hain.** Round `()`, square `[]` aur curly `{}`. Closer sirf apne kind ke opener ko band kar sakta hai. `]` kabhi `(` ko band nahi kar sakta.
- **Har opener baad me band hona chahiye.** Agar string khatam hone par koi opener abhi bhi intezaar kar raha hai, to jawab `NO` hai.
- **Har closer ko kuch band karna chahiye.** Jo closer tab aaye jab uske kind ka kuch khula hi nahi, wo galti hai, aur jawab `NO` hai.
- **Pairs kabhi cross nahi karte.** `([)]` me har kind ki ginti sahi hai, par round pair square pair ke bahar shuru hota hai aur uske andar khatam hota hai. Ye allowed nahi.
- **Depth sirf balanced string ke liye maayne rakhti hai.** Ye left se right padhte hue ek hi pal me khule brackets ki sabse badi ginti hai.
- **Strings ek doosre se alag hain.** Har ek shuru se shuru hoti hai.

Hal pata nahi, par dhaancha pata hai:

```
read T -> for each string: walk it once, left to right -> print NO, or YES and the depth
```

> **Note:** "Pairs kabhi cross nahi karte" wala rule is problem ka dil hai. Ye kehta hai: jab closer aata hai, to use us opener ko band karna hai jo **sabse haal me** khula aur abhi bhi khula hai. Jo last me andar gaya, wahi pehle bahar aata hai. Theek yahi stack deta hai, aur isiliye ye problem stacks, queues aur heaps wale chapter me hai.

### Input ke sawaal

- Kitni strings? **1 se 10^4 tak.**
- 1 string kitni lambi? **1 se 2 · 10^5 characters tak.** Saari strings milakar zyada se zyada 5 · 10^5 characters. To har character par 1 pass sasta hai, par har character ke liye poori string par ek pass nahi.
- Kya string me doosre characters ho sakte hain, jaise spaces ya digits? **Nahi.** Sirf 6 bracket characters.
- Kya string ki length odd ho sakti hai? **Haan.** Odd length wali string kabhi balanced nahi ho sakti, kyunki har bracket ko partner chahiye. Hamara hal bina kisi special rule ke uske liye `NO` bolega.

### Output ke sawaal

- Kitni lines? **Theek `T`**, har string ki 1, order me.
- Line par kya hai? `NO`, ya `YES`, ek space aur depth. Yahan balanced string kabhi khaali nahi, isliye uski depth kam se kam 1 hai.
- Depth kitni badi ho sakti hai? Zyada se zyada length ki aadhi, yaani zyada se zyada 10^5. Plain `int` ise aaram se rakhta hai.

Ab kaam pata hai. Chalo hal dhoondhte hain.

## Hal tak pahuncho

Chalo kuch chhote cases haath se hal karte hain, aur dekhte hain hamare haath kya karte hain.

**Example 1:** `([]{})`, `([)]`, `((`, `{[()()]}` → `YES 2`, `NO`, `NO`, `YES 3`.

**Kyun ye example?** Isme har zaroori type ki 1 string hai. 1st balanced hai, jisme ek pair ke andar pairs agal-bagal hain. 2nd me pairs cross karte hain par ginti sahi hai. 3rd me openers kabhi band nahi hote. 4th saare 3 kinds milata hai aur 3 gehra jaata hai. Jo hal sirf brackets ginta hai wo 2nd string ke liye `YES` print karta hai. Jo hal end ka check bhool jaata hai wo 3rd ke liye `YES` print karta hai.

**Example 2:** `)(`, `()`, `]` → `NO`, `YES 1`, `NO`.

**Kyun ye example?** 3 me se 2 strings closer se shuru hoti hain. Us pal kuch bhi khula nahi. Jo program khaali stack ka top dekhta hai, ya use pop karta hai, wo 1st character par hi musibat me hai. C++ me ye undefined behaviour hai. Java me ye exception throw karta hai.

**Example 3:** `{}[]()`, `[[[[]]]]` → `YES 1`, `YES 4`.

**Kyun ye example?** Ye "depth" ko "pairs ki ginti" se alag karta hai. `{}[]()` me 3 pairs hain, par har pair agla khulne se pehle band ho jaata hai, isliye depth 1 hai. `[[[[]]]]` me 4 pairs hain, aur 1st closer se pehle saare 4 openers khule hain, isliye depth 4 hai.

Humne haath se kya kiya? `{[()()]}` ke liye humne left se padha. Humne dimaag me abhi bhi khule brackets ki ek chhoti list rakhi: `{`, phir `{[`, phir `{[(`. Jab `)` aaya, humne us list ka **last** bracket dekha, `(` paaya, aur use kaat diya. Phir dobara `(`, phir dobara `)`. Phir `]` aaya, aur last khula bracket `[` tha, to humne use kaat diya. Phir `}` ne `{` band kiya. End par list khaali thi, isliye string balanced thi. List sabse lambi 3 hui, aur wahi depth hai.

`([)]` ke liye `)` aane par `([` khule the. Last khula bracket `[` tha, `(` nahi. Hum wahin ruk gaye: `NO`.

Observations:

- Closer ko hamesha **sabse haal ke** khule bracket se compare kiya jaata hai. Kabhi kisi purane se nahi.
- Jab closer match karta hai, wo bracket list se nikal jaata hai, aur usse pehle wala phir se sabse haal ka ban jaata hai.
- Jawab theek 3 cases me `NO` hai: closer galat kind se milta hai, closer khaali list se milta hai, ya end par list khaali nahi.
- Depth walk ke dauraan list ka sabse bada size hai.

### Brute force

Pehle kuch aisa likhte hain jiske sahi hone par hume poora bharosa ho, bina kisi container ke. String ko text ki tarah dekho. `()`, `[]` ya `{}` jaisa pair jiske 2 characters ke beech kuch nahi, hamesha asli pair hai, to hum use hata sakte hain. Aise **saare** pairs ek saath hatao, aur dohraao.

```
rounds = 0
while the string has "()", "[]" or "{}" somewhere:
    remove every such pair at once
    rounds += 1
balanced if the string is now empty; the depth is rounds
```

Ise `{[()()]}` par try karo. Round 1 dono `()` hataata hai, aur `{[]}` bachta hai. Round 2 `[]` hataata hai, aur `{}` bachta hai. Round 3 `{}` hataata hai, aur kuch nahi bachta. To ye balanced hai, 3 rounds ke saath, aur depth 3 hai. `([)]` me koi khaali pair hai hi nahi, to kuch nahi hatta aur jawab `NO` hai.

Rounds ki ginti depth kyun hai? Har pair ko ek dabba socho, aur uske andar ke pairs ko chhote dabbe. Har round theek wahi dabbe hataata hai jinke andar kuch nahi. Andar se level `d` par jo dabba hai use khaali hokar jaane ke liye `d` rounds chahiye. To sabse bahar wala, sabse gehri nesting wala dabba round number "depth" me jaata hai.

Is brute force par bharosa karna aasaan hai, aur chhote tests ke liye ye achha checker hai. Par ye dheema hai. Har round poori string par chalta hai. `(((...)))` jaisi string jo 10^5 gehri hai use 2 · 10^5 characters ki string par 10^5 rounds chahiye. Ye lagbhag 2 · 10^10 steps hain.

Asli hal banane se pehle, ek shortcut dekho jo bahut log try karte hain. Order bhool jao aur bas gino. 3 counters rakho, har kind ka 1. Opener apne counter me 1 jodta hai, closer 1 ghatata hai. Agar koi counter kabhi 0 se neeche jaaye, to `NO` bolo. End par teeno, yaani 3 counters 0 hone chahiye. Depth ke liye saare khule brackets ka 4th counter rakho aur uski sabse badi value yaad rakho.

Ise `([)]` par try karo. `(` se round = 1. `[` se square = 1. `)` se round = 0. `]` se square = 0. Koi counter 0 se neeche nahi gaya, aur end par sab 0 hain, to ye `YES 2` print karta hai. **Lekin ye galat jawab deta hai!** Pairs cross karte hain, to sahi jawab `NO` hai. Counters yaad rakhte hain ki **kitne** brackets khule hain, par ye nahi ki wo **kis order me** khule. Order hi to "pairs kabhi cross nahi karte" ka matlab hai.

> **Note:** Agar bracket ka sirf 1 kind ho, to counter wala idea sahi hai, kyunki galat karne ko koi order hi nahi. 2 ya zyada kinds ke saath ye fail hota hai. Agar interviewer "brackets gino" wale sawaal me bracket ka 2nd kind jod de, to use stack chahiye.

### Optimal

Hamare haathon ne khule brackets ki list rakhi, sirf uska last element dekha, end par joda aur end se hataya. Jo container sirf 1 end par kaam kare, last in aur first out, wo **stack** hai. Plan ye hai:

```
stack = empty, depth = 0
for each character c:
    if c is an opener: push c; depth = max(depth, size of stack)
    else if the stack is not empty and its top is the partner of c: pop
    else: answer NO, stop
answer YES depth if the stack is empty, else NO
```

Ye sahi kyun hai? Hum har character ke baad 1 rule sach rakhte hain: "stack me theek wahi openers hain jo abhi bhi partner ka intezaar kar rahe hain, sabse purana neeche aur sabse naya top par". Shuru me stack khaali hai, to rule sach hai. Opener ek naya intezaar karne wala bracket hai, aur wo sabse naya hai, to use push karne se rule bana rehta hai. Closer ko sabse naye intezaar karne wale opener ko band karna hi hai, kyunki purane ko band karne se 2 pairs cross ho jaayenge. Sabse naya intezaar karne wala opener top hai. To agar top sahi kind ka hai, hum use pop karte hain, aur rule phir sach hai. Agar stack khaali hai ya top galat kind ka hai, to koi valid pairing hai hi nahi, aur `NO` sahi jawab hai. Jab string khatam hoti hai, wo theek tab balanced hai jab koi intezaar nahi kar raha, yaani jab stack khaali hai. Stack ka size us pal khule brackets ki ginti hai, isliye depth sabse bada dekha gaya size hai.

Har character zyada se zyada 1 push ya 1 pop karta hai, aur dono O(1) hain. To length `n` ki 1 string O(n) leti hai, aur saari strings milakar O(5 · 10^5).

Ab har language ko dhyaan se dekhte hain, kyunki ye chapter library ko achhe se use karne ke baare me hai.

**C++: `stack<char>`.** Hume 3 calls chahiye: `push(c)`, `top()` aur `pop()`. 2 baatein maayne rakhti hain.

1. `pop()` `void` return karta hai. Ye top hataata hai par use wapas nahi deta. Agar value chahiye, to pehle `top()` padho aur phir `pop()` call karo. `char x = st.pop();` jaisi line compile bhi nahi hoti.
2. Khaali stack par `top()` aur `pop()` **undefined behaviour** hain. Program crash ho sakta hai, garbage print kar sakta hai, ya tumhari machine par chalta hua lag sakta hai aur judge par fail ho sakta hai. Isiliye check `!st.empty() && st.top() == want` likha hai: stack khaali ho to `&&` `top()` se pehle ruk jaata hai.

> **Note:** C++ me `top()` ya `pop()` se pehle hamesha `empty()` check karo. Undefined behaviour bharose se crash nahi karta, to chhoota hua check tumhari apni testing me chhup sakta hai aur phir 1 hidden test par fail ho sakta hai.

Depth ke liye hum `depth = max(depth, st.size())` use karte hain. `size()` `size_t` return karta hai, isliye `depth` bhi `size_t` hai; `max` me use `int` ke saath milane se compile nahi hoga.

**Java: `ArrayDeque<Character>`.** Java me ek purani class `java.util.Stack` hai, aur bahut tutorials abhi bhi use use karte hain. Isse bacho. Ye `Vector` ko extend karti hai, to har call synchronized aur dheemi hai, aur ye stack ke beech me access deti hai, jo stack ko nahi dena chahiye. Java documentation khud kehti hai ki iski jagah `Deque` use karo, aur `ArrayDeque` tez array-based wala hai. Uski stack calls hain `push(c)`, `peek()` aur `pop()`, aur ye sab deque ke front par kaam karti hain.

Java me khaali case alag hai, aur ye farq maayne rakhta hai:

- Khaali `ArrayDeque` par `pop()` `NoSuchElementException` **throw** karta hai. Program runtime error ke saath ruk jaata hai.
- Khaali `ArrayDeque` par `peek()` `null` return karta hai. Agar tum phir use `char` se compare karo, to Java `null` ko unbox karta hai aur `NullPointerException` throw karta hai.
- `poll()` bhi khaali par throw karne ki jagah `null` return karta hai.

To Java reference `pop()` call karne se pehle `!st.isEmpty() && st.peek() == want` check karta hai. Hamara ek wrong solution ye check chhod deta hai aur har closer par `pop()` call karta hai. `)(` par ye bilkul 1st character par crash ho jaata hai.

Java ki 1 aur baat hai. `st.peek()` ek `Character` object return karta hai, aur `want` plain `char` hai. `Character` ko `char` se compare karne par object unbox hota hai, to `==` 2 characters compare karta hai. Agar dono taraf `Character` objects hote, to `==` object identity compare karta. In 6 characters ke liye ye sanyog se chal jaata hai, kyunki Java chhoti `Character` values cache karta hai, par wo kismat hai. Ek taraf plain `char` rakho, ya `equals` use karo.

`ArrayDeque` `null` bhi reject karta hai: `push(null)` throw karta hai. Yahan aisa kabhi nahi hota, kyunki hum sirf asli characters push karte hain, par isiliye `peek()` "khaali" ke matlab ke liye `null` use kar sakta hai.

**Python: ek `list`.** `st.append(c)` push karta hai, `st.pop()` pop karta hai, aur `st[-1]` top hai. Khaali list par `pop()` `IndexError` raise karta hai, aur `st[-1]` bhi. Reference `st and st[-1] == PAIR[c]` check karta hai, aur `st` khaali ho to `and` jaldi ruk jaata hai.

**JavaScript: ek array.** `push` aur `pop` end par kaam karte hain. Yahan khaali array par `pop()` bilkul fail nahi hota: ye chupchaap `undefined` return karta hai. Ye dostana lagta hai, par galtiyan chhupata hai, isliye reference pehle `st.length > 0` check karta hai.

**C: ek array aur ek index.** C me koi stack type nahi. Size 2 · 10^5 ka `char` array aur ek integer `top` kaafi hain: `st[top++] = c` push karta hai, `top--` pop karta hai, aur `top == 0` matlab khaali.

Ek aur jaal hai, aur wo zyada chupchaap hai. Maan lo code har closer ko sahi match karta hai, aur loop bina `NO` ke khatam hote hi `YES` print kar deta hai. `((` try karo. Dono characters openers hain, to loop 2 baar push karta hai aur kabhi koi problem nahi paata. Program `YES 2` print karta hai. Sahi jawab `NO` hai, kyunki 2 openers abhi bhi intezaar kar rahe hain. "End par stack khaali hai" wala check optional nahi hai.

## Code likho

Agar plan saaf hai, to code chhota hai. Pehle sanity checks:

- Kya har opener push hota hai, aur kya push ke turant baad depth update hoti hai?
- Kya closer top dekhne se pehle check karta hai ki stack **khaali nahi** hai?
- Kya closer top ko apne partner kind se compare karta hai, sirf "koi bhi opener" se nahi?
- Mismatch ke baad, kya program ye string rok kar `NO` print karta hai?
- Loop ke baad, kya `YES` ke liye "koi mismatch nahi" **aur** "stack khaali hai" dono chahiye?
- Kya agli string shuru hone se pehle stack phir khaali hai?
- Kya har jawab 1 output buffer me judta hai jo ek baar print hota hai?

[[code-tabs]]

C++ aur Java code ka loop same hai. Har character ke liye opener push hota hai aur depth update hoti hai. Closer `?:` ki ek chhoti chain se apna partner kind, `want`, nikaalta hai, aur phir ya to pop karta hai ya `ok = false` set karke loop se break karta hai. Loop ke baad `ok` aur khaali stack milkar `YES` ka matlab hain. C++ me strings `cin >> s` se padhi jaati hain, jo `ios::sync_with_stdio(false)` ke baad tez hai, aur jawab 1 `string` me jaate hain. Java me `BufferedReader` har line se 1 string padhta hai, har string se pehle ek hi `ArrayDeque` clear hota hai, aur `StringBuilder` 1 `print` ke liye output jamaa karta hai. Python version stack ke liye list aur har closer se uske opener tak ka dict `PAIR` use karta hai.

## Jaancho aur seekho

Chalo code ko 2 strings, `([]{})` aur `(]`, wale chhote input par chalaate hain aur har step ke baad stack dekhte hain.

[[visual:bracket-dry-run]]

String 1 `(` se shuru hoti hai, jo push hota hai: 1 bracket khula hai. `[` push hota hai: 2 khule hain, to depth 2 ban jaati hai. `]` top wale `[` se match karta hai, to `[` pop hota hai aur 1 bracket khula hai. `{` push hota hai: phir 2 khule, aur depth 2 hi rehti hai. `}` `{` se match karke use pop karta hai. `)` `(` se match karke use pop karta hai. Stack khaali hai, to 1st line `YES 2` hai. String 2 `(` se shuru hoti hai, jo push hota hai. Phir `]` aata hai, par top `(` hai, to hum ruk kar `NO` print karte hain.

**Time complexity:** length `n` ki string ke liye O(n), to poore input par O(5 · 10^5). Har character zyada se zyada 1 push ya 1 pop karta hai, aur dono O(1) hain.

**Space complexity:** worst case me stack ke liye O(n), jab ek string koi bhi band karne se pehle 10^5 brackets kholti hai.

Dilchasp observations:

- **Sirf sabse haal ka khula bracket maayne rakhta hai.** Yahi LIFO rule hai, aur stack wo container hai jo ise serve karta hai.
- **1 kind ke liye ginti kaafi hai aur 2 ya zyada ke liye galat.** Alag kinds ka order wahi jaankari hai jo counters kho dete hain.
- **Depth bas stack ka sabse bada size hai.** Balance check karte hue ye hume muft me milti hai.
- **Khaali stack ek asli case hai, hamare program ki galti nahi.** Khaali stack par closer input ki property hai, to code ko use handle karna hai, crash nahi.

Humne kaise test kiya:

- Brute force ne, jo rounds me khaali pairs hataata hai, har chhota test check kiya, `YES`/`NO` aur depth dono.
- Crossing pairs wale tests, jaise `([)]` aur 2 closers swap kiye hue lambi balanced strings, counters ko pakadte hain.
- Shuru me closer wale tests, ya beech me stack khaali hote hi closer wale tests, bina check ke Java `pop()` ko pakadte hain.
- End par 1 se 3 openers chhodne wale tests chhoota hua final check pakadte hain.
- 10^5 gehri nesting wali string sabse badi depth aur sabse bada stack check karti hai.

Aam galtiyan:

- Stack ki jagah brackets ginna.
- Khaali C++ stack par `top()` ya `pop()` call karna.
- Java me khaali `ArrayDeque` par `pop()` call karna, ya `peek()` se aaye `null` ko `char` se compare karna.
- C++ me `char x = st.pop();` likhna, jahan `pop()` `void` return karta hai.
- End par stack khaali hai ye check karna bhool jaana.
- Aadat se `java.util.Stack` use karna.
- Depth me ek saath khule sabse zyada ki jagah pairs ki ginti lena.

Is chapter ke related problems: `undo-typing-stack` (actions ka stack jo undo ho sakte hain) aur `recent-calls-deque` (kahani ka doosra end: ek queue jo front se hataati hai).

Interview follow-ups:

- **Agar sirf round brackets aayein to?** Tab 1 counter kaafi hai: `(` par 1 jodo, `)` par 1 ghatao, 0 se neeche jaaye to `NO` bolo aur check karo ki ye 0 par khatam ho. Depth uski sabse badi value hai. Ye wahi stack hai, par hume sirf uska size chahiye, kyunki har element same hai.
- **Agar pehli galti ki position print karni ho to?** Stack par har opener ka index rakho, sirf uska character nahi. Jo closer fail kare wo apni position deta hai. Agar string openers bacha kar khatam ho, to pehli galti stack ke **neeche** wala opener hai, kyunki wo sabse purana hai jo kabhi band nahi hua.
- **Agar angle brackets `<>` bhi jud jaayein to?** Openers me `<` jodo aur partner table me pair `>` → `<` jodo. Stack bilkul nahi badalta, jo dikhata hai ki partners ki table lambi `if` chain se behtar kyun hai.
- **Agar string itni lambi stream ho ki rakh na sako to?** Stack phir bhi kaam karta hai, kyunki wo sirf khule brackets rakhta hai, kabhi poori string nahi.

**Revision card:** kai kinds ke brackets check karne ke liye har opener stack par push karo (C++ `stack<char>`, Java `ArrayDeque<Character>`). Closer ko non-empty stack chahiye jiske top par uska partner ho, aur phir wo use pop karta hai. End par stack khaali hona chahiye. Depth stack ka sabse bada size hai. C++ me `top()` aur `pop()` se pehle `empty()` check karo, Java me `pop()` se pehle `isEmpty()` check karo, aur `java.util.Stack` se bacho.

**Closer hamesha sabse naye khule bracket ka jawab deta hai, to khule brackets stack par rakho aur dekhne se pehle aur khatam karte waqt check karo ki wo khaali hai.**
