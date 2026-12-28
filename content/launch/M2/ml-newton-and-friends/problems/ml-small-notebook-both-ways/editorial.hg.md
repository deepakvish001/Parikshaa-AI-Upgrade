## Samasya

**Ek bahut badi table se, aur uske inverse se, guna karo jabki sirf thode se vector pairs store hain.**

```text
Input       Output
1           -3.000000000 -4.000000000 5.000000000
2 1 6       -1.000000000 -0.000000000 1.000000000
W 3 4       2.000000000 1.000000000 2.236067977
P 1 0 2 1   -0.600000000 0.200000000 0.632455532
W 2 1
B 1 0
P 0 1 1 0
W 1 0
```

Rakha gaya pair kehta hai ki move (1, 0) slope ko (2, 1) se badalta hai. Beech ke dono jawab bas yahi line padhte hain, ek ek baar dono taraf se.

## Samasya samjho

- Scale aur pairs tabhi badalte hain jab koi pair rakha jaaye.
- Sabse purana pair poora chala jaata hai, jaise table uske bina dobara bani ho.
- "Kitna mod" sign chhod kar "kis taraf" ko ulta karta hai, jo tumhare code ki achhi jaanch hai.

> **Note:** Table guna sabse naya $y$ hamesha sabse naya $s$ hota hai, purane pairs kuch bhi kahein.

## Hal tak pahuncho

### Example 1: ek pair

$s = (1, 0)$ aur $y = (2, 1)$ lo, to $s^\top y = 2$ aur scale 2 / 5 hai. $g = (1, 0)$ ke liye pehla pass $y$ ka 0.5 ghatata hai: (0, -0.5). Scale karke (0, -0.2). Doosre pass mein $y^\top v / 2$ = -0.1 hai, isliye $s$ ka 0.5 + 0.1 = 0.6 jodte hain: (0.6, -0.2). Disha (-0.6, 0.2) hai.

**Kyun ye example?** Ek hi pair dono passes aur yaad rakha hua number dikha deta hai.

### Brute force

Har sawaal ke liye table banao. 20000 coordinates par usme 400 million entries hain, 3.2 GB, koi kaam shuru hone se pehle hi.

### Optimal

$V H V^\top g + s (s^\top g) / (s^\top y)$ mein purani table sirf vector $V^\top g = g - a y$ se milti hai, jahan $a = s^\top g / s^\top y$. Isliye pairs ko sabse naye se purane tak utaaro, scale karo, aur ulte kram mein wapas lagao. Inverse table $+ y y^\top / (s^\top y)$ aur $- a a^\top / (s^\top a)$ se badalti hai, jahan $a = B s$. Har helper $a$ ko sirf purane pairs ke helpers chahiye. Naye pair ke baad $m^2 d$ kaam hai aur ek sawaal ke liye $m d$.

## Code likho

Ek `Notebook` banao, input ke operations kram se us par chalao, aur har jawab print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity ek sawaal ke liye O(m * d) aur naye pair ke baad O(m^2 * d) hai, aur extra space O(m * d) hai.

Aam galti: Na rakhe gaye pair se kisi purane ko bahar nikalwa dena. Notebook ko uska pata bhi nahi chalna chahiye.

**Thode pairs se bani table use bhi ho sakti hai aur ulti bhi, bina kabhi likhe.**
