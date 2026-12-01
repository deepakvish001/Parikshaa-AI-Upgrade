## Samasya

**Notices ek-ek karke pin hote hain, har naya sabse upar. Har notice ko head par insert karke board ko linked list ki tarah banao, aur use upar se print karo.**

```text
Input          Output
1              5 30 7 12
4
12 7 30 5
```

12 sabse pehle pin hota hai, isliye wo sabse neeche pahunchta hai. 5 sabse baad me pin hota hai, isliye wo sabse upar hai.

## Samasya samjho

Turant code par mat koodo. Agar pehle ek system se samasya samjhoge, to baad me galti kam hogi.

> **Note:** Interview me code likhne se pehle apne sawaal poochho. Yahan sabse zaroori sawaal hai "naya notice list ke kis end par jaata hai?" Jawab hai: aage.

Chalo statement ko uske **key hisson** me todte hain:

- Har board ek **singly linked list** hai. **Head** sabse upar wala notice hai.
- Naya notice **head ke aage** jaata hai. Wo naya head ban jaata hai.
- Hum head se end tak print karte hain. Ye pinned kram ka **ulta** hai.
- Har board **khaali** shuru hota hai (head null hai). Ye zaroori hai: pehla insert khaali list par hota hai.

Koi logic likhne se pehle, chalo function ka dhaancha likh lete hain jise hum bharenge:

```cpp
int pushFront(int head, int v) {
    // make a new node with value v
    // link it in front of head
    // return the new head
}
```

Har line abhi nahi pata. Par ye pata hai ki andar kya jaata hai (purana head aur ek value) aur bahar kya aata hai (naya head).

### Input ke baare me sawaal

- Kya board par ek hi notice ho sakta hai? **Haan.**
- Kya do notices ka number same ho sakta hai? **Haan.** Tab bhi wo do nodes hain.
- Kul kitne notices? **5 · 10^4 tak.**

### Output ke baare me sawaal

- Hum node numbers print karte hain ya notice numbers? **Notice numbers**, yaani values.
- Kya koi line khaali ho sakti hai? **Nahi**, kyunki `n ≥ 1`.

Ab input aur output samajh aa gaye. Chalo hal dhoondhte hain.

## Hal tak pahuncho

Pehle kuch examples dekhte hain.

```text
42          ->  42
```

**Kyun ye example?** Ek notice. Bilkul pehla insert khaali list par hota hai, aur naye node ko null ko point karna chahiye.

```text
1 2         ->  2 1
```

**Kyun ye example?** Sabse chhota board jahan kram badalta hai. Ye ulte kram ko uski sabse saral shakal me dikhata hai.

```text
8 8 3       ->  3 8 8
```

**Kyun ye example?** Barabar numbers. Har 8 apna alag node hai, isliye dono print hote hain.

Haath se chalane ke liye hum pehla sample lenge: chaar push, phir ek walk.

Kuch observations:

- Sabse naya notice hamesha upar hota hai. Board ka upar wala hissa list ka head hai.
- Singly linked list me head hi wo jagah hai jahan hum ek step me pahunch sakte hain. Isliye wahan jodna O(1) ka kaam hai.

### Brute force

Sabse saral idea list banata hi nahi. Numbers ko pinned kram me ek array me rakho, aur array ko ulta print karo.

```python
a = [12, 7, 30, 5]
print(" ".join(str(x) for x in reversed(a)))
```

Ye sahi hai aur O(n) hai. Chhote tests par hum ise **checker** ki tarah use karte hain. Par ye wahi skill chhod deta hai jiske liye ye problem hai: nodes ko aage jod kar list banana.

### Optimal

Naye node `x` ko list ke aage rakhne ke liye do link badlaav chahiye:

```text
before:   head -> [7] -> [12] -> null
step 1:   x = [30],  x.next = head        [30] -> [7] -> [12] -> null
step 2:   head = x                        head -> [30] -> [7] -> [12] -> null
```

Dono steps ka kram zaroori hai. Agar hum pehle `head = x` likhte, to purani list kho jaati, kyunki `head` hi uski taraf hamara akela arrow tha.

