## Samasya

**Raaste ke pieces chuno taaki saare plots rectangle hon aur total value sabse badi ho.**

```text
Input      Output
3 3        16
5 -2
4 -3
-6 1
-1 -2 -4
3 2 1
```

Row 1 ke neeche ki poori line 6 deti hai. Uske upar ki khadi line 9 deti hai, aur wo pehli line par khatam hoti hai. Neeche ek aur piece 1 deta hai. Kul 16.

## Samasya samjho

- Piece un do kyaariyon ke beech hota hai jinki side common hai.
- Har plot rectangle hai, aur kisi piece ke dono taraf ek hi plot nahi hota.
- Kuch na banana bhi ek plan hai, isliye jawab kam se kam 0 hai.

> **Note:** Sirf khet ke andar ke corners matter karte hain. Khet ke kinaare par raasta hamesha khatam ho sakta hai.

## Hal tak pahuncho

### Example 1: do rows, do columns

Side pieces 3 aur 3 lo, aur neeche wale pieces 4 aur -9. Akeli khadi line 6 deti hai. 4 value wala piece jodo to T banta hai aur 10 milta hai. 4 wala piece sirf ek side piece ke saath right angle banata hai, isliye mana hai.

**Kyun ye example?** Isme teeno tarah ke corner dikhte hain: seedhi line, T aur mana wala angle.

### Brute force

Rectangles ko ek ke baad ek har tarike se rakho. 40 by 13 ke khet me tarike bahut zyada hain.

### Optimal

Jo plot rectangle nahi hai, uske paas andar ka ek corner hota hai jahan theek do pieces right angle par milte hain. Jo raasta beech me rukta hai, uske paas theek ek piece wala corner hota hai. Isliye dono niyam har corner ke ek niyam ke barabar hain. Corners par row dar row chalo, har khade raaste ka ek bit aur left wale piece ka ek bit rakho. Har corner par right wala aur neeche wala piece chuno, aur mana wale shapes chhod do.

## Code likho

Input padho, `bestPaths` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:tea-field-paths-rectangle-plot-run]]

Time complexity O(n · m · 2^m) hai aur extra space O(2^m) hai.

Aam galti: baar baar poori line se kaatna. Paanch plots ki windmill me koi poori line nahi hoti.

**Wo chhota local niyam dhoondho jisse bada global shape banta hai.**
