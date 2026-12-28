## Samasya

**Line ke batch gradient descent ko theek karo taaki dono numbers saath hilein aur har point apne hi y se milaya jaaye.**

```text
Input     Output
2         0.866667 0.600000
3 1 0.1   1.324444 0.906667
0 1 2
1 3 5
3 2 0.1
0 1 2
1 3 5
```

Flat line par galtiyan −1, −3, −5 hain; unse slopes −8.666667 aur −6 milte hain, aur dono ka daswa hissa pehla kadam hai.

## Samasya samjho

- `x` column hai, `y` flat: dono milkar list nahi bante.
- Dono slopes ek hi line ke hain, kadam se pehle wali line ke.
- Jawab do seedhe numbers hain, arrays nahi.

> **Note:** Toota program oonchai theek dhoondh leta hai, kyunki n by n table ka mean sahi n galtiyon ke mean ke barabar hota hai. Isliye ye galti aasaani se chhoot jaati hai.

## Hal tak pahuncho

### Example 1: x = −1 aur 1 wale do points

y = −2 aur 2, rate 0.1 lo. Flat line par sahi galtiyan 2 aur −2 hain, x se guna karke −2 aur −2, slope −4, isliye w 0.4 par jaata hai. Tooti table ki har row mein 2 aur −2 hain; har row ka mean 0 hai, isliye w nahi hilta.

**Kyun ye example?** Itne kam points hon to poori 2 by 2 table likhi ja sakti hai.

### Brute force

Seedhe loops mein point by point dono slopes jodo. Ye sahi hai par dheema: 1000 points aur 200 steps par har case mein 200,000 baar dekhna.

### Optimal

Do repairs. Loop se pehle `x` ko flat karo, taaki `w * x + b - y` mein n numbers hon. Phir pehle dono slopes inhi galtiyon se nikalo, aur uske baad hi `w` aur `b` badlo.

## Code likho

Input padho, `fit_line` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(n * steps) hai aur extra space O(n) hai.

Aam galti: Galtiyon ko flat karna par unhe column `x` se guna karna. Isse phir n by n table banti hai, jiska mean galtiyon ka mean guna x ka mean hai.

**Pehle shapes print karo, aur dono numbers ko ek saath hilne do.**
