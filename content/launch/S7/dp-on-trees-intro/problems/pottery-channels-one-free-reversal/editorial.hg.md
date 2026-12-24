## Samasya

**Tanki ka shed aise chuno ki ulti naaliyan bichhane ka kharcha sabse kam ho, sabse mehngi muft.**

```text
Input       Output
6           5 3
1 1 2 2 3
1 1 0 1 1
4 7 2 5 3
```

Shed 5 se sirf do naaliyan ulti hain, 7 aur 3 ki. Helper 7 wali leta hai, to payment 3 hai.

## Samasya samjho

- Naali tab ulti hai jab wo tanki ki taraf behti ho.
- Muft naali us tanki shed ki ulti naaliyon me se chuni jaati hai.
- Ek shed ho to na naali hai na payment.

> **Note:** Sirf jod ke hisaab se best shed, muft naali ghatane ke baad koi aur ho sakta hai.

## Hal tak pahuncho

### Example 1: ek shed me do naaliyan

Shed 2 aur 3 dono shed 1 me paani bhejte hain, kharcha 5 aur 8. Shed 1 se dono ulti hain: 13 - 8 = 5. Shed 2 se sirf naali 3 ulti hai: 8 - 8 = 0. Shed 3 se sirf naali 2 ulti hai: 0. Shed 2 tie jeetta hai.

**Kyun ye example?** 8 ke jod par kuch nahi dena padta, jabki 13 ke jod par 5.

### Brute force

Har shed se poori gali search karo. Ye karib 10 billion steps hain.

### Optimal

Tanki ko naali v ke paar le jaane se sirf wahi naali palatti hai, to galat jod cost[v] se badhta ya ghatta hai. Maximum ke liye shed 1 se v tak ka path dekho. Path ke bahar ki naaliyan ulti hain agar upar ki taraf hon. Path par ki ulti hain agar neeche ki taraf hon. Neeche se har branch ka sabse bada upar wala kharcha nikaalo, har shed par do best rakho. Neeche jaate waqt child parent ki doosri best branch leta hai, apna subtree jodta hai, aur path ka sabse bada neeche wala kharcha rakhta hai. Payment jod minus maximum hai.

## Code likho

Input padho, `clayShed` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:pottery-channels-one-free-reve-run]]

Time complexity O(n) hai aur extra space O(n) hai.

Aam galti: sirf jod se shed chunna aur maximum baad me ghatana.

**Rerooting me maximum chahiye to do sabse achhi branches yaad rakho.**
