## Samasya

**Har order ke liye wo sabse kam daam batao jis par koi best plan use ab bhi le jaata ho.**

```text
Input   Output
5       50 30 10 0 40
1 30
1 50
2 40
3 20
2 10
```

Best plan 50, 40 aur 20 le jaata hai. Mana kiye 30 ko 50 tak, aur mana kiye 10 ko 40 tak pahunchna hoga. Chuna hua 50 neeche 30 tak surakshit hai, chuna hua 40 neeche 10 tak, aur chuna hua 20 neeche 0 tak.

## Samasya samjho

- Ek baar me sirf ek daam badalta hai.
- Barabari kaafi hai: koi ek best plan order ko le jaaye.
- Din tab **bhara** hai jab din `t` tak wale chune hue orders theek `t` hon.

> **Note:** `n` se badi deadline `n` jaisi hi hai, kyunki `n` orders ko `n` se zyada din kabhi nahi chahiye.

## Hal tak pahuncho

### Example 1: bhara din deadline ke baad aata hai

Orders (3, 9), (3, 8), (3, 6), (1, 5) lo. Best plan 9, 8 aur 6 le jaata hai, aur 5 ko mana karta hai. Din 1 aur 2 bhare nahi hain: un tak wala koi chuna hua order nahi. Din 3 bhara hai. Isliye teeno me se koi bhi nikle to mana kiya order din 1 par ja sakta hai. Use 6 chahiye, jo sabse sasta hai. Har chune hue order ko 5 chahiye.

**Kyun ye example?** Mana kiye order ka aakhri din 1 hai, phir bhi uska muqabla din 3 wale orders se hai.

### Brute force

Har order ke liye ek best plan uske bina aur ek use zabardasti lekar banao. Ye n plans hain, karib n² log n steps, 50000 orders ke liye bahut slow.

### Optimal

Orders mehenge se saste tak lo, har ek ko sabse baad wale khaali din par rakho. Mana kiya order `i` zabardasti daalo: `d_i` par ya uske baad koi din tootta hai, aur pehla bhara din `t` sabse pehle tootta hai. `t` tak wala koi bhi chuna hua order hatane se sab theek ho jaata hai, baad wala hatane se nahi. To jawab `t` tak wala sabse sasta chuna hua order hai, ek prefix minimum. Yahi adla badli ulti padho to chune hue order `j` ka jawab milta hai: wo sabse mehenga mana kiya order jiska pehla bhara din `d_j` ya baad me hai, ek suffix maximum.

## Code likho

Input padho, `lowestPrices` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:mango-order-lowest-winning-pri-run]]

Time complexity O(n log n) hai aur extra space O(n) hai.

Aam galti: mana kiye order ko sirf uske apne aakhri din tak wale orders se milaana.

**Matroid me ek naya item ek circuit ka ek hi item bahar karta hai; us circuit ko ek baar dhoondo.**
