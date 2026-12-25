## Samasya

**Fixed workers jobs ki queue kaise chalayein aur band hone se pehle sab poora kaise karein?**

```text
Input       Output
2           done 3 check 93 workers 2 peak 2 order -
2 3 4 1 5   done 2 check 57 workers 1 peak 1 order yes
1 2 7 2
```

Round 1 mein do workers teen jobs baantte hain, to do ek saath chalti hain aur check 93 hai. Round 2 mein ek worker dono jobs post order mein chalata hai.

## Samasya samjho

- `post` sirf queue mein daalta hai; use job chalne se pehle lautna chahiye.
- Job lock ke bahar chalti hai, warna do jobs kabhi overlap nahi karengi.
- Band hone ka matlab "queue phenk do" nahi hai.

> **Note:** destructor hi wo jagah hai jahan pool ko rukne ko kaha jaata hai.

## Hal tak pahuncho

### Example 1: do books baaki hote hue band karna

Ek worker aur teen books lo. Worker pehli book leta hai; do books wait karti hain. Room band hota hai: flag set hota hai aur sabko jagaya jaata hai. Worker pehli book khatam karke queue dekhta hai. Wo khaali nahi hai, to doosri leta hai, phir teesri. Ab queue khaali hai aur flag set hai, to worker lautta hai aur destructor ka join khatam hota hai.

**Kyun ye example?** ye dikhata hai ki nikalne ka test queue ko bhi dekhe, sirf flag ko nahi.

### Brute force

`post` ke andar hi job call karo. Har job chalti hai aur results sahi hain, cost O(m), par saara kaam caller karta hai, to do books kabhi saath repair nahi hoti. Doosra seedha idea har job ka ek thread hai: overlap hota hai par size fixed nahi.

### Optimal

Constructor mein `w` threads start karo. Har ek loop karta hai: lock, tab tak wait jab tak job na ho ya pool band na ho, queue khaali ho to niklo, warna aage wali job lo, unlock, chalao. `post` lock ke andar push karke `notify_one` karta hai. Destructor lock ke andar flag set karta hai, `notify_all` karta hai aur sab join karta hai. Checks ka order zaroori hai: pehle queue, phir flag.

## Code likho

Ek `Pool` banao, input ke operations kram se us par chalao, aur har jawab print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(r * m) hai aur extra space O(m + w) hai.

Aam galti: worker mein `if (closing) return;` likhna, jo waiting jobs ko chupchaap kho deta hai.

**Pool tabhi band hota hai jab queue khaali ho.**
