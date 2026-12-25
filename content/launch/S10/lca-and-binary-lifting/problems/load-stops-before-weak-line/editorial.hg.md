## Samasya

**Har request ke liye u se v ke route par pehli kamzor line se theek pehle wala pole batao.**

```text
Input       Output
6 3         6
1 2 3 1 5   3
9 4 8 7 3   5
4 6 3
4 6 5
1 6 5
```

Pehli request me load 3 hai. Route ki sabse kamzor line ki rating 3 hai, to load pole 6 tak pahunchta hai.

## Samasya samjho

- `rating[i]` pole `i` aur pole `parent[i]` ke beech wali line ki hai.
- Load tabhi rukta hai jab rating `w` se strictly kam ho.
- Order matter karta hai: `u` se `v` ka route pehle chadhai hai, phir utraai.

> **Note:** Wahi route ulta chalne par load kisi aur pole par ruk sakta hai.

## Hal tak pahuncho

### Example 1: top ke neeche do kamzor lines

Chain 1, 2, 3, 4, 5 lo, line ratings 9, 2, 9, 2, aur load 3 pole 1 se pole 5. Neeche jaate hue pehle 2 aur 3 ke beech wali line aati hai, to load pole 2 par rukta hai. Pole 5 se upar chadhoge to pehle doosri kamzor line dikhegi.

**Kyun ye example?** Isse dikhta hai ki utraai wali side par sabse upar wali kamzor line dhoondni hai.

### Brute force

Route list karke line dar line chalo. 40000 poles aur 20000 requests par ye lagbhag 80 crore steps hai.

### Optimal

Har pole ke liye uske upar ki 2^k lines ki minimum rating rakho. u se tab tak jump karo jab tak jump meeting pole se upar na jaye aur uska minimum w se kam na ho. Pehle hi ruk gaye to wahi jawab hai. Warna v ke upar wala poora hissa check karo. Usme kamzor line ho to v se 2^k jump tabhi lo jab naye pole ke upar ab bhi kamzor line bachi ho. Aakhir me sabse upar wali kamzor line ke neeche wale pole par pahunchoge, jawab uska parent hai.

## Code likho

Input padho, `stopPole` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:load-stops-before-weak-line-run]]

Time complexity O((n + q · log n) log n) hai aur extra space O(n log n) hai.

Aam galti: v se chadh kar pehli kamzor line lena, jo load ko aakhir me milti.

**Path ke utraai wale hisse me "pehla" ka matlab "sabse upar" hai.**
