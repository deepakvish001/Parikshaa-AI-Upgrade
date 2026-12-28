## Samasya

**Parts se bane model mein chalo, har weight sheet ek baar gino, seekhne wali values gino aur saved file ke liye har naam likho.**

```text
Input              Output
1                  3 9 7
4 3 6              scale 1
2 3 2              first.w 6
1 2                second.b 2
1 2                4
0                  scale
0 0 1              first.w
weight 0 scale 3   first.mean
inner 0 first 1    second.b
inner 0 second 2
weight 1 w 0
note 1 mean 1
weight 2 b 2
```

`scale` ki shape `()` hai, yaani 1 value, `first.w` mein 6 aur `second.b` mein 2 hain. Part `second` frozen hai, isliye 9 mein se 7 values seekhti hain. Note file mein hai par weights mein nahi.

## Samasya samjho

- Ek jaisi shape ka matlab wahi sheet nahi hai. Wahi object ho tabhi wahi sheet hai.
- Pehla naam walk ke order se tay hota hai, input lines ke order se nahi.
- Akele number ki shape `()` hai, aur bina dimensions ka product 1 hota hai.

> **Note:** Tied sheets aam hain: language model aksar ek hi table se words padhta aur likhta hai. Use do baar ginne se size galat aata hai, aur update ko do baar dene se wo do baar hilta hai.

## Hal tak pahuncho

### Example 1: 12 values ki ek tied table

`read.table` aur `say.table` 12 values ki ek hi sheet hain, aur `say.b` mein 3 hain. `say` frozen hai. Walk teen naam likhti hai. Sheet `read.table` par gini jaati hai; `say.table` par us par sirf frozen ka nishaan lagta hai. Total 15, learning 0.

**Kyun ye example?** Pehli jagah free dikhti hai, aur sirf baad wali jagah sheet ko freeze karti hai.

### Brute force

Saari jagah ek list mein likho aur har weight ke liye poori list dhoondho. 5000 naamon par ye 25 million baar tak dekhna hai.

### Optimal

Ek walk do cheezein neeche le jaati hai: ab tak ka naam aur upar kuch frozen hai ya nahi. Har weight apna naam file mein jodta hai. `id(sheet)` key wala dict pehla naam aur ginti rakhta hai, aur ek set frozen pehchaan rakhta hai. Walk ke baad wo ginti jodo jo set mein nahi hai.

## Code likho

Input padho, `take_stock` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(N) for N names hai aur extra space O(N) hai.

Aam galti: Pehle dekhe hue part ko chhod dena. Ginti sahi rehti hai, par uske baaki naam file se gayab hain, aur baad ki frozen jagah kabhi dikhti hi nahi.

**Pehchaan se gino, naam se save karo.**