Khaali list me `head` null hai. Step 1 `x.next = null` karta hai aur step 2 `x` ko head banata hai. Wahi do lines chalti hain, koi special case nahi.

Array pool me ek node ek slot hai: `val[node]` uski value hai aur `nxt[node]` uska next. Slot 0 null hai.

```python
def push_front(val, nxt, head, v):
    node = len(val)
    val.append(v)
    nxt.append(head)
    return node
```

Caller ko result rakhna hi hoga: `head = push_front(val, nxt, head, v)`.

Chalo pehla sample haath se chalate hain, khaali board se:

```text
push 12:  node 1, nxt[1] = 0, head = 1     12
push 7:   node 2, nxt[2] = 1, head = 2     7 -> 12
push 30:  node 3, nxt[3] = 2, head = 3     30 -> 7 -> 12
push 5:   node 4, nxt[4] = 3, head = 4     5 -> 30 -> 7 -> 12
walk:     4, 3, 2, 1, then 0 (stop)        prints 5 30 7 12
```

> **Note:** Asli nodes ke saath bhi code wahi idea hai: `Node* x = new Node{v, head}; return x;`. Pool sirf pointers ki jagah indices rakhta hai.

Ek galat mod jo dekhna chahiye: ek `void pushFront(int head, int v)` jo andar `head = node` karta hai. C++ aur Java me `head` ek copy hai, isliye caller ka head kabhi nahi badalta aur null hi rehta hai. **Seekh: jab function head badalta hai, to naya head lautao (ya uska reference pass karo).**

## Code likho

Agar examples aur plan ho gaye, to ye hissa aasan hai. Likhne se pehle kuch sanity checks:

- Kya naya node head khisakne se pehle **purane** head ko point karta hai? Haan.
- Kya caller lautaya hua head rakhta hai? Haan.
- Kya har board **khaali** list se shuru hota hai? Haan.
- Kya print loop tab rukta hai jab `cur` null ho, na ki jab `cur.next` null ho? Haan.

[[code-tabs]]

Dekho ye hissa kitna chhota hai. Asli kaam sochne me tha.

## Jaancho aur seekho

Chalo pehle sample par code ko chalte dekhte hain: chaar push head ko aage badhate hain, phir walk board ko upar se padhti hai.

[[visual:notice-board-dry-run]]

### Time complexity kya hai?

Har push O(1) hai aur walk O(n), isliye Time complexity har board ke liye O(n) hai aur kul O(5 · 10^4).

### Space complexity kya hai?

Har notice ka ek node: O(n).

### Dilchasp observations

- Head par insert karna hamesha kram ulta kar deta hai. Stack bhi aise hi kaam karta hai.
- Har push ke saath head khiska, par koi purana node nahi badla. Har push ne sirf naye node ko chhua.
- Pool me node numbers pinned kram me badhte hain (1, 2, 3, 4), jabki walk unhe ulte kram me dekhti hai (4, 3, 2, 1). List ka kram links tay karte hain, slot numbers nahi.

### Aam galtiyan

- Naye node ko **end** par jodna: board pinned kram me aata hai.
- `head` ki copy badalna aur use na lautana: har line khaali aati hai.
- `while (cur.next != null)` loop: aakhri node, yaani pehla notice, kabhi print nahi hota.

### Hamare tests kaunse edge cases jaanchte hain

Ek notice wale boards, lagataar kai boards, barabar numbers, number `10^9`, aur `5 · 10^4` notices wala ek board.

### Interview follow-ups

- "Doosri list banaye bina board ko neeche se upar print karo." Tail pointer ke saath tail par insert karo; ye agle problem ka idea hai.
- "`pushFront` ko bina kuch lautaye chalao." Head ko reference se pass karo (C++ me `int& head`), ya use ek object me rakho.
- "Aakhri notice undo karo." Head ko ek node aage khisakao: `head = nxt[head]`. Ye bhi O(1) hai.

**Seekh: linked list badalne ki sabse sasti jagah head hai, aur jo bhi function use badalta hai use naya head wapas dena hi chahiye.**
