## Samasya

**Har span ke do loads par jod, swap aur mirror lagao, aur kisi range ke teen maximum batao.**

```text
Input        Output
3 6          5 4 5
5 1 2        15 16 31
0 4 3
4 1 3
1 1 1 2 10
2 2 3
3 2 1 1
1 2 1 3 1
4 1 3
```

Pehli report me har span ka total 5 hai. Chaaron badlaav ke baad circuit 1 `15 4 3` aur circuit 2 `16 12 3` hai, to doosri report 15, 16 aur 31 hai.

## Samasya samjho

- Mirror ek circuit ko doosre par copy karta hai, to target ka purana load chala jaata hai.
- Total ek hi span ka liya jaata hai, do alag spans ka nahi.
- Loads negative ho sakte hain, to maxima bahut chhote se shuru karo.

> **Note:** Chaaron actions loads ke jode ko doosre jode me badalte hain, aur har naya load ek purana load plus ek number hai.

## Hal tak pahuncho

### Example 1: jod ke baad swap

Ek span par loads 2 aur 9 hain. Circuit 1 me 5 jodo: tag kehta hai naya 1, purana 1 plus 5 hai. Phir swap: naya 1 purana 2 plus 0 aur naya 2 purana 1 plus 5, yaani 9 aur 7.

**Kyun ye example?** Isse dikhta hai ki do tags jodte waqt juda hua number apne circuit ke saath chalta hai.

### Brute force

Har action span dar span lagao. 30000 spans aur 30000 actions me ye karib 900 million steps hai.

### Optimal

Lazy tag me dono naye loads ke liye ek source aur ek amount hai. Tags jodne ke liye, naye tag ke bataye source par purane tag ka source aur amount padho. Node load 1, load 2 aur total ke maximum rakhta hai. Dono source alag hon to purana total sahi rehta hai aur dono amounts jud jaate hain. Same hon to purana total us maximum ka double ban jaata hai.

## Code likho

Input padho, `worstLoading` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:double-circuit-poles-worst-loa-run]]

Time complexity O((n + q) log n) hai aur extra space O(n) hai.

Aam galti: maxima swap karna par ruke hue amounts ko wahin chhod dena.

**Tag ko aise likho ki har nayi value kahan se aayi aur kya juda, to add, swap aur copy ka koi bhi mel compose ho jaata hai.**
