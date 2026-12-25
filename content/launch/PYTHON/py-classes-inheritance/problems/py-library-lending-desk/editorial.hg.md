## Samasya

**Lending desk ko classes mein kaise baanto ki koi rule do baar na likhna pade?**

```text
Input        Output
2 2 6        abstract ok
book 100     due 6
film 300     not on shelf
lend 1 2 1   OUT 1 6
lend 2 2 2   fee 30
item 2       holds - owes 30
back 9 2     holds - owes 0
member 1
member 2
```

Film ki due date din 1 ke 5 din baad hai. Doosra lend mana hota hai kyunki film bahar hai. Din 9 par lautana 3 late din hai, har ek ke 10.

## Samasya samjho

- Mana hui command kuch nahi badalti.
- Item aur member ko hamesha ek hi baat kehni chahiye ki kiske paas kya hai.

> **Note:** `lend` ke teenon inkaar ek tay order mein check hote hain.

## Hal tak pahuncho

### Example 1: ek late film aur ek khoi hui cheez

Member 1 din 10 par film leta hai, due din 15, aur din 30 par lautata hai. Ye 15 late din hain, 150 rupees, jo kat kar 60 rehte hain. Ab member par 60 baaki hai aur agla lend `fine due` kehta hai. 11 dene par udhaar 49 reh jaata hai aur lend phir chalta hai.

**Kyun ye example?** isme cap bhi aata hai aur 50 ki theek seema bhi.

### Brute force

Har item ka ek dictionary aur har jagah kind par `if` chal jaata hai, aur member ke items saare items scan karke milte hain, yahan lagbhag 3 * 10^6 steps. Chautha kind aate hi badalna mushkil ho jaata hai.

### Optimal

Har kind abstract `Item` ki subclass hai jo `days` aur `late_fee` deti hai; `ABC` khali `Item` banne se rokta hai. `from_line` class method hai jo sahi subclass chunta hai. `State` teen states ko naam deta hai, to koi magic string compare nahi hoti. `Member` dataclass hai, aur `field(default_factory=list)` har member ko nayi list deta hai. Sirf `Library` item aur member ko badalti hai, isliye dono saath rehte hain. Member ke paas 3 se zyada items nahi, to har command O(1) hai.

## Code likho

Ek `Library` banao, input ke operations kram se us par chalao, aur har jawab print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(q + n + m) hai aur extra space O(n + m) hai.

Aam galti: class body mein ek baar likhi list, jo phir saare members share karte hain.

**Jo alag hai use subclass mein rakho, aur dono taraf ka hisaab ek hi maalik ko do.**
