## Samasya

**Students ek-ek karke register karte hain aur har roll number linked list ke end par jaata hai. Tail pointer rakho taaki har append O(1) ho, phir length aur list print karo.**

```text
Input              Output
1                  5
5                  31 4 15 9 26
31 4 15 9 26
```

Har naya student aakhri wale ke baad juda hai, isliye list registration ka kram rakhti hai.

## Samasya samjho

Turant code par mat koodo. Agar pehle ek system se samasya samjhoge, to baad me galti kam hogi.

> **Note:** Interview me code likhne se pehle apne sawaal poochho. Yahan wo sawaal jo poora design tay karta hai: "ek list kitni badi ho sakti hai?" Jawab, `10^5`, har aise append ko bahar kar deta hai jo list par chalta hai.

Chalo statement ko uske **key hisson** me todte hain:

- Har event ek **singly linked list** hai jiska ek **head** aur ek **tail** hai.
- Naya node **tail ke baad** jaata hai, aur naya tail ban jaata hai.
- Event ka pehla node **khaali** list me jaata hai. Ye zaroori hai: tab wo ek saath head bhi hai aur tail bhi.
- Hum **length** print karte hain, phir head se tail tak values.

Koi logic likhne se pehle, chalo function ka dhaancha likh lete hain jise hum bharenge:

```cpp
void pushBack(int& head, int& tail, int v) {
    // make a new node with value v; its next is null
    // empty list: it becomes the head
    // otherwise: link it after the tail
    // the tail moves to it
}
```

Har line abhi nahi pata. Par ye pata hai ki `head` aur `tail` dono badal sakte hain, isliye function unhe reference se leta hai.

### Input ke baare me sawaal

- Kya event me ek hi student ho sakta hai? **Haan.**
- Kya ek roll number do baar aa sakta hai? **Haan.** Do nodes, do baar gine jaate hain.
- Ek list kitni lambi ho sakti hai? **10^5 tak.**

### Output ke baare me sawaal

- Length kya hai? **Nodes ki ginti**, jo `n` hai.
- Kis kram me print karein? **Head se tail**, registration ka kram.

Ab input aur output samajh aa gaye. Chalo hal dhoondhte hain.

## Hal tak pahuncho

Pehle kuch examples dekhte hain.

```text
7           ->  1 / 7
```

**Kyun ye example?** Ek student. Append khaali list par hota hai, isliye naya node head **aur** tail dono banna chahiye.

```text
2 1         ->  2 / 2 1
```

**Kyun ye example?** Doosra append pehla hai jo tail use karta hai. Agar pehle append par tail set nahi hua, to yahin toot-ta hai.

```text
12 12 5     ->  3 / 12 12 5
```

**Kyun ye example?** Dohraya hua roll number. Har registration apna alag node hai.

Haath se chalane ke liye hum pehla sample lenge: ek pehla append, chaar jode gaye appends, phir ek walk.

Kuch observations:

- Singly linked list me head tak pahunchna aasan hai aur end tak nahi. Bina madad ke, end tak pahunchne me poori walk lagti hai.
- End sirf hamare apne appends se badalta hai. Isliye hum use **yaad** rakh sakte hain.

### Brute force

Zyada log pehla idea aisa likhte hain jo sirf head rakhta hai. Append ke liye aakhri node tak chalo aur uske baad jodo.

```python
last = head
while nxt[last] != 0:
    last = nxt[last]
nxt[last] = node
```

Ye sahi hai. Par k-va append k nodes chalta hai, isliye n appends lagbhag `n · n / 2` steps lete hain. `n = 10^5` ke liye ye `5 · 10^9` steps hain: kai seconds, C++ me bhi. Hamare tests me aisi list hai, aur is idea ko **TLE** milta hai.

### Optimal

Hum ek aur arrow rakhte hain, `tail`, jo hamesha aakhri node ko point karta hai. Tab append ko koi walk nahi chahiye:

```text
before:   head -> [31] -> [4] -> null        tail = [4]
step 1:   x = [15],  x.next = null
step 2:   tail.next = x                      [31] -> [4] -> [15] -> null
step 3:   tail = x                           tail = [15]
```

