## Samasya

**Wo ek position dhoondo jahan sab gharon ka dhona aur khudai milkar sabse kam ho.**

```text
Input      Output
2          5.000000 17.500000
3 8 1.00   2.000000 11.500000
4 0 10
3 1 1
2 5 1.00
9 2
1 5
```

5 par baayein ki chaar baltiyan 4 se kheenchti hain, daayein ki ek 1 se, aur pipe 3 se daayein, isliye nal ko kuch nahi hilata.

## Samasya samjho

- Dhona doori ke saath barabar badhta hai, khudai tez aur tez hoti jaati hai.
- Jawab ghar ho sakta hai, gap ka point, ya sab gharon ke bahar ka point.
- Input mein gharon ke kram ka koi matlab nahi hai.

> **Note:** Pipe na ho to jawab baltiyon ke hisaab se beech wala ghar hai. Pipe bahut zor ka ho to pipe ka sira. Ye sawaal in dono ke beech rehta hai.

## Hal tak pahuncho

### Example 1: teen ghar aur halka pipe

Ghar 0, 2, 6 par, baltiyan 1, 1, 3, a = 3, c = 1. Ghar 0 ke theek baad slope 1 - 4 - 3 = -6 hai. Ghar 2 ke baad 2 - 3 - 1 = -2. Ghar 6 ke baad 5 + 3 = 8. 6 se pehle wale gap ka flat point 3 + 1 = 4 hai, jo 6 se pehle aata hai. Nal 4 par lagta hai.

**Kyun ye example?** Slope ka sign ghar par badalta hai, phir bhi jawab usse pehle wale gap mein hai.

### Brute force

Har ghar aur har baantne ka flat point poori cost ke saath dekho. 50,000 gharon par ye billions steps hain.

### Optimal

Slope baayein se daayein kabhi nahi girta, isliye zero ko ek hi baar paar karta hai. Gharon ko sort karo; running sums har ghar ke theek baad ka slope dete hain. Pehla lo jo zero se neeche nahi hai. Us ghar se pehle gap ka flat point `a - S / c` hai. Dono mein se chhota lo; aakhri ghar ke aage sirf flat point bachta hai.

## Code likho

Input padho, `tap_spot` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(n log n) hai aur extra space O(n) hai.

Aam galti: Sirf gharon ko dekhna, jo tab chalta hai jab sirf doori ka kharch ho.

**Jab cost sirf upar ki taraf mudti ho, to wo jagah dhoondo jahan slope ka sign badalta hai.**
