## Samasya

**Har room ke kaunse kapde gaye zyada aur wapas aaye kam, gayab ki ginti ke hisaab se?**

```text
Input       Output
5           3: towel=2
G 3 sock    5: shirt=1
G 3 towel
G 3 towel
R 3 sock
G 5 shirt
```

Room 3 ne ek sock aur do towel diye aur sirf sock mila. Room 5 ne ek shirt di aur kuch nahi mila.

## Samasya samjho

- Har line ek room ke ek item ka ek piece hai.
- Wapas aaya piece sirf apne room ke liye ginta hai.
- Jis room ka kuch gayab nahi wo print hi nahi hota.

> **Note:** isme teen ideas judte hain: room se group karo, counts minus karo, count se order karo.

## Hal tak pahuncho

### Example 1: ek extra cap

Maano room 2 ne `cap`, `belt`, `belt` diye aur `cap`, `cap` mile. Diye mein cap 1 aur belt 2; wapas mein cap 2. Diya minus wapas se belt 2 bachti hai, aur cap -1 hota, to wo hat jaata hai. Room sirf belt ke saath list hota hai. Agar belt bhi do baar wapas aati, to result khali hota aur room chhoot jaata.

**Kyun ye example?** isme ignore hone wala extra piece aur khali room wala rule dono dikhte hain.

### Brute force

Har room aur item ke liye saari lines par chal kar diye aur wapas aaye gino. 20000 lines aur hazaaron alag pairs par ye bahut slow hai.

### Optimal

`given` aur `back` ko `defaultdict(Counter)` rakho, taaki har room ko pehli baar dikhte hi apna counter mile. Ek pass mein dono bhar jaate hain. Jis room ne kuch diya uske liye `given[room] - back[room]` sirf positive counts rakhta hai, usi order mein jisme room ne items pehli baar diye. `most_common()` count se sort karta hai aur tie mein wahi order rakhta hai.

## Code likho

Input padho, `missing_clothes` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(n + d log d) hai aur extra space O(d) hai.

Aam galti: subtraction khali counter de tab bhi room rakh lena, jisse uske liye khali line print hoti hai.

**Pehle group karo, phir har group ka hisaab Counter ko karne do.**