Agar list khaali hai, to jodne ke liye koi tail nahi. Tab `x` head ban jaata hai, aur step 3 phir bhi use tail banata hai.

```python
def push_back(val, nxt, head, tail, v):
    node = len(val)
    val.append(v)
    nxt.append(0)
    if head == 0:
        head = node
    else:
        nxt[tail] = node
    tail = node
    return head, tail
```

Chalo pehla sample haath se chalate hain:

```text
31:  node 1, list empty, head = 1, tail = 1     31
4:   node 2, nxt[1] = 2, tail = 2               31 -> 4
15:  node 3, nxt[2] = 3, tail = 3               31 -> 4 -> 15
9:   node 4, nxt[3] = 4, tail = 4               31 -> 4 -> 15 -> 9
26:  node 5, nxt[4] = 5, tail = 5               31 -> 4 -> 15 -> 9 -> 26
walk: 1, 2, 3, 4, 5, then 0: length 5
```

> **Note:** `tail = node` `if` ke bahar hai. Ise **har** append par chalna chahiye, pehle wale par bhi. Tail ke zyada tar bugs ise sirf ek branch me rakhne se aate hain.

Ek galat mod jo dekhna chahiye: `tail` ko sirf tab set karna jab list khaali ho. Tab tail hamesha pehle node par atka rehta hai. Har naya node pehle node ke baad juda hai aur usse pehle jude node ki jagah le leta hai. List me bas pehla aur aakhri student bachte hain. **Seekh: har append ke baad poochho "aakhri node ab kahan hai?" Tail ko bhi wahi kehna chahiye.**

## Code likho

Agar examples aur plan ho gaye, to ye hissa aasan hai. Likhne se pehle kuch sanity checks:

- Kya naye node ka next **null** hai? Haan, wo aakhri node hai.
- Kya pehla append head aur tail **dono** set karta hai? Haan.
- Kya har append tail khisakata hai? Haan.
- Kya har event ke liye head aur tail reset hote hain? Haan.

[[code-tabs]]

Dekho ye hissa kitna chhota hai. Asli kaam sochne me tha.

## Jaancho aur seekho

Chalo pehle sample par code ko chalte dekhte hain: pehla append head set karta hai, har baad wala append tail ke baad jodta hai, aur walk nodes ginti hai.

[[visual:fest-registration-dry-run]]

### Time complexity kya hai?

Har append O(1) hai aur walk O(n). Isliye Time complexity har event ke liye O(n) hai, kul O(10^5). Brute force O(n^2) tha.

### Space complexity kya hai?

Har student ka ek node: O(n). Tail ka kharcha ek extra variable hai.

### Dilchasp observations

- Tail **extra jaankari** hai: aakhri node hum hamesha chal kar dhoondh sakte the. Hum use isliye rakhte hain kyunki use sahi rakhna sasta hai aur dhoondhna mehnga.
- Tail sirf end par madad karta hai. Aakhri node hatane ke liye abhi bhi usse pehle wala node chahiye, jo singly linked list O(1) me nahi de sakti.
- Output input jaisa dikhta hai, aur koi program use bas copy kar sakta hai. Yahan baat list ki hai: yahi append ek queue use karti hai, aur is chapter ke ek baad wale problem ko bilkul yahi chahiye.

### Aam galtiyan

- Tail nahi: har append list par chalta hai, kul O(n^2).
- Tail jo kabhi nahi khisakta: sirf pehla aur aakhri student bachte hain.
- Pehle append ke baad null tail: doosra append `tail.next` par crash karta hai.

### Hamare tests kaunse edge cases jaanchte hain

Ek student wale events, lagataar kai events, dohraye roll numbers, sabse bada roll number, aur `10^5` students ki ek list.

### Interview follow-ups

- "Length bhi rakho, bina walk ke." Har append me 1 jodo; tab length padhna O(1) hai.
- "Do lists ko O(1) me jodo." Pehli list ke tail ko doosri list ke head se jodo; naya tail doosri list ka tail hai.

**Seekh: aakhri node ka ek pointer O(n) walk ko O(1) link me badal deta hai, bas list ka har badlaav us pointer ko bhi sahi rakhe.**
