## Samasya

**Training ka ek din chalao jisme sheds judte aur band hote hain, aur har row theek ek baar, barabar khinchaav ke saath use hoti hai.**

```text
Input           Output
1               3
5 1 2 2 3 0.3   1.932750
1 1             4 1
1 2
1 3
1 4
1 5
1 0 1
2 1 0
1 1 1
```

Row 3 step 2 mein shed 1 ko milti hai aur uske saath kho jaati hai; step 3 mein wo row 4 ke saath sabse aage aati hai, isliye din teen steps leta hai.

## Samasya samjho

- Jo shed kisi step mein band hota hai, wo apne hisse ke patte pehle hi le chuka hai.
- Lauti rows saari khadi rows se purani hain, isliye queue sorted rehti hai.
- Update `G` se divide hota hai, patle step mein bhi.

> **Note:** Pahunchi rows ki ginti se divide karte, to patle step ki akeli row weights ko poore haath jitna hilaati. Tab bijli jaane ke aas paas ki rows zyada gini jaatin.

## Hal tak pahuncho

### Example 1: saat rows, teen sheds, G = 5

Sheds 0, 1, 2 ko rows 0 aur 3, rows 1 aur 4, row 2 milti hain. Shed 0 band hota hai, isliye rows 1, 4 aur 2 pahunchti hain. Queue ab 0, 3, 5, 6 hai. Agle step mein shed 1 ko rows 0 aur 5, shed 2 ko 3 aur 6 milti hain.

**Kyun ye example?** Isse dikhta hai ki khoyi rows padosi nahi hain, phir bhi kram mein laut aati hain.

### Brute force

Queue ko ek list rakho, uska sira kaato aur har nuksaan ke baad phir sort karo. 20,000 rows aur chhote steps par poori list hazaaron baar copy hoti hai.

### Optimal

Do cheezein rakho: thodi si lauti rows, aur pehli anchhui row ka pointer. Haath matlab lauti rows aur agli nayi rows. Position `i` ka shed maujood shed number `i mod P` hai. Jo sheds abhi maujood hain unka mask haath ko pahunchi aur lauti rows mein baantta hai, aur ek matrix product khinchaav ka sum deta hai.

## Code likho

Input padho, `day_with_dark_sheds` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(n * d + steps * S) hai aur extra space O(n) hai.

Aam galti: Band hone wale sheds ko deal se pehle hata dena. Kisi ko pata nahi tha ki wo jaayenge.

**Jo maujood hain unke saath plan karo, jo pahunche sirf wo gino, baaki lautao.**
