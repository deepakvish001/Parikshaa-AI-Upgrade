## Samasya

**Aisi table se naye flats ka kiraya batao jisme kuch kiraye bilkul galat likhe hain.**

```text
Input        Output
1            4.581582645 23.072714876 43.618417355
16 1 3 0.5
2 7.10
4 10.80
5 13.30
6 14.90
8 19.20
9 20.70
10 23.40
12 26.80
13 28.60
15 33.30
16 34.90
18 39.20
20 516.00
3 9.00
7 17.40
11 24.70
1
10
20
```

Pandrah flats 2 guna size plus 3 ke paas hain. Kiraya 516 ka asar nahi hota, isliye size 10 par lagbhag 23 aata hai.

## Samasya samjho

- `tube` tak ki chook mol-bhaav hai aur muft hai.
- Sirf judge ke rule se average chook ginti hai, isliye har samajhdaar tareeka pass hota hai.
- Bekaar kiraye dono taraf hain: 12 ya 3 guna zyada, ya 10 guna kam.

> **Note:** Galat rows ko haath se mat dhoondho. Dheere badhne wali cost khud ye kaam karti hai, kyunki tube ke bahar har row barabar zor se kheenchti hai.

## Hal tak pahuncho

### Example 1: ek jaise flats ke paanch kiraye

Kiraye 10, 11, 12, 13 aur 144 hain. Inka mean, yaani sabse kam squared chook, 38 hai. Tube 1 ho to value 12 ki cost 1 + 0 + 0 + 0 + 131 = 132 hai, jabki 38 ki cost 27 + 26 + 25 + 24 + 105 = 207 hai.

**Kyun ye example?** Ek galat row mean ko 26 khiska deti hai, aur tube cost bheed ke saath rehti hai.

### Brute force

Fit karo, har row ko 1 bhaag uski chook ka weight do, phir fit karo, plain loops se. 60,000 numbers par chaalees round chal jaate hain, par NumPy wahi kaam lagbhag das guna tez karta hai.

### Optimal

Columns ko standardise karo. Upar ki cost ki do deewarein hain, chook plus `tube` aur minus `tube` par. Har deewar ke liye 1 bhaag chook ki usse doori lo, ek chhoti neeche ki had ke saath. Dono ka sum row ka weight hai, aur dono ka farq uske target ko paas ki deewar ki taraf khiskata hai. Weighted normal equations solve karo aur dohrao. Door ki rows ko apne aap bahut chhota weight milta hai.

## Code likho

Input padho, `fair_rents` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(rounds · n · d²) hai aur extra space O(n · d) hai.

Aam galti: Standard deviation se ek hi baar safai karna. 12 guna wale kiraye use phula dete hain, isliye 3 guna wale kiraye aam lagte hain aur reh jaate hain. Sabse mehnge aur sabse saste kiraye hata dena bhi kaam nahi aata: 3 guna likha chhota flat bade flat jaisa lagta hai, aur sahi kiraye wale bade flats nikal jaate hain.

**Cost ko seedhi line mein badhne do, aur thodi bekaar rows ki taakat khatam ho jaati hai.**
